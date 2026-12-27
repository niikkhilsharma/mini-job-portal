import { JOBS_PAGE_SIZE, MAX_JOBS_PAGE_SIZE } from "@/lib/constants";

// Formats a job's posted timestamp into a short en-IN date such as "26 Dec 2026" for the jobs listing.
// It is used on the jobs page when mapping each database row onto a JobCard postedDate value.
// Created so cards show a consistent readable date instead of a raw Date object from the jobs table.
export const postedDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

// Parses the page number from URL search params and returns a positive integer, defaulting to 1 when the value is missing, empty, or invalid.
// It accepts a string, string array, or undefined from Next.js searchParams and is used by the jobs page before calculating limit and offset.
// Created so pagination can read the page query safely without producing a bad offset or crashing on unexpected values.
export function parsePage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number.parseInt(raw ?? "1", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return parsed;
}

// Parses the jobs API limit query value and returns a positive integer, defaulting to JOBS_PAGE_SIZE when the value is missing, empty, or invalid.
// It accepts the raw limit string or undefined and clamps values above MAX_JOBS_PAGE_SIZE so a single request cannot ask for an unbounded page size.
// Created so the jobs API can resolve pagination size in one place before computing skip, take, and total pages.
export function parseLimit(value: string | undefined) {
  const parsed = Number.parseInt(value ?? "", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return JOBS_PAGE_SIZE;
  }

  return Math.min(parsed, MAX_JOBS_PAGE_SIZE);
}

// Converts stored job type values like full-time into readable display labels like Full-Time by capitalizing each hyphen-separated part.
// It accepts the raw jobType string from a jobs table row and returns the formatted label used on each JobCard.
// Created so listing cards show friendly labels instead of the lowercase database values.
export function formatJobType(jobType: string) {
  return jobType
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
}

// Strips HTML tags from a stored job description and collapses extra whitespace into a single readable string.
// It accepts the raw description text from a jobs table row and returns plain text for display on each JobCard.
// Created so listing cards show clean copy instead of the HTML markup saved by the seed data.
export function formatDescription(description: string) {
  return description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

// Builds the jobs list URL for a given page number, returning /jobs for page 1 and /jobs?page=N for higher pages.
// It accepts a page number and is used by the jobs page pagination links for Previous, Next, and numbered pages.
// Created so pagination links stay consistent and page 1 does not need a query string.
export function pageHref(
  page: number,
  searchParams?: { toString(): string },
) {
  const params = new URLSearchParams(searchParams?.toString() ?? "");

  if (page <= 1) {
    params.delete("page");
  } else {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `/jobs?${query}` : "/jobs";
}

// Builds the list of page numbers to show in pagination by always including page 1, the last page, and the current page with its immediate neighbors.
// It accepts the current page and total page count, then filters to the valid range and sorts the result ascending.
// Used on the jobs page so the pagination controls stay compact while still offering first, last, and nearby pages.
export function visiblePages(current: number, total: number) {
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);

  return [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
}
