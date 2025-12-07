import { defineCollection, z } from 'astro:content';

// Classes collection
const classesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    excerpt: z.string(),
    image: z.string(),
    schedule: z.array(
      z.object({
        day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
        time: z.string(),
        duration: z.string(),
        trainer: z.string().optional(),
      })
    ),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced', 'All Levels']),
    maxParticipants: z.number().optional(),
    price: z.string().optional(),
  }),
});

// Trainers collection
const trainersCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    image: z.string(),
    specialties: z.array(z.string()),
    certifications: z.array(
      z.object({
        name: z.string(),
        organization: z.string(),
        year: z.number(),
      })
    ).optional(),
    contact: z.object({
      email: z.string().email().optional(),
      phone: z.string().optional(),
      instagram: z.string().optional(),
    }).optional(),
  }),
});

// Announcements collection
const announcementsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    content: z.string(),
    date: z.date(),
    featured: z.boolean().default(false),
    expires: z.date().optional(),
  }),
});

// Pricing collection
const pricingCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    price: z.string(),
    description: z.string(),
    features: z.array(z.string()),
    popular: z.boolean().default(false),
  }),
});

// Pages collection
const pagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = {
  'classes': classesCollection,
  'trainers': trainersCollection,
  'announcements': announcementsCollection,
  'pricing': pricingCollection,
  'pages': pagesCollection,
};