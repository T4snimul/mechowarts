import ConfirmAction from "@/components/shared/confirm-action";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Ellipsis,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { driveDownloadUrl, drivePreviewUrl } from "@/lib/schedule/drive";
type Kind = "book" | "slide";
const headings = {
  book: "Books",
  slide: "Lecture slides",
  submission: "Submissions",
};
export function ResourceSection({
  kind,
  count,
  onAdd,
  children,
}: {
  kind: keyof typeof headings;
  count: number;
  onAdd?: () => void;
  children: ReactNode;
}) {
  const heading = headings[kind];
  return (
    <section className="flex flex-col gap-3" aria-label={heading}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-section flex items-baseline gap-2">
          {heading}
          <span className="text-muted-foreground text-sm font-normal tabular-nums">
            {count}
          </span>
        </h2>
        {onAdd && (
          <Button variant="outline" onClick={onAdd}>
            <Plus aria-hidden />
            Add {kind}
          </Button>
        )}
      </div>
      {children}
    </section>
  );
}
type Controls = {
  edit: () => void;
  remove: () => void;
  /** Only where the order can change, and there is something to pass. */
  up?: () => void;
  down?: () => void;
  pending: boolean;
};
export function ResourceRow({
  id,
  kind,
  title,
  url,
  details,
  children,
  controls,
}: {
  id?: string;
  kind: Kind;
  title: string;
  url: string | null;
  details?: ReactNode;
  children?: ReactNode;
  controls?: Controls;
}) {
  const preview = drivePreviewUrl(url);
  const download = driveDownloadUrl(url);
  const more = !!controls && !!(controls.up || controls.down);
  const question = controls && {
    title: "Delete this " + kind + "?",
    description:
      "“" + title + "” will be deleted from this course for everyone.",
    confirm: "Delete " + kind,
    onConfirm: controls.remove,
  };
  return (
    <li id={id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
      <div className="flex min-w-0 flex-[1_1_16rem] flex-col gap-1 py-1">
        {url ? (
          <a
            href={preview ?? url}
            target="_blank"
            rel="noreferrer"
            aria-label={(preview ? "Preview " : "Open ") + title}
            className="text-action text-base font-semibold wrap-anywhere hover:underline"
          >
            {title}
          </a>
        ) : (
          <p className="text-base font-semibold wrap-anywhere">{title}</p>
        )}
        {details}
        {children}
      </div>
      <div className="text-muted-foreground flex items-center max-sm:-ml-3">
        {download && (
          <Button variant="ghost" size="icon" asChild>
            <a
              href={download}
              title="Download"
              aria-label={"Download " + title}
            >
              <Download />
            </a>
          </Button>
        )}
        {controls && question && (
          <>
            <Button
              variant="ghost"
              size="icon"
              title={"Edit " + kind}
              aria-label={"Edit " + title}
              onClick={controls.edit}
            >
              <Pencil />
            </Button>
            {more ? (
              <MoreActions
                title={title}
                controls={controls}
                question={question}
              />
            ) : (
              <ConfirmAction {...question}>
                <Button
                  variant="ghost"
                  size="icon"
                  title={"Delete " + kind}
                  aria-label={"Delete " + title}
                  className="hover:text-destructive"
                  disabled={controls.pending}
                >
                  <Trash2 aria-hidden />
                </Button>
              </ConfirmAction>
            )}
          </>
        )}
      </div>
    </li>
  );
}

function MoreActions({
  title,
  controls: { up, down, pending },
  question,
}: {
  title: string;
  controls: Controls;
  question: ComponentProps<typeof ConfirmAction>;
}) {
  const [asking, setAsking] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            ref={button}
            variant="ghost"
            size="icon"
            title="More"
            aria-label={"More for " + title}
          >
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {up && (
            <DropdownMenuItem disabled={pending} onSelect={up}>
              <ArrowUp aria-hidden />
              Move up
            </DropdownMenuItem>
          )}
          {down && (
            <DropdownMenuItem disabled={pending} onSelect={down}>
              <ArrowDown aria-hidden />
              Move down
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            variant="destructive"
            disabled={pending}
            onSelect={() => setAsking(true)}
          >
            <Trash2 aria-hidden />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {/* Outside the menu, which is gone once something in it is chosen. */}
      <ConfirmAction
        {...question}
        open={asking}
        onOpenChange={setAsking}
        returnTo={button}
      />
    </>
  );
}
