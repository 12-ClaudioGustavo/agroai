import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function weatherRoutes(fastify: FastifyInstance) {
  // Get current weather
  fastify.get('/current', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { location = 'Luanda' } = request.query as { location?: string };

      // In production, call OpenWeatherMap API
      // For demo, return mock data
      const mockWeather = {
        temperature: 28 + Math.random() * 5,
        humidity: 60 + Math.random() * 20,
        rainfall: Math.random() * 10,
        windSpeed: 5 + Math.random() * 10,
        description: 'Parcialmente nublado',
        location,
        timestamp: new Date(),
      };

      // Save to database
      await prisma.weatherData.create({
        data: mockWeather,
      });

      return reply.send({
        success: true,
        data: mockWeather,
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao buscar dados meteorológicos',
      });
    }
  });

  // Get forecast (mock)
  fastify.get('/forecast', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { location = 'Luanda' } = request.query as { location?: string };

      const forecast = Array.from({ length: 5 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
        temperature: 25 + Math.random() * 10,
        humidity: 50 + Math.random() * 30,
        rainfall: Math.random() * 15,
        description: i % 2 === 0 ? 'Ensolarado' : 'Chuva leve',
      }));

      return reply.send({
        success: true,
        data: {
          location,
          forecast,
        },
      });
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({
        success: false,
        error: 'Erro ao buscar previsão',
      });
    }
  });
}
