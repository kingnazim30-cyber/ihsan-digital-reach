import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { admissionsEditorSchema } from '../utils/validate';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

// Get admissions editor content (single row)
export async function getAdmissions(req: Request, res: Response) {
  try {
    let admissions = await prisma.admission.findFirst();
    
    // Create default if none exists
    if (!admissions) {
      admissions = await prisma.admission.create({
        data: {
          headline: 'Admissions Open All Year',
          details: 'We welcome students throughout the year. Contact us for more information.',
          whatsappNumber: '',
          whatsappMessageTemplate: 'Assalamu alaikum, I would like to ask about admission.',
        },
      });
    }
    
    res.json(admissions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch admissions information' });
  }
}

// Update admissions editor content (admin only)
export async function updateAdmissions(req: AuthRequest, res: Response) {
  try {
    const data = admissionsEditorSchema.parse(req.body);
    
    let admissions = await prisma.admission.findFirst();
    
    if (!admissions) {
      admissions = await prisma.admission.create({
        data,
      });
    } else {
      admissions = await prisma.admission.update({
        where: { id: admissions.id },
        data,
      });
    }
    
    res.json(admissions);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update admissions information' });
  }
}
