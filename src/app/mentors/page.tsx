import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mentors } from '@/lib/mock-data';
import { Search, MessageSquare, Calendar } from 'lucide-react';

export default function MentorsPage() {
  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            Find Your Mentor
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            Connect with experienced professionals who can guide you on your
            career journey.
          </p>
        </header>

        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by name or specialty (e.g., AI, Cloud, UX)"
              className="pl-10"
            />
          </div>
        </div>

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
                <CardTitle>{mentor.name}</CardTitle>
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
                  <Button size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Session
                  </Button>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Ask Question
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
