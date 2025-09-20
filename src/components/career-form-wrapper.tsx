'use client';

import { useState } from 'react';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { type RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
import { type JobSearcherOutput } from '@/ai/flows/ai-job-searcher';
import { CareerForm } from '@/components/career-form';
import { CareerResults } from '@/components/career-results';
import { RoadmapResults } from '@/components/roadmap-results';
import { JobSearchResults } from '@/components/job-search-results';

export default function CareerFormWrapper() {
  const [careerResult, setCareerResult] = useState<CareerPathOutput | null>(null);
  const [roadmapResult, setRoadmapResult] = useState<RoadmapOutput | null>(null);
  const [jobSearchResult, setJobSearchResult] = useState<JobSearcherOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = () => {
    setCareerResult(null);
    setRoadmapResult(null);
    setJobSearchResult(null);
  };

  if (careerResult) {
    return <CareerResults result={careerResult} onReset={handleReset} />;
  }

  if (roadmapResult) {
    return <RoadmapResults result={roadmapResult} onReset={handleReset} />;
  }

  if (jobSearchResult) {
    return <JobSearchResults result={jobSearchResult} onReset={handleReset} />;
  }

  return (
    <CareerForm
      setCareerResult={setCareerResult}
      setRoadmapResult={setRoadmapResult}
      setJobSearchResult={setJobSearchResult}
      setIsLoading={setIsLoading}
      isLoading={isLoading}
    />
  );
}
