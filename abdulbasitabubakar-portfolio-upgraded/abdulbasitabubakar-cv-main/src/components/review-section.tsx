"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  LoaderCircle,
  MessageSquareText,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  Suspense,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  reviewCategories,
  seedReviews,
  type Review,
  type ReviewCategory,
} from "@/data/reviews";

const storageKey = "abdulbasit:portfolio:reviews:v1";
type ReviewFilter = "All" | ReviewCategory;

const filters: ReviewFilter[] = ["All", ...reviewCategories];

function isReview(value: unknown): value is Review {
  if (typeof value !== "object" || value === null) return false;
  const review = value as Partial<Review>;
  return (
    typeof review.id === "string" &&
    review.id.length <= 100 &&
    typeof review.reviewer === "string" &&
    review.reviewer.length <= 60 &&
    typeof review.company === "string" &&
    review.company.length <= 80 &&
    reviewCategories.includes(review.category as ReviewCategory) &&
    typeof review.rating === "number" &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.headline === "string" &&
    review.headline.length <= 80 &&
    typeof review.text === "string" &&
    review.text.length <= 320 &&
    typeof review.createdAt === "string" &&
    Number.isFinite(Date.parse(review.createdAt))
  );
}

function readLocalReviews() {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isReview) : [];
  } catch {
    return [];
  }
}

function mergeReviews(...groups: Review[][]) {
  const unique = new Map<string, Review>();
  for (const review of groups.flat()) {
    if (!unique.has(review.id)) unique.set(review.id, review);
  }
  return [...unique.values()].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <span className="review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          aria-hidden="true"
          fill={index < rating ? "currentColor" : "none"}
          key={index}
          size={14}
          strokeWidth={1.6}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="review-card"
      exit={{ opacity: 0, y: 8 }}
      initial={{ opacity: 0, y: 14 }}
      key={review.id}
      layout
      transition={{ duration: 0.32, delay: Math.min(index, 5) * 0.04 }}
    >
      <div className="review-card-top">
        <ReviewStars rating={review.rating} />
        {review.sample && <span className="review-sample-badge">Sample</span>}
      </div>
      <span className="review-category">{review.category}</span>
      <h2 className="display">{review.headline}</h2>
      <p className="review-text">{review.text}</p>
      <div className="review-attribution">
        <span className="review-avatar" aria-hidden="true">
          {review.reviewer.slice(0, 1).toUpperCase()}
        </span>
        <span>
          <strong>{review.reviewer}</strong>
          <small>{review.company}</small>
        </span>
        <time dateTime={review.createdAt}>
          {new Intl.DateTimeFormat("en", {
            month: "short",
            year: "numeric",
          }).format(new Date(review.createdAt))}
        </time>
      </div>
    </motion.article>
  );
}

function ReviewDrawer({
  onClose,
  onPublish,
}: {
  onClose: () => void;
  onPublish: (review: Review) => void;
}) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const data = new FormData(event.currentTarget);
    const payload = {
      reviewer: String(data.get("reviewer") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      category: String(data.get("category") ?? ""),
      rating,
      headline: String(data.get("headline") ?? "").trim(),
      text: String(data.get("text") ?? "").trim(),
      website: String(data.get("website") ?? ""),
    };

    try {
      let review: Review;

      try {
        const response = await fetch("/api/reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = (await response.json()) as {
          review?: Review;
          storageConfigured?: boolean;
          error?: string;
        };

        if (response.ok && result.review && isReview(result.review)) {
          review = result.review;
          if (result.storageConfigured === false) {
            persistLocalReview(review);
          }
        } else {
          throw new Error(result.error ?? "Your review could not be published. Please try again.");
        }
      } catch (requestError) {
        if (
          requestError instanceof TypeError &&
          requestError.message.toLowerCase().includes("fetch")
        ) {
          review = createLocalReview(payload);
        } else {
          throw requestError;
        }
      }

      onPublish(review);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your review could not be published. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="review-drawer-backdrop"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        animate={{ x: 0 }}
        aria-labelledby="review-drawer-title"
        aria-modal="true"
        className="review-drawer"
        exit={{ x: "100%" }}
        initial={{ x: "100%" }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="review-drawer-header">
          <div>
            <span className="eyebrow">Your experience</span>
            <h2 className="display" id="review-drawer-title">
              Write a Review
            </h2>
          </div>
          <button
            aria-label="Close review form"
            className="review-drawer-close"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </header>
        <form className="review-form" onSubmit={handleSubmit}>
          <label className="review-field">
            <span>Client name, initials &amp; role</span>
            <input
              autoComplete="name"
              maxLength={60}
              minLength={2}
              name="reviewer"
              placeholder="e.g. A. K., Founder"
              required
            />
          </label>
          <label className="review-field">
            <span>Company or industry</span>
            <input
              maxLength={80}
              minLength={2}
              name="company"
              placeholder="e.g. Consumer goods"
              required
            />
          </label>
          <label className="review-field">
            <span>Service category</span>
            <select defaultValue={reviewCategories[0]} name="category" required>
              {reviewCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="review-rating-field">
            <legend>Your rating</legend>
            <div aria-label={`Selected rating: ${rating} stars`} className="review-rating-picker">
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                return (
                  <button
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    aria-pressed={rating === value}
                    className={value <= rating ? "selected" : ""}
                    key={value}
                    onClick={() => setRating(value)}
                    type="button"
                  >
                    <Star fill={value <= rating ? "currentColor" : "none"} size={25} />
                  </button>
                );
              })}
            </div>
          </fieldset>
          <label className="review-field">
            <span>Headline</span>
            <input
              maxLength={80}
              minLength={3}
              name="headline"
              placeholder="What stood out?"
              required
            />
          </label>
          <label className="review-field">
            <span>Review text</span>
            <textarea
              maxLength={320}
              minLength={10}
              name="text"
              onChange={(event) => setText(event.target.value)}
              placeholder="Share a little about your experience…"
              required
              rows={5}
              value={text}
            />
            <small className="review-character-count">{text.length}/320</small>
          </label>
          <label aria-hidden="true" className="review-honeypot" tabIndex={-1}>
            Website
            <input
              autoComplete="off"
              name="website"
              tabIndex={-1}
              type="text"
            />
          </label>
          {error && (
            <p className="review-form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button-primary review-publish" disabled={submitting} type="submit">
            {submitting ? (
              <>
                <LoaderCircle className="spin" size={15} /> Publishing…
              </>
            ) : (
              "Publish Review"
            )}
          </button>
          <p className="review-publish-note">
            Your review appears immediately and can be removed on request.
          </p>
        </form>
      </motion.section>
    </motion.div>
  );
}

function createLocalReview(payload: {
  reviewer: string;
  company: string;
  category: string;
  rating: number;
  headline: string;
  text: string;
}): Review {
  if (!reviewCategories.includes(payload.category as ReviewCategory)) {
    throw new Error("Please choose a valid service category.");
  }

  const review: Review = {
    id: `local-${crypto.randomUUID()}`,
    reviewer: payload.reviewer,
    company: payload.company,
    category: payload.category as ReviewCategory,
    rating: payload.rating,
    headline: payload.headline,
    text: payload.text,
    createdAt: new Date().toISOString(),
  };
  persistLocalReview(review);
  return review;
}

function persistLocalReview(review: Review) {
  const stored = readLocalReviews();
  window.localStorage.setItem(storageKey, JSON.stringify([review, ...stored]));
}

function SearchParamsReviewWall() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [reviews, setReviews] = useState(seedReviews);
  const [filter, setFilter] = useState<ReviewFilter>("All");
  const [drawerOpen, setDrawerOpen] = useState(
    searchParams.get("write") === "true",
  );
  const [toast, setToast] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Could not load reviews (${response.status}).`);
        }
        return (await response.json()) as { reviews?: unknown };
      })
      .then((result) => {
        if (!active || !Array.isArray(result.reviews)) return;
        setReviews(
          mergeReviews(
            result.reviews.filter(isReview),
            readLocalReviews(),
            seedReviews,
          ),
        );
      })
      .catch(() => {
        if (active) {
          setReviews(mergeReviews(seedReviews, readLocalReviews()));
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        router.replace(pathname, { scroll: false });
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, pathname, router]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(false), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const visibleReviews = useMemo(
    () =>
      reviews.filter(
        (review) => filter === "All" || review.category === filter,
      ),
    [filter, reviews],
  );

  function openDrawer() {
    setDrawerOpen(true);
    router.replace(`${pathname}?write=true`, { scroll: false });
  }

  function closeDrawer() {
    setDrawerOpen(false);
    router.replace(pathname, { scroll: false });
  }

  function publishReview(review: Review) {
    setReviews((current) => mergeReviews([review], current));
    setFilter("All");
    closeDrawer();
    setToast(true);
  }

  return (
    <>
      <div className="review-header-bar">
        <div>
          <span className="eyebrow">Client experiences</span>
          <p>Thoughtful words from people behind the work.</p>
        </div>
        <button className="button-quiet review-write-button" onClick={openDrawer} type="button">
          Write a Review <MessageSquareText size={14} />
        </button>
      </div>
      <div aria-label="Filter reviews" className="review-filter-pills" role="group">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            className={filter === item ? "active" : ""}
            key={item}
            onClick={() => setFilter(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="review-grid">
        <AnimatePresence mode="popLayout">
          {visibleReviews.map((review, index) => (
            <ReviewCard index={index} key={review.id} review={review} />
          ))}
        </AnimatePresence>
      </div>
      {visibleReviews.length === 0 && (
        <p className="review-empty-state">No reviews in this category yet.</p>
      )}
      <AnimatePresence>
        {drawerOpen && (
          <ReviewDrawer onClose={closeDrawer} onPublish={publishReview} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="review-toast"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 8 }}
            role="status"
          >
            <CheckCircle2 size={17} /> Your review has been published.
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ReviewWall() {
  return (
    <Suspense fallback={<div className="review-loading">Loading reviews…</div>}>
      <SearchParamsReviewWall />
    </Suspense>
  );
}

function ReviewPreviewContent() {
  const [reviews, setReviews] = useState(seedReviews);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Review feed unavailable.");
        return (await response.json()) as { reviews?: unknown };
      })
      .then((result) => {
        if (active && Array.isArray(result.reviews)) {
          setReviews(
            mergeReviews(
              result.reviews.filter(isReview),
              readLocalReviews(),
              seedReviews,
            ),
          );
        }
      })
      .catch(() => {
        if (active) setReviews(mergeReviews(seedReviews, readLocalReviews()));
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <div className="review-preview-grid">
        {reviews.slice(0, 3).map((review, index) => (
          <ReviewCard index={index} key={review.id} review={review} />
        ))}
      </div>
      <Link className="text-link review-preview-link" href="/references?write=true">
        Read All &amp; Write a Review <span aria-hidden="true">→</span>
      </Link>
    </>
  );
}

export function ReviewPreview() {
  return (
    <Suspense fallback={<div className="review-loading">Loading client endorsements…</div>}>
      <ReviewPreviewContent />
    </Suspense>
  );
}
