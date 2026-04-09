import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

async function verifyAuth(request: FastifyRequest, reply: FastifyReply, fastify: FastifyInstance) {
  try {
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      reply.status(401).send({ success: false, error: 'Token não fornecido' });
      return null;
    }
    const token = authHeader.substring(7);
    const decoded = await fastify.jwt.verify(token) as any;
    (request as any).user = decoded;
    return decoded;
  } catch (err) {
    reply.status(401).send({ success: false, error: 'Token inválido' });
    return null;
  }
}

const postCreateSchema = z.object({
  content: z.string().min(10, 'Conteúdo deve ter no mínimo 10 caracteres').max(1000),
  parentId: z.string().uuid().optional(),
});

export default async function forumRoutes(fastify: FastifyInstance) {
  // Create post
  fastify.post(
    '/posts',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;
        const data = postCreateSchema.parse(request.body);

        const user = await prisma.user.findUnique({
          where: { id: userId },
        });

        if (!user) {
          return reply.status(404).send({
            success: false,
            error: 'Usuário não encontrado',
          });
        }

        const post = await prisma.post.create({
          data: {
            content: data.content,
            userId,
            userName: user.name,
            province: user.province,
            parentId: data.parentId,
          },
        });

        // Emit socket event
        const io = (fastify as any).io;
        io.to(`forum-${user.province}`).emit('new-post', post);

        return reply.send({
          success: true,
          data: post,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao criar post',
        });
      }
    }
  );

  // List posts
  fastify.get(
    '/posts',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { page = 1, pageSize = 20, province } = request.query as {
          page?: number;
          pageSize?: number;
          province?: string;
        };

        const skip = (page - 1) * pageSize;

        const where = province ? { province } : { parentId: null };

        const [posts, total] = await Promise.all([
          prisma.post.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            skip,
            take: pageSize,
            include: {
              replies: {
                take: 5,
                orderBy: { createdAt: 'desc' },
              },
            },
          }),
          prisma.post.count({ where }),
        ]);

        return reply.send({
          success: true,
          data: {
            items: posts,
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize),
          },
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao buscar posts',
        });
      }
    }
  );

  // Get post with replies
  fastify.get(
    '/posts/:id',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { id } = request.params as { id: string };

        const post = await prisma.post.findUnique({
          where: { id },
          include: {
            replies: {
              orderBy: { createdAt: 'asc' },
            },
          },
        });

        if (!post) {
          return reply.status(404).send({
            success: false,
            error: 'Post não encontrado',
          });
        }

        return reply.send({
          success: true,
          data: post,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao buscar post',
        });
      }
    }
  );

  // Like post
  fastify.post(
    '/posts/:id/like',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const { id } = request.params as { id: string };

        const post = await prisma.post.update({
          where: { id },
          data: { likes: { increment: 1 } },
        });

        return reply.send({
          success: true,
          data: post,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao curtir post',
        });
      }
    }
  );

  // Report post (admin only)
  fastify.post(
    '/posts/:id/report',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const { id } = request.params as { id: string };

        const post = await prisma.post.update({
          where: { id },
          data: { isReported: true },
        });

        return reply.send({
          success: true,
          data: post,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao reportar post',
        });
      }
    }
  );
}
