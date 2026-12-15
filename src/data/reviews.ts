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

export const seedReviews: Review[] = [
  {
    id: "sample-web-design",
    reviewer: "Sample client",
    company: "Example project",
    category: "Web Design",
    rating: 5,
    headline: "Review preview",
    text: "This sample demonstrates the review layout. Replace it with a client approved review before launch.",
    createdAt: "2026-01-03T12:00:00.000Z",
    sample: true,
  },
  {
    id: "sample-ecommerce-cro",
    reviewer: "Sample client",
    company: "Example project",
    category: "E-Commerce CRO",
    rating: 5,
    headline: "Review preview",
    text: "This sample demonstrates the review layout. Replace it with a client approved review before launch.",
    createdAt: "2026-01-02T12:00:00.000Z",
    sample: true,
  },
  {
    id: "sample-executive-cv",
    reviewer: "Sample client",
    company: "Example project",
    category: "Executive CV & LinkedIn",
    rating: 5,
    headline: "Review preview",
    text: "This sample demonstrates the review layout. Replace it with a client approved review before launch.",
    createdAt: "2026-01-01T12:00:00.000Z",
    sample: true,
  },
];
