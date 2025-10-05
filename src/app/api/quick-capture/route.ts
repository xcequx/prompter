import { NextRequest } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { handleApiError, createdResponse } from '../../../lib/api-error';
import { z } from 'zod';

const quickCaptureSchema = z.object({
  content: z.string().min(1, 'Content is required'),
  title: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, title } = quickCaptureSchema.parse(body);

    // Create a new note in the "Inbox" (no project assigned)
    const note = await prisma.note.create({
      data: {
        title: title || `Quick Capture - ${new Date().toLocaleString()}`,
        content: JSON.stringify({ text: content }),
        type: 'NOTE',
        isFavorite: false,
        isArchived: false,
      },
    });

    return createdResponse({
      success: true,
      note: {
        id: note.id,
        title: note.title,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}