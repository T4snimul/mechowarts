"use client";

import PageNote from "@/components/dashboard/page-note";
import { Button } from "@/components/ui/button";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="page-width">
      <PageNote
        title="This page did not load"
        action={<Button onClick={reset}>Try again</Button>}
      >
        Check your connection and try again. The menu still works, so you can
        also open another page.
      </PageNote>
    </div>
  );
}
