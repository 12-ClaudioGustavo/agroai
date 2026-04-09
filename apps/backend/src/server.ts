import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import analysisRoutes from './routes/analysis';
import forumRoutes from './routes/forum';
import weatherRoutes from './routes/weather';
import alertRoutes from './routes/alerts';
import mapRoutes from './routes/map';
import dashboardRoutes from './routes/dashboard';
import { authPlugin } from './plugins/auth';

dotenv.config();

const fastify = Fastify({
  logger: true,
});

// CORS configuration
fastify.register(cors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
});

// JWT configuration
fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'your-secret-key',
});

// Rate limiting
fastify.register(rateLimit, {
  max: 100,
  timeWindow: '15 minutes',
});

// Auth plugin - must be registered before routes
fastify.register(authPlugin);

// Register routes after plugins are loaded
fastify.register(authRoutes, { prefix: '/api/auth' });
fastify.register(analysisRoutes, { prefix: '/api/analysis' });
fastify.register(forumRoutes, { prefix: '/api/forum' });
fastify.register(weatherRoutes, { prefix: '/api/weather' });
fastify.register(alertRoutes, { prefix: '/api/alerts' });
fastify.register(mapRoutes, { prefix: '/api/map' });
fastify.register(dashboardRoutes, { prefix: '/api/dashboard' });

fastify.after(() => {
  // Swagger documentation
  fastify.register(swagger, {
    openapi: {
      info: {
        title: 'AgroIA Angola API',
        description: 'API para plataforma de agricultura inteligente em Angola',
        version: '1.0.0',
      },
      servers: [
        {
          url: 'http://localhost:3001',
          description: 'Development server',
        },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
    },
  });

  fastify.register(swaggerUi, {
    routePrefix: '/docs',
  });

  // Health check
  fastify.get('/health', async (request, reply) => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });
});

// Socket.IO setup
const httpServer = createServer(fastify.server);
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join-forum', (province: string) => {
    socket.join(`forum-${province}`);
    console.log(`User joined forum for ${province}`);
  });

  socket.on('send-message', (data) => {
    io.to(`forum-${data.province}`).emit('new-message', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Make io accessible to routes
(fastify as any).io = io;

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001', 10);
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Server running on http://localhost:${port}`);
    console.log(`📚 Documentation available at http://localhost:${port}/docs`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
