"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { drivePreviewUrl } from "@/lib/schedule/drive";

export default function ResourceLink({
  href,
  fileTitle,
  ...props
}: ComponentPropsWithoutRef<"a"> & { fileTitle: string }) {
  const preview = drivePreviewUrl(href);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);

  if (!preview)
    return <a href={href} target="_blank" rel="noreferrer" {...props} />;

  return (
    <>
      <a
        {...props}
        ref={trigger}
        href={preview}
        target="_blank"
        rel="noreferrer"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          setOpen(true);
        }}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          aria-describedby={undefined}
          className="grid-rows-[auto_minmax(0,1fr)] gap-3 overflow-hidden sm:h-[88dvh] sm:max-w-6xl"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 pr-10">
            <DialogTitle className="truncate">{fileTitle}</DialogTitle>
            <a
              className="section-link"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Drive{" "}
              <ExternalLink aria-hidden className="size-4" />
            </a>
          </div>
          <iframe
            title={"Preview of " + fileTitle}
            src={preview}
            referrerPolicy="no-referrer"
            className="size-full rounded-lg border"
            allowFullScreen
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
