'use server';

/**
 * @fileOverview AI Roadmap Generator flow.
 *
 * This file defines a Genkit flow that takes a student's
 * career goal and generates a list of YouTube roadmap videos.
 *
 * - generateRoadmap - The main function to trigger the roadmap generation.
 * - RoadmapInput - The input type for the generateRoadmap function.
 * - RoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoadmapVideoSchema = z.object({
  title: z.string().describe('The title of the YouTube roadmap video.'),
  youtubeUrl: z.string().url().describe('The URL of the YouTube video.'),
  views: z.string().describe('The number of views, e.g., "1.2M views".'),
  likes: z.string().describe('The number of likes, e.g., "45K likes".'),
});

const RoadmapInputSchema = z.object({
  careerGoals: z
    .string()
    .describe('Description of the student\'s career goals.'),
});
export type RoadmapInput = z.infer<typeof RoadmapInputSchema>;

const RoadmapOutputSchema = z.object({
  roadmapVideos: z
    .array(RoadmapVideoSchema)
    .describe('A list of 3-5 suggested YouTube roadmap videos with titles, URLs, and estimated view/like counts.'),
});
export type RoadmapOutput = z.infer<typeof RoadmapOutputSchema>;

export async function generateRoadmap(
  input: RoadmapInput
): Promise<RoadmapOutput> {
  return generateRoadmapFlow(input);
}

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: RoadmapInputSchema,
    outputSchema: RoadmapOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: `You are an expert career counselor AI. Based on the user's career goals, provide a list of relevant YouTube roadmap videos.

User's Career Goals: "${input.careerGoals}"

Suggest 3-5 real, high-quality YouTube "roadmap" videos that would be beneficial. For each video, provide the video title, a valid YouTube URL, and a realistic but generated view and like count (e.g., "1.5M views", "62K likes"). Focus on videos that explicitly use the term "roadmap" in their title or description. IMPORTANT: The youtubeUrl MUST be a real, working, publicly accessible YouTube video URL. Do not invent videos. If you cannot find any real videos, you MUST return an empty array for the 'roadmapVideos' field.`,
      output: {
        schema: RoadmapOutputSchema,
      },
    });

    return output!;
  }
);
