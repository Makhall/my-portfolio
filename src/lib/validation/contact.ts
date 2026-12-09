import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more about the project.")
    .max(2000, "Please keep the message under 2000 characters."),
});

export const contactServerSchema = contactFormSchema.extend({
  website: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
