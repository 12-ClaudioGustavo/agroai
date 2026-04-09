import { FastifyInstance, FastifyRequest } from 'fastify';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

declare module 'fastify' {
  interface FastifyRequest {
    user: {
      userId: string;
      email: string;
      role: string;
    };
  }
}

export function authPlugin(fastify: FastifyInstance, opts: any, done: any) {
  fastify.decorate('authenticate', async (request: FastifyRequest, reply: any) => {
    try {
      await request.jwtVerify();
      request.user = request.user as any;
    } catch (err) {
      reply.send(err);
    }
  });

  fastify.decorate('requireAdmin', async (request: FastifyRequest, reply: any) => {
    if (request.user.role !== 'ADMIN') {
      reply.status(403).send({
        success: false,
        error: 'Acesso negado. Apenas administradores.',
      });
    }
  });
  
  done();
}
