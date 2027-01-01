import { describe, expect, it } from "vitest";
import type { Submission } from "@/lib/schedule/types";
import { learnedTitle, reportNews } from "./course-news";

describe("learnedTitle", () => {
  it.each([
    [10, 10, "All of 2-2 is learned"],
    [9, 10, "Most of 2-2 is learned"],
    [6, 10, "More than half of 2-2 is learned"],
    [5, 10, "Half of 2-2 is learned"],
    [46, 100, "Almost half of 2-2 is learned"],
    [3, 10, "More than a quarter of 2-2 is learned"],
    [1, 10, "You have begun 2-2"],
  ])("%i of %i", (done, total, title) => {
    expect(learnedTitle(done, total, "2-2")).toBe(title);
  });
});

describe("reportNews", () => {
  const report = (title: string, dueDate: string, submitted = false) =>
    ({
      title,
      dueDate,
      dueTime: "17:00",
      mark: { status: submitted ? "submitted" : "todo" },
    }) as unknown as Submission;
  const now = new Date("2027-01-04T06:00:00Z");

  it("names the next open report and counts the late ones", () => {
    expect(
      reportNews(
        [
          report("Exp 1", "2027-01-02"),
          report("Exp 2", "2027-01-04", true),
          report("Exp 3", "2027-01-04"),
          report("Exp 4", "2027-01-09"),
        ],
        now,
      ),
    ).toEqual({
      ahead: 2,
      late: 1,
      next: { text: "Exp 3 is due today", close: true },
    });
  });

  it("has nothing to say when all are handed in", () => {
    expect(reportNews([report("Exp 1", "2027-01-02", true)], now)).toEqual({
      ahead: 0,
      late: 0,
      next: undefined,
    });
  });
});
