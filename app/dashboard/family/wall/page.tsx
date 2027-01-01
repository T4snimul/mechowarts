import Link from "next/link";
import { z } from "zod";
import { when } from "@/app/dashboard/donate/when";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import Block from "@/components/shared/block";
import EmptyNote from "@/components/shared/empty-note";
import LinkedText from "@/components/shared/linked-text";
import PageHeader from "@/components/shared/page-header";
import PageLinks from "@/components/shared/page-links";
import ViewLinks from "@/components/shared/view-links";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { requireStudent } from "@/lib/student-session";
import { loadWall, type WallPost, type WallView } from "@/lib/wall/data";
import { cn } from "@/lib/utils";
import { postHref, sizeText, STORAGE, WALL } from "@/lib/wall/rules";
import { storageOf, type Storage } from "@/lib/wall/storage";
import Blood from "./blood";
import Composer from "./composer";
import DeletePost from "./delete-post";
import Drop from "./drop";
import Photos from "./photos";

export const metadata = { title: "Wall" };

const views: { id: WallView; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "blood", label: "Blood requests" },
  { id: "mine", label: "Yours" },
];
const href = (view: WallView, page = 1) => {
  const query = new URLSearchParams({
    ...(view !== "all" && { show: view }),
    ...(page > 1 && { page: String(page) }),
  });
  return WALL + (query.size ? "?" + query : "");
};

/** Open requests beside the posts. The others are one press away. */
const SHOWN = 4;

/** It asks for the blood of this student, who can give it or offered it. */
const forMe = ({ blood }: WallPost) =>
  !!blood &&
  !blood.completed &&
  (!blood.issue ||
    blood.offer?.state === "waiting" ||
    blood.offer?.state === "accepted");

/** What a request means for whoever looks at it. */
function news({ author, blood }: WallPost) {
  if (!blood) return "A post from " + author.name;
  if (blood.completed) return `${author.name} found all donors`;
  if (blood.offer?.state === "accepted")
    return `${author.name} counts on your blood`;
  if (blood.offer?.state === "waiting")
    return `You applied to give blood to ${author.name}`;
  return (
    `${author.name} needs ${blood.group} blood` +
    (blood.issue ? "" : ", and you have it")
  );
}

export default async function WallPage({
  searchParams,
}: {
  searchParams: Promise<{ show?: string; page?: string; post?: string }>;
}) {
  await requireStudent();
  const access = await getDashboardAccess();
  if (!access) return null;
  const { show, page, post } = await searchParams;
  const view = views.find(({ id }) => id === show)?.id ?? "all";
  const one = post === undefined ? undefined : z.uuid().safeParse(post).data;

  if (post !== undefined) {
    const wall = one
      ? await loadWall(access, { view, page: 1, post: one })
      : null;
    const [only] = wall?.posts ?? [];
    return (
      <div className="stack mx-auto max-w-4xl">
        <PageHeader
          eyebrow={
            <Link href={WALL} className="section-link">
              The whole Wall
            </Link>
          }
          title={only ? news(only) : "This post is no longer here"}
          detail={only ? undefined : "Whoever wrote it may have deleted it."}
        />
        {only && <Post post={only} phone={wall!.phone} first={forMe(only)} />}
      </div>
    );
  }

  const asked = { view, page: Number(page) };
  const [wall, requests, room] = await Promise.all([
    loadWall(access, asked),
    view === "blood" && !(asked.page > 1)
      ? null
      : loadWall(access, { view: "blood", page: 1 }),
    storageOf(access.studentId.slice(8)),
  ]);
  const open = (requests ?? wall).posts.filter(
    ({ blood }) => blood && !blood.completed,
  );
  // It stands on top until its donors are found, however old it is.
  const first =
    view === "mine" || wall.page > 1
      ? undefined
      : (open.find(
          (post) => post.blood?.offer?.state !== "waiting" && forMe(post),
        ) ?? open.find(forMe));
  const posts = wall.posts.filter(({ id }) => id !== first?.id);
  return (
    <div className="stack page-width">
      <PageHeader
        title={first ? news(first) : "News from the department"}
        detail={
          first
            ? "It stays on top until all donors are found."
            : "Posts from all students, the newest on top."
        }
      />
      <div className="rail">
        <div className="stack">
          {first && <Post post={first} phone={wall.phone} first />}
          <Composer
            me={{ name: wall.me.name, image: wall.me.image }}
            room={{ used: room.used, limit: room.limit }}
          />
          <div className="no-scrollbar -mx-4.5 -my-1 overflow-x-auto px-4.5 py-1 *:w-max lg:-mx-1 lg:px-1">
            <ViewLinks
              label="Posts"
              links={views.map(({ id, label }) => ({
                label,
                href: href(id),
                open: id === view,
              }))}
            />
          </div>
          {posts.length ? (
            <ul className="stack">
              {posts.map((post) => (
                <li key={post.id}>
                  <Post post={post} phone={wall.phone} />
                </li>
              ))}
            </ul>
          ) : (
            !first && (
              <Block>
                {view === "blood" ? (
                  <EmptyNote title="Nobody needs blood right now">
                    When somebody asks for your blood group, you get a
                    notification.
                  </EmptyNote>
                ) : (
                  <EmptyNote
                    title={
                      view === "mine"
                        ? "You haven’t posted anything yet"
                        : "Nothing on the Wall yet"
                    }
                  >
                    Share news, a thought or photos with all students of the
                    department.
                  </EmptyNote>
                )}
              </Block>
            )
          )}
          <PageLinks
            label="Pages of the Wall"
            page={wall.page}
            pages={wall.pages}
            href={(to) => href(view, to)}
          />
        </div>
        <div className="stack">
          <Requests posts={open} />
          <Room room={room} />
        </div>
      </div>
    </div>
  );
}

/** Who needs blood now, in short. */
function Requests({ posts }: { posts: WallPost[] }) {
  return (
    <Block
      title="Blood requests"
      aside={
        posts.length > SHOWN && (
          <Link href={href("blood")} className="section-link">
            All {posts.length}
          </Link>
        )
      }
    >
      {posts.length > 0 && (
        <ul className="border-line divide-line mb-3 divide-y border-b">
          {posts.slice(0, SHOWN).map(({ id, author, blood }) => (
            <li key={id}>
              <Link
                href={postHref(id)}
                prefetch={false}
                className="group flex items-center gap-3 py-2.5"
              >
                <Drop group={blood!.group} className="h-11" />
                <span className="min-w-0 wrap-anywhere">
                  <span className="text-ink block text-base font-semibold group-hover:underline">
                    {author.name}
                  </span>
                  <span className="text-muted-foreground block text-sm tabular-nums">
                    {blood!.found} of {blood!.needed} found
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="text-muted-foreground text-sm">
        {posts.length ? "" : "Nobody needs blood right now. "}You are told when
        somebody asks for your blood group.
      </p>
    </Block>
  );
}

/** How much of their storage the photos of this student take. */
function Room({ room: { used, limit } }: { room: Storage }) {
  const near = used >= limit * 0.8;
  return (
    <Block
      title="Room for your photos"
      aside={
        <Link href={STORAGE} className="section-link">
          {near ? "Get more" : "Your storage"}
        </Link>
      }
    >
      <span
        aria-hidden
        className="bg-steel block h-2 overflow-hidden rounded-xs"
      >
        <span
          className={cn(
            "block h-full",
            near ? "bg-danger" : "bg-muted-foreground",
          )}
          style={{ width: Math.min(100, (used * 100) / limit) + "%" }}
        />
      </span>
      <p
        className={cn(
          "mt-2 text-sm tabular-nums",
          near ? "text-danger" : "text-muted-foreground",
        )}
      >
        {sizeText(used)} of {sizeText(limit)} used
      </p>
    </Block>
  );
}

function Post({
  post,
  phone,
  first = false,
}: {
  post: WallPost;
  phone: string;
  /** The request that is the news of the page. */
  first?: boolean;
}) {
  const { id, author, body, at, photos, removable, mine, blood } = post;
  return (
    <article
      aria-label={"Post from " + author.name}
      className={cn(
        "sheet",
        first && "border-danger!",
        blood && "sm:flex sm:gap-6",
      )}
    >
      {blood && (
        <Drop
          group={blood.group}
          className={cn(
            "max-sm:mb-3 max-sm:h-20",
            first ? "sm:m-3 sm:h-28" : "sm:mx-2 sm:my-1 sm:h-20",
          )}
        />
      )}
      <div className="grid min-w-0 flex-1 gap-4">
        <header className="flex flex-wrap items-start gap-3">
          <PersonAvatar
            name={author.name}
            photo={author.image ?? undefined}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold wrap-anywhere">
              {author.name}
            </p>
            <p className="text-muted-foreground text-sm tabular-nums">
              {author.roll.slice(0, 2)} Series ·{" "}
              <Link
                href={postHref(id)}
                prefetch={false}
                className="hover:text-action hover:underline"
              >
                <time dateTime={at.toISOString()}>{when(at)}</time>
              </Link>
            </p>
          </div>
          {removable && (
            <DeletePost
              id={id}
              about={
                (blood && !blood.completed
                  ? "Donors who applied are told that they are not needed. "
                  : photos.length
                    ? mine
                      ? "Its photos go too, and you get their storage back. "
                      : "Its photos go too. "
                    : "") + "It can’t be brought back."
              }
            />
          )}
        </header>
        {body && (
          <p className="max-w-prose text-base text-pretty wrap-anywhere whitespace-pre-wrap">
            <LinkedText>{body}</LinkedText>
          </p>
        )}
        {blood && (
          <Blood
            post={id}
            author={author.name}
            blood={blood}
            phone={phone}
            main={first}
          />
        )}
        {photos.length > 0 && <Photos photos={photos} author={author.name} />}
      </div>
    </article>
  );
}
