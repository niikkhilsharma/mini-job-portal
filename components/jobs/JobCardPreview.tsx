"use client";

import { JobCard } from "@/components/jobs/JobCard";

export function JobCardPreview() {
  return (
    <JobCard
      companyImage="/globe.svg"
      title="Senior Frontend Developer"
      companyName="Semrush"
      jobType="Full Time"
      experience="1 - 2 Year"
      location="NY, USA"
      postedDate="28 Mar 2023"
      description={
        <p>
          Lorem ipsum dolor sit amet consectetur. Dictum viverra facilisis dis
          scelerisque sed. Id venenatis faucibus condimentum elementum. Velit
          etiam et tincidunt purus amet quam at lacus.
        </p>
      }
      salary="$30k-40k /Month"
      applicants={49}
      urgent
      onApply={() => undefined}
    />
  );
}
