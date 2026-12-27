"use client";

import { useId, useState, type ReactElement } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changeMemory } from "@/lib/memories/actions";
import { LONGEST_CAPTION, type Memory } from "@/lib/memories/words";
import { todayInDhaka } from "@/lib/schedule/dates";

export default function EditPhoto({
  photo,
  onOpenChange,
  children,
}: {
  photo: Memory;
  onOpenChange: (open: boolean) => void;
  children: ReactElement;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const action = useScheduleAction();
  const change = (open: boolean) => {
    setOpen(open);
    onOpenChange(open);
  };
  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Change this photo</DialogTitle>
        </DialogHeader>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void action.run(
              () =>
                changeMemory({
                  id: photo.id,
                  caption: String(form.get("caption")),
                  takenOn: String(form.get("takenOn")),
                }),
              () => change(false),
            );
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor={id + "caption"}>Caption (optional)</Label>
            <Input
              id={id + "caption"}
              name="caption"
              defaultValue={photo.caption}
              maxLength={LONGEST_CAPTION}
              autoComplete="off"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={id + "day"}>Day it was taken</Label>
            <Input
              id={id + "day"}
              name="takenOn"
              type="date"
              required
              max={todayInDhaka()}
              defaultValue={photo.takenOn ?? ""}
            />
          </div>
          <ActionError error={action.error} />
          <Button disabled={action.pending}>
            {action.pending ? "Saving…" : "Save"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
