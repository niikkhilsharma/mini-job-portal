import { Suspense } from "react";
import { Jobs } from "./Jobs";

export default function JobsPage() {
  return (
    <Suspense fallback={<p>Loading jobs...</p>}>
      <Jobs />
    </Suspense>
  );
}
