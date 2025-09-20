'use server';

/**
 * @fileOverview AI Career Path Generator flow.
 *
 * This file defines a Genkit flow that takes a student's
 * and academic background as input and generates personalized career suggestions,
 * learning paths, and identifies future growth opportunities.
 *
 * - generateCareerPath - The main function to trigger the career path generation.
 * - CareerPathInput - The input type for the generateCareerPath function.
 * - CareerPathOutput - The return type for the generateCareerPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseSchema = z.object({
  title: z.string().describe('The title of the YouTube course video.'),
  youtubeUrl: z.string().url().describe('The URL of the YouTube video.'),
  views: z.string().describe('The number of views, e.g., "1.2M views".'),
  likes: z.string().describe('The number of likes, e.g., "45K likes".'),
});

const CareerPathInputSchema = z.object({
  careerGoals: z
    .string()
    .describe('Description of the student\'s career goals.'),
});
export type CareerPathInput = z.infer<typeof CareerPathInputSchema>;

const CareerPathOutputSchema = z.object({
  careerSuggestions: z
    .string()
    .describe('A list of personalized career suggestions.'),
  courses: z
    .array(CourseSchema)
    .describe('A list of suggested YouTube courses with titles, URLs, and estimated view/like counts.'),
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
    suggest relevant YouTube courses, and identify future growth
    opportunities based on the student's career goals.

    For each course, provide a link to a real YouTube video and include a realistic (but generated) view and like count.

    For example, if the career goal is "AIML", suggest specific YouTube courses related to Artificial Intelligence and Machine Learning.

    Career Goals: {{{careerGoals}}}

    Provide the output in the structured format required.`,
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
