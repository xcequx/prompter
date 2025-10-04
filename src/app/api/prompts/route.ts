import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';
import { z } from 'zod';

const prisma = new PrismaClient();

const createPromptSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  projectId: z.string().optional(),
  modelType: z.string().optional(),
  tagIds: z.array(z.string()).optional(),
});

export async function GET() {
  try {
    const prompts = await prisma.note.findMany({
      include: {
        project: true,
        noteTags: {
          include: {
            tag: true,
          },
        },
      },
    });
    return NextResponse.json(prompts);
  } catch (error) {
    console.error('Error fetching prompts:', error);
    return NextResponse.json({
      error: 'Failed to fetch prompts',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createPromptSchema.parse(body);

    const { tagIds, ...promptData } = validatedData;

    const prompt = await prisma.note.create({
      data: {
        ...promptData,
        content: JSON.stringify({ text: promptData.content }),
        noteTags: tagIds ? {
          create: tagIds.map(tagId => ({ tagId })),
        } : undefined,
      },
      include: {
        project: true,
        noteTags: {
          include: {
            tag: true,
          },
        },
      },
    });

    return NextResponse.json(prompt, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create prompt' }, { status: 500 });
  }
}