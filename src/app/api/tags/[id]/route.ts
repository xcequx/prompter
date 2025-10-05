import { NextRequest } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { handleApiError, successResponse, ApiError, noContentResponse } from '../../../../lib/api-error';
import { z } from 'zod';

const updateTagSchema = z.object({
  name: z.string().min(1, 'Tag name must not be empty').max(50, 'Tag name too long').optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color').optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const tag = await prisma.tag.findUnique({
      where: { id },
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

    if (!tag) {
      throw new ApiError(404, 'Tag not found');
    }

    return successResponse(tag);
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
    const validatedData = updateTagSchema.parse(body);

    const tag = await prisma.tag.update({
      where: { id },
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

    return successResponse(tag);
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
    
    const tag = await prisma.tag.findUnique({ where: { id } });
    if (!tag) {
      throw new ApiError(404, 'Tag not found');
    }
    
    await prisma.tag.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    return handleApiError(error);
  }
}