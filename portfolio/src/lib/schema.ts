import { z } from "zod";

const ImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const SocialLinkSchema = z.object({
  platform: z.string().min(1),
  url: z.string().url(),
  visible: z.boolean(),
  showInHero: z.boolean().optional(),
});

const ProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(250),
  image: ImageSchema,
  tech: z.array(z.string().min(1)).min(1),
  github: z.string().url(),
  demo: z.string().url().optional(),
  order: z.number().int(),
});

const EducationSchema = z.object({
  degree: z.string().min(1),
  institution: z.string().min(1),
  year: z.string().min(1),
  cgpa: z.string().optional(),
  highlights: z.array(z.string()).optional(),
});

const ExperienceSchema = z.object({
  role: z.string().min(1),
  company: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
  bullets: z.array(z.string().min(1)).min(1),
  url: z.string().url().optional(),
});

const SkillGroupSchema = z.object({
  category: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

const SectionOrderItemSchema = z.object({
  id: z.enum([
    "hero",
    "about",
    "projects",
    "education",
    "skills",
    "experience",
    "contact",
  ]),
  visible: z.boolean(),
});

export const SiteContentSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  intro: z.string().min(1),
  about: z.array(z.string().min(1)).min(1),
  photo: ImageSchema,
  resumeUrl: z.string().min(1),
  email: z.string().email(),
  bookingUrl: z.string().min(1),
  social: z.array(SocialLinkSchema),
  projects: z.array(ProjectSchema),
  education: z.array(EducationSchema),
  skills: z.array(SkillGroupSchema),
  experience: z.array(ExperienceSchema),
  sectionOrder: z.array(SectionOrderItemSchema),
});

export const SeoContentSchema = z.object({
  siteUrl: z.string().url(),
  title: z.string().min(1),
  description: z.string().min(1),
  ogImageAlt: z.string().min(1),
  jobTitle: z.string().min(1),
});

export type SiteContent = z.infer<typeof SiteContentSchema>;
export type SeoContent = z.infer<typeof SeoContentSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type SocialLink = z.infer<typeof SocialLinkSchema>;
export type SectionOrderItem = z.infer<typeof SectionOrderItemSchema>;
