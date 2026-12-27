import type { ComponentProps } from "react";
import { Play } from "lucide-react";
import ListRow from "@/components/shared/list-row";

/** A lesson in a list, with the play icon that tells it from other rows. */
export default function LessonRow(
  props: Omit<ComponentProps<typeof ListRow>, "picture">,
) {
  return (
    <ListRow
      {...props}
      picture={
        <span className="border-action text-action grid size-10 shrink-0 place-items-center rounded-full border">
          <Play aria-hidden className="size-4" />
        </span>
      }
    />
  );
}
