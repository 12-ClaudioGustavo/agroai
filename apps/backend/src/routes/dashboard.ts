import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';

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

export default async function dashboardRoutes(fastify: FastifyInstance) {
  // Get dashboard stats
  fastify.get(
    '/stats',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const authUser = await verifyAuth(request, reply, fastify);
        if (!authUser) return;

        const userId = authUser.userId;

        const [totalAnalyses, pestsDetected, sustainabilityLog] = await Promise.all([
          prisma.analysis.count({ where: { userId } }),
          prisma.analysis.count({
            where: {
              userId,
              pestType: { not: null },
            },
          }),
          prisma.sustainabilityLog.findFirst({
            orderBy: { date: 'desc' },
          }),
        ]);

        // Get monthly trends
        const analyses = await prisma.analysis.findMany({
          where: { userId },
          orderBy: { createdAt: 'asc' },
        });

        const monthlyTrends = analyses.reduce((acc: any, analysis) => {
          const month = new Date(analysis.createdAt).toLocaleString('pt-AO', { month: 'long', year: 'numeric' });
          if (!acc[month]) {
            acc[month] = { month, analyses: 0, pestsDetected: 0 };
          }
          acc[month].analyses++;
          if (analysis.pestType && analysis.pestType !== 'HEALTHY') {
            acc[month].pestsDetected++;
          }
          return acc;
        }, {});

        const sustainabilityScore = sustainabilityLog
          ? Math.min(100, (sustainabilityLog.totalWaterSaved / 100) * 30 + (sustainabilityLog.totalCarbonAvoided / 10) * 40 + (sustainabilityLog.totalChemicalReduction / 200) * 30)
          : 0;

        const stats = {
          totalAnalyses,
          pestsDetected,
          sustainabilityScore: Math.round(sustainabilityScore),
          waterSaved: sustainabilityLog?.totalWaterSaved || 0,
          carbonAvoided: sustainabilityLog?.totalCarbonAvoided || 0,
          monthlyTrends: Object.values(monthlyTrends),
        };

        return reply.send({
          success: true,
          data: stats,
        });
      } catch (error: any) {
        fastify.log.error(error);
        return reply.status(500).send({
          success: false,
          error: 'Erro ao buscar estatísticas',
        });
      }
    }
  );
}
