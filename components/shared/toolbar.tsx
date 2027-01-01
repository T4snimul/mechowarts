"use client";

import {
  createContext,
  useContext,
  useState,
  type Context,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { createPortal } from "react-dom";

type Slot = HTMLDivElement | null;
type SlotContext = Context<[Slot, Dispatch<SetStateAction<Slot>>] | null>;

const TopBarSlot: SlotContext = createContext<
  [Slot, Dispatch<SetStateAction<Slot>>] | null
>(null);
const ToolbarSlot: SlotContext = createContext<
  [Slot, Dispatch<SetStateAction<Slot>>] | null
>(null);
const NoteSlot: SlotContext = createContext<
  [Slot, Dispatch<SetStateAction<Slot>>] | null
>(null);

/** Puts something in a slot elsewhere, or leaves it here when there is none. */
function Into({ slot, children }: { slot: SlotContext; children: ReactNode }) {
  const place = useContext(slot);
  if (!place) return children;
  return place[0] ? createPortal(children, place[0]) : null;
}

export function TopBarProvider({ children }: { children: ReactNode }) {
  return <TopBarSlot value={useState<Slot>(null)}>{children}</TopBarSlot>;
}

/** Lets a component deep in a page add its actions to the page's toolbar. */
export function ToolbarProvider({ children }: { children: ReactNode }) {
  return (
    <ToolbarSlot value={useState<Slot>(null)}>
      <NoteSlot value={useState<Slot>(null)}>{children}</NoteSlot>
    </ToolbarSlot>
  );
}

/** Where the top bar shows the tools of the page below it. */
export function TopBarToolsSlot({ hidden }: { hidden?: boolean }) {
  const slot = useContext(TopBarSlot);
  return (
    <div
      ref={slot?.[1]}
      hidden={hidden}
      className="bar-tools flex shrink-0 items-center empty:hidden has-[.page-toolbar]:min-w-0 has-[.page-toolbar]:flex-1 lg:min-w-0 lg:flex-1"
    />
  );
}

/** Puts a page's search and filters in the top bar, beside its pages. */
export function TopBarTools({ children }: { children: ReactNode }) {
  return <Into slot={TopBarSlot}>{children}</Into>;
}

/**
 * The tools of a full width page, such as the calendar. They take the place of
 * the pages in the top bar, and a button there switches between the two. It is
 * one row that never wraps, so fold what a small screen has no room for.
 */
export default function Toolbar({ children }: { children?: ReactNode }) {
  const slot = useContext(ToolbarSlot);
  return (
    <TopBarTools>
      <div className="page-toolbar flex min-w-0 flex-1 items-center gap-2 max-sm:gap-1">
        {children}
        <div
          ref={slot?.[1]}
          className="ml-auto flex min-w-0 items-center gap-2 empty:hidden max-sm:gap-1"
        />
      </div>
    </TopBarTools>
  );
}

export function ToolbarActions({ children }: { children: ReactNode }) {
  return <Into slot={ToolbarSlot}>{children}</Into>;
}

/** Where `SemesterNote` shows the button that belongs to what it says. */
export function NoteActionsSlot() {
  const slot = useContext(NoteSlot);
  return <div ref={slot?.[1]} className="empty:hidden" />;
}

export function NoteActions({ children }: { children: ReactNode }) {
  return <Into slot={NoteSlot}>{children}</Into>;
}
