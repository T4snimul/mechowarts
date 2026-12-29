"use client";

import { useEffect, useId, useRef, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, X } from "lucide-react";
import { useAskFirst } from "@/components/shared/use-ask-first";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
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
import {
  LONGEST_CAPTION,
  MOST_AT_ONCE,
  photosText,
  UPLOAD_HEADER,
} from "@/lib/memories/words";
import { todayInDhaka } from "@/lib/schedule/dates";
import { cn } from "@/lib/utils";
import { preparePhoto } from "./prepare";

type Item = {
  key: number;
  name: string;
  blob: Blob;
  picture: string;
  caption: string;
  takenOn: string;
  error?: string;
};

/** Photos of a series, with a caption and a day for each, sent together. */
export default function AddPhotos({
  code,
  children,
}: {
  code: string;
  children: ReactElement;
}) {
  const [open, setOpen] = useState(false);
  const ask = useAskFirst(open, setOpen);
  return (
    <Sheet open={open} onOpenChange={ask.onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        className="overflow-y-auto sm:max-w-xl"
        onChange={ask.onChange}
      >
        {ask.question}
        <SheetHeader>
          <SheetTitle>Add photos to {code} Series</SheetTitle>
          <SheetDescription>
            Only {code} Series and the administrator can see them, with your
            name. The place a photo was taken is never sent. Ask your friends
            before you share a photo of them.
          </SheetDescription>
        </SheetHeader>
        <Chosen code={code} onDone={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

let count = 0;

function Chosen({ code, onDone }: { code: string; onDone: () => void }) {
  const id = useId();
  const router = useRouter();
  const [items, setItems] = useState<Item[]>([]);
  const [unread, setUnread] = useState<string[]>([]);
  const [reading, setReading] = useState(0);
  const [sent, setSent] = useState<{ done: number; all: number } | null>(null);
  const [over, setOver] = useState(false);
  const left = useRef(false);
  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
    };
  }, []);

  const set = (key: number, change: Partial<Item>) =>
    setItems((items) =>
      items.map((item) => (item.key === key ? { ...item, ...change } : item)),
    );
  const drop = (item: Item) => {
    URL.revokeObjectURL(item.picture);
    setItems((items) => items.filter(({ key }) => key !== item.key));
  };

  async function read(files: File[]) {
    const room = MOST_AT_ONCE - items.length;
    const some = files.slice(0, room);
    setUnread(
      files.length > room
        ? [`Only ${photosText(MOST_AT_ONCE)} fit at a time.`]
        : [],
    );
    setReading(some.length);
    // One at a time, because phones have little room for large photos.
    for (const file of some) {
      try {
        const photo = await preparePhoto(file);
        if (left.current) return;
        const picture = URL.createObjectURL(photo.blob);
        setItems((items) => [
          ...items,
          { ...photo, key: ++count, name: file.name, picture, caption: "" },
        ]);
      } catch {
        setUnread((names) => [
          ...names,
          `${file.name} could not be read. Save it as JPG or PNG and try again.`,
        ]);
      }
      setReading((reading) => reading - 1);
    }
  }

  async function send() {
    const waiting = [...items];
    setSent({ done: 0, all: waiting.length });
    let failed = 0;
    const worker = async () => {
      for (let item = waiting.shift(); item; item = waiting.shift()) {
        const error = await sendPhoto(code, item);
        if (error) {
          failed++;
          set(item.key, { error });
        } else drop(item);
        setSent((sent) => sent && { ...sent, done: sent.done + 1 });
      }
    };
    await Promise.all([worker(), worker()]);
    router.refresh();
    if (left.current) return;
    setSent(null);
    if (!failed) onDone();
  }

  const busy = !!sent || reading > 0;
  return (
    <form
      className="contents"
      onSubmit={(event) => {
        event.preventDefault();
        void send();
      }}
    >
      <SheetBody className="gap-5">
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            if (!busy) void read([...event.dataTransfer.files]);
          }}
          className={cn(
            "border-dash has-focus-visible:ring-ring/40 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-center has-focus-visible:ring-3",
            items.length ? "py-4" : "py-12",
            over && "border-action bg-selected",
            busy && "pointer-events-none opacity-60",
          )}
        >
          <ImagePlus aria-hidden className="text-action size-7" />
          <span className="text-action text-base font-semibold">
            {reading
              ? `Reading ${photosText(reading)}…`
              : items.length
                ? "Choose more"
                : "Choose photos"}
          </span>
          {!items.length && (
            <span className="text-muted-foreground text-sm">
              Up to {MOST_AT_ONCE} at a time. On a computer you can also drop
              them here.
            </span>
          )}
          <input
            type="file"
            // Phones then turn their own kind of photo into a JPG.
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={busy}
            className="sr-only"
            onChange={(event) => {
              const files = [...(event.target.files ?? [])];
              // The same photo can be chosen again after it was taken away.
              event.target.value = "";
              void read(files);
            }}
          />
        </label>
        {unread.map((text) => (
          <p key={text} role="alert" className="text-danger text-sm">
            {text}
          </p>
        ))}
        <ul className="divide-line divide-y">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 py-4 first:pt-0">
              {/* eslint-disable-next-line @next/next/no-img-element -- still on this device */}
              <img
                src={item.picture}
                alt={item.name}
                className="bg-muted size-24 shrink-0 rounded-lg object-cover"
              />
              <div className="grid min-w-0 flex-1 gap-2">
                <Input
                  aria-label={"Caption for " + item.name}
                  placeholder="Caption (optional)"
                  value={item.caption}
                  maxLength={LONGEST_CAPTION}
                  autoComplete="off"
                  disabled={!!sent}
                  onChange={(event) =>
                    set(item.key, { caption: event.target.value })
                  }
                />
                <div className="flex items-center gap-2">
                  <Input
                    id={id + item.key}
                    type="date"
                    aria-label={"Day " + item.name + " was taken"}
                    required
                    min="2000-01-01"
                    max={todayInDhaka()}
                    value={item.takenOn}
                    disabled={!!sent}
                    onChange={(event) =>
                      set(item.key, { takenOn: event.target.value })
                    }
                    className="min-w-0 flex-1"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={"Leave out " + item.name}
                    title="Leave it out"
                    disabled={!!sent}
                    onClick={() => drop(item)}
                  >
                    <X aria-hidden />
                  </Button>
                </div>
                {item.error && (
                  <p role="alert" className="text-danger text-sm">
                    {item.error}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {!!items.length && (
          <SheetFooter>
            {sent && (
              <Progress
                aria-label="Photos added"
                value={sent.done}
                max={sent.all}
              />
            )}
            <Button disabled={busy}>
              {sent
                ? `Adding ${Math.min(sent.done + 1, sent.all)} of ${sent.all}…`
                : items.some(({ error }) => error)
                  ? "Try again"
                  : "Add " + photosText(items.length)}
            </Button>
          </SheetFooter>
        )}
      </SheetBody>
    </form>
  );
}

/** Sends one photo. Says what went wrong, or nothing when it is there. */
async function sendPhoto(code: string, { blob, caption, takenOn }: Item) {
  const body = new FormData();
  body.set("series", code);
  body.set("caption", caption);
  body.set("takenOn", takenOn);
  body.set("photo", blob, "photo.jpg");
  try {
    const response = await fetch("/api/memories", {
      method: "POST",
      headers: { [UPLOAD_HEADER]: "1" },
      body,
    });
    if (response.ok) return;
    const answer = await response.json().catch(() => null);
    return String(answer?.error ?? "This photo could not be saved.");
  } catch {
    return "The connection was lost. Try again.";
  }
}
