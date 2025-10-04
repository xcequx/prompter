import { PrismaClient } from './src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Get or create user
  let user = await prisma.user.findUnique({
    where: { id: 'single-user' },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        id: 'single-user',
        email: 'user@cognito.app',
        name: 'Cognito User',
      },
    });
  }

  console.log('Created user:', user.email);

  // Create a sample project
  const project = await prisma.project.create({
    data: {
      name: 'Sample Project',
      description: 'A sample project for testing',
      userId: user.id,
      color: '#3B82F6',
    },
  });

  console.log('Created project:', project.name);

  // Create sample notes
  const note1 = await prisma.note.create({
    data: {
      title: 'Welcome to Cognito v2.0',
      content: JSON.stringify({
        text: 'This is your first note in Cognito v2.0! Try using Ctrl+B to capture text from anywhere.'
      }),
      projectId: project.id,
      type: 'NOTE',
    },
  });

  const note2 = await prisma.note.create({
    data: {
      title: 'Quick Capture Example',
      content: JSON.stringify({
        text: 'This note was created using Quick Capture. Press Ctrl+B anywhere to save selected text!'
      }),
      type: 'NOTE',
      isFavorite: true,
    },
  });

  console.log('Created notes:', note1.title, note2.title);

  // Create sample tags
  const tag1 = await prisma.tag.create({
    data: {
      name: 'Important',
      color: '#EF4444',
    },
  });

  const tag2 = await prisma.tag.create({
    data: {
      name: 'AI',
      color: '#3B82F6',
    },
  });

  console.log('Created tags:', tag1.name, tag2.name);

  // Create a sample prompt template
  const template = await prisma.promptTemplate.create({
    data: {
      name: 'Summarize Text',
      description: 'Summarize the given text in a concise manner',
      content: 'Please summarize the following text:\n\n{{text}}\n\nProvide a concise summary in 2-3 sentences.',
    },
  });

  console.log('Created template:', template.name);

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });