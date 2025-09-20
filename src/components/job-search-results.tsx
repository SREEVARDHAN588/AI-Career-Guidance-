'use client';

import { type JobSearcherOutput } from '@/ai/flows/ai-job-searcher';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  ArrowLeft,
  Briefcase,
  Building,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

type JobSearchResultsProps = {
  result: JobSearcherOutput;
  onReset: () => void;
};

export function JobSearchResults({ result, onReset }: JobSearchResultsProps) {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in-50 duration-500">
      <Button variant="outline" onClick={onReset} className="mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        New Search
      </Button>

      <Card className="mb-8 shadow-lg text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">
            Job Openings Found
          </CardTitle>
          <CardDescription>
            Based on your search, here are some relevant job openings.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6">
        {result.jobs.length > 0 ? (
          result.jobs.map((job, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Briefcase className="w-5 h-5 text-primary" />
                            {job.title}
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                            <span className="flex items-center gap-1.5">
                                <Building className="w-4 h-4" />
                                {job.company}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                            </span>
                        </div>
                    </div>
                    <Button asChild variant="outline" size="sm">
                        <Link href={job.url} target="_blank" rel="noopener noreferrer">
                            Apply <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{job.description}</p>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">
                No job openings found matching your criteria. Try broadening your search.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
