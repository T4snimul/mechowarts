import ResourceLink from "@/components/shared/resource-link";
import Link from "next/link";
import { ArrowLeft, BookOpen, Link2, Play, Presentation } from "lucide-react";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { ListSection } from "@/components/shared/list-row";
import CoursePart from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { drivePreviewUrl } from "@/lib/schedule/drive";
import type { NoteView } from "@/lib/notes/data";
import { isVideo, pagesText, taka } from "@/lib/notes/words";
import type { CourseOption } from "@/lib/schedule/curriculum";
import { Buy, Draft, OwnerTools, PaymentRow, SellAgain } from "./note-tools";
import Reader from "./reader";

const linkKinds = {
  slide: { icon: Presentation, text: "Slides" },
  book: { icon: BookOpen, text: "Book" },
  video: { icon: Play, text: "Video" },
  link: { icon: Link2, text: "Link" },
};

/** One note: what it is, where to read it, and what goes with it. */
export default function NotePage({
  note,
  back,
  courses,
}: {
  note: NoteView;
  /** The materials of its course. */
  back: string;
  /** Where its owner can move it. */
  courses: CourseOption[];
}) {
  const paid = note.price !== null;
  const buying = paid && !note.full;
  return (
    <>
      <PageHeader
        eyebrow={
          <span className="flex items-center gap-3">
            <CoursePart
              code={note.course.code}
              lab={note.course.type === "lab"}
              size="sm"
            />
            <Link href={back} className="section-link">
              <ArrowLeft aria-hidden className="size-4" />
              {note.course.title}
            </Link>
          </span>
        }
        title={note.title}
        detail={status(note)}
        actions={
          <>
            {note.driveUrl && (
              <ResourceLink
                className={buttonVariants()}
                data-guide="open-note"
                fileTitle={note.title}
                href={note.driveUrl}
              >
                {drivePreviewUrl(note.driveUrl)
                  ? "Preview notes"
                  : "Open in Google Drive"}
              </ResourceLink>
            )}
            {(note.mine || note.admin) && (
              <OwnerTools note={note} courses={courses} back={back} />
            )}
          </>
        }
      />
      {!!note.payments.length && (
        <ListSection
          title="Payments to check"
          fold="note-payments"
          note={String(note.payments.length)}
        >
          {note.payments.map((payment) => (
            <PaymentRow
              key={payment.buyer.roll}
              id={note.id}
              payment={payment}
            />
          ))}
        </ListSection>
      )}
      <div className={paid ? "rail" : "stack"}>
        {paid && (
          <div className="stack">
            {note.mine && note.state === "draft" ? (
              <Draft note={note} />
            ) : (
              <>
                {note.mine && note.state === "published" && (
                  <section className="sheet grid gap-2">
                    <h2 className="text-section">
                      Your notes are on sale for {taka(note.price!)}
                    </h2>
                    <p className="text-muted-foreground max-w-prose text-base">
                      Everyone can see the first page. When someone pays, the
                      bell tells you, and you confirm it on this page.
                    </p>
                  </section>
                )}
                {note.mine && note.state === "archived" && (
                  <SellAgain id={note.id} pages={note.pages.length} />
                )}
                {buying && <Buy note={note} />}
                {buying && (
                  <h2 className="text-section">A look at the first page</h2>
                )}
                <Reader
                  key={String(note.full)}
                  id={note.id}
                  title={note.title}
                  pages={note.full ? note.pages : note.pages.slice(0, 1)}
                  total={note.pages.length}
                />
              </>
            )}
          </div>
        )}
        <div
          className={
            "sheet flex min-w-0 flex-col gap-6 " +
            (paid ? "max-[71.99rem]:order-first" : "")
          }
        >
          <div className="flex items-center gap-3">
            <PersonAvatar
              size="md"
              name={note.owner.name}
              photo={note.owner.image ?? undefined}
            />
            <p className="min-w-0 text-base wrap-anywhere">
              {note.mine ? "You" : note.owner.name}
              <span className="text-muted-foreground block text-sm">
                {note.owner.roll.slice(0, 2)} Series
              </span>
            </p>
          </div>
          {note.about && (
            <p className="max-w-prose text-base wrap-anywhere whitespace-pre-line">
              {note.about}
            </p>
          )}
          <section aria-label="Topics" className="grid gap-2">
            <h2 className="text-section">Topics</h2>
            {note.topics.length ? (
              <ul className="list-disc space-y-1 pl-5 text-base wrap-anywhere">
                {note.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            ) : (
              <p className="text-base">The whole course</p>
            )}
          </section>
          {!!note.links.length && (
            <section
              aria-label="Goes with"
              className="grid gap-2"
              data-guide="note-links"
            >
              <h2 className="text-section">Goes with</h2>
              <ul className="border-line divide-line divide-y border-t">
                {note.links.map((link, i) => {
                  const { icon: Icon, text } =
                    linkKinds[
                      link.kind === "link" && link.url && isVideo(link.url)
                        ? "video"
                        : link.kind
                    ];
                  const content = (
                    <>
                      <Icon
                        aria-hidden
                        className="text-muted-foreground size-5 shrink-0"
                      />
                      <span className="min-w-0 text-base wrap-anywhere">
                        {link.title}
                        <span className="text-muted-foreground block text-sm">
                          {text}
                          {link.kind === "link" &&
                            link.url &&
                            " · " +
                              new URL(link.url).hostname.replace(/^www\./, "")}
                        </span>
                      </span>
                    </>
                  );
                  const row = "flex items-center gap-3 py-3";
                  return (
                    <li key={i}>
                      {link.url ? (
                        <ResourceLink
                          fileTitle={link.title}
                          href={link.url}
                          className={row + " hover:bg-muted"}
                        >
                          {content}
                        </ResourceLink>
                      ) : (
                        <div className={row}>{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

function status(note: NoteView) {
  if (note.price === null) return "Free";
  const pages = pagesText(note.pages.length);
  if (note.state === "draft") return "Only you can see it until you publish";
  if (note.purchase?.state === "paid") return pages + ", yours to read";
  if (note.state === "archived") return pages + ", not on sale";
  if (note.ownerAway) return pages + ", can’t be bought now";
  if (note.mine) return `On sale for ${taka(note.price)}, ${pages}`;
  return pages + ", " + taka(note.price);
}
