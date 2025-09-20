'use server';

/**
 * @fileOverview AI Skill Suggester flow.
 *
 * This file defines a Genkit flow that takes a user's career goal and
 * current skills, identifies skill gaps, and suggests new skills to learn
 * along with relevant video courses.
 *
 * - suggestSkills - The main function to trigger the skill suggestion.
 * - SkillSuggesterInput - The input type for the suggestSkills function.
 * - SkillSuggesterOutput - The return type for the suggestSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseSchema = z.object({
  title: z.string().describe('The title of the course video.'),
  url: z.string().url().describe('The URL of the video.'),
  platform: z.string().describe('The platform hosting the video (e.g., YouTube, Coursera, Udemy, Geeks for Geeks).'),
});

const RecommendedSkillSchema = z.object({
  skill: z.string().describe('The recommended skill to learn.'),
  reason: z.string().describe('A brief reason why this skill is important for the career goal.'),
  courses: z
    .array(CourseSchema)
    .describe('A list of 3-5 suggested video courses for learning this skill.'),
});

const SkillSuggesterInputSchema = z.object({
  careerGoal: z.string().describe("The user's stated career goal."),
  currentSkills: z
    .array(z.string())
    .describe("A list of the user's current skills."),
});
export type SkillSuggesterInput = z.infer<typeof SkillSuggesterInputSchema>;

const SkillSuggesterOutputSchema = z.object({
  recommendedSkills: z
    .array(RecommendedSkillSchema)
    .describe('A list of 3-5 recommended skills to learn next.'),
});
export type SkillSuggesterOutput = z.infer<typeof SkillSuggesterOutputSchema>;

export async function suggestSkills(
  input: SkillSuggesterInput
): Promise<SkillSuggesterOutput> {
  return skillSuggesterFlow(input);
}

const skillSuggesterFlow = ai.defineFlow(
  {
    name: 'skillSuggesterFlow',
    inputSchema: SkillSuggesterInputSchema,
    outputSchema: SkillSuggesterOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: `You are an expert career counselor AI. Your task is to identify skill gaps and recommend skills and courses.

User's Career Goal: "${input.careerGoal}"
User's Current Skills: ${input.currentSkills.join(', ')}

1.  **Analyze**: Compare the user's current skills to what is required for their career goal.
2.  **Recommend Skills**: Identify 3-5 of the most important skills the user is missing. For each skill, provide a brief reason why it's crucial.
3.  **Suggest Courses**: For each recommended skill, find 3-5 real, high-quality video courses from any platform (e.g., YouTube, Coursera, Udemy, Geeks for Geeks) to learn it. Provide the video title, a valid URL, and the platform name. IMPORTANT: The url MUST be a real, working, publicly accessible video URL. Do not invent videos. If you cannot find any real videos, you MUST return an empty array for the 'courses' field.`,
      output: {
        schema: SkillSuggesterOutputSchema,
      },
    });

    return output!;
  }
);
