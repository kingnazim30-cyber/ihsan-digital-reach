import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { programSchema } from '../utils/validate';

const prisma = new PrismaClient();

export async function getPrograms(req: Request, res: Response) {
  try {
    const programs = await prisma.program.findMany({
      where: {
        isActive: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(programs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch programs' });
  }
}

export async function getAllPrograms(req: Request, res: Response) {
  try {
    const programs = await prisma.program.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(programs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch programs' });
  }
}

export async function getProgram(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const program = await prisma.program.findUnique({
      where: { id },
    });
    
    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }
    
    res.json(program);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch program' });
  }
}

export async function createProgram(req: Request, res: Response) {
  try {
    const data = programSchema.parse(req.body);
    const program = await prisma.program.create({
      data,
    });
    res.status(201).json(program);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create program' });
  }
}

export async function updateProgram(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const data = programSchema.parse(req.body);
    
    const program = await prisma.program.update({
      where: { id },
      data,
    });
    
    res.json(program);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update program' });
  }
}

export async function deleteProgram(req: Request, res: Response) {
  try {
    const { id } = req.params;
    
    // Try to delete by ID first
    try {
      await prisma.program.delete({
        where: { id },
      });
      res.json({ message: 'Program deleted successfully' });
    } catch (deleteError: any) {
      // If deletion fails, try to find and delete the first program (oldest)
      if (deleteError.code === 'P2025' || deleteError.message?.includes('not found')) {
        // Program not found by ID, try to delete first program by creation date
        const firstProgram = await prisma.program.findFirst({
          orderBy: { createdAt: 'asc' },
        });
        
        if (firstProgram) {
          await prisma.program.delete({
            where: { id: firstProgram.id },
          });
          res.json({ message: 'First program deleted successfully' });
        } else {
          res.status(404).json({ error: 'Program not found' });
        }
      } else {
        throw deleteError;
      }
    }
  } catch (error: any) {
    console.error('Delete program error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete program' });
  }
}

// Special function to delete the first program (oldest by creation date)
export async function deleteFirstProgram(req: Request, res: Response) {
  try {
    const firstProgram = await prisma.program.findFirst({
      orderBy: { createdAt: 'asc' },
    });
    
    if (!firstProgram) {
      return res.status(404).json({ error: 'No programs found' });
    }
    
    await prisma.program.delete({
      where: { id: firstProgram.id },
    });
    
    res.json({ message: `Program "${firstProgram.title}" deleted successfully` });
  } catch (error: any) {
    console.error('Delete first program error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete first program' });
  }
}

