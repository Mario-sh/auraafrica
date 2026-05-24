export type DivisionType = 'women' | 'men' | 'curve' | 'new_generation';

export interface Model {
  id: string;
  name: string;
  division: DivisionType;
  city: string;
  country: string;
  height: string; // e.g. "179 cm / 5'10.5\""
  bust: string;   // e.g. "81 cm / 32\""
  waist: string;  // e.g. "60 cm / 23.5\""
  hips: string;   // e.g. "88 cm / 34.5\""
  shoes: string;  // e.g. "39 EU / 8 US"
  eyes: string;   // e.g. "Dark Brown"
  hair: string;   // e.g. "Black / Buzzed"
  primaryImage: string;
  portfolioImages: string[];
  bio: string;
  featured: boolean;
  instagram: string;
}

export interface ApplicationSubmission {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  country: string;
  instagram: string;
  heightCm: number;
  weightKg: number;
  message: string;
  photoUrl?: string;
}

export interface EvaluationResponse {
  evaluation: string;
  score: number; // 0 - 100
  feedback: string;
  recommendedDivision: string;
  suitableMarkets: string[];
  tips: string[];
}
