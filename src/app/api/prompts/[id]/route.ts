import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';
import { z } from 'zod';

const prisma = new PrismaClient();

const updatePromptSchema = z.object({
  title: z.string().min(1).optional(),
  content: z.string().min(1).optional(),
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
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 });
    }

    return NextResponse.json(prompt);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch prompt' }, { status: 500 });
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
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 });
    }

    // Check if content changed for versioning
    const contentChanged = updateData.content && updateData.content !== currentPrompt.content;

    const result = await prisma.$transaction(async (tx) => {
      // Note: Versioning removed for Note model (only for PromptTemplate)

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

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to update prompt' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.note.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Prompt deleted' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete prompt' }, { status: 500 });
  }
}