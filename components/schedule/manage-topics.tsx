"use client";

import type { ComponentProps } from "react";
import { ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TopicTracker from "./topic-tracker";

/** For whoever looks after a course: who teaches a topic, and how far it is. */
export default function ManageTopics({
  code,
  ...tracker
}: ComponentProps<typeof TopicTracker> & { code: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <ListChecks aria-hidden />
          Manage topics
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-4 sm:max-w-3xl">
        <DialogHeader className="pr-8">
          <DialogTitle>{code} · Manage topics</DialogTitle>
          <DialogDescription>
            Tick topics, then choose their teacher or how far the class is. A
            topic that goes back to planned is not taught on its slides either.
          </DialogDescription>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <TopicTracker {...tracker} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
