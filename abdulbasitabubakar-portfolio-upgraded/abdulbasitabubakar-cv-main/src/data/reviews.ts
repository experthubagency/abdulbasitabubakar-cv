export const reviewCategories = [
  "Web Design",
  "E-Commerce CRO",
  "Executive CV & LinkedIn",
] as const;

export type ReviewCategory = (typeof reviewCategories)[number];

export type Review = {
  id: string;
  reviewer: string;
  company: string;
  category: ReviewCategory;
  rating: number;
  headline: string;
  text: string;
  createdAt: string;
  sample?: boolean;
};

// Keep this empty until real, client-approved reviews are available.
export const seedReviews: Review[] = [];
