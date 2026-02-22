import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { gallerySchema } from '../utils/validate';

const prisma = new PrismaClient();

export async function getGallery(req: Request, res: Response) {
  try {
    const gallery = await prisma.galleryItem.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
}

export async function createGalleryItem(req: Request, res: Response) {
  try {
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ error: 'Image file is required' });
    }
    
    const imageUrl = `/uploads/${file.filename}`;
    const caption = req.body.caption || null;
    
    const galleryItem = await prisma.galleryItem.create({
      data: {
        imageUrl,
        caption,
      },
    });
    
    res.status(201).json(galleryItem);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create gallery item' });
  }
}

export async function deleteGalleryItem(req: Request, res: Response) {
  try {
    const { id } = req.params;
    
    const item = await prisma.galleryItem.findUnique({
      where: { id },
    });
    
    if (!item) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    
    // TODO: Delete file from filesystem if needed
    
    await prisma.galleryItem.delete({
      where: { id },
    });
    
    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete gallery item' });
  }
}

