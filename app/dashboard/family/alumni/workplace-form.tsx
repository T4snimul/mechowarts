"use client";

import { useId, useState, type ReactElement } from "react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { useAskFirst } from "@/components/shared/use-ask-first";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { removeWorkplace, saveWorkplace } from "@/lib/alumni/actions";
import { placeLine, type Work } from "@/lib/alumni/words";
import PlaceField from "./place-field";

type Person = {
  roll: string;
  name: string;
  account: boolean;
  work: Work | null;
};

/** A button that opens the workplace of one graduate in a side panel. */
export default function WorkplaceForm({
  person,
  own = false,
  children,
}: {
  /** Nobody yet, when the administrator adds a graduate. */
  person?: Person;
  own?: boolean;
  children: ReactElement;
}) {
  const [open, setOpen] = useState(false);
  const ask = useAskFirst(open, setOpen);
  return (
    <Sheet open={open} onOpenChange={ask.onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        className="overflow-y-auto sm:max-w-md"
        onChange={ask.onChange}
      >
        {ask.question}
        <SheetHeader>
          <SheetTitle>
            {own
              ? "Where do you work?"
              : person
                ? `Where ${person.name} works`
                : "Add a graduate"}
          </SheetTitle>
          <SheetDescription>
            {own
              ? "Every student of the department can see this on the Alumni map. You can take it away at any time."
              : person
                ? "Every student of the department can see this on the Alumni map."
                : "For somebody who has no account. Ask them first, because every student of the department can see this."}
          </SheetDescription>
        </SheetHeader>
        <Fields person={person} own={own} onDone={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

function Fields({
  person,
  own,
  onDone,
}: {
  person?: Person;
  own: boolean;
  onDone: () => void;
}) {
  const id = useId();
  const action = useScheduleAction();
  const work = person?.work;
  const [place, setPlace] = useState<string>();
  const [placeIssue, setPlaceIssue] = useState(false);
  const [kept, setKept] = useState(!!work);
  const text = (
    name: string,
    label: string,
    more: React.ComponentProps<typeof Input> = {},
  ) => (
    <div className="grid gap-2">
      <Label htmlFor={id + name}>{label}</Label>
      <Input id={id + name} name={name} maxLength={100} {...more} />
    </div>
  );
  return (
    <form
      className="contents"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const typed = (name: string) => String(form.get(name) ?? "");
        setPlaceIssue(!place && !kept);
        if (!place && !kept) return;
        void action.run(
          () =>
            saveWorkplace({
              roll: person?.roll ?? typed("roll"),
              name: typed("name"),
              company: typed("company"),
              job: typed("job"),
              place,
            }),
          onDone,
        );
      }}
    >
      <SheetBody className="gap-5">
        {!person &&
          text("roll", "Roll number", {
            required: true,
            inputMode: "numeric",
            pattern: "[0-9]{2}08[0-9]{3}",
            maxLength: 7,
            title: "Seven digits, such as 2108001",
            placeholder: "2108001",
          })}
        {!person?.account &&
          text("name", "Name", {
            required: true,
            defaultValue: person?.name,
            autoComplete: "off",
          })}
        {text("company", "Company or university", {
          required: true,
          defaultValue: work?.company,
          autoComplete: own ? "organization" : "off",
        })}
        {text("job", "Job (optional)", {
          defaultValue: work?.job,
          placeholder: "Automation engineer",
          autoComplete: own ? "organization-title" : "off",
        })}
        <div className="grid gap-2">
          <Label htmlFor={id + "place"}>City</Label>
          <PlaceField
            id={id + "place"}
            first={work ? placeLine(work) : ""}
            onChange={(key) => {
              setPlace(key);
              setKept(false);
              setPlaceIssue(false);
            }}
          />
          {placeIssue && (
            <p role="alert" className="text-danger text-sm">
              Choose the city from the list.
            </p>
          )}
        </div>
        <SheetFooter>
          <ActionError error={action.error} className="w-full" />
          <Button disabled={action.pending}>
            {action.pending ? "Saving…" : "Show on the map"}
          </Button>
          {work && (
            <ConfirmAction
              title={own ? "Take your workplace away?" : "Take it away?"}
              description={`${own ? "Your" : person.name + "’s"} pin disappears from the map. It can be added again.`}
              confirm="Take away"
              onConfirm={() =>
                void action.run(
                  () => removeWorkplace({ roll: person.roll }),
                  onDone,
                )
              }
            >
              <Button
                type="button"
                variant="ghost"
                className="text-destructive"
                disabled={action.pending}
              >
                Take it off the map
              </Button>
            </ConfirmAction>
          )}
        </SheetFooter>
      </SheetBody>
    </form>
  );
}
