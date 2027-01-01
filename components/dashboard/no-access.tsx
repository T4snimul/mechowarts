import Link from "next/link";
import PageNote from "@/components/dashboard/page-note";
import { Button } from "@/components/ui/button";

/** Shown when someone opens a page that is not for them. */
export default function NoAccess({
  title = "This page is for representatives",
  children = "Your class representative and the administrators manage it.",
  href = "/dashboard",
  link = "Go to Today",
}: {
  title?: string;
  children?: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="page-width">
      <PageNote
        title={title}
        action={
          <Button asChild>
            <Link href={href}>{link}</Link>
          </Button>
        }
      >
        {children}
      </PageNote>
    </div>
  );
}
