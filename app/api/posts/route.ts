import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const country = searchParams.get('country');
    const sortBy = searchParams.get('sortBy') || 'date';
    const q = searchParams.get('q')?.trim() || '';
    const idsParam = searchParams.get('ids');
    
    let where: any = {};
    if (country && country !== 'all') where.country = country;
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' as const } },
        { content: { contains: q, mode: 'insensitive' as const } },
      ];
    }

    if (idsParam) {
      const ids = idsParam.split(',').map((s) => s.trim()).filter(Boolean);
      if (ids.length === 0) {
        return NextResponse.json([]);
      }
      const posts = await prisma.post.findMany({
        where: { id: { in: ids } },
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            }
          }
        }
      });
      return NextResponse.json(posts);
    }
    const orderBy = sortBy === 'date' 
      ? { visitedDate: 'desc' as const }
      : { createdAt: 'desc' as const };
    
    const posts = await prisma.post.findMany({
      where,
      orderBy,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          }
        }
      }
    });
    
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    
    const body = await request.json();
    const { title, content, country, visitedDate, images } = body;
    
    if (!title || !content) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        country,
        visitedDate: new Date(visitedDate),
        images: images || [],
        authorId: session.user.id,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          }
        }
      }
    });
    
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}