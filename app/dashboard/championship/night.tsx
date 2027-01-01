import type { ComponentProps } from "react";
import Bench from "@/components/shared/bench";
import PageHeader from "@/components/shared/page-header";
import Countdown from "./countdown";

/** The bench of the championship: what is next, and how long until then. */
export default function Night({
  until,
  ...header
}: ComponentProps<typeof PageHeader> & {
  until?: ComponentProps<typeof Countdown>;
}) {
  return (
    <Bench className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
      <div className="min-w-0 flex-1 basis-80">
        <PageHeader {...header} />
      </div>
      {until && <Countdown {...until} />}
    </Bench>
  );
}
