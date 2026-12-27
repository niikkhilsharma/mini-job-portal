import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { parseLimit, parsePage } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const currentPage = parsePage(
    request.nextUrl.searchParams.get("page") ?? undefined,
  );
  const limit = parseLimit(
    request.nextUrl.searchParams.get("limit") ?? undefined,
  );
  const jobTypes = request.nextUrl.searchParams.getAll("jobType");
  const where = jobTypes.length > 0 ? { jobType: { in: jobTypes } } : {};

  const [jobs, totalJobs] = await Promise.all([
    prisma.job.findMany({
      where,
      skip: (currentPage - 1) * limit,
      take: limit,
      orderBy: [{ postedAt: "desc" }, { id: "desc" }],
    }),
    prisma.job.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalJobs / limit));

  return Response.json({
    jobs,
    totalJobs,
    hasMore: currentPage < totalPages,
    hasPrevious: currentPage > 1,
    limit,
  });
}
