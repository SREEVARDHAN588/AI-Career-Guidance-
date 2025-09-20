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
} from 'lucide-react';

type CareerResultsProps = {
  result: CareerPathOutput;
  onReset: () => void;
};

const parseList = (text: string) => {
  return text
    .split('\n')
    .map((item) => item.replace(/^- /, '').trim())
    .filter((item) => item !== '');
};

export function CareerResults({ result, onReset }: CareerResultsProps) {
  const careerSuggestions = parseList(result.careerSuggestions);
  const learningPaths = parseList(result.learningPaths);
  const futureGrowth = parseList(result.futureGrowthOpportunities);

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

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-primary" />
              <CardTitle>Career Suggestions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {careerSuggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-primary" />
              <CardTitle>Learning Paths</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {learningPaths.map((path, index) => (
                <li key={index}>{path}</li>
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
              {futureGrowth.map((opp, index) => (
                <li key={index}>{opp}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
