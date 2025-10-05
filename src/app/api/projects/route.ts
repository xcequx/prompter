import { NextRequest } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { handleApiError, successResponse, createdResponse } from '../../../lib/api-error';
import { z } from 'zod';

const SINGLE_USER_ID = 'single-user';

const createProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color').optional(),
  icon: z.string().optional(),
});

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: SINGLE_USER_ID },
      include: {
        notes: {
          orderBy: {
            updatedAt: 'desc',
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
    return successResponse(projects);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = createProjectSchema.parse(body);

    const project = await prisma.project.create({
      data: {
        ...validatedData,
        userId: SINGLE_USER_ID,
      },
      include: {
        notes: true,
      },
    });

    return createdResponse(project);
  } catch (error) {
    return handleApiError(error);
  }
}