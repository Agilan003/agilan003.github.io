export interface Recommendation {
  quote: string;
  name: string;
  title: string;
  company: string;
  relationship: string;
  linkedinUrl?: string;
  photo?: string;
  permissionGiven: boolean;
  date?: string;
}

export const recommendations: Recommendation[] = [];

export const visibleRecommendations = recommendations.filter(
  (item) => item.permissionGiven && item.quote.trim().length > 0
);
