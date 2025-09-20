'use client';

import { useState } from 'react';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { CareerForm } from '@/components/career-form';
import { CareerResults } from '@/components/career-results';

export default function CareerFormWrapper() {
  const [result, setResult] = useState<CareerPathOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = () => {
    setResult(null);
  };

  if (result) {
    return <CareerResults result={result} onReset={handleReset} />;
  }

  return (
    <CareerForm
      setResult={setResult}
      setIsLoading={setIsLoading}
      isLoading={isLoading}
    />
  );
}
