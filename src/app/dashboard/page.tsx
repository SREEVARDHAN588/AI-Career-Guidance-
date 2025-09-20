'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import {
  Clock,
  Users,
  TrendingUp,
  Activity,
  Lightbulb,
  Link as LinkIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { analyzeProgressAction, suggestSkillsAction } from '@/lib/actions';
import type { SkillSuggesterOutput } from '@/ai/flows/ai-skill-suggester';
import { Skeleton } from '@/components/ui/skeleton';
import { getUserProfile } from '@/lib/user-profile';
import Link from 'next/link';
import type { Mentor } from '@/lib/types';
import { getBookedSessions } from '@/lib/sessions';

type UserProfile = ReturnType<typeof getUserProfile>;

export default function DashboardPage() {
  const [progress, setProgress] = useState(0);
  const [progressFeedback, setProgressFeedback] =
    useState('Analyzing your profile...');
  const [skillSuggestions, setSkillSuggestions] =
    useState<SkillSuggesterOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSkillsLoading, setIsSkillsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [upcomingSessions, setUpcomingSessions] = useState<Mentor[]>([]);

  useEffect(() => {
    // This effect ensures that if the profile is updated on another page,
    // the dashboard reflects the changes upon navigation.
    setUserProfile(getUserProfile());
    setUpcomingSessions(getBookedSessions());
  }, []);

  useEffect(() => {
    if (!userProfile) return;

    const { skills, careerGoals } = userProfile;

    async function getProgress() {
      setIsLoading(true);
      const result = await analyzeProgressAction({
        careerGoal: careerGoals,
        skills,
      });
      if (result.success && result.data) {
        setProgress(result.data.progressPercentage);
        setProgressFeedback(result.data.feedback);
      } else {
        setProgress(0);
        setProgressFeedback('Could not analyze progress.');
      }
      setIsLoading(false);
    }

    async function getSkillSuggestions() {
      setIsSkillsLoading(true);
      const result = await suggestSkillsAction({
        careerGoal: careerGoals,
        currentSkills: skills,
      });
      if (result.success && result.data) {
        setSkillSuggestions(result.data);
      } else {
        // Handle error case
        setSkillSuggestions(null);
      }
      setIsSkillsLoading(false);
    }

    getProgress();
    getSkillSuggestions();
  }, [userProfile]);

  const getNextSessionDate = () => {
    const today = new Date();
    // For demonstration, let's assume sessions are "soon"
    const nextDate = new Date(today.setDate(today.getDate() + 7));
    return nextDate.toISOString().split('T')[0];
  };

  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            Your Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's a snapshot of your career journey.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Career Goal Progress
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading || !userProfile ? (
                <>
                  <Skeleton className="h-8 w-1/4 mb-1" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full mt-2" />
                </>
              ) : (
                <>
                  <div className="text-2xl font-bold">{progress}%</div>
                  <p className="text-xs text-muted-foreground">
                    {progressFeedback}
                  </p>
                  <Progress value={progress} className="w-full mt-2" />
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Sessions
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingSessions.length}</div>
              <p className="text-xs text-muted-foreground">
                {upcomingSessions.length > 0
                  ? `Next session on ${getNextSessionDate()}`
                  : 'No sessions booked.'}
              </p>
            </CardContent>
          </Card>

          <Card>
             <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Your Skills</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
             <CardContent className="flex flex-wrap gap-2">
              {(userProfile?.skills || []).map((skill, i) => (
                <Badge
                  key={i}
                  variant="default"
                  style={{
                    backgroundColor: 'hsl(var(--accent))',
                    color: 'hsl(var(--accent-foreground))',
                  }}
                >
                  {skill}
                </Badge>
              ))}
              {userProfile?.skills.length === 0 && <p className="text-xs text-muted-foreground">Add skills in your profile to see them here.</p>}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 mt-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Upcoming Mentorship
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingSessions.length > 0 ? (
                <ul className="space-y-4">
                  {upcomingSessions.map((session, i) => (
                    <li key={i}>
                      <div className="font-semibold">{session.specialties[0]} Session</div>
                      <div className="text-sm text-muted-foreground">
                        with {session.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        on {getNextSessionDate()} at 3:00 PM
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                 <p className="text-sm text-muted-foreground">
                  You have no upcoming mentorship sessions. Visit the{' '}
                  <Link href="/mentors" className="underline text-primary">
                    Find a Mentor
                  </Link>{' '}
                  page to book one.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Skill Growth
              </CardTitle>
              <CardDescription>
                AI-powered recommendations for what to learn next.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSkillsLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <Accordion type="single" collapsible className="w-full">
                  {skillSuggestions?.recommendedSkills.map((item) => (
                    <AccordionItem key={item.skill} value={item.skill}>
                      <AccordionTrigger className="font-semibold">
                        {item.skill}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground mb-4">{item.reason}</p>
                        <div className="space-y-3">
                           {item.courses.map((course, index) => (
                             <div key={index} className="flex flex-col sm:flex-row items-start gap-4 p-3 border rounded-lg bg-muted/50">
                               <LinkIcon className="w-8 h-8 text-primary mt-1 shrink-0" />
                               <div className="flex-1">
                                 <Link href={course.url} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline text-sm">
                                     {course.title}
                                 </Link>
                                 <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                    <span className="flex items-center gap-1.5">
                                     {course.platform}
                                   </span>
                                 </div>
                               </div>
                             </div>
                           ))}
                         </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
