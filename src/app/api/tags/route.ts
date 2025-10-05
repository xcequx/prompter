import { NextRequest } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { handleApiError, successResponse, createdResponse } from '../../../lib/api-error';
import { z } from 'zod';

const createTagSchema = z.object({
  name: z.string().min(1, 'Tag name is required').max(50, 'Tag name too long'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color').optional(),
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
      orderBy: {
        name: 'asc',
      },
    });
    return successResponse(tags);
  } catch (error) {
    return handleApiError(error);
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

    return createdResponse(tag);
  } catch (error) {
    return handleApiError(error);
  }
}