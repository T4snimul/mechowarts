import { Skeleton } from "@/components/ui/skeleton";

/** The list, and beside it the conversation, before either is there. */
export default function ChatLoading() {
  return (
    <div role="status" aria-label="Loading chat" className="flex h-full">
      <div className="border-line grid w-full content-start gap-4 border-r p-4 pt-5 lg:w-72 xl:w-80">
        <Skeleton className="h-10" />
        {[1, 2, 3, 4, 5, 6].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <Skeleton className="h-9 flex-1" />
          </div>
        ))}
      </div>
      <div className="hidden flex-1 content-start gap-4 p-6 lg:grid">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="mt-6 h-12 w-2/5" />
        <Skeleton className="ml-auto h-12 w-1/3" />
        <Skeleton className="h-12 w-1/2" />
      </div>
    </div>
  );
}
