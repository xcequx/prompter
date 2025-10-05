import { NextRequest } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { handleApiError, successResponse, ApiError, noContentResponse } from '../../../../lib/api-error';
import { z } from 'zod';

const SINGLE_USER_ID = 'single-user';

const updateProjectSchema = z.object({
  name: z.string().min(1, 'Project name must not be empty').optional(),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color').optional(),
  icon: z.string().optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await prisma.project.findUnique({
      where: { id, userId: SINGLE_USER_ID },
      include: {
        notes: {
          orderBy: {
            updatedAt: 'desc',
          },
        },
      },
    });

    if (!project) {
      throw new ApiError(404, 'Project not found');
    }

    return successResponse(project);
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
    const validatedData = updateProjectSchema.parse(body);

    const project = await prisma.project.update({
      where: { id, userId: SINGLE_USER_ID },
      data: validatedData,
      include: {
        notes: true,
      },
    });

    return successResponse(project);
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
    
    const project = await prisma.project.findUnique({
      where: { id, userId: SINGLE_USER_ID },
    });
    
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }
    
    await prisma.project.delete({
      where: { id, userId: SINGLE_USER_ID },
    });

    return noContentResponse();
  } catch (error) {
    return handleApiError(error);
  }
}