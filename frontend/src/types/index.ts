export type UserType = 'parent' | 'student' | null;

export interface College {
  id: string;
  name: string;
  slug?: string; // For local asset path construction (e.g., "duke-university")
  imageUrl?: string;
  acceptanceRate?: string;
  tuition?: string;
  tagline?: string;
  fitReason?: string;
  parentFitReason?: string;
  studentFitReason?: string;
  richMedia?: {
    youtubeTour?: string;
    tiktokPOV?: string;
    testimonial?: string;
  };
  vibes?: string[];
  academicProfiles?: string[];
  priorities?: string[];
  size?: string;
}