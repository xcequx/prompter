import { NextRequest } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { handleApiError, successResponse, createdResponse } from '../../../lib/api-error';
import { z } from 'zod';

const createPromptSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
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
      orderBy: {
        updatedAt: 'desc',
      },
    });
    return successResponse(prompts);
  } catch (error) {
    return handleApiError(error);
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
        type: 'NOTE',
        isFavorite: false,
        isArchived: false,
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

    return createdResponse(prompt);
  } catch (error) {
    return handleApiError(error);
  }
}