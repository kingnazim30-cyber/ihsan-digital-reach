import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { contactSchema, feedbackSchema } from '../utils/validate';

const prisma = new PrismaClient();

export async function createContact(req: Request, res: Response) {
  try {
    const data = contactSchema.parse(req.body);
    
    // Create feedback entry (contact_messages table was replaced with feedback)
    const feedback = await prisma.feedback.create({
      data: feedbackSchema.parse(req.body),
    });
    
    res.status(201).json(feedback);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create contact message' });
  }
}

export async function getContacts(req: Request, res: Response) {
  try {
    // Return feedback entries (legacy endpoint for backward compatibility)
    const contacts = await prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contact messages' });
  }
}

