"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { createPortal } from "react-dom";
import PageHeader from "@/components/shared/page-header";
import type { Fact } from "@/components/shared/title-block";

type Slot = HTMLDivElement | null;
const Actions = createContext<[Slot, Dispatch<SetStateAction<Slot>>] | null>(
  null,
);

/** Lets a board add its own tools to the title above it. */
export function BoardProvider({ children }: { children: ReactNode }) {
  return <Actions value={useState<Slot>(null)}>{children}</Actions>;
}

/** The title of a board, with the semester and the tools of the board beside it. */
export default function BoardHeader({
  title,
  detail,
  facts,
  children,
}: {
  title: string;
  detail?: ReactNode;
  facts?: Fact[];
  children?: ReactNode;
}) {
  const slot = useContext(Actions);
  return (
    <PageHeader
      title={title}
      detail={detail}
      facts={facts}
      actions={
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <div ref={slot?.[1]} className="contents" />
          <div className="contents">{children}</div>
        </div>
      }
    />
  );
}

/** Puts tools beside the title, or leaves them here when there is none. */
export function BoardActions({ children }: { children: ReactNode }) {
  const slot = useContext(Actions);
  if (!slot) return children;
  return slot[0] ? createPortal(children, slot[0]) : null;
}
