'use server';

/**
 * @fileOverview AI-Powered Resume Refiner Tool.
 *
 * - refineResume - A function that refines a resume using AI.
 * - RefineResumeInput - The input type for the refineResume function.
 * - RefineResumeOutput - The return type for the refineResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineResumeInputSchema = z.object({
  rawResume: z
    .string()
    .describe('The raw, unrefined resume text to be improved.'),
  jobDescription: z
    .string()
    .optional()
    .describe('Optional job description for targeted refinement.'),
});
export type RefineResumeInput = z.infer<typeof RefineResumeInputSchema>;

const RefineResumeOutputSchema = z.object({
  refinedResume: z
    .string()
    .describe('The AI-refined resume text, optimized for appeal and relevance.'),
});
export type RefineResumeOutput = z.infer<typeof RefineResumeOutputSchema>;

export async function refineResume(input: RefineResumeInput): Promise<RefineResumeOutput> {
  return refineResumeFlow(input);
}

const refineResumePrompt = ai.definePrompt({
  name: 'refineResumePrompt',
  input: {schema: RefineResumeInputSchema},
  output: {schema: RefineResumeOutputSchema},
  prompt: `You are an expert resume writer and recruiter, skilled at optimizing resumes for specific job applications.

  Please refine the provided resume to maximize its appeal and highlight the most relevant skills and experiences.

  Consider the following:
  - Grammar, syntax, and overall readability.
  - The order and emphasis of different sections.
  - The use of action verbs and quantifiable achievements.
  - If jobDescription is available, make sure to tailor the resume based on the job description provided, please make sure that the resume is optimized and tailored based on the job description and extract keywords from it to highlight and present

  Here is the raw resume:
  {{rawResume}}

  Here is the job description (if available):
  {{#if jobDescription}}
  {{jobDescription}}
  {{else}}
  No job description provided.
  {{/if}}

  Please provide the refined resume text.
  `,
});

const refineResumeFlow = ai.defineFlow(
  {
    name: 'refineResumeFlow',
    inputSchema: RefineResumeInputSchema,
    outputSchema: RefineResumeOutputSchema,
  },
  async input => {
    const {output} = await refineResumePrompt(input);
    return output!;
  }
);
