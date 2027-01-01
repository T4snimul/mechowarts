import ResourceLink from "@/components/shared/resource-link";
import ConfirmAction from "@/components/shared/confirm-action";
import { useRef, useState, type ComponentProps, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Download,
  Ellipsis,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
  note: "Notes",
};
type Fold = { open: boolean; onOpenChange: (open: boolean) => void };

/**
 * Whether a part of the materials is open. All start closed, until a link leads
 * into one with `&part=`, or something in it is shown.
 */
export function useFold(kind: keyof typeof headings, start = false): Fold {
  const asked = useSearchParams().get("part") === kind;
  const [open, onOpenChange] = useState(start || asked);
  const [before, setBefore] = useState(asked);
  if (before !== asked) {
    setBefore(asked);
    if (asked) onOpenChange(true);
  }
  return { open, onOpenChange };
}

export function ResourceSection({
  kind,
  count,
  fold,
  onAdd,
  add,
  children,
}: {
  kind: keyof typeof headings;
  count: number;
  /** It folds into its heading. Dialogs belong outside it then. */
  fold?: Fold;
  onAdd?: () => void;
  /** A button of its own, instead of the usual one. */
  add?: ReactNode;
  children: ReactNode;
}) {
  const heading = headings[kind];
  const title = (
    <span className="flex items-baseline gap-2">
      {heading}
      <span className="text-muted-foreground text-sm font-normal tabular-nums">
        {count}
      </span>
    </span>
  );
  const button =
    add ??
    (onAdd && (
      <Button variant="outline" onClick={onAdd}>
        <Plus aria-hidden />
        Add {kind}
      </Button>
    ));
  if (fold)
    return (
      <Collapsible asChild {...fold}>
        <section aria-label={heading} className="sheet sm:py-2.5">
          <div className="flex items-center gap-3">
            <h2 className="text-section min-w-0 flex-1">
              <CollapsibleTrigger className="group/part hover:bg-muted flex min-h-12 w-full items-center gap-3 rounded-sm py-3 text-left lg:-mx-2 lg:px-2">
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 -rotate-90 transition-transform group-data-[state=open]/part:rotate-0 motion-reduce:transition-none"
                />
                {title}
              </CollapsibleTrigger>
            </h2>
            {button}
          </div>
          <CollapsibleContent className="flex flex-col gap-3 pt-2 pb-2.5">
            {children}
          </CollapsibleContent>
        </section>
      </Collapsible>
    );
  return (
    <section className="sheet flex flex-col gap-3" aria-label={heading}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-section">{title}</h2>
        {button}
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
          <ResourceLink
            fileTitle={title}
            href={url}
            aria-label={(preview ? "Preview " : "Open ") + title}
            className="text-action text-base font-semibold wrap-anywhere hover:underline"
          >
            {title}
          </ResourceLink>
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
