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
  roadmapImageUrl: z
    .string()
    .url()
    .describe('A data URI of a generated roadmap image.'),
  careerSuggestions: z
    .array(z.string())
    .describe('A list of 3-5 personalized career suggestions.'),
  courses: z
    .array(CourseSchema)
    .describe('A list of 3-5 suggested YouTube courses with titles, URLs, and estimated view/like counts.'),
  futureGrowthOpportunities: z
    .array(z.string())
    .describe('A list of 3-5 identified future growth opportunities for each career path.'),
});
export type CareerPathOutput = z.infer<typeof CareerPathOutputSchema>;

export async function generateCareerPath(
  input: CareerPathInput
): Promise<CareerPathOutput> {
  return generateCareerPathFlow(input);
}

const generateCareerPathFlow = ai.defineFlow(
  {
    name: 'generateCareerPathFlow',
    inputSchema: CareerPathInputSchema,
    outputSchema: CareerPathOutputSchema,
  },
  async input => {
    // Generate the roadmap image in parallel with the text-based suggestions.
    const [structuredOutput, imageGeneration] = await Promise.all([
      ai.generate({
        prompt: `You are an expert career counselor AI. Based on the user's career goals, provide a concise and actionable list of suggestions.

User's Career Goals: "${input.careerGoals}"

1.  **Career Suggestions**: Provide a list of 3-5 specific and relevant career roles.
2.  **Courses**: Suggest 3-5 real, high-quality YouTube courses that would be beneficial. For each course, provide the video title, a valid YouTube URL, and a realistic but generated view and like count (e.g., "1.5M views", "62K likes").
3.  **Future Growth Opportunities**: List 3-5 key areas for future growth and skill development in this field.`,
        output: {
          schema: CareerPathOutputSchema.omit({roadmapImageUrl: true}),
        },
      }),
      ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `Create a visually appealing and conceptual roadmap diagram representing a career journey for someone interested in "${input.careerGoals}". Use abstract shapes, connecting lines, and icons related to learning, growth, and achievement. The style should be modern, clean, and inspiring, with a professional color palette. The image should not contain any text.`,
      }),
    ]);

    const {output} = structuredOutput;

    return {
      ...output!,
      roadmapImageUrl: imageGeneration.media.url,
    };
  }
);
