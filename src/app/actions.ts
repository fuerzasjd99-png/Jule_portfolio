"use server";

import { refineResume } from "@/ai/ai-resume-refiner";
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

const resumeRefinerSchema = z.object({
  rawResume: z.string(),
});

export async function refineResumeAction(values: z.infer<typeof resumeRefinerSchema>) {
  try {
    const { rawResume } = resumeRefinerSchema.parse(values);
    const result = await refineResume({ rawResume });
    return { success: true, refinedResume: result.refinedResume };
  } catch (error: any) {
    console.error("Error refining resume:", error);
    return { success: false, error: error.message || 'An unexpected error occurred.' };
  }
}
