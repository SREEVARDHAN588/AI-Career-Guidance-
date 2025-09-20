'use server';

import {
  generateCareerPath,
  type CareerPathInput,
  type CareerPathOutput,
} from '@/ai/flows/ai-career-path-generator';

type ActionResult = {
  success: boolean;
  data?: CareerPathOutput;
  error?: string;
};

export async function generateCareerPathAction(
  input: CareerPathInput
): Promise<ActionResult> {
  try {
    const output = await generateCareerPath(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating career path:', error);
    // In a real app, you would log this error to a monitoring service.
    return {
      success: false,
      error: 'An unexpected error occurred while generating your career path. Please try again later.',
    };
  }
}
