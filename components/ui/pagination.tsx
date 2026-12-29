import * as React from "react";
import Link from "next/link";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="Pagination"
      data-slot="pagination"
      className={cn("flex w-full justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> &
  Pick<React.ComponentProps<typeof Button>, "size"> & {
    /** Leave it out where there is no such page, as before the first one. */
    href?: React.ComponentProps<typeof Link>["href"];
    isActive?: boolean;
  };

function PaginationLink({
  className,
  isActive,
  size = "icon",
  href,
  children,
  "aria-label": label,
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      asChild
      variant="ghost"
      size={size}
      className={cn(
        "tabular-nums",
        isActive &&
          "bg-selected text-action hover:bg-selected hover:text-action",
        className,
      )}
    >
      {href === undefined ? (
        <span
          role="link"
          aria-disabled="true"
          aria-label={label}
          data-slot="pagination-link"
          className="pointer-events-none opacity-50"
        >
          {children}
        </span>
      ) : (
        <Link
          href={href}
          aria-label={label}
          aria-current={isActive ? "page" : undefined}
          data-slot="pagination-link"
          {...props}
        >
          {children}
        </Link>
      )}
    </Button>
  );
}

function PaginationPrevious({
  text = "Previous",
  ...props
}: Omit<PaginationLinkProps, "children"> & { text?: string }) {
  return (
    <PaginationLink aria-label="Previous page" size="sm" {...props}>
      <ChevronLeftIcon aria-hidden />
      <span className="max-sm:hidden">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({
  text = "Next",
  ...props
}: Omit<PaginationLinkProps, "children"> & { text?: string }) {
  return (
    <PaginationLink aria-label="Next page" size="sm" {...props}>
      <span className="max-sm:hidden">{text}</span>
      <ChevronRightIcon aria-hidden />
    </PaginationLink>
  );
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "text-muted-foreground flex h-10 w-6 items-center justify-center [&>svg]:size-4",
        className,
      )}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
