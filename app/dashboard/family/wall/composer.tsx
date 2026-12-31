"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Droplet, ImagePlus, X } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { counted } from "@/lib/schedule/names";
import { BLOOD_GROUPS } from "@/lib/student-profile";
import { cn } from "@/lib/utils";
import { askForBlood, writePost } from "@/lib/wall/actions";
import {
  LONGEST_POST,
  MOST_DONORS,
  MOST_PHOTOS,
  sizeText,
  STORAGE,
  UPLOAD_HEADER,
} from "@/lib/wall/rules";
import { preparePhoto } from "../memories/prepare";

type Item = {
  key: number;
  name: string;
  blob: Blob;
  picture: string;
  /** Once it is on the server. */
  id?: string;
};
type Room = { used: number; limit: number };

type Props = {
  me: { name: string; image: string | null };
  /** What their photos take, and what they have. */
  room: Room;
};

/** Where a post is written, on top of the Wall. The drop makes it ask for blood. */
export default function Composer(props: Props) {
  const [posted, setPosted] = useState(0);
  return (
    <>
      <Fields
        // The next post starts empty.
        key={posted}
        {...props}
        onDone={() => setPosted((posted) => posted + 1)}
      />
      <p role="status" className="sr-only">
        {posted > 0 && "Your post is on the Wall."}
      </p>
    </>
  );
}

let count = 0;

function Fields({ me, room, onDone }: Props & { onDone: () => void }) {
  const [body, setBody] = useState("");
  const [blood, setBlood] = useState(false);
  const [group, setGroup] = useState("");
  const [donors, setDonors] = useState("1");
  const [items, setItems] = useState<Item[]>([]);
  const [unread, setUnread] = useState<string[]>([]);
  const [reading, setReading] = useState(0);
  const [sent, setSent] = useState<number | null>(null);
  const [problem, setProblem] = useState<{
    error: string;
    full?: boolean;
  } | null>(null);
  const action = useScheduleAction([blood, group, donors, body].join("\n"));
  const chooser = useRef<HTMLInputElement>(null);
  const pictures = useRef(new Set<string>());
  const left = useRef(false);
  useEffect(() => {
    const made = pictures.current;
    left.current = false;
    return () => {
      left.current = true;
      for (const picture of made) URL.revokeObjectURL(picture);
    };
  }, []);

  const begun = !!body.trim() || items.length > 0;
  useEffect(() => {
    if (!begun) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [begun]);

  async function read(files: File[]) {
    const some = files.slice(0, MOST_PHOTOS - items.length);
    setProblem(null);
    setUnread(
      files.length > some.length
        ? [`A post can have ${counted(MOST_PHOTOS, "photo")}.`]
        : [],
    );
    setReading(some.length);
    // One at a time, because phones have little room for large photos.
    for (const file of some) {
      try {
        const { blob } = await preparePhoto(file);
        if (left.current) return;
        const picture = URL.createObjectURL(blob);
        pictures.current.add(picture);
        setItems((items) => [
          ...items,
          { key: ++count, name: file.name, blob, picture },
        ]);
      } catch {
        setUnread((lines) => [
          ...lines,
          `${file.name} could not be read. Save it as JPG or PNG and try again.`,
        ]);
      }
      setReading((reading) => reading - 1);
    }
  }

  async function send() {
    setProblem(null);
    setSent(0);
    const photos: string[] = [];
    for (const item of items) {
      // Those that arrived before something went wrong are not sent twice.
      const answer = item.id ? { id: item.id } : await sendPhoto(item.blob);
      if (left.current) return;
      if ("error" in answer) {
        setProblem(answer);
        return setSent(null);
      }
      photos.push(answer.id);
      setItems((items) =>
        items.map((one) =>
          one.key === item.key ? { ...one, id: answer.id } : one,
        ),
      );
      setSent(photos.length);
    }
    const done = await action.run<unknown>(() =>
      blood
        ? askForBlood({ body, group, donors: Number(donors), photos })
        : writePost({ body, photos }),
    );
    if (left.current) return;
    setSent(null);
    if (done) onDone();
  }

  const sending = sent !== null;
  const busy = sending || reading > 0;
  const open = begun || blood || busy;
  const question = blood
    ? "Where and when is the blood needed?"
    : "What’s on your mind?";
  return (
    <form
      aria-label="Write a post"
      data-guide="write-post"
      className="border-line has-[textarea:focus-visible]:border-ring grid gap-3 rounded-xl border p-3 transition-colors *:min-w-0 sm:p-4"
      onSubmit={(event) => {
        event.preventDefault();
        void send();
      }}
    >
      <div className="flex items-start gap-3">
        <PersonAvatar name={me.name} photo={me.image ?? undefined} size="md" />
        <Textarea
          aria-label={question}
          placeholder={question}
          rows={1}
          className={cn(
            "min-h-10 flex-1 rounded-none border-0 bg-transparent px-0 py-2 md:text-base",
            open && "min-h-20",
          )}
          maxLength={LONGEST_POST}
          value={body}
          disabled={sending}
          onChange={({ target }) => setBody(target.value)}
        />
      </div>
      {blood && (
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label htmlFor="blood-group">Blood group</Label>
            <Choice
              id="blood-group"
              label="Blood group"
              placeholder="Choose one"
              options={BLOOD_GROUPS.map((one) => [one, one])}
              value={group}
              onChange={setGroup}
              disabled={sending}
              className="w-full"
            />
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="blood-donors">Donors you need</Label>
            <Input
              id="blood-donors"
              type="number"
              required
              min={1}
              max={MOST_DONORS}
              value={donors}
              disabled={sending}
              onChange={({ target }) => setDonors(target.value)}
            />
          </div>
        </div>
      )}
      {!!items.length && (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {items.map((item) => (
            <li key={item.key} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- still on this device */}
              <img
                src={item.picture}
                alt={item.name}
                className="bg-muted aspect-square w-full rounded-lg object-cover"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={"Leave out " + item.name}
                title="Leave it out"
                disabled={sent !== null}
                className="absolute top-1 right-1 rounded-full"
                onClick={() => {
                  setProblem(null);
                  setItems((items) =>
                    items.filter(({ key }) => key !== item.key),
                  );
                }}
              >
                <X aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {unread.map((text) => (
        <p key={text} role="alert" className="text-danger text-sm">
          {text}
        </p>
      ))}
      {open && (
        <p className="text-muted-foreground text-sm">
          {blood
            ? "Everybody with this blood group is told at once. Whoever applies sends you their phone number in Chat, and you accept the donors you need. Every student who is signed in can see the post."
            : "Every student who is signed in can see it, with your name."}
          {items.length > 0 && (
            <>
              {" "}
              Ask your friends before you share a photo of them. Your photos use{" "}
              {sizeText(room.used)} of {sizeText(room.limit)}.{" "}
              <StorageLink>Your storage</StorageLink>
            </>
          )}
        </p>
      )}
      {sending && items.length > 0 && (
        <Progress aria-label="Photos sent" value={sent} max={items.length} />
      )}
      {problem && (
        <p role="alert" className="text-danger text-sm">
          {problem.error}{" "}
          {problem.full && <StorageLink>Get more storage</StorageLink>}
        </p>
      )}
      <ActionError error={action.error} />
      <div className="flex flex-wrap items-center gap-1">
        <input
          ref={chooser}
          type="file"
          aria-label="Photos for your post"
          // Phones then turn their own kind of photo into a JPG.
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(event) => {
            const files = [...(event.target.files ?? [])];
            // The same photo can be chosen again after it was taken away.
            event.target.value = "";
            void read(files);
          }}
        />
        <Button
          type="button"
          variant="ghost"
          className="px-3"
          disabled={busy || items.length >= MOST_PHOTOS}
          onClick={() => chooser.current?.click()}
        >
          <ImagePlus aria-hidden className="text-action" />
          {reading ? `Reading ${counted(reading, "photo")}…` : "Photos"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          data-guide="ask-blood"
          aria-pressed={blood}
          className={cn("px-3", blood && "bg-selected hover:bg-selected")}
          disabled={sending}
          onClick={() => setBlood(!blood)}
        >
          <Droplet
            aria-hidden
            className={cn("text-danger", blood && "fill-current")}
          />
          Ask for blood
        </Button>
        {open && (
          <Button
            className="ml-auto"
            disabled={busy || (blood ? !group || !body.trim() : !begun)}
          >
            {!sending
              ? "Post"
              : sent < items.length
                ? `Sending photo ${sent + 1} of ${items.length}…`
                : "Posting…"}
          </Button>
        )}
      </div>
    </form>
  );
}

/** Opens beside the Wall, so that nothing written here is lost. */
function StorageLink({ children }: { children: string }) {
  return (
    <Link
      href={STORAGE}
      target="_blank"
      className="text-action underline underline-offset-4"
    >
      {children}
    </Link>
  );
}

async function sendPhoto(
  blob: Blob,
): Promise<{ id: string } | { error: string; full?: boolean }> {
  const body = new FormData();
  body.set("photo", blob, "photo.jpg");
  try {
    const response = await fetch("/api/wall", {
      method: "POST",
      headers: { [UPLOAD_HEADER]: "1" },
      body,
    });
    const answer = await response.json().catch(() => null);
    if (response.ok && answer?.id) return { id: String(answer.id) };
    return {
      error: String(answer?.error ?? "A photo could not be saved."),
      full: !!answer?.full,
    };
  } catch {
    return { error: "The connection was lost. Try again." };
  }
}
