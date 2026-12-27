"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { JobCard } from "@/components/jobs/JobCard";
import { getJobs } from "@/lib/api/jobs";
import {
  formatDescription,
  formatJobType,
  pageHref,
  parseLimit,
  parsePage,
  postedDateFormatter,
} from "@/lib/utils";
import { JOBS_PAGE_SIZE } from "@/lib/constants";

type Job = {
  id: number;
  title: string;
  companyName: string;
  companyImage: string;
  location: string;
  jobType: string;
  experience: string;
  salary: string;
  description: string;
  postedAt: string;
  applicants: number;
};

type JobsResponse = {
  jobs: Job[];
  totalJobs: number;
  hasMore: boolean;
  hasPrevious: boolean;
  limit: number;
};

export function Jobs() {
  const searchParams = useSearchParams();
  const currentPage = parsePage(searchParams.get("page") ?? undefined);
  const limit = parseLimit(searchParams.get("limit") ?? undefined);
  const jobTypes = searchParams.getAll("jobType");

  // Queries
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["jobs", currentPage, limit, jobTypes],
    queryFn: () => getJobs(currentPage, limit, jobTypes),
    staleTime: 1000 * 60 * 1, // 1 min
    gcTime: 1000 * 60 * 5, // 5 min
  });

  if (isLoading) {
    return <p>Loading</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  const jobsResponse = data as JobsResponse | undefined;
  const jobs = jobsResponse?.jobs;

  if (!jobs) {
    return <div>{isLoading}</div>;
  }

  const totalPages = Math.ceil(
    jobsResponse.totalJobs / (limit ?? JOBS_PAGE_SIZE),
  );

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (page) =>
      page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1,
  );

  return (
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
          postedDate={postedDateFormatter.format(new Date(job.postedAt))}
          description={formatDescription(job.description)}
          salary={job.salary}
          applicants={job.applicants}
        />
      ))}

      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* {jobsResponse.hasPrevious ? (
          <Button
            variant="outline"
            onClick={() => router.push(pageHref(currentPage - 1))}
          >
            Previous
          </Button>
        ) : null} */}
        {pages.map((page, indx) => (
          <div key={page} className="flex items-center gap-2">
            {indx > 0 && page - pages[indx - 1] !== 1 ? (
              <span className="px-1 text-sm text-muted">...</span>
            ) : null}
            <Link
              href={pageHref(page, searchParams)}
              aria-current={currentPage === page ? "page" : undefined}
              className={
                currentPage === page
                  ? "inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white"
                  : "inline-flex h-9 items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-background"
              }
            >
              {page}
            </Link>
          </div>
        ))}
        {/* {jobsResponse.hasMore ? (
          <Button
            variant="outline"
            onClick={() => router.push(pageHref(currentPage + 1))}
          >
            Next
          </Button>
        ) : null} */}
      </div>
    </div>
  );
}
