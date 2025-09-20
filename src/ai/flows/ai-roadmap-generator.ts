'use server';

/**
 * @fileOverview AI Roadmap Generator flow.
 *
 * This file defines a Genkit flow that takes a student's
 * career goal and generates a list of roadmap videos.
 *
 * - generateRoadmap - The main function to trigger the roadmap generation.
 * - RoadmapInput - The input type for the generateRoadmap function.
 * - RoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoadmapVideoSchema = z.object({
  title: z.string().describe('The title of the roadmap video.'),
  url: z.string().url().describe('The URL of the video.'),
  platform: z.string().describe('The platform hosting the video (e.g., YouTube, Coursera, Udemy, Geeks for Geeks).'),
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
    .describe('A list of 3-5 suggested roadmap videos with titles, URLs, and the platform name.'),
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
      prompt: `You are an expert career counselor AI. Based on the user's career goals, provide a list of relevant roadmap videos from any platform.

User's Career Goals: "${input.careerGoals}"

Suggest 3-5 real, high-quality "roadmap" videos from any platform (e.g., YouTube, Coursera, Udemy, Geeks for Geeks) that would be beneficial. For each video, provide the video title, a valid URL, and the platform name. Focus on videos that explicitly use the term "roadmap" in their title or description. IMPORTANT: The url MUST be a real, working, publicly accessible video URL. Do not invent videos. If you cannot find any real videos, you MUST return an empty array for the 'roadmapVideos' field.`,
      output: {
        schema: RoadmapOutputSchema,
      },
    });

    return output!;
  }
);
