'use client';

import { useState } from 'react';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { type RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
import { CareerForm } from '@/components/career-form';
import { CareerResults } from '@/components/career-results';
import { RoadmapResults } from '@/components/roadmap-results';

export default function CareerFormWrapper() {
  const [careerResult, setCareerResult] = useState<CareerPathOutput | null>(null);
  const [roadmapResult, setRoadmapResult] = useState<RoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = () => {
    setCareerResult(null);
    setRoadmapResult(null);
  };

  if (careerResult) {
    return <CareerResults result={careerResult} onReset={handleReset} />;
  }

  if (roadmapResult) {
    return <RoadmapResults result={roadmapResult} onReset={handleReset} />;
  }

  return (
    <CareerForm
      setCareerResult={setCareerResult}
      setRoadmapResult={setRoadmapResult}
      setIsLoading={setIsLoading}
      isLoading={isLoading}
    />
  );
}
