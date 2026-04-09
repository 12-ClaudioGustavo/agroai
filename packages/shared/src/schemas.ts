import { z } from 'zod';

// User schemas
export const userRoleSchema = z.enum(['USER', 'ADMIN']);

export const userCreateSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  province: z.string().min(2, 'Província é obrigatória'),
  consentGiven: z.boolean().refine((val) => val === true, {
    message: 'Consentimento é obrigatório',
  }),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

// Analysis schemas
export const cropTypeSchema = z.enum(['CORN', 'CASSAVA', 'COFFEE']);

export const pestTypeSchema = z.enum(['CATERPILLAR', 'FUNGI', 'DROUGHT', 'RUST', 'HEALTHY']);

export const analysisCreateSchema = z.object({
  imageUrl: z.string().url('URL da imagem inválida'),
  cropType: cropTypeSchema,
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
});

export const analysisResultSchema = z.object({
  pestType: pestTypeSchema.nullable(),
  confidence: z.number().min(0).max(1),
  recommendation: z.string(),
  sustainabilityImpact: z.object({
    waterSaved: z.number(),
    carbonAvoided: z.number(),
    chemicalReduction: z.number(),
  }),
});

// Forum schemas
export const postCreateSchema = z.object({
  content: z.string().min(10, 'Conteúdo deve ter no mínimo 10 caracteres').max(1000),
  parentId: z.string().uuid().optional(),
});

export const postUpdateSchema = z.object({
  content: z.string().min(10).max(1000).optional(),
  isReported: z.boolean().optional(),
});

// Weather schemas
export const weatherDataSchema = z.object({
  temperature: z.number(),
  humidity: z.number(),
  rainfall: z.number(),
  windSpeed: z.number(),
  description: z.string(),
  location: z.string(),
  timestamp: z.date(),
});

// Alert schemas
export const alertTypeSchema = z.enum(['DROUGHT', 'PEST_OUTBREAK', 'WEATHER', 'SUSTAINABILITY']);

export const alertSchema = z.object({
  type: alertTypeSchema,
  title: z.string(),
  message: z.string(),
  province: z.string(),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

// Map schemas
export const mapMarkerSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  type: z.enum(['RISK', 'SUCCESS', 'ALERT']),
  description: z.string(),
  province: z.string(),
});

// Pagination schemas
export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(20),
});

export type UserCreateSchema = z.infer<typeof userCreateSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type AnalysisCreateSchema = z.infer<typeof analysisCreateSchema>;
export type PostCreateSchema = z.infer<typeof postCreateSchema>;
export type WeatherDataSchema = z.infer<typeof weatherDataSchema>;
export type AlertInput = z.infer<typeof alertSchema>;
export type MapMarkerInput = z.infer<typeof mapMarkerSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
