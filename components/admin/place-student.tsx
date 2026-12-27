"use client";

import { useState, type ReactElement } from "react";

import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { placeStudentAction } from "@/lib/schedule/actions";
import { labLabels, placeOf } from "@/lib/schedule/groups";
import type { Placement } from "@/lib/schedule/types";

/** The semester that each series is in now, by its code. */
export type Levels = Record<string, string>;

type Place = Omit<Placement, "roll">;

/** "2-2 with 24 Series, 1st 30" */
export const placeName = (
  { seriesCode, labGroup }: Place,
  levels: Levels,
): string =>
  [levels[seriesCode], seriesCode + " Series"].filter(Boolean).join(" with ") +
  ", " +
  labLabels[labGroup];

/** Puts a student in another semester or half than their roll says. */
export default function PlaceStudent({
  children,
  ...props
}: FormProps & { children: ReactElement }) {
  const [open, setOpen] = useState(false);
  const action = useScheduleAction();
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (action.pending) return;
        action.setError(null);
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Semester and group</DialogTitle>
          <DialogDescription>
            For a student who took a re-add, or sits with the other half. Their
            marks, results and XP stay.
          </DialogDescription>
        </DialogHeader>
        <PlaceForm {...props} action={action} close={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

type FormProps = {
  student: { roll: string; name: string };
  /** Where they are now. */
  place: Place;
  series: string[];
  levels: Levels;
  onPlaced: (message: string) => void;
};

function PlaceForm({
  student: { roll, name },
  place,
  series,
  levels,
  onPlaced,
  action,
  close,
}: FormProps & {
  action: ReturnType<typeof useScheduleAction>;
  close: () => void;
}) {
  const [seriesCode, setSeriesCode] = useState(place.seriesCode);
  const [labGroup, setLabGroup] = useState(place.labGroup);
  const usual = placeOf(roll);
  const same = (other: Place) =>
    seriesCode === other.seriesCode && labGroup === other.labGroup;
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void action.run(
          () => placeStudentAction({ roll, seriesCode, labGroup }),
          () => {
            onPlaced(
              `${name} (${roll}) is now in ${placeName({ seriesCode, labGroup }, levels)}.`,
            );
            close();
          },
        );
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="place-semester">Semester</Label>
        <Choice
          id="place-semester"
          label="Semester"
          placeholder="Choose a semester"
          className="w-full"
          value={seriesCode}
          options={series.map((code) => [
            code,
            levels[code]
              ? `${levels[code]} with ${code} Series`
              : `${code} Series, no semester now`,
          ])}
          onChange={setSeriesCode}
        />
        <p className="text-muted-foreground text-sm">
          They move on with this series when its next semester starts.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="place-group">Group</Label>
        <Choice
          id="place-group"
          label="Group"
          className="w-full"
          value={labGroup}
          options={[
            ["first", labLabels.first],
            ["second", labLabels.second],
          ]}
          onChange={(value) => setLabGroup(value as Place["labGroup"])}
        />
      </div>
      {!same(usual) && (
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
          The roll says {placeName(usual, levels)}.
          <Button
            type="button"
            variant="link"
            className="h-auto min-h-11 px-0 lg:min-h-0"
            onClick={() => {
              setSeriesCode(usual.seriesCode);
              setLabGroup(usual.labGroup);
            }}
          >
            Use that
          </Button>
        </div>
      )}
      <ActionError error={action.error} />
      <Button disabled={action.pending || same(place)}>
        {action.pending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
