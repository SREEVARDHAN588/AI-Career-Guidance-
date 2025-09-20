'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  CheckCircle,
  Clock,
  BookOpen,
  Users,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { analyzeProgressAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const [progress, setProgress] = useState(0);
  const [progressFeedback, setProgressFeedback] = useState("Analyzing your profile...");
  const [isLoading, setIsLoading] = useState(true);

  // Mock data that would typically come from a user's profile
  const careerGoal = "To become a Data Scientist specializing in Natural Language Processing.";
  const skills = ['Python', 'Data Analysis', 'Machine Learning', 'SQL', 'Problem Solving'];
  
  const completedCourses = [
    'Introduction to Python',
    'Data Science Fundamentals',
    'Machine Learning Basics',
  ];
  const upcomingSessions = [
    { mentor: 'Dr. Evelyn Reed', topic: 'AI Ethics', date: '2024-08-15' },
  ];

  useEffect(() => {
    async function getProgress() {
      setIsLoading(true);
      const result = await analyzeProgressAction({ careerGoal, skills });
      if (result.success && result.data) {
        setProgress(result.data.progressPercentage);
        setProgressFeedback(result.data.feedback);
      } else {
        // Handle error case, maybe show a default state
        setProgress(0);
        setProgressFeedback("Could not analyze progress.");
      }
      setIsLoading(false);
    }
    getProgress();
  }, [careerGoal]);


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
              {isLoading ? (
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
                Completed Courses
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedCourses.length}</div>
              <p className="text-xs text-muted-foreground">
                Keep up the great work!
              </p>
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
                Next session on {upcomingSessions[0].date}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 mt-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Completed Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {completedCourses.map((course, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Upcoming Mentorship
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {upcomingSessions.map((session, i) => (
                  <li key={i}>
                    <div className="font-semibold">{session.topic}</div>
                    <div className="text-sm text-muted-foreground">
                      with {session.mentor}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      on {session.date} at 3:00 PM
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Skill Growth
            </CardTitle>
            <CardDescription>
              Skills you've added to your profile.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <Badge key={i} variant="default" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
