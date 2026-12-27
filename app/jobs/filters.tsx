"use client";

import CheckBoxGroup from "@/components/ui/check-box-group";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

export default function JobsFilter() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const selectedJobTypes = searchParams.getAll("jobType");

  const handleFilterChange = (option: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const selected = params.getAll("jobType");

    params.delete("jobType");
    params.delete("page");

    const nextSelected = selected.includes(option)
      ? selected.filter((value) => value !== option)
      : [...selected, option];

    for (const value of nextSelected) {
      params.append("jobType", value);
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="rounded-xl border border-border bg-background p-6 text-foreground shadow-sm">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold text-foreground">Filters</h1>
        <p className="text-sm font-medium text-primary">Clear All</p>
      </div>
      <div>
        <div>
          <div>
            <label htmlFor="job-type">Job Type</label>
            <CheckBoxGroup
              options={["full-time", "part-time", "contract", "internship"]}
              selected={selectedJobTypes}
              allowMultiSelect={true}
              handleClick={handleFilterChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
