import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { staffSchema } from '../utils/validate';
import { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export async function getStaff(req: Request, res: Response) {
  try {
    const staff = await prisma.staff.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        sortOrder: 'asc',
      },
    });
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
}

export async function getAllStaff(req: AuthRequest, res: Response) {
  try {
    const staff = await prisma.staff.findMany({
      orderBy: {
        sortOrder: 'asc',
      },
    });
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
}

export async function getStaffById(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const staff = await prisma.staff.findUnique({
      where: { id },
    });
    
    if (!staff) {
      return res.status(404).json({ error: 'Staff member not found' });
    }
    
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch staff member' });
  }
}

export async function createStaff(req: AuthRequest, res: Response) {
  try {
    // Parse FormData values - convert strings to proper types
    const body = { ...req.body };
    if (typeof body.sortOrder === 'string') {
      body.sortOrder = parseInt(body.sortOrder, 10) || 0;
    }
    if (typeof body.isActive === 'string') {
      body.isActive = body.isActive === 'true' || body.isActive === '1';
    }
    
    const data = staffSchema.parse(body);
    const staff = await prisma.staff.create({
      data,
    });
    res.status(201).json(staff);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ 
        error: 'Validation error',
        details: error.errors 
      });
    }
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create staff member' });
  }
}

export async function updateStaff(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    
    // Parse FormData values - convert strings to proper types
    const body = { ...req.body };
    if (typeof body.sortOrder === 'string') {
      body.sortOrder = parseInt(body.sortOrder, 10) || 0;
    }
    if (typeof body.isActive === 'string') {
      body.isActive = body.isActive === 'true' || body.isActive === '1';
    }
    
    const data = staffSchema.parse(body);
    
    const staff = await prisma.staff.findUnique({
      where: { id },
    });
    
    if (!staff) {
      return res.status(404).json({ error: 'Staff member not found' });
    }
    
    const updatedStaff = await prisma.staff.update({
      where: { id },
      data,
    });
    
    res.json(updatedStaff);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ 
        error: 'Validation error',
        details: error.errors 
      });
    }
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update staff member' });
  }
}

export async function deleteStaff(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    
    const staff = await prisma.staff.findUnique({
      where: { id },
    });
    
    if (!staff) {
      return res.status(404).json({ error: 'Staff member not found' });
    }
    
    await prisma.staff.delete({
      where: { id },
    });
    
    res.json({ message: 'Staff member deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete staff member' });
  }
}
