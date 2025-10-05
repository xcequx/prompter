import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create the default single user
  const user = await prisma.user.upsert({
    where: { id: 'single-user' },
    update: {},
    create: {
      id: 'single-user',
      email: 'user@prompter.local',
      name: 'Default User',
    },
  });

  console.log('✅ Created default user:', user);

  // Create some sample projects
  const project1 = await prisma.project.upsert({
    where: { id: 'sample-project-1' },
    update: {},
    create: {
      id: 'sample-project-1',
      name: 'Getting Started',
      description: 'Sample project to help you get started with Prompter',
      userId: user.id,
      color: '#3B82F6',
      icon: '🚀',
    },
  });

  console.log('✅ Created sample project:', project1);

  // Create some sample tags
  const tag1 = await prisma.tag.upsert({
    where: { name: 'AI Assistant' },
    update: {},
    create: {
      name: 'AI Assistant',
      color: '#10B981',
    },
  });


  const tag3 = await prisma.tag.upsert({
    where: { name: 'Writing' },
    update: {},
    create: {
      name: 'Writing',
      color: '#F59E0B',
    },
  });

  console.log('✅ Created sample tags');

  // Create a sample note/prompt
  const note1 = await prisma.note.upsert({
    where: { id: 'sample-note-1' },
    update: {},
    create: {
      id: 'sample-note-1',
      title: 'Welcome to Prompter',
      content: JSON.stringify({
        text: 'This is your first prompt! You can edit this or create new ones. Prompter helps you organize and manage your AI prompts efficiently.',
      }),
      projectId: project1.id,
      type: 'NOTE',
      isFavorite: true,
      isArchived: false,
    },
  });

  // Link tags to the note
  await prisma.noteTag.create({
    data: { noteId: note1.id, tagId: tag1.id },
  }).catch(() => {}); // Ignore if already exists
  
  await prisma.noteTag.create({
    data: { noteId: note1.id, tagId: tag3.id },
  }).catch(() => {}); // Ignore if already exists

  console.log('✅ Created sample note with tags');

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });