'use client';

import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  Briefcase,
  GraduationCap,
  ArrowLeft,
  TrendingUp,
  Youtube,
  ThumbsUp,
  Eye,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

type CareerResultsProps = {
  result: CareerPathOutput;
  onReset: () => void;
};

export function CareerResults({ result, onReset }: CareerResultsProps) {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in-50 duration-500">
      <Button variant="outline" onClick={onReset} className="mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Start Over
      </Button>

      <Card className="mb-8 shadow-lg text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">
            Your Personalized Career Roadmap
          </CardTitle>
          <CardDescription>
            Based on your profile, here are some promising career paths and how
            to get there.
          </CardDescription>
        </CardHeader>
      </Card>
      
      {result.roadmapImageUrl && (
        <Card className="mb-8">
            <CardContent className="p-4">
                 <Image
                    src={result.roadmapImageUrl}
                    alt="Your personalized career roadmap"
                    width={1024}
                    height={576}
                    className="rounded-lg object-cover"
                    data-ai-hint="roadmap diagram"
                />
            </CardContent>
        </Card>
      )}

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-primary" />
              <CardTitle>Recommended Courses for Free</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.courses.map((course, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-start gap-4 p-4 border rounded-lg">
                  <Youtube className="w-10 h-10 text-red-500 mt-1 shrink-0" />
                  <div className="flex-1">
                    <Link href={course.youtubeUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                        {course.title}
                    </Link>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                       <span className="flex items-center gap-1.5">
                        <Eye className="w-4 h-4" /> {course.views}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ThumbsUp className="w-4 h-4" /> {course.likes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" />
              <CardTitle>Career Suggestions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {result.careerSuggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-primary" />
              <CardTitle>Future Growth Opportunities</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {result.futureGrowthOpportunities.map((opp, index) => (
                <li key={index}>{opp}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
