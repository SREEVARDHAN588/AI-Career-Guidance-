'use client';

import { type RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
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
  Link as LinkIcon,
  GitMerge,
} from 'lucide-react';
import Link from 'next/link';

type RoadmapResultsProps = {
  result: RoadmapOutput;
  onReset: () => void;
};

export function RoadmapResults({ result, onReset }: RoadmapResultsProps) {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in-50 duration-500">
      <Button variant="outline" onClick={onReset} className="mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Start Over
      </Button>

      <Card className="mb-8 shadow-lg text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">
            Your Personalized Video Roadmap
          </CardTitle>
          <CardDescription>
            Based on your career goal, here are some helpful roadmap videos.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <GitMerge className="w-6 h-6 text-primary" />
              <CardTitle>Recommended Roadmaps</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.roadmapVideos.map((video, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-start gap-4 p-4 border rounded-lg">
                  <LinkIcon className="w-10 h-10 text-primary mt-1 shrink-0" />
                  <div className="flex-1">
                    <Link href={video.url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                        {video.title}
                    </Link>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                       <span className="flex items-center gap-1.5">
                        {video.platform}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
