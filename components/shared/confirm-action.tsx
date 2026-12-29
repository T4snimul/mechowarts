"use client";

import type { ReactElement, ReactNode, RefObject } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ConfirmAction({
  children,
  title,
  description,
  fields,
  confirm,
  onConfirm,
  tone = "destructive",
  keep = "Cancel",
  open,
  onOpenChange,
  returnTo,
}: {
  /** The button that opens it. A menu leaves it out and uses `open`. */
  children?: ReactElement;
  title: string;
  description: string;
  /** What else to ask, like a reason. */
  fields?: ReactNode;
  confirm: string;
  onConfirm: () => void;
  /** Red, unless it takes nothing away. */
  tone?: "destructive" | "default";
  /** The way out. "Cancel" is unclear when the question is about cancelling. */
  keep?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** What has the focus again after it, when there is no button inside. */
  returnTo?: RefObject<HTMLElement | null>;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {children && <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>}
      <AlertDialogContent onCloseAutoFocus={() => returnTo?.current?.focus()}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription className="wrap-anywhere">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {fields}
        <AlertDialogFooter>
          <AlertDialogCancel>{keep}</AlertDialogCancel>
          <AlertDialogAction variant={tone} onClick={onConfirm}>
            {confirm}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
