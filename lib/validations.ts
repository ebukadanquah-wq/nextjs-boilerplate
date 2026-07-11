import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is too short").max(80),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is too short").max(80),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2).max(120),
  message: z.string().min(10, "Message is too short").max(2000),
});

export const profileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  phone: z.string().max(30).optional().or(z.literal("")),
  dateOfBirth: z.string().optional().or(z.literal("")),
  nationality: z.string().max(60).optional().or(z.literal("")),
  gender: z.string().max(30).optional().or(z.literal("")),
  address: z.string().max(200).optional().or(z.literal("")),
  city: z.string().max(80).optional().or(z.literal("")),
  country: z.string().max(80).optional().or(z.literal("")),
  bio: z.string().max(1000).optional().or(z.literal("")),
  educationLevel: z.string().max(80).optional().or(z.literal("")),
  gpa: z.string().max(20).optional().or(z.literal("")),
  intendedIntake: z.string().max(40).optional().or(z.literal("")),
});

export const universitySchema = z.object({
  name: z.string().min(2).max(160),
  countryId: z.string().optional().or(z.literal("")),
  city: z.string().max(80).optional().or(z.literal("")),
  logo: z.string().url().optional().or(z.literal("")),
  description: z.string().max(4000).optional().or(z.literal("")),
  programs: z.array(z.string()).default([]),
  tuition: z.coerce.number().int().nonnegative().optional(),
  currency: z.string().max(8).default("USD"),
  deadline: z.string().optional().or(z.literal("")),
  scholarshipsAvailable: z.boolean().default(false),
  requirements: z.array(z.string()).default([]),
  website: z.string().url().optional().or(z.literal("")),
  ranking: z.coerce.number().int().optional(),
  featured: z.boolean().default(false),
});

export const applicationSchema = z.object({
  universityId: z.string().min(1, "Select a university"),
  program: z.string().max(120).optional().or(z.literal("")),
  intake: z.string().max(40).optional().or(z.literal("")),
  notes: z.string().max(2000).optional().or(z.literal("")),
});

export const documentSchema = z.object({
  type: z.enum([
    "PASSPORT",
    "WAEC_NECO",
    "TRANSCRIPT",
    "DEGREE",
    "CV",
    "RECOMMENDATION_LETTER",
    "PERSONAL_STATEMENT",
    "ENGLISH_TEST",
    "BIRTH_CERTIFICATE",
    "OTHER",
  ]),
  url: z.string().url("A valid file URL is required"),
  publicId: z.string().optional(),
  fileName: z.string().optional(),
  applicationId: z.string().optional(),
});

export const chatSchema = z.object({
  message: z.string().min(1).max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      }),
    )
    .max(20)
    .optional(),
});
