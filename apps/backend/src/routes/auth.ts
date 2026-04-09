import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import * as bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

// Helper function to verify JWT and set user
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

const userCreateSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  province: z.string().min(2, 'Província é obrigatória'),
  consentGiven: z.boolean().refine((val) => val === true, {
    message: 'Consentimento é obrigatório',
  }),
});

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export default async function authRoutes(fastify: FastifyInstance) {
  // Register
  fastify.post('/register', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const data = userCreateSchema.parse(request.body);
      
      const existingUser = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (existingUser) {
        return reply.status(400).send({
          success: false,
          error: 'Email já cadastrado',
        });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);

      const user = await prisma.user.create({
        data: {
          email: data.email,
          password: hashedPassword,
          name: data.name,
          province: data.province,
          consentGiven: data.consentGiven,
          role: 'USER',
        },
      });

      const accessToken = fastify.jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        { expiresIn: '15m' }
      );

      const refreshToken = fastify.jwt.sign(
        { userId: user.id },
        { expiresIn: '7d' }
      );

      await prisma.refreshToken.create({
        data: {
          token: refreshToken,
          userId: user.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });

      return reply.send({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            province: user.province,
          },
          accessToken,
          refreshToken,
        },
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao criar usuário',
      });
    }
  });

  // Login
  fastify.post('/login', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const data = loginSchema.parse(request.body);

      const user = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (!user) {
        return reply.status(401).send({
          success: false,
          error: 'Credenciais inválidas',
        });
      }

      const isValidPassword = await bcrypt.compare(data.password, user.password);

      if (!isValidPassword) {
        return reply.status(401).send({
          success: false,
          error: 'Credenciais inválidas',
        });
      }

      const accessToken = fastify.jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        { expiresIn: '15m' }
      );

      const refreshToken = fastify.jwt.sign(
        { userId: user.id },
        { expiresIn: '7d' }
      );

      await prisma.refreshToken.create({
        data: {
          token: refreshToken,
          userId: user.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });

      return reply.send({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            province: user.province,
          },
          accessToken,
          refreshToken,
        },
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao fazer login',
      });
    }
  });

  // Refresh token
  fastify.post('/refresh', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { refreshToken } = request.body as { refreshToken: string };

      const tokenRecord = await prisma.refreshToken.findUnique({
        where: { token: refreshToken },
        include: { user: true },
      });

      if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
        return reply.status(401).send({
          success: false,
          error: 'Token inválido ou expirado',
        });
      }

      const accessToken = fastify.jwt.sign(
        { userId: tokenRecord.user.id, email: tokenRecord.user.email, role: tokenRecord.user.role },
        { expiresIn: '15m' }
      );

      return reply.send({
        success: true,
        data: { accessToken },
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao renovar token',
      });
    }
  });

  // Get current user
  fastify.get(
    '/me',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;

        const user = await prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            province: true,
            consentGiven: true,
            createdAt: true,
          },
        });

        if (!user) {
          return reply.status(404).send({
            success: false,
            error: 'Usuário não encontrado',
          });
        }

        return reply.send({
          success: true,
          data: user,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao buscar usuário',
        });
      }
    }
  );

  // Logout
  fastify.post(
    '/logout',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { refreshToken } = request.body as { refreshToken: string };

        if (refreshToken) {
          await prisma.refreshToken.deleteMany({
            where: { token: refreshToken },
          });
        }

        return reply.send({
          success: true,
          message: 'Logout realizado com sucesso',
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao fazer logout',
        });
      }
    }
  );
}
