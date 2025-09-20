'use server';

/**
 * @fileOverview AI Job Searcher flow.
 *
 * This file defines a Genkit flow that takes a job title
 * and returns a list of relevant job openings.
 *
 * - searchJobs - The main function to trigger the job search.
 * - JobSearcherInput - The input type for the searchJobs function.
 * - JobSearcherOutput - The return type for the searchJobs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobSchema = z.object({
    title: z.string().describe('The job title.'),
    company: z.string().describe('The name of the company.'),
    location: z.string().describe('The location of the job (e.g., "San Francisco, CA").'),
    url: z.string().url().describe('The URL to the job posting.'),
    description: z.string().describe('A brief description of the job.')
});

const JobSearcherInputSchema = z.object({
  jobTitle: z
    .string()
    .describe('The desired job title or keywords.'),
});
export type JobSearcherInput = z.infer<typeof JobSearcherInputSchema>;

const JobSearcherOutputSchema = z.object({
  jobs: z
    .array(JobSchema)
    .describe('A list of 5-10 relevant job openings.'),
});
export type JobSearcherOutput = z.infer<typeof JobSearcherOutputSchema>;

export async function searchJobs(
  input: JobSearcherInput
): Promise<JobSearcherOutput> {
  return jobSearcherFlow(input);
}

const jobSearcherFlow = ai.defineFlow(
  {
    name: 'jobSearcherFlow',
    inputSchema: JobSearcherInputSchema,
    outputSchema: JobSearcherOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: `You are an expert job search assistant. Your primary task is to find a list of highly relevant, real job openings from any platform based on the user's desired job title.

User's Desired Job Title: "${input.jobTitle}"

1.  **Find Relevant Jobs**: Search for 5-10 real, currently available job openings that are directly related to the user's provided job title. While some variety is good (e.g., different companies or locations), the roles themselves should be a strong match.
2.  **Provide Details**: For each job, provide the job title, company name, location, a valid URL to the job posting, and a brief description.
3.  **Accuracy is Key**: IMPORTANT: The url MUST be a real, working, publicly accessible job posting URL from a reputable source. Do not invent jobs or URLs. If you cannot find any real jobs that are a good match, you MUST return an empty array for the 'jobs' field.`,
      output: {
        schema: JobSearcherOutputSchema,
      },
    });

    return output!;
  }
);
