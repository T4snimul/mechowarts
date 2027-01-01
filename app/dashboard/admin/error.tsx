"use client";

import PageNote from "@/components/dashboard/page-note";
import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="page-width">
      <PageNote
        title="Administration did not load"
        action={<Button onClick={reset}>Try again</Button>}
      >
        Series, users and roles could not be read just now. Try again in a
        moment.
      </PageNote>
    </div>
  );
}
