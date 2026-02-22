/**
 * Script to delete the first program (oldest by creation date)
 * Run with: node scripts/delete-first-program.js
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function deleteFirstProgram() {
  try {
    console.log('Finding first program...');
    
    // Find the first program (oldest by creation date)
    const firstProgram = await prisma.program.findFirst({
      orderBy: { createdAt: 'asc' },
    });
    
    if (!firstProgram) {
      console.log('No programs found in database.');
      return;
    }
    
    console.log(`Found program: "${firstProgram.title}" (ID: ${firstProgram.id})`);
    console.log(`Created at: ${firstProgram.createdAt}`);
    
    // Delete the program
    await prisma.program.delete({
      where: { id: firstProgram.id },
    });
    
    console.log(`\n✅ Successfully deleted program: "${firstProgram.title}"`);
  } catch (error) {
    console.error('❌ Error deleting first program:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

deleteFirstProgram();
