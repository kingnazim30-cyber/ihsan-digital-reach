import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const signupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.preprocess(
    (val) => {
      // Convert empty string, null, or undefined to undefined
      if (!val || val === '' || (typeof val === 'string' && val.trim() === '')) {
        return undefined;
      }
      return val;
    },
    z.enum(['ADMIN', 'CLIENT']).optional()
  ),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const programSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  imageUrl: z.string().optional(),
  isActive: z.boolean().optional(),
});

export const gallerySchema = z.object({
  caption: z.string().optional(),
});

export const admissionSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone is required'),
  program: z.string().min(1, 'Program is required'),
  message: z.string().optional(),
});

export const admissionsEditorSchema = z.object({
  headline: z.string().min(1, 'Headline is required'),
  details: z.string().min(1, 'Details are required'),
  whatsappNumber: z.string().optional(),
  whatsappMessageTemplate: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().optional(),
  message: z.string().min(1, 'Message is required'),
});

export const feedbackSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().optional(),
  message: z.string().min(1, 'Message is required'),
});

export const staffSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  roleTitle: z.string().min(1, 'Role title is required'),
  shortBio: z.string().optional(),
  fullBio: z.string().optional(),
  whatsapp: z.string().optional(),
  photoUrl: z.string().optional(),
  sortOrder: z.preprocess(
    (val) => {
      // Convert string to number for FormData
      if (typeof val === 'string') {
        const parsed = parseInt(val, 10);
        return isNaN(parsed) ? 0 : parsed;
      }
      return typeof val === 'number' ? val : 0;
    },
    z.number().int().default(0)
  ),
  isActive: z.preprocess(
    (val) => {
      // Convert string to boolean for FormData
      if (typeof val === 'string') {
        return val === 'true' || val === '1';
      }
      return typeof val === 'boolean' ? val : true;
    },
    z.boolean().default(true)
  ),
});

export const contentSchema = z.object({
  value: z.string().min(1, 'Value is required'),
});

