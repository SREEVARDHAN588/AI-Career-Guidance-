'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mentors as allMentors } from '@/lib/mock-data';
import type { Mentor } from '@/lib/types';
import { getUserProfile } from '@/lib/user-profile';
import { Search, Calendar, Star, X } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getBookedSessionIds, addSession, removeSession } from '@/lib/sessions';

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-amber-500">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-4 h-4 fill-current" />
      ))}
      {halfStar && <Star key="half" className="w-4 h-4 fill-current" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-muted-foreground" />
      ))}
       <span className="text-xs text-muted-foreground ml-1">{rating.toFixed(1)}</span>
    </div>
  );
};


export default function MentorsPage() {
  const { toast } = useToast();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [bookedSessions, setBookedSessions] = useState<string[]>([]);
  const [header, setHeader] = useState({
    title: 'Find Your Mentor',
    description:
      'Connect with experienced professionals who can guide you on your career journey.',
  });

  useEffect(() => {
    const userProfile = getUserProfile();
    const { careerGoals } = userProfile;
    setBookedSessions(getBookedSessionIds());

    const lowerCaseGoals = careerGoals.toLowerCase();

    // Filter mentors whose specialties are included in the career goals string.
    const initialRecommendedMentors = allMentors.filter((mentor) =>
      mentor.specialties.some((spec) =>
        lowerCaseGoals.includes(spec.toLowerCase())
      )
    );

    if (initialRecommendedMentors.length > 0) {
      setMentors(initialRecommendedMentors);
      setHeader({
        title: 'Mentors Recommended For You',
        description: `Based on your goal to become a "${careerGoals}", we think you'll find these mentors helpful.`,
      });
    } else {
      // If no specific mentors match, show all of them.
      setMentors(allMentors);
    }
    setIsLoading(false);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const lowerCaseQuery = searchQuery.toLowerCase();
    const filteredMentors = allMentors.filter(
      (mentor) =>
        mentor.name.toLowerCase().includes(lowerCaseQuery) ||
        mentor.specialties.some((spec) =>
          spec.toLowerCase().includes(lowerCaseQuery)
        )
    );
    setMentors(filteredMentors);
  };
  
  const handleBookSession = (mentorId: string) => {
    addSession(mentorId);
    setBookedSessions(getBookedSessionIds());
    toast({
      title: 'Session Booked!',
      description: "You'll receive an email confirmation shortly.",
    });
  };

  const handleUnbookSession = (mentorId: string) => {
    removeSession(mentorId);
    setBookedSessions(getBookedSessionIds());
    toast({
      title: 'Session Canceled',
      description: 'Your session has been successfully canceled.',
      variant: 'destructive'
    });
  };

  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            {header.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            {header.description}
          </p>
        </header>

        <div className="max-w-xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty (e.g., AI, Cloud, UX)"
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </form>
        </div>

        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <Card
                key={i}
                className="flex flex-col md:flex-row items-start p-6 gap-6"
              >
                <Skeleton className="h-24 w-24 md:h-32 md:w-32 rounded-full flex-shrink-0 mx-auto md:mx-0" />
                <div className="flex-1 space-y-3 text-center md:text-left">
                  <Skeleton className="h-6 w-1/2 mx-auto md:mx-0" />
                  <Skeleton className="h-4 w-1/3 mx-auto md:mx-0" />
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                  <Skeleton className="h-12 w-full" />
                  <div className="flex gap-2 justify-center md:justify-start">
                    <Skeleton className="h-9 w-32" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {mentors.map((mentor) => (
              <Card
                key={mentor.id}
                className="flex flex-col md:flex-row items-start p-6 gap-6 hover:shadow-lg transition-shadow"
              >
                <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-full overflow-hidden flex-shrink-0 mx-auto md:mx-0">
                  <Image
                    src={mentor.avatarUrl}
                    alt={`Portrait of ${mentor.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={mentor.imageHint}
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-2 sm:gap-4 mb-1">
                     <CardTitle>{mentor.name}</CardTitle>
                     <StarRating rating={mentor.rating} />
                  </div>
                  <CardDescription className="text-primary font-medium">
                    {mentor.title}
                  </CardDescription>
                  <div className="my-3 flex flex-wrap gap-2 justify-center md:justify-start">
                    {mentor.specialties.map((spec) => (
                      <Badge key={spec} variant="secondary">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {mentor.bio}
                  </p>
                  <div className="flex gap-2 justify-center md:justify-start">
                    {bookedSessions.includes(mentor.id) ? (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleUnbookSession(mentor.id)}
                      >
                        <X className="mr-2 h-4 w-4" />
                        Unbook
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleBookSession(mentor.id)}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Session
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
