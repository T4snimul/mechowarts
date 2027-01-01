"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Droplet, MessageSquare } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import ConfirmAction from "@/components/shared/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { counted } from "@/lib/schedule/names";
import { changeDonor, offerBlood } from "@/lib/wall/actions";
import type { BloodRequest } from "@/lib/wall/data";
import { cn } from "@/lib/utils";
import type { DonorChange } from "@/lib/wall/rules";

type Props = {
  post: string;
  author: string;
  blood: BloodRequest;
  /** The number of the viewer, to begin with. */
  phone: string;
  /** To apply is the main thing to do on the page. */
  main?: boolean;
};

const nth = ["First", "Second", "Third", "Fourth"];

/** One place for each donor: found, or dashed while it is still free. */
function Places({ needed, found }: { needed: number; found: number }) {
  if (needed > nth.length)
    return (
      <p className="text-base tabular-nums">
        {found} of {counted(needed, "donor")} found
      </p>
    );
  return (
    <ul className="flex flex-wrap gap-2">
      {nth.slice(0, needed).map((word, i) => {
        const there = i < found;
        const Icon = there ? Check : Droplet;
        return (
          <li
            key={word}
            className={cn(
              "text-ink flex min-h-10 items-center gap-2 rounded-md border px-3 text-sm font-medium",
              there
                ? "bg-selected border-transparent"
                : "border-danger border-dashed",
            )}
          >
            <Icon
              aria-hidden
              className={cn("size-4", there ? "text-action" : "text-danger")}
            />
            {needed > 1 ? word + " donor" : "Donor"}{" "}
            {there ? "found" : "needed"}
          </li>
        );
      })}
    </ul>
  );
}

/** How far a request is, and what the viewer can do about it. */
export default function Blood({ post, author, blood, phone, main }: Props) {
  const { group, needed, found, completed, donors, offer } = blood;
  return (
    <div className="grid gap-4">
      {completed ? (
        <p className="text-base">Completed. Thank you to everybody who gave.</p>
      ) : (
        <Places needed={needed} found={found} />
      )}
      {donors ? (
        <Donors post={post} donors={donors} full={found >= needed} />
      ) : offer ? (
        <Offer
          key={offer.state}
          post={post}
          author={author}
          offer={offer}
          full={found >= needed}
        />
      ) : !blood.issue ? (
        <Apply
          post={post}
          author={author}
          group={group}
          phone={phone}
          main={main}
        />
      ) : (
        !completed && (
          <p className="text-muted-foreground text-base">
            {blood.unknown && found < needed ? (
              <>
                Do you have {group} blood?{" "}
                <Link
                  href="/dashboard/profile"
                  className="text-action underline"
                >
                  Add your blood group
                </Link>{" "}
                to apply.
              </>
            ) : (
              blood.issue
            )}
          </p>
        )
      )}
    </div>
  );
}

function Apply({
  post,
  author,
  group,
  phone,
  main,
}: Omit<Props, "blood"> & { group: string }) {
  const [open, setOpen] = useState(false);
  const [number, setNumber] = useState(phone);
  const action = useScheduleAction(number);
  const dialog = (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={main ? "default" : "outline"}
          className={main ? "max-sm:w-full" : undefined}
        >
          Apply to give blood
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Give {group} blood?</DialogTitle>
          <DialogDescription className="text-base">
            Your phone number is sent to {author} in Chat right away, so that
            they can call you. They then accept donors. You can cancel until the
            donation is completed.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            void action.run(
              () => offerBlood({ post, phone: number }),
              () => setOpen(false),
            );
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor={"phone-" + post}>Your phone number</Label>
            <Input
              id={"phone-" + post}
              type="tel"
              autoComplete="tel"
              required
              placeholder="01712345678"
              value={number}
              onChange={({ target }) => setNumber(target.value)}
            />
          </div>
          <ActionError error={action.error} />
          <Button disabled={action.pending}>
            {action.pending ? "Sending…" : "Send my number and apply"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2",
        main && "border-line border-t pt-4",
      )}
    >
      {dialog}
      {main && (
        <p className="text-muted-foreground min-w-0 flex-1 basis-56 text-sm">
          You confirm your phone number first. Only {author} gets it, as a chat
          message.
        </p>
      )}
    </div>
  );
}

/** What the viewer offered, and the way out of it. */
function Offer({
  post,
  author,
  offer: { id, state },
  full,
}: {
  post: string;
  author: string;
  offer: NonNullable<BloodRequest["offer"]>;
  full: boolean;
}) {
  const action = useScheduleAction();
  if (state === "done")
    return <p className="text-base">You gave blood here. Thank you.</p>;
  if (state === "declined")
    return (
      <p className="text-muted-foreground text-base">
        {author} cancelled your donation. You don’t have to come.
      </p>
    );
  return (
    <div className="grid gap-3">
      <p className="text-base">
        {state === "accepted"
          ? `${author} accepted your donation and counts on you.`
          : full
            ? "Enough donors are accepted. You are asked if one of them cancels."
            : `You applied. ${author} has your phone number and can accept you.`}
      </p>
      <ConfirmAction
        title="Cancel your donation?"
        description={`${author} is told at once, so that they can look for somebody else.`}
        confirm="Cancel my donation"
        keep="Keep it"
        onConfirm={() =>
          void action.run(() =>
            changeDonor({ post, donor: id, change: "cancel" }),
          )
        }
      >
        <Button
          variant="ghost"
          className="text-danger -ml-4 w-fit"
          disabled={action.pending}
        >
          Cancel my donation
        </Button>
      </ConfirmAction>
      <ActionError error={action.error} />
    </div>
  );
}

/** Everybody who applied. Only the author sees them. */
function Donors({
  post,
  donors,
  full,
}: {
  post: string;
  donors: NonNullable<BloodRequest["donors"]>;
  full: boolean;
}) {
  if (!donors.length)
    return (
      <p className="text-muted-foreground text-base">
        Nobody applied yet. Whoever does is listed here, with their phone number
        in your chat.
      </p>
    );
  return (
    <ul className="border-line divide-line divide-y border-t">
      {donors.map((donor) => (
        <Donor key={donor.id} post={post} donor={donor} full={full} />
      ))}
    </ul>
  );
}

const states = {
  waiting: "Applied",
  accepted: "Accepted",
  declined: "Cancelled",
  done: "Gave blood",
};

function Donor({
  post,
  donor: { id, roll, name, image, state },
  full,
}: {
  post: string;
  donor: NonNullable<BloodRequest["donors"]>[number];
  full: boolean;
}) {
  const action = useScheduleAction(state);
  const change = (change: DonorChange) =>
    void action.run(() => changeDonor({ post, donor: id, change }));
  return (
    <li className="flex flex-wrap items-center gap-3 py-3">
      <PersonAvatar name={name} photo={image ?? undefined} size="md" />
      <div className="min-w-0 flex-1 basis-40">
        <p className="text-base font-semibold wrap-anywhere">{name}</p>
        <p className="text-muted-foreground text-sm">{states[state]}</p>
      </div>
      {state !== "done" && (
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="ghost" size="icon">
            <Link
              href={"/dashboard/chat?thread=" + roll}
              prefetch={false}
              aria-label={"Chat with " + name}
              title="Chat"
            >
              <MessageSquare aria-hidden />
            </Link>
          </Button>
          <ConfirmAction
            title={`Cancel with ${name}?`}
            description="They are told that they don’t have to come, and can’t apply to this post again."
            confirm="Cancel this donor"
            keep="Keep them"
            onConfirm={() => change("cancel")}
          >
            <Button
              variant="ghost"
              className="text-danger"
              disabled={action.pending}
              aria-label={"Cancel with " + name}
            >
              Cancel
            </Button>
          </ConfirmAction>
          {state === "waiting" && !full && (
            <Button
              variant="outline"
              disabled={action.pending}
              aria-label={"Accept " + name}
              onClick={() => change("accept")}
            >
              Accept
            </Button>
          )}
          {state === "accepted" && (
            <ConfirmAction
              title={`Did ${name} give blood?`}
              description="This completes their donation and thanks them with XP and a badge. It can’t be changed afterwards."
              confirm="Yes, it is completed"
              keep="Not yet"
              tone="default"
              onConfirm={() => change("done")}
            >
              <Button
                variant="outline"
                disabled={action.pending}
                aria-label={`Mark the donation of ${name} as completed`}
              >
                Mark completed
              </Button>
            </ConfirmAction>
          )}
        </div>
      )}
      <ActionError error={action.error} className="basis-full" />
    </li>
  );
}
