import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Define the blog collection
const blogs = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/blogs' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.string(),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// Define the event collection
const events = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/events' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.string(),
    location: z.string(),
    featured: z.boolean().optional(),
    venue_parking: z.string().optional(),
    register: z.string().optional(),
    description: z.string().optional(),
    heroImage: image().optional(),
    heroImageAlt: z.string().optional(),
  }),
});

// Define the talks collection
const talks = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    startTime: z.iso.datetime({ offset: true }).optional(),
    endTime: z.iso.datetime({ offset: true }).optional(),
    timeSlot: z.string().optional(),
    timeSlotStart: z.string().optional(),
    room: z.string().optional(),
    speakers: z.array(z.string()).optional(),
    abstract: z.string().optional(),
    eventSlug: z.string().optional(),
    track: z.string().optional(),
    featured: z.boolean().optional(),
  }),
});

// Define the speakers collection
const speakers = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/speakers' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    title: z.string().optional(),
    company: z.string().optional(),
    pronouns: z.string().optional(),
    location: z.string().optional(),
    socialLinks: z.array(z.string()).optional(),
    featured: z.array(z.string()).optional(),
    photo: image().optional(),
    photoAlt: z.string().optional(),
  }),
});

// Define the sponsors collection
const sponsors = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/sponsors' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    logo: image().optional(),
    logoAlt: z.string().optional(),
    website: z.string().url().optional(),
    years: z.array(z.string()),
    rank: z.number().optional(),
    tiers: z.record(z.string(), z.string()).optional(), // Map of year slug -> tier string
  }),
});

// Define the rooms collection
const rooms = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/rooms' }),
  schema: z.object({
    name: z.string(),
    briefLocation: z.string().optional(),
    mapLink: z.string().optional(),
  }),
});

// Define the CFP collection
const cfp = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/cfp' }),
  schema: z.object({
    title: z.string(),
    closeDate: z.string(),
    link: z.string().url(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: ['**/*.md'], base: './src/content/about' }),
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = {
  blogs,
  events,
  talks,
  speakers,
  sponsors,
  rooms,
  cfp,
  about,
};