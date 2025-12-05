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
