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
  roadmapImage: z.object({
    url: z.string().describe('A data URI for a generated image that represents a roadmap for the career goal. The image should be abstract and visually appealing.'),
    prompt: z.string().describe('The prompt used to generate the image.'),
  }),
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
    const imagePrompt = `An abstract, conceptual, and visually stunning roadmap representing the journey to becoming an expert in "${input.careerGoals}". Use a digital art style with vibrant colors, interconnected nodes, and flowing lines to show progression. The background should be dark to make the colors pop.`;

    const [llmResponse, imageResponse] = await Promise.all([
      ai.generate({
        prompt: `You are an AI career counselor. Generate personalized career suggestions,
        suggest relevant YouTube courses, and identify future growth
        opportunities based on the student's career goals.

        For each course, provide a link to a real YouTube video and include a realistic (but generated) view and like count.

        For example, if the career goal is "AIML", suggest specific YouTube courses related to Artificial Intelligence and Machine Learning.

        Career Goals: ${input.careerGoals}

        Provide the output in a structured JSON format.`,
        output: {
          schema: CareerPathOutputSchema.pick({
            careerSuggestions: true,
            courses: true,
            futureGrowthOpportunities: true,
          }),
        },
      }),
      ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: imagePrompt,
      }),
    ]);

    return {
      ...llmResponse.output!,
      roadmapImage: {
        url: imageResponse.media[0].url,
        prompt: imagePrompt,
      },
    };
  }
);
