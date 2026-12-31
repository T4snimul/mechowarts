"use client";

import { Trash2 } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import { deletePost } from "@/lib/wall/actions";

export default function DeletePost({
  id,
  about,
}: {
  id: string;
  /** What else happens, such as to donors who counted on it. */
  about: string;
}) {
  const action = useScheduleAction();
  return (
    <>
      <ConfirmAction
        title="Delete this post?"
        description={about}
        confirm="Delete"
        onConfirm={() => void action.run(() => deletePost(id))}
      >
        <Button
          variant="ghost"
          size="icon"
          aria-label="Delete this post"
          title="Delete this post"
          disabled={action.pending}
          className="text-muted-foreground -mt-1 -mr-2"
        >
          <Trash2 aria-hidden />
        </Button>
      </ConfirmAction>
      <ActionError error={action.error} className="basis-full" />
    </>
  );
}
