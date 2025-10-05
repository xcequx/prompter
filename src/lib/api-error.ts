import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { Prisma } from '../generated/prisma';

/**
 * Standard API error response format
 */
export interface ApiErrorResponse {
  error: string;
  message: string;
  details?: unknown;
  statusCode: number;
}

/**
 * Custom API Error class for consistent error handling
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Centralized error handler for API routes
 * Converts various error types into consistent API responses
 */
export function handleApiError(error: unknown): NextResponse<ApiErrorResponse> {
  // Log error for debugging (in development)
  if (process.env.NODE_ENV === 'development') {
    console.error('API Error:', error);
  }

  // Zod validation errors
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: 'Validation Error',
        message: 'Invalid request data',
        details: error.issues,
        statusCode: 400,
      },
      { status: 400 }
    );
  }

  // Prisma errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return NextResponse.json(
          {
            error: 'Conflict',
            message: 'A record with this value already exists',
            details: error.meta,
            statusCode: 409,
          },
          { status: 409 }
        );
      case 'P2025':
        return NextResponse.json(
          {
            error: 'Not Found',
            message: 'The requested resource was not found',
            details: error.meta,
            statusCode: 404,
          },
          { status: 404 }
        );
      case 'P2003':
        return NextResponse.json(
          {
            error: 'Foreign Key Constraint',
            message: 'Referenced record does not exist',
            details: error.meta,
            statusCode: 400,
          },
          { status: 400 }
        );
      default:
        return NextResponse.json(
          {
            error: 'Database Error',
            message: 'A database error occurred',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined,
            statusCode: 500,
          },
          { status: 500 }
        );
    }
  }

  // Custom API errors
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        error: 'API Error',
        message: error.message,
        details: error.details,
        statusCode: error.statusCode,
      },
      { status: error.statusCode }
    );
  }

  // Generic errors
  if (error instanceof Error) {
    return NextResponse.json(
      {
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' 
          ? error.message 
          : 'An unexpected error occurred',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
        statusCode: 500,
      },
      { status: 500 }
    );
  }

  // Unknown errors
  return NextResponse.json(
    {
      error: 'Unknown Error',
      message: 'An unexpected error occurred',
      statusCode: 500,
    },
    { status: 500 }
  );
}

/**
 * Async error wrapper for API route handlers
 * Automatically catches and handles errors
 */
export function withErrorHandling<T extends (...args: never[]) => Promise<NextResponse>>(
  handler: T
): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await handler(...args);
    } catch (error) {
      return handleApiError(error);
    }
  }) as T;
}

/**
 * Success response helper
 */
export function successResponse<T>(data: T, status: number = 200): NextResponse<T> {
  return NextResponse.json(data, { status });
}

/**
 * Created response helper
 */
export function createdResponse<T>(data: T): NextResponse<T> {
  return NextResponse.json(data, { status: 201 });
}

/**
 * No content response helper
 */
export function noContentResponse(): NextResponse {
  return new NextResponse(null, { status: 204 });
}