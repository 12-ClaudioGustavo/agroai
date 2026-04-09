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

const analysisCreateSchema = z.object({
  imageUrl: z.string().url(),
  cropType: z.enum(['CORN', 'CASSAVA', 'COFFEE']),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
});

const SUSTAINABILITY_RECOMMENDATIONS: Record<string, { recommendation: string; waterSaved: number; carbonAvoided: number; chemicalReduction: number }> = {
  CATERPILLAR: {
    recommendation: 'Use pesticida orgânico de neem. Evite químicos para preservar o solo.',
    waterSaved: 50,
    carbonAvoided: 2.5,
    chemicalReduction: 100,
  },
  FUNGI: {
    recommendation: 'Remova partes afetadas e aplique fungicida natural. Use rotação de culturas.',
    waterSaved: 30,
    carbonAvoided: 1.8,
    chemicalReduction: 80,
  },
  DROUGHT: {
    recommendation: 'Implemente sistema de irrigação por gotejamento para economizar água.',
    waterSaved: 100,
    carbonAvoided: 5.0,
    chemicalReduction: 0,
  },
  RUST: {
    recommendation: 'Use variedades resistentes e aplique fungicida orgânico preventivamente.',
    waterSaved: 20,
    carbonAvoided: 1.2,
    chemicalReduction: 60,
  },
  HEALTHY: {
    recommendation: 'Continue com práticas sustentáveis. Monitore regularmente.',
    waterSaved: 0,
    carbonAvoided: 0,
    chemicalReduction: 0,
  },
};

export default async function analysisRoutes(fastify: FastifyInstance) {
  // Create analysis
  fastify.post(
    '/',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;
        const data = analysisCreateSchema.parse(request.body);

        // Simulate AI analysis (in production, this would call the AI service)
        const mockPestTypes = ['CATERPILLAR', 'FUNGI', 'DROUGHT', 'RUST', 'HEALTHY'];
        const randomPestType = mockPestTypes[Math.floor(Math.random() * mockPestTypes.length)];
        const confidence = 0.7 + Math.random() * 0.3;

        const sustainabilityRec = SUSTAINABILITY_RECOMMENDATIONS[randomPestType];

        const analysis = await prisma.analysis.create({
          data: {
            userId,
            imageUrl: data.imageUrl,
            cropType: data.cropType,
            pestType: randomPestType,
            confidence,
            recommendation: sustainabilityRec.recommendation,
            waterSaved: sustainabilityRec.waterSaved,
            carbonAvoided: sustainabilityRec.carbonAvoided,
            chemicalReduction: sustainabilityRec.chemicalReduction,
            latitude: data.latitude,
            longitude: data.longitude,
          },
        });

        // Update sustainability log
        await prisma.sustainabilityLog.updateMany({
          data: {
            totalWaterSaved: { increment: sustainabilityRec.waterSaved },
            totalCarbonAvoided: { increment: sustainabilityRec.carbonAvoided },
            totalChemicalReduction: { increment: sustainabilityRec.chemicalReduction },
          },
        });

        return reply.send({
          success: true,
          data: analysis,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao criar análise',
        });
      }
    }
  );

  // List analyses
  fastify.get(
    '/',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;
        const { page = 1, pageSize = 20 } = request.query as { page?: number; pageSize?: number };

        const skip = (page - 1) * pageSize;

        const [analyses, total] = await Promise.all([
          prisma.analysis.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            skip,
            take: pageSize,
          }),
          prisma.analysis.count({ where: { userId } }),
        ]);

        return reply.send({
          success: true,
          data: {
            items: analyses,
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
          error: 'Erro ao buscar análises',
        });
      }
    }
  );

  // Get analysis by ID
  fastify.get(
    '/:id',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const { id } = request.params as { id: string };
        const userId = authUser.userId;

        const analysis = await prisma.analysis.findFirst({
          where: { id, userId },
        });

        if (!analysis) {
          return reply.status(404).send({
            success: false,
            error: 'Análise não encontrada',
          });
        }

        return reply.send({
          success: true,
          data: analysis,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao buscar análise',
        });
      }
    }
  );
}
