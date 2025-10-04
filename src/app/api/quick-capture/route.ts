import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, title } = body;

    if (!content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }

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

    return NextResponse.json({
      success: true,
      note: {
        id: note.id,
        title: note.title,
      },
    });
  } catch (error) {
    console.error('Quick capture error:', error);
    return NextResponse.json(
      { error: 'Failed to capture content' },
      { status: 500 }
    );
  }
}