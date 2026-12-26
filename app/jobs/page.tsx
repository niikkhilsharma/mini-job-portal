import { Fragment, Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { JobCard } from "@/components/jobs/JobCard";
import { JOBS_PAGE_SIZE } from "@/lib/constants";
import { prisma } from "@/lib/db";
import {
  formatDescription,
  formatJobType,
  pageHref,
  parsePage,
  postedDateFormatter,
  visiblePages,
} from "@/lib/utils";

export default function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Jobs</h1>
      <p className="mt-2 text-muted">Open roles from companies hiring now.</p>
      <Suspense fallback={<p className="mt-8 text-muted">Loading jobs...</p>}>
        <JobsList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function JobsList({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { page } = await searchParams;
  const currentPage = parsePage(page);
  const [jobs, totalJobs] = await Promise.all([
    prisma.job.findMany({
      skip: (currentPage - 1) * JOBS_PAGE_SIZE,
      take: JOBS_PAGE_SIZE,
      orderBy: { postedAt: "desc" },
    }),
    prisma.job.count(),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalJobs / JOBS_PAGE_SIZE));

  if (totalJobs > 0 && currentPage > totalPages) {
    redirect(pageHref(totalPages));
  }

  if (jobs.length === 0) {
    return <p className="mt-8 text-muted">No jobs found.</p>;
  }

  const pages = visiblePages(currentPage, totalPages);
  const rangeStart = (currentPage - 1) * JOBS_PAGE_SIZE + 1;
  const rangeEnd = rangeStart + jobs.length - 1;

  return (
    <div className="mt-8 flex flex-col gap-6">
      <p className="text-sm text-muted">
        Showing {rangeStart}-{rangeEnd} of {totalJobs} jobs
      </p>

      <div className="flex flex-col gap-4">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            companyImage={job.companyImage}
            title={job.title}
            companyName={job.companyName}
            jobType={formatJobType(job.jobType)}
            experience={job.experience}
            location={job.location}
            postedDate={postedDateFormatter.format(job.postedAt)}
            description={formatDescription(job.description)}
            salary={job.salary}
            applicants={job.applicants}
          />
        ))}
      </div>

      <nav
        aria-label="Jobs pagination"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {currentPage > 1 ? (
          <Link
            href={pageHref(currentPage - 1)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
          >
            Previous
          </Link>
        ) : (
          <span className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted opacity-50">
            Previous
          </span>
        )}

        {pages.map((pageNumber, index) => (
          <Fragment key={pageNumber}>
            {index > 0 && pageNumber - pages[index - 1] > 1 ? (
              <span className="px-1 text-sm text-muted">...</span>
            ) : null}
            <Link
              href={pageHref(pageNumber)}
              aria-current={currentPage === pageNumber ? "page" : undefined}
              className={
                currentPage === pageNumber
                  ? "rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white"
                  : "rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
              }
            >
              {pageNumber}
            </Link>
          </Fragment>
        ))}

        {currentPage < totalPages ? (
          <Link
            href={pageHref(currentPage + 1)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
          >
            Next
          </Link>
        ) : (
          <span className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted opacity-50">
            Next
          </span>
        )}
      </nav>
    </div>
  );
}
