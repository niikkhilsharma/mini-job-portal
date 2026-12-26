import { JobCardPreview } from "@/components/jobs/JobCardPreview";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Find your next role</h1>
      <p className="mt-2 text-muted">
        Browse jobs and companies, then save the ones you want to revisit.
      </p>
      <div className="mt-8 max-w-3xl">
        <JobCardPreview />
      </div>
    </main>
  );
}
