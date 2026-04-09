import * as tf from '@tensorflow/tfjs';

const PEST_TYPES = ['CATERPILLAR', 'FUNGI', 'DROUGHT', 'RUST', 'HEALTHY'] as const;
type PestType = typeof PEST_TYPES[number];

const RECOMMENDATIONS: Record<PestType, { recommendation: string; waterSaved: number; carbonAvoided: number; chemicalReduction: number }> = {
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

export async function analyzeImage(imageElement: HTMLImageElement | HTMLCanvasElement): Promise<{
  pestType: PestType | null;
  confidence: number;
  recommendation: string;
  sustainabilityImpact: { waterSaved: number; carbonAvoided: number; chemicalReduction: number };
}> {
  try {
    // Simulate analysis - in production, load actual TensorFlow model
    const randomIndex = Math.floor(Math.random() * PEST_TYPES.length);
    const confidence = 0.7 + Math.random() * 0.3;
    const pestType = PEST_TYPES[randomIndex];
    
    const recommendation = RECOMMENDATIONS[pestType].recommendation;
    const sustainabilityImpact = {
      waterSaved: RECOMMENDATIONS[pestType].waterSaved,
      carbonAvoided: RECOMMENDATIONS[pestType].carbonAvoided,
      chemicalReduction: RECOMMENDATIONS[pestType].chemicalReduction,
    };
    
    return {
      pestType,
      confidence,
      recommendation,
      sustainabilityImpact,
    };
  } catch (error) {
    console.error('Error analyzing image:', error);
    throw error;
  }
}

export function getRecommendation(pestType: PestType | null): string {
  if (!pestType) {
    return 'Não foi possível identificar o problema. Tente novamente com uma imagem mais clara.';
  }
  return RECOMMENDATIONS[pestType].recommendation;
}

export function getSustainabilityImpact(pestType: PestType | null) {
  if (!pestType) {
    return {
      waterSaved: 0,
      carbonAvoided: 0,
      chemicalReduction: 0,
    };
  }
  return {
    waterSaved: RECOMMENDATIONS[pestType].waterSaved,
    carbonAvoided: RECOMMENDATIONS[pestType].carbonAvoided,
    chemicalReduction: RECOMMENDATIONS[pestType].chemicalReduction,
  };
}
