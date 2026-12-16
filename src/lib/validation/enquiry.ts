import { z } from "zod";

const clean = (max: number) => z.string().trim().min(1).max(max).refine((value) => !/[<>]/.test(value), "Please remove angle brackets.");

export const enquirySchema = z.object({
  name: clean(100),
  company: clean(140),
  email: z.email().max(254),
  phone: z.string().trim().max(30).regex(/^[+()\d\s.-]*$/, "Enter a valid phone number.").optional().or(z.literal("")),
  country: clean(80),
  interest: z.enum(["general", "exhibition", "service", "organiser", "trade-promotion"]),
  message: clean(3000).min(20, "Please include at least 20 characters."),
  source: z.string().trim().max(180).default("/enquiry"),
  privacyAccepted: z.literal(true),
  website: z.string().max(0, "Spam detected.").optional().default(""),
  utm: z.object({ source: z.string().max(80).optional(), medium: z.string().max(80).optional(), campaign: z.string().max(120).optional() }).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
