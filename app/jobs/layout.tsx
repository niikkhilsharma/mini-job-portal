import { Suspense } from "react";
import JobsFilter from "./filters";

export default function JobsLayout({ children }: LayoutProps<"/jobs">) {
  return (
    <section className="my-6 flex gap-4">
      <div className="min-w-1/4">
        <Suspense fallback={<div>Loading Filters...</div>}>
          <JobsFilter />
        </Suspense>
      </div>
      <div className="">{children}</div>
    </section>
  );
}
