import Link from "next/link";
import { PencilLine, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IntroDetails } from "@/lib/chat/intro";
import { listed } from "@/lib/schedule/names";

const PARTS = ["school", "college", "hometown"] as const;

/** The first message of a junior, ready to send. They see all of it before. */
export default function SendIntro({
  text,
  details,
  onSend,
  onEdit,
}: {
  text: string;
  details: IntroDetails;
  onSend: () => void;
  onEdit: () => void;
}) {
  const missing = PARTS.filter((part) => !details[part]);
  return (
    <section
      aria-label="Introduce yourself"
      className="grid w-full max-w-md gap-4 text-left"
    >
      <p
        lang="bn"
        className="bg-card rounded-2xl rounded-br-sm border px-4 py-3 text-base wrap-anywhere whitespace-pre-wrap"
      >
        {text}
      </p>
      {missing.length > 0 && (
        <p className="text-muted-foreground text-sm">
          <Link
            href="/dashboard/profile"
            className="text-action underline max-lg:-my-2.5 max-lg:inline-block max-lg:py-2.5"
          >
            Add your {listed([...missing])}
          </Link>{" "}
          to your profile, and it will be in this message.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button onClick={onSend}>
          <Send aria-hidden /> Send intro
        </Button>
        <Button variant="outline" onClick={onEdit}>
          <PencilLine aria-hidden /> Change it first
        </Button>
      </div>
    </section>
  );
}
