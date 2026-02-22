import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { contentSchema } from '../utils/validate';

const prisma = new PrismaClient();

export async function getContent(req: Request, res: Response) {
  try {
    const { key } = req.params;
    
    if (key) {
      const content = await prisma.siteContent.findUnique({
        where: { key },
      });
      
      if (!content) {
        return res.json({ key, value: '' });
      }
      
      return res.json(content);
    }
    
    // Get all content
    const allContent = await prisma.siteContent.findMany({
      orderBy: { key: 'asc' },
    });
    
    res.json(allContent);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch content' });
  }
}

export async function updateContent(req: Request, res: Response) {
  try {
    const { key } = req.params;
    const { value } = contentSchema.parse(req.body);
    
    const content = await prisma.siteContent.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
    
    res.json(content);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update content' });
  }
}

