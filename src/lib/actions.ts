'use server';

import {
  generateCareerPath,
  type CareerPathInput,
  type CareerPathOutput,
} from '@/ai/flows/ai-career-path-generator';
import {
  generateRoadmap,
  type RoadmapInput,
  type RoadmapOutput,
} from '@/ai/flows/ai-roadmap-generator';
import {
  analyzeProgress,
  type ProgressAnalyzerInput,
  type ProgressAnalyzerOutput,
} from '@/ai/flows/ai-progress-analyzer';

type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export async function generateCareerPathAction(
  input: CareerPathInput
): Promise<ActionResult<CareerPathOutput>> {
  try {
    const output = await generateCareerPath(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating career path:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while generating your career path. Please try again later.',
    };
  }
}

export async function generateRoadmapAction(
  input: RoadmapInput
): Promise<ActionResult<RoadmapOutput>> {
  try {
    const output = await generateRoadmap(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating roadmap:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while generating your roadmap. Please try again later.',
    };
  }
}

export async function analyzeProgressAction(
  input: ProgressAnalyzerInput
): Promise<ActionResult<ProgressAnalyzerOutput>> {
  try {
    const output = await analyzeProgress(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error analyzing progress:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while analyzing your progress. Please try again later.',
    };
  }
}
