import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { feedbackSchema } from '../utils/validate';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export async function createFeedback(req: Request, res: Response) {
  try {
    const data = feedbackSchema.parse(req.body);
    const feedback = await prisma.feedback.create({
      data,
    });
    res.status(201).json(feedback);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
}

export async function getFeedback(req: AuthRequest, res: Response) {
  try {
    const feedback = await prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
}

export async function getFeedbackById(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const feedback = await prisma.feedback.findUnique({
      where: { id },
    });
    
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
}

export async function markFeedbackRead(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const feedback = await prisma.feedback.update({
      where: { id },
      data: { isRead: true },
    });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark feedback as read' });
  }
}

export async function deleteFeedback(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    await prisma.feedback.delete({
      where: { id },
    });
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
}
