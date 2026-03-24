import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { verifyAccessToken } from '@/lib/auth.server';
import { extractTokenFromCookie } from '@/lib/auth';

export const runtime = 'nodejs';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_FILES_PER_REQUEST = 10;

interface UploadedFileMeta {
  filename: string;
  originalName: string;
  size: number;
  uploadedAt: string;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

function getUserUploadDirectory(userId: string): string {
  return path.join(process.cwd(), '.uploads', userId);
}

export async function GET(request: NextRequest) {
  try {
    const token = extractTokenFromCookie(request.headers.get('cookie') ?? undefined);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const uploadDir = getUserUploadDirectory(payload.userId);

    try {
      await fs.mkdir(uploadDir, { recursive: true });
      const files = await fs.readdir(uploadDir);

      const detailedFiles = await Promise.all(
        files.map(async (file) => {
          const fullPath = path.join(uploadDir, file);
          const stats = await fs.stat(fullPath);

          const dashIndex = file.indexOf('-');
          const originalName = dashIndex >= 0 ? file.slice(dashIndex + 1) : file;

          const meta: UploadedFileMeta = {
            filename: file,
            originalName,
            size: stats.size,
            uploadedAt: stats.mtime.toISOString(),
          };

          return meta;
        })
      );

      detailedFiles.sort((a, b) => (a.uploadedAt < b.uploadedAt ? 1 : -1));

      return NextResponse.json({ files: detailedFiles });
    } catch (error) {
      console.error('Failed to read uploaded files:', error);
      return NextResponse.json({ files: [] });
    }
  } catch (error) {
    console.error('Get uploads error:', error);
    const message =
      process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = extractTokenFromCookie(request.headers.get('cookie') ?? undefined);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const fileEntries = formData.getAll('files');

    if (!fileEntries || fileEntries.length === 0) {
      return NextResponse.json({ error: 'No files were provided' }, { status: 400 });
    }

    if (fileEntries.length > MAX_FILES_PER_REQUEST) {
      return NextResponse.json(
        { error: `You can upload up to ${MAX_FILES_PER_REQUEST} files at a time` },
        { status: 400 }
      );
    }

    const files = fileEntries.filter((entry): entry is File => entry instanceof File);

    if (files.length === 0) {
      return NextResponse.json({ error: 'Invalid file payload' }, { status: 400 });
    }

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: `File ${file.name} exceeds the 10MB size limit` },
          { status: 400 }
        );
      }
    }

    const uploadDir = getUserUploadDirectory(payload.userId);
    await fs.mkdir(uploadDir, { recursive: true });

    let uploadedCount = 0;

    for (const file of files) {
      const sanitizedOriginalName = sanitizeFilename(file.name || 'file');
      const storedFilename = `${Date.now()}-${sanitizedOriginalName}`;
      const outputPath = path.join(uploadDir, storedFilename);

      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(outputPath, buffer);
      uploadedCount += 1;
    }

    return NextResponse.json({
      message: 'Files uploaded successfully',
      count: uploadedCount,
    });
  } catch (error) {
    console.error('Upload files error:', error);
    return NextResponse.json({ error: 'Failed to upload files' }, { status: 500 });
  }
}
