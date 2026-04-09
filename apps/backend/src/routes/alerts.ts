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

const alertSchema = z.object({
  type: z.enum(['DROUGHT', 'PEST_OUTBREAK', 'WEATHER', 'SUSTAINABILITY']),
  title: z.string(),
  message: z.string(),
  province: z.string(),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

export default async function alertRoutes(fastify: FastifyInstance) {
  // List alerts
  fastify.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { province, type, severity } = request.query as {
        province?: string;
        type?: string;
        severity?: string;
      };

      const where: any = {};
      if (province) where.province = province;
      if (type) where.type = type;
      if (severity) where.severity = severity;

      const alerts = await prisma.alert.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: 50,
      });

      return reply.send({
        success: true,
        data: alerts,
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao buscar alertas',
      });
    }
  });

  // Create alert (admin only)
  fastify.post(
    '/',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const data = alertSchema.parse(request.body);

        const alert = await prisma.alert.create({
          data,
        });

        // Emit socket event
        const io = (fastify as any).io;
        io.emit('new-alert', alert);

        return reply.send({
          success: true,
          data: alert,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao criar alerta',
        });
      }
    }
  );

  // Delete alert (admin only)
  fastify.delete(
    '/:id',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { id } = request.params as { id: string };

        await prisma.alert.delete({
          where: { id },
        });

        return reply.send({
          success: true,
          message: 'Alerta deletado com sucesso',
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao deletar alerta',
        });
      }
    }
  );
}
