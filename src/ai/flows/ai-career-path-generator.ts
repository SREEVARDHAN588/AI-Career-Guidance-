'use server';

/**
 * @fileOverview AI Career Path Generator flow.
 *
 * This file defines a Genkit flow that takes a student's skills, interests,
 * and academic background as input and generates personalized career suggestions,
 * learning paths, and identifies future growth opportunities.
 *
 * - generateCareerPath - The main function to trigger the career path generation.
 * - CareerPathInput - The input type for the generateCareerPath function.
 * - CareerPathOutput - The return type for the generateCareerPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerPathInputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of the student\'s skills.'),
  interests: z
    .string()
    .describe('A comma-separated list of the student\'s interests.'),
  academicBackground: z
    .string()
    .describe('Description of the student\'s academic background.'),
  careerGoals: z
    .string()
    .describe('Description of the student\'s career goals.'),
});
export type CareerPathInput = z.infer<typeof CareerPathInputSchema>;

const CareerPathOutputSchema = z.object({
  careerSuggestions: z
    .string()
    .describe('A list of personalized career suggestions.'),
  learningPaths: z
    .string()
    .describe('A detailed learning path for each career suggestion.'),
  futureGrowthOpportunities: z
    .string()
    .describe('Identified future growth opportunities for each career path.'),
});
export type CareerPathOutput = z.infer<typeof CareerPathOutputSchema>;

export async function generateCareerPath(
  input: CareerPathInput
): Promise<CareerPathOutput> {
  return generateCareerPathFlow(input);
}

const careerPathPrompt = ai.definePrompt({
  name: 'careerPathPrompt',
  input: {schema: CareerPathInputSchema},
  output: {schema: CareerPathOutputSchema},
  prompt: `You are an AI career counselor. Generate personalized career suggestions,
    learning paths, and identify future growth opportunities based on the
    student's skills, interests, academic background and career goals.

    Skills: {{{skills}}}
    Interests: {{{interests}}}
    Academic Background: {{{academicBackground}}}
    Career Goals: {{{careerGoals}}}

    Provide the output in a structured format.`,
});

const generateCareerPathFlow = ai.defineFlow(
  {
    name: 'generateCareerPathFlow',
    inputSchema: CareerPathInputSchema,
    outputSchema: CareerPathOutputSchema,
  },
  async input => {
    const {output} = await careerPathPrompt(input);
    return output!;
  }
);
