import { NextRequest } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { handleApiError, successResponse, ApiError, noContentResponse } from '../../../../lib/api-error';
import { z } from 'zod';

const updatePromptSchema = z.object({
  title: z.string().min(1, 'Title must not be empty').optional(),
  content: z.string().min(1, 'Content must not be empty').optional(),
  projectId: z.string().nullable().optional(),
  modelType: z.string().optional(),
  tagIds: z.array(z.string()).optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const prompt = await prisma.note.findUnique({
      where: { id },
      include: {
        project: true,
        noteTags: {
          include: {
            tag: true,
          },
        },
      },
    });

    if (!prompt) {
      throw new ApiError(404, 'Prompt not found');
    }

    return successResponse(prompt);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const validatedData = updatePromptSchema.parse(body);

    const { tagIds, ...updateData } = validatedData;

    // Get current prompt
    const currentPrompt = await prisma.note.findUnique({
      where: { id },
      include: { noteTags: true },
    });

    if (!currentPrompt) {
      throw new ApiError(404, 'Prompt not found');
    }

    const result = await prisma.$transaction(async (tx) => {
      // Update note
      const updatedNote = await tx.note.update({
        where: { id },
        data: {
          ...updateData,
          content: updateData.content ? JSON.stringify({ text: updateData.content }) : undefined,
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

      // Update tags: delete existing and create new
      if (tagIds !== undefined) {
        await tx.noteTag.deleteMany({
          where: { noteId: id },
        });

        if (tagIds.length > 0) {
          await tx.noteTag.createMany({
            data: tagIds.map(tagId => ({ noteId: id, tagId })),
          });
        }

        // Re-fetch with updated tags
        const finalNote = await tx.note.findUnique({
          where: { id },
          include: {
            project: true,
            noteTags: {
              include: {
                tag: true,
              },
            },
          },
        });

        return finalNote;
      }

      return updatedNote;
    });

    return successResponse(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const prompt = await prisma.note.findUnique({ where: { id } });
    if (!prompt) {
      throw new ApiError(404, 'Prompt not found');
    }
    
    await prisma.note.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    return handleApiError(error);
  }
}