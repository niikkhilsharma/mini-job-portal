"use client";

import type { ReactNode } from "react";
import {
  Briefcase,
  Clock,
  DollarSign,
  EllipsisVertical,
  IndianRupee,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card/card";

export type JobCardProps = {
  companyImage: string;
  title: string;
  companyName: string;
  jobType: string;
  experience: string;
  location: string;
  postedDate: string;
  description: ReactNode;
  salary: string;
  applicants: number;
  onApply?: () => void;
  urgent?: boolean;
};

function SalaryIcon({ salary }: { salary: string }) {
  const Icon = salary.includes("₹") ? IndianRupee : DollarSign;

  return (
    <span className="inline-flex size-7 items-center justify-center rounded-full border border-primary/30 text-primary">
      <Icon aria-hidden className="size-3.5" />
    </span>
  );
}

export function JobCard({
  companyImage,
  title,
  companyName,
  jobType,
  experience,
  location,
  postedDate,
  description,
  salary,
  applicants,
  onApply,
  urgent = false,
}: JobCardProps) {
  return (
    <Card
      className="bg-background"
      media={
        // Company logos may come from arbitrary URLs, so a plain img is used.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={companyImage}
          alt={`${companyName} logo`}
          className="size-12 rounded-full object-cover"
        />
      }
      title={
        <span className="inline-flex flex-wrap items-center gap-2">
          {title}
          {urgent ? (
            <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-white">
              Urgent
            </span>
          ) : null}
        </span>
      }
      description={companyName}
      action={
        <button
          type="button"
          aria-label="More job actions"
          className="rounded-md p-1 text-muted transition-colors hover:text-foreground"
        >
          <EllipsisVertical aria-hidden className="size-4" />
        </button>
      }
      footer={
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <SalaryIcon salary={salary} />
              <span className="font-semibold text-foreground">{salary}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users aria-hidden className="size-4 text-primary" />
              <span>
                <span className="font-semibold text-foreground">{applicants}</span>{" "}
                Applied
              </span>
            </div>
          </div>
          <Button
            onClick={onApply ?? (() => undefined)}
            className="shrink-0 whitespace-nowrap"
          >
            Apply Now
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden className="size-4 text-muted" />
              {jobType}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase aria-hidden className="size-4 text-muted" />
              {experience}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 text-muted" />
              {location}
            </span>
          </div>
          <time className="shrink-0 text-sm text-muted">{postedDate}</time>
        </div>
        <div className="text-sm leading-6 text-muted">{description}</div>
      </div>
    </Card>
  );
}
