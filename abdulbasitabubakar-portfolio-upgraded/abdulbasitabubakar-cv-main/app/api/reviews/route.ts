import { NextResponse } from "next/server";
import {
  reviewCategories,
  seedReviews,
  type Review,
  type ReviewCategory,
} from "@/data/reviews";

export const runtime = "nodejs";

const reviewStoreKey = "abdulbasit:portfolio:reviews:v1";
const limits = {
  reviewer: 60,
  company: 80,
  headline: 80,
  text: 320,
} as const;

type StoreConfig = {
  url: string;
  token: string;
};

function getStoreConfig(): StoreConfig | null {
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    return { url: kvUrl.replace(/\/+$/, ""), token: kvToken };
  }

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    return {
      url: upstashUrl.replace(/\/+$/, ""),
      token: upstashToken,
    };
  }

  return null;
}

async function redisCommand<T>(config: StoreConfig, command: string[]) {
  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Review store returned HTTP ${response.status}`);
  }

  const payload = (await response.json()) as {
    result?: T;
    error?: string;
  };

  if (payload.error) {
    throw new Error(`Review store error: ${payload.error}`);
  }

  return payload.result;
}

function isReview(value: unknown): value is Review {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const review = value as Partial<Review>;
  return (
    typeof review.id === "string" &&
    review.id.length <= 100 &&
    typeof review.reviewer === "string" &&
    review.reviewer.length <= limits.reviewer &&
    typeof review.company === "string" &&
    review.company.length <= limits.company &&
    reviewCategories.includes(review.category as ReviewCategory) &&
    typeof review.rating === "number" &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.headline === "string" &&
    review.headline.length <= limits.headline &&
    typeof review.text === "string" &&
    review.text.length <= limits.text &&
    typeof review.createdAt === "string" &&
    Number.isFinite(Date.parse(review.createdAt))
  );
}

async function getLiveReviews(config: StoreConfig) {
  const stored = await redisCommand<unknown>(
    config,
    ["LRANGE", reviewStoreKey, "0", "-1"],
  );
  if (!Array.isArray(stored)) {
    return [];
  }

  return stored.flatMap((entry): Review[] => {
    if (typeof entry !== "string") {
      return [];
    }

    try {
      const review: unknown = JSON.parse(entry);
      return isReview(review) ? [review] : [];
    } catch {
      return [];
    }
  });
}

export async function GET() {
  const config = getStoreConfig();
  if (!config) {
    return NextResponse.json({
      reviews: seedReviews,
      storageConfigured: false,
    });
  }

  try {
    const liveReviews = await getLiveReviews(config);
    const reviews = [...liveReviews, ...seedReviews].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
    return NextResponse.json({ reviews, storageConfigured: true });
  } catch (error) {
    console.error("Could not retrieve portfolio reviews", error);
    return NextResponse.json(
      { error: "Reviews are temporarily unavailable." },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json({ error: "Invalid review submission." }, { status: 400 });
  }

  const input = payload as Record<string, unknown>;
  if (typeof input.website === "string" && input.website.trim()) {
    return NextResponse.json({ error: "Invalid review submission." }, { status: 400 });
  }

  const reviewer =
    typeof input.reviewer === "string" ? input.reviewer.trim() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const headline =
    typeof input.headline === "string" ? input.headline.trim() : "";
  const text = typeof input.text === "string" ? input.text.trim() : "";
  const category = input.category;
  const rating = input.rating;

  if (
    reviewer.length < 2 ||
    reviewer.length > limits.reviewer ||
    company.length < 2 ||
    company.length > limits.company ||
    headline.length < 3 ||
    headline.length > limits.headline ||
    text.length < 10 ||
    text.length > limits.text ||
    typeof category !== "string" ||
    !reviewCategories.includes(category as ReviewCategory) ||
    typeof rating !== "number" ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return NextResponse.json(
      { error: "Please check the review fields and try again." },
      { status: 400 },
    );
  }

  const review: Review = {
    id: crypto.randomUUID(),
    reviewer,
    company,
    category: category as ReviewCategory,
    rating,
    headline,
    text,
    createdAt: new Date().toISOString(),
  };

  const config = getStoreConfig();
  if (!config) {
    return NextResponse.json(
      { review, storageConfigured: false },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    await redisCommand(config, [
      "LPUSH",
      reviewStoreKey,
      JSON.stringify(review),
    ]);
    return NextResponse.json({ review, storageConfigured: true }, { status: 201 });
  } catch (error) {
    console.error("Could not publish portfolio review", error);
    return NextResponse.json(
      { error: "Review publishing is temporarily unavailable." },
      { status: 502 },
    );
  }
}
