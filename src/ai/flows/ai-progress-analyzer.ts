'use server';

/**
 * @fileOverview AI Progress Analyzer flow.
 *
 * This file defines a Genkit flow that takes a user's career goal
 * and their current skills, and then calculates the progress towards that goal.
 *
 * - analyzeProgress - The main function to trigger the progress analysis.
 * - ProgressAnalyzerInput - The input type for the analyzeProgress function.
 * - ProgressAnalyzerOutput - The return type for the analyzeProgress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProgressAnalyzerInputSchema = z.object({
  careerGoal: z
    .string()
    .describe("The user's stated career goal."),
  skills: z
    .array(z.string())
    .describe("A list of the user's current skills."),
});
export type ProgressAnalyzerInput = z.infer<typeof ProgressAnalyzerInputSchema>;

const ProgressAnalyzerOutputSchema = z.object({
  progressPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('An estimated percentage of completion towards the career goal, based on the provided skills.'),
  feedback: z.string().describe('A brief, encouraging feedback message for the user.')
});
export type ProgressAnalyzerOutput = z.infer<typeof ProgressAnalyzerOutputSchema>;

export async function analyzeProgress(
  input: ProgressAnalyzerInput
): Promise<ProgressAnalyzerOutput> {
  return progressAnalyzerFlow(input);
}

const progressAnalyzerFlow = ai.defineFlow(
  {
    name: 'progressAnalyzerFlow',
    inputSchema: ProgressAnalyzerInputSchema,
    outputSchema: ProgressAnalyzerOutputSchema,
  },
  async (input) => {
    // If there are no skills, return 0 progress.
    if (input.skills.length === 0) {
      return {
        progressPercentage: 0,
        feedback: "Add skills to your profile to see your progress!",
      };
    }
    
    const {output} = await ai.generate({
      prompt: `You are an expert career counselor AI. Your task is to analyze a user's skills in relation to their stated career goal and provide an estimated progress percentage.

User's Career Goal: "${input.careerGoal}"
User's Skills: ${input.skills.join(', ')}

Critically evaluate the provided skills. Determine their relevance and importance to the specified career goal. A few highly relevant skills should result in a higher progress percentage than many unrelated skills. For example, for a "Data Scientist" goal, skills like 'Python', 'SQL', and 'Machine Learning' are critical and should weigh heavily.

Based on this analysis, provide:
1.  **Progress Percentage**: An integer from 0 to 100 representing the estimated progress towards the career goal.
2.  **Feedback**: A short, one-sentence encouraging feedback message.

Provide only the JSON output.`,
      output: {
        schema: ProgressAnalyzerOutputSchema,
      },
    });

    return output!;
  }
);
