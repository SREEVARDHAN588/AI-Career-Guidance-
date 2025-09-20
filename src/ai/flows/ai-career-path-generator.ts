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
  title: z.string().describe('The title of the course video.'),
  url: z.string().url().describe('The URL of the video.'),
  platform: z.string().describe('The platform hosting the video (e.g., YouTube, Coursera, Udemy, Geeks for Geeks).'),
});

const CareerPathInputSchema = z.object({
  careerGoals: z
    .string()
    .describe('Description of the student\'s career goals.'),
});
export type CareerPathInput = z.infer<typeof CareerPathInputSchema>;

const CareerPathOutputSchema = z.object({
  careerSuggestions: z
    .array(z.string())
    .describe('A list of 3-5 personalized career suggestions.'),
  courses: z
    .array(CourseSchema)
    .describe('A list of 3-5 suggested video courses with titles, URLs, and the platform name.'),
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
    const {output} = await ai.generate({
      prompt: `You are an expert career counselor AI. Based on the user's career goals, provide a concise and actionable list of suggestions.

User's Career Goals: "${input.careerGoals}"

1.  **Career Suggestions**: Provide a list of 3-5 specific and relevant career roles.
2.  **Courses**: Suggest 3-5 real, high-quality video courses from any platform (e.g., YouTube, Coursera, Udemy, Geeks for Geeks) that would be beneficial. For each course, provide the video title, a valid URL, and the platform name. IMPORTANT: The url MUST be a real, working, publicly accessible video URL. Do not invent videos. If you cannot find any real videos, you MUST return an empty array for the 'courses' field.
3.  **Future Growth Opportunities**: List 3-5 key areas for future growth and skill development in this field.`,
      output: {
        schema: CareerPathOutputSchema,
      },
    });

    return output!;
  }
);
