// User types
export type UserRole = 'USER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  province: string;
  consentGiven: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCreate {
  email: string;
  password: string;
  name: string;
  province: string;
  consentGiven: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Analysis types
export type CropType = 'CORN' | 'CASSAVA' | 'COFFEE';
export type PestType = 'CATERPILLAR' | 'FUNGI' | 'DROUGHT' | 'RUST' | 'HEALTHY';

export interface Analysis {
  id: string;
  userId: string;
  imageUrl: string;
  cropType: CropType;
  pestType: PestType | null;
  confidence: number;
  recommendation: string;
  sustainabilityImpact: SustainabilityImpact;
  latitude: number | null;
  longitude: number | null;
  createdAt: Date;
}

export interface AnalysisCreate {
  imageUrl: string;
  cropType: CropType;
  latitude?: number;
  longitude?: number;
}

export interface AnalysisResult {
  pestType: PestType | null;
  confidence: number;
  recommendation: string;
  sustainabilityImpact: SustainabilityImpact;
}

export interface SustainabilityImpact {
  waterSaved: number; // in liters
  carbonAvoided: number; // in kg CO2
  chemicalReduction: number; // in percentage
}

// Forum types
export interface Post {
  id: string;
  content: string;
  userId: string;
  userName: string;
  province: string;
  parentId: string | null;
  createdAt: Date;
  updatedAt: Date;
  likes: number;
  isReported: boolean;
}

export interface PostCreate {
  content: string;
  parentId?: string;
}

// Weather types
export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  description: string;
  location: string;
  timestamp: Date;
}

// Dashboard types
export interface DashboardStats {
  totalAnalyses: number;
  pestsDetected: number;
  sustainabilityScore: number;
  waterSaved: number;
  carbonAvoided: number;
  monthlyTrends: MonthlyTrend[];
}

export interface MonthlyTrend {
  month: string;
  analyses: number;
  pestsDetected: number;
}

// Alert types
export type AlertType = 'DROUGHT' | 'PEST_OUTBREAK' | 'WEATHER' | 'SUSTAINABILITY';

export interface Alert {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  province: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  createdAt: Date;
}

// Map types
export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  type: 'RISK' | 'SUCCESS' | 'ALERT';
  description: string;
  province: string;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
