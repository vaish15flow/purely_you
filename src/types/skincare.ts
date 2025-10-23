export interface SkinCondition {
  id: string;
  title: string;
  description: string;
  icon: string;
  products: ProductRecommendation[];
  homeRemedies: string[];
}

export interface ProductRecommendation {
  name: string;
  description: string;
  link: string;
  source: string;
}
