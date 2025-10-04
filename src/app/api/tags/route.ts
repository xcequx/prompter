import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';
import { z } from 'zod';

const prisma = new PrismaClient();

const createTagSchema = z.object({
  name: z.string().min(1),
  color: z.string().optional(),
});

export async function GET() {
  try {
    const tags = await prisma.tag.findMany({
      include: {
        noteTags: {
          include: {
            note: true,
          },
        },
        templateTags: {
          include: {
            template: true,
          },
        },
      },
    });
    return NextResponse.json(tags);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch tags' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createTagSchema.parse(body);

    const tag = await prisma.tag.create({
      data: validatedData,
      include: {
        noteTags: {
          include: {
            note: true,
          },
        },
        templateTags: {
          include: {
            template: true,
          },
        },
      },
    });

    return NextResponse.json(tag, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    if (error instanceof Error && 'code' in error && error.code === 'P2002') {
      return NextResponse.json({ error: 'Tag name already exists' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Failed to create tag' }, { status: 500 });
  }
}