import Link from "next/link";
import PageNote from "@/components/dashboard/page-note";
import { Button } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <div className="page-width">
      <PageNote
        title="Page not found"
        action={
          <Button asChild>
            <Link href="/dashboard">Go to Today</Link>
          </Button>
        }
      >
        This page does not exist or has moved. Use the menu to find what you
        need.
      </PageNote>
    </div>
  );
}
