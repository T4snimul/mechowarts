import Link from "next/link";
import { z } from "zod";
import { when } from "@/app/dashboard/donate/when";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import EmptyNote from "@/components/shared/empty-note";
import LinkedText from "@/components/shared/linked-text";
import PageLinks from "@/components/shared/page-links";
import ViewLinks from "@/components/shared/view-links";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { requireStudent } from "@/lib/student-session";
import { loadWall, type WallPost, type WallView } from "@/lib/wall/data";
import { postHref, WALL } from "@/lib/wall/rules";
import { storageOf } from "@/lib/wall/storage";
import Blood from "./blood";
import Composer from "./composer";
import DeletePost from "./delete-post";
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
    return (
      <div className="mx-auto grid max-w-2xl gap-6">
        <h1 className="sr-only">One post on the Wall</h1>
        <Link href={WALL} className="section-link w-fit">
          The whole Wall
        </Link>
        {wall?.posts.length ? (
          <Post post={wall.posts[0]} phone={wall.phone} />
        ) : (
          <EmptyNote title="This post is no longer here">
            Whoever wrote it may have deleted it.
          </EmptyNote>
        )}
      </div>
    );
  }

  const [wall, room] = await Promise.all([
    loadWall(access, { view, page: Number(page) }),
    storageOf(access.studentId.slice(8)),
  ]);
  return (
    <div className="mx-auto grid max-w-2xl gap-6 *:min-w-0">
      <h1 className="sr-only">Wall</h1>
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
      {wall.posts.length ? (
        <ul className="divide-line border-line divide-y border-t">
          {wall.posts.map((post) => (
            <li key={post.id} className="py-6">
              <Post post={post} phone={wall.phone} />
            </li>
          ))}
        </ul>
      ) : view === "blood" ? (
        <EmptyNote title="Nobody needs blood right now">
          When somebody asks for your blood group, you get a notification.
        </EmptyNote>
      ) : (
        <EmptyNote
          title={
            view === "mine"
              ? "You haven’t posted anything yet"
              : "Nothing on the Wall yet"
          }
        >
          Share news, a thought or photos with all students of the department.
        </EmptyNote>
      )}
      <PageLinks
        label="Pages of the Wall"
        page={wall.page}
        pages={wall.pages}
        href={(to) => href(view, to)}
      />
    </div>
  );
}

function Post({ post, phone }: { post: WallPost; phone: string }) {
  const { id, author, body, at, photos, removable, mine, blood } = post;
  return (
    <article aria-label={"Post from " + author.name} className="grid gap-4">
      <header className="flex flex-wrap items-start gap-3">
        <PersonAvatar
          name={author.name}
          photo={author.image ?? undefined}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold wrap-anywhere">{author.name}</p>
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
        <p className="text-base wrap-anywhere whitespace-pre-wrap">
          <LinkedText>{body}</LinkedText>
        </p>
      )}
      {blood && (
        <Blood post={id} author={author.name} blood={blood} phone={phone} />
      )}
      {photos.length > 0 && <Photos photos={photos} author={author.name} />}
    </article>
  );
}
