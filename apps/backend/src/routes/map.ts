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

const mapMarkerSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  type: z.enum(['RISK', 'SUCCESS', 'ALERT']),
  description: z.string(),
  province: z.string(),
});

export default async function mapRoutes(fastify: FastifyInstance) {
  // List markers
  fastify.get('/markers', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { province, type } = request.query as {
        province?: string;
        type?: 'RISK' | 'SUCCESS' | 'ALERT';
      };

      const where: any = {};
      if (province) where.province = province;
      if (type) where.type = type;

      const markers = await prisma.mapMarker.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: 100,
      });

      return reply.send({
        success: true,
        data: markers,
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao buscar marcadores',
      });
    }
  });

  // Create marker
  fastify.post(
    '/markers',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;
        const data = mapMarkerSchema.parse(request.body);

        const user = await prisma.user.findUnique({
          where: { id: userId },
        });

        if (!user) {
          return reply.status(404).send({
            success: false,
            error: 'Usuário não encontrado',
          });
        }

        const marker = await prisma.mapMarker.create({
          data: {
            ...data,
            province: data.province || user.province,
          },
        });

        return reply.send({
          success: true,
          data: marker,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao criar marcador',
        });
      }
    }
  );
}
