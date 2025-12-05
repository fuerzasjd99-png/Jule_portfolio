"use server";

import * as z from "zod";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  try {
    const parsedData = contactFormSchema.parse(values);
    // In a real application, you would send an email, save to a database, etc.
    // For this example, we'll just log it to the console.
    console.log("New contact form submission:", parsedData);
    
    // Simulate a short delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { success: false };
  }
}

export async function refineResume(rawResume: string): Promise<{ success: boolean; refinedResume?: string; error?: string }> {
  if (!rawResume || rawResume.trim().length < 50) {
    return { success: false, error: "Please provide a resume with at least 50 characters." };
  }

  try {
    // In a real app, you would call the GenAI flow here.
    // e.g., import { refineResumeWithAI } from '@/ai/flows';
    // const refinedResume = await refineResumeWithAI(rawResume);

    // For demonstration, we'll simulate the AI call and return a modified version.
    await new Promise(resolve => setTimeout(resolve, 2000));

    const refinedResume = `/* AI-REFINED VERSION */
---
${rawResume.replace(/\bI\s/g, "Successfully ").replace(/\bI've\b/g, "Demonstrated experience in").replace(/-\s/g, "• ")}
---
This resume has been automatically enhanced by an AI assistant to highlight key skills and experiences for maximum impact with recruiters.
`;

    return { success: true, refinedResume };
  } catch (error) {
    console.error("Error refining resume:", error);
    return { success: false, error: "An unexpected error occurred while refining your resume." };
  }
}
