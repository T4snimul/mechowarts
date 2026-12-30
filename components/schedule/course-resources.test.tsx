// @vitest-environment jsdom
import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { choose } from "@/test/choose";
import CourseBooks from "./course-books";
import CurriculumEditor from "@/components/admin/curriculum-editor";
import {
  changeCourseBookAction,
  deleteLectureSlideAction,
  saveLectureSlideAction,
  setSlideCoverageAction,
  setStudyProgressAction,
  swapSlidesAction,
  updateCourseAction,
} from "@/lib/schedule/actions";
import LectureSlides from "./lecture-slides";
import SlideProgress from "./slide-progress";

const address = vi.hoisted(() => ({ query: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(address.query),
}));
vi.mock("@/lib/schedule/actions", () => ({
  changeCourseBookAction: vi.fn().mockResolvedValue({ ok: true }),
  deleteLectureSlideAction: vi.fn().mockResolvedValue({ ok: true }),
  saveLectureSlideAction: vi.fn().mockResolvedValue({ ok: true }),
  setSlideCoverageAction: vi.fn().mockResolvedValue({ ok: true }),
  setStudyProgressAction: vi.fn().mockResolvedValue({ ok: true }),
  swapSlidesAction: vi.fn().mockResolvedValue({ ok: true }),
  updateCourseAction: vi.fn().mockResolvedValue({ ok: true }),
}));
// Most of these are about what is inside, so a link has opened it.
beforeEach(() => {
  address.query = "part=slide";
});
afterEach(cleanup);

const teachers = [{ id: "teacher", teacherName: "Dr. Rahman" }];
const chapters = [
  {
    title: "Sensors",
    topics: [{ key: "angle", text: "Angular displacement" }],
  },
];
const editor = {
  courseId: "course",
  seriesCode: "24",
  semesterId: "semester",
};
const course = {
  title: "Instrumentation",
  code: "MTE 2205",
  syllabus: "Sensors: Angular displacement",
  version: 3,
};

const slide = {
  taughtTopicKeys: [],
  taughtWithoutTopics: false,
  id: "slide",
  courseId: "course",
  teacherAssignmentId: "teacher",
  title: "Measurement basics",
  topicKeys: ["angle", "speed", "feedback"],
  sortOrder: 0,
  version: 1,
  driveUrl: "https://drive.google.com/file/d/1QEgOgQwAcAjjdEn4H33/view",
};

it("groups by teacher, opens one chapter at a time and lists each matching slide once with all of its topics", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      teachers={[...teachers, { id: "second", teacherName: "Dr. Ahmed" }]}
      topics={[
        {
          title: "Sensors",
          topics: [...chapters[0].topics, { key: "speed", text: "Speed" }],
        },
        { title: "Control", topics: [{ key: "feedback", text: "Feedback" }] },
        { title: "Robotics", topics: [{ key: "robot", text: "Robot arm" }] },
      ]}
      assignments={[{ teacherId: "second", topicKey: "robot" }]}
      slides={[slide]}
    />,
  );
  expect(
    screen.getByRole("heading", { level: 3, name: /Dr. Rahman/ }),
  ).toBeTruthy();
  expect(screen.queryByText(slide.title)).toBeNull();
  // Nothing to open where there are no slides.
  expect(screen.queryByRole("heading", { name: /Dr. Ahmed/ })).toBeNull();
  expect(screen.queryByRole("button", { name: /Robotics/ })).toBeNull();
  await user.click(screen.getByRole("button", { name: /Sensors/ }));
  expect(screen.getAllByText(slide.title)).toHaveLength(1);
  const topics = within(
    screen.getByRole("list", { name: "Topics for " + slide.title }),
  );
  expect(topics.getAllByRole("listitem")).toHaveLength(2);
  const expand = screen.getByRole("button", { name: /Show 1 more topic for/ });
  expect(expand.textContent).toBe("+1");
  await user.click(expand);
  expect(
    topics.getAllByRole("listitem").map((item) => item.textContent),
  ).toEqual(["Angular displacement", "Speed", "Feedback"]);
  await user.click(expand);
  expect(topics.getAllByRole("listitem")).toHaveLength(2);
  expect(
    screen.getByRole("link", { name: /Preview/ }).getAttribute("href"),
  ).toContain("/1QEgOgQwAcAjjdEn4H33/preview");
  const trigger = screen.getByRole("link", { name: /Preview/ });
  expect(document.querySelector("iframe")).toBeNull();
  await user.click(trigger);
  const dialog = within(screen.getByRole("dialog", { name: slide.title }));
  expect(
    dialog.getByTitle("Preview of " + slide.title).getAttribute("src"),
  ).toBe(trigger.getAttribute("href"));
  expect(
    dialog
      .getByRole("link", { name: "Open in Google Drive" })
      .getAttribute("href"),
  ).toBe(slide.driveUrl);
  await user.click(dialog.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(document.activeElement).toBe(trigger));
  expect(document.querySelector("iframe")).toBeNull();
  expect(screen.getByRole("link", { name: /Download/ })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Edit/ })).toBeNull();
  await user.click(screen.getByRole("button", { name: /Control/ }));
  expect(screen.getAllByText(slide.title)).toHaveLength(2);
});

it("starts closed, and opens for a press or for what was just added", async () => {
  address.query = "";
  const user = userEvent.setup();
  const book = { id: "b", courseId: "course", author: null, url: null };
  const books = [{ ...book, title: "Controls" }];
  const all = (
    <>
      <LectureSlides
        open
        teachers={teachers}
        topics={chapters}
        editor={editor}
        slides={[slide]}
      />
      <CourseBooks books={books} editor={editor} />
    </>
  );
  render(all);
  const heading = (name: RegExp) => screen.getByRole("button", { name });
  const slides = heading(/^Lecture slides\s*1$/);
  expect(slides.getAttribute("aria-expanded")).toBe("false");
  expect(heading(/^Books\s*1$/).getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByText(slide.title)).toBeNull();
  expect(screen.queryByText("Controls")).toBeNull();

  await user.click(slides);
  expect(screen.getByText(slide.title)).toBeTruthy();
  await user.click(slides);
  expect(screen.queryByText(slide.title)).toBeNull();

  // The button stays in sight, and looking at the form opens nothing.
  await user.click(screen.getByRole("button", { name: "Add book" }));
  await user.keyboard("{Escape}");
  expect(screen.queryByText("Controls")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Add book" }));
  await user.type(screen.getByLabelText("Title"), "Mechanics");
  await user.click(screen.getByRole("button", { name: "Save book" }));
  expect(await screen.findByText("Controls")).toBeTruthy();
  expect(screen.queryByText(slide.title)).toBeNull();
});

it("opens the slides for a link to one of them, and a part for a link to it", () => {
  address.query = "slide=slide";
  const scroll = vi.fn();
  HTMLElement.prototype.scrollIntoView = scroll;
  render(
    <LectureSlides
      show="slide"
      teachers={teachers}
      topics={chapters}
      slides={[slide]}
    />,
  );
  expect(screen.getByText(slide.title)).toBeTruthy();
  expect(scroll).toHaveBeenCalled();
  cleanup();

  // The search of the course changes the address without loading the page.
  const book = { id: "b", courseId: "course", author: null, url: null };
  const books = () => <CourseBooks books={[{ ...book, title: "Controls" }]} />;
  address.query = "tab=materials";
  const { rerender } = render(books());
  expect(screen.queryByText("Controls")).toBeNull();
  address.query = "tab=materials&part=book";
  rerender(books());
  expect(screen.getByText("Controls")).toBeTruthy();
});

it("starts with every chapter open for a course with only a few slides", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      open
      teachers={teachers}
      topics={chapters}
      slides={[slide]}
    />,
  );
  expect(screen.getByText(slide.title)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: /Sensors/ }));
  expect(screen.queryByText(slide.title)).toBeNull();
});

it("opens the chapter of a slide that was just saved and moves slides in it", async () => {
  const user = userEvent.setup();
  vi.mocked(saveLectureSlideAction).mockResolvedValueOnce({
    ok: true,
    data: { id: "second" },
  });
  const props = { teachers, topics: chapters, editor };
  const first = { ...slide, topicKeys: ["angle"] };
  const { rerender } = render(<LectureSlides {...props} slides={[first]} />);
  await user.click(screen.getByRole("button", { name: "Add slide" }));
  await user.type(screen.getByLabelText("Title"), "Week 2");
  await user.type(
    screen.getByLabelText("Google Drive link"),
    "drive.google.com/file/d/1kculvdzdBWR43g_xV5M/view",
  );
  await user.click(screen.getByRole("button", { name: "Save slide" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  const second = { ...first, id: "second", title: "Week 2", sortOrder: 1 };
  rerender(<LectureSlides {...props} slides={[first, second]} />);
  expect(screen.getByText("Week 2")).toBeTruthy();

  await user.click(screen.getByRole("button", { name: "More for Week 2" }));
  expect(screen.queryByRole("menuitem", { name: "Move down" })).toBeNull();
  await user.click(screen.getByRole("menuitem", { name: "Move up" }));
  expect(swapSlidesAction).toHaveBeenCalledWith({
    ...editor,
    slides: ["second", "slide"],
  });
});

it("deletes a slide from its menu by keyboard, and asks first", async () => {
  const user = userEvent.setup();
  const first = { ...slide, topicKeys: ["angle"] };
  render(
    <LectureSlides
      open
      teachers={teachers}
      topics={chapters}
      editor={editor}
      slides={[
        first,
        { ...first, id: "second", title: "Week 2", sortOrder: 1 },
      ]}
    />,
  );
  const more = screen.getByRole("button", { name: "More for Week 2" });
  const ask = async () => {
    more.focus();
    await user.keyboard("{Enter}");
    await user.keyboard("{End}{Enter}");
    return screen.findByRole("alertdialog", { name: "Delete this slide?" });
  };
  const question = await ask();
  expect(screen.queryByRole("menu")).toBeNull();
  await waitFor(() =>
    expect(question.contains(document.activeElement)).toBe(true),
  );
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("alertdialog")).toBeNull();
  await waitFor(() => expect(document.activeElement).toBe(more));
  expect(document.body.style.pointerEvents).not.toBe("none");
  expect(deleteLectureSlideAction).not.toHaveBeenCalled();

  await ask();
  await user.click(screen.getByRole("button", { name: "Delete slide" }));
  expect(deleteLectureSlideAction).toHaveBeenCalledOnce();
});

it("sends the newest version of a slide with what was typed", async () => {
  const user = userEvent.setup();
  const props = { teachers, topics: chapters, editor };
  const { rerender } = render(<LectureSlides {...props} slides={[slide]} />);
  await user.click(screen.getByRole("button", { name: /Sensors/ }));
  await user.click(screen.getByRole("button", { name: "Edit " + slide.title }));
  await user.type(screen.getByLabelText("Title"), " again");
  rerender(
    <LectureSlides
      {...props}
      slides={[{ ...slide, title: "Changed", version: 2 }]}
    />,
  );
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getByText(/changed this slide meanwhile/)).toBeTruthy();
  expect(dialog.getByRole("link", { name: /^Changed/ })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Save slide" }));
  expect(saveLectureSlideAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ version: 2, title: slide.title + " again" }),
  );
});

it("keeps untagged and outdated slides accessible for editing", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      teachers={teachers}
      topics={chapters}
      editor={editor}
      slides={[
        { ...slide, topicKeys: [] },
        { ...slide, id: "old", title: "Earlier notes", topicKeys: ["removed"] },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: /Other resources/ }));
  expect(screen.getByText("Earlier notes")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Edit " + slide.title }));
  expect(
    screen.getByRole("dialog", { name: "Edit lecture slide" }),
  ).toBeTruthy();
  expect(screen.getByDisplayValue(slide.title)).toBeTruthy();
});

it("saves partial coverage or marks the full slide taught", async () => {
  const user = userEvent.setup();
  const labels = new Map([
    ["angle", "Angle"],
    ["speed", "Speed"],
  ]);
  const props = { editor, labels, canStudy: false };
  const view = render(
    <SlideProgress {...props} taught={new Set()} slide={slide} />,
  );
  await user.click(
    screen.getByRole("button", { name: /Class progress.*Planned/ }),
  );
  await user.click(screen.getByRole("checkbox", { name: "Angle" }));
  expect(screen.getByText(/In progress · 1 of 2/)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Save selection" }));
  expect(setSlideCoverageAction).toHaveBeenLastCalledWith({
    ...editor,
    slideId: slide.id,
    taught: ["angle"],
    planned: [],
    taughtWithoutTopics: false,
  });
  view.rerender(
    <SlideProgress {...props} taught={new Set(["angle"])} slide={slide} />,
  );
  await user.click(
    screen.getByRole("button", { name: /Class progress.*In progress/ }),
  );
  await user.click(screen.getByRole("button", { name: "Mark all taught" }));
  expect(setSlideCoverageAction).toHaveBeenLastCalledWith({
    ...editor,
    slideId: slide.id,
    taught: ["angle", "speed"],
    planned: [],
    taughtWithoutTopics: false,
  });
  view.rerender(
    <SlideProgress
      {...props}
      taught={new Set(["angle", "speed"])}
      slide={slide}
    />,
  );
  expect(
    screen.getByRole("button", { name: /Class progress.*Taught/ }),
  ).toBeTruthy();
});

it("sends only the topics that were changed, so another person's marks stay", async () => {
  const user = userEvent.setup();
  const labels = new Map([
    ["angle", "Angle"],
    ["speed", "Speed"],
    ["feedback", "Feedback"],
  ]);
  const progress = (taught: string[]) => (
    <SlideProgress
      editor={editor}
      labels={labels}
      canStudy={false}
      taught={new Set(taught)}
      slide={slide}
    />
  );
  const { rerender } = render(progress(["angle"]));
  await user.click(screen.getByRole("button", { name: /Class progress/ }));
  await user.click(screen.getByRole("checkbox", { name: "Angle" }));
  await user.click(screen.getByRole("checkbox", { name: "Feedback" }));
  // Somebody else marks one, and the page loads again meanwhile.
  rerender(progress(["angle", "speed"]));
  expect(screen.getByRole("checkbox", { name: "Speed" })).toHaveProperty(
    "ariaChecked",
    "true",
  );
  await user.click(screen.getByRole("button", { name: "Save selection" }));
  expect(setSlideCoverageAction).toHaveBeenLastCalledWith({
    ...editor,
    slideId: slide.id,
    taught: ["feedback"],
    planned: ["angle"],
    taughtWithoutTopics: false,
  });
});

it("saves a private study update without offering class editing", async () => {
  const user = userEvent.setup();
  const scroll = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = vi.fn();
  try {
    render(
      <SlideProgress
        canStudy
        slide={{ ...slide, studyStatus: null }}
        labels={new Map()}
        taught={new Set()}
      />,
    );
    expect(screen.queryByRole("button", { name: /Class progress/ })).toBeNull();
    const picker = screen.getByRole("combobox", { name: /My progress/ });
    expect(picker.textContent).toContain("Set progress");
    picker.focus();
    await user.keyboard("{Enter}");
    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["In progress", "Done"]);
    await user.keyboard("{End}{Enter}");
    expect(setStudyProgressAction).toHaveBeenCalledWith({
      slideId: slide.id,
      status: "Done",
    });
  } finally {
    HTMLElement.prototype.scrollIntoView = scroll;
  }
});

it("isolates course and shared curriculum editing and discards cancelled changes", async () => {
  const user = userEvent.setup();
  render(
    <>
      <CurriculumEditor
        course={course}
        semester={{ ...editor, expectedVersion: 3, type: "theory" }}
      />
      <CurriculumEditor course={course} />
    </>,
  );
  expect(screen.queryByLabelText("Course title")).toBeNull();
  await user.click(
    screen.getByRole("button", { name: "Edit shared curriculum" }),
  );
  const shared = within(
    screen.getByRole("dialog", { name: /Edit shared curriculum/ }),
  );
  await user.clear(shared.getByLabelText("Course title"));
  await user.click(shared.getByRole("button", { name: "Cancel" }));
  await user.click(screen.getByRole("button", { name: "Close it" }));
  await user.click(screen.getByRole("button", { name: "Edit course" }));
  const modal = within(screen.getByRole("dialog", { name: /Edit course/ }));
  expect(modal.getByDisplayValue(course.title)).toBeTruthy();
  await user.click(modal.getByRole("button", { name: "Save course" }));
  expect(updateCourseAction).toHaveBeenCalledWith(
    expect.objectContaining({ ...editor, title: course.title }),
  );
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("selects a whole chapter from a filtered result without losing other selections", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      slides={[]}
      teachers={teachers}
      editor={editor}
      topics={[
        ...chapters,
        {
          title: "Motors",
          topics: [
            { key: "speed", text: "Speed" },
            { key: "torque", text: "Torque" },
          ],
        },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Add slide" }));
  const modal = within(screen.getByRole("dialog"));
  await user.click(modal.getByLabelText("Angular displacement"));
  const search = modal.getByRole("searchbox");
  await user.type(search, "SPEED");
  expect(modal.queryByText("Torque")).toBeNull();
  await user.click(
    modal.getByRole("checkbox", { name: "Select entire chapter: Motors" }),
  );
  expect(modal.getByText("3 selected")).toBeTruthy();
  await user.clear(search);
  await user.type(search, "motors");
  modal.getByRole("checkbox", { name: "Torque", checked: true });
  await user.click(modal.getByLabelText("Speed"));
  expect(
    modal
      .getByRole("checkbox", { name: "Select entire chapter: Motors" })
      .getAttribute("aria-checked"),
  ).toBe("mixed");
  await user.clear(search);
  modal.getByRole("checkbox", { name: "Angular displacement", checked: true });
});

it("only offers the selected teacher's topics and unassigned topics for slide links", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      teachers={[...teachers, { id: "second", teacherName: "Dr. Ahmed" }]}
      slides={[]}
      editor={editor}
      topics={[
        {
          title: "Sensors",
          topics: [
            ...chapters[0].topics,
            { key: "speed", text: "Speed" },
            { key: "light", text: "Light" },
          ],
        },
      ]}
      assignments={[
        { teacherId: "teacher", topicKey: "angle" },
        { teacherId: "second", topicKey: "speed" },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Add slide" }));
  const modal = within(screen.getByRole("dialog"));
  expect(modal.queryByText("Speed")).toBeNull();
  await user.click(modal.getByLabelText("Angular displacement"));
  await user.click(modal.getByLabelText("Light"));
  await choose(modal.getByLabelText("Teacher"), "Dr. Ahmed");
  expect(modal.queryByLabelText("Angular displacement")).toBeNull();
  expect(modal.getByLabelText("Speed")).toBeTruthy();
  expect(modal.getByText("1 selected")).toBeTruthy();
  modal.getByRole("checkbox", { name: "Light", checked: true });
});

it("asks what happens to the topics when a slide goes to another teacher", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      teachers={[...teachers, { id: "second", teacherName: "Dr. Ahmed" }]}
      slides={[{ ...slide, topicKeys: ["angle", "light"] }]}
      editor={editor}
      topics={[
        {
          title: "Sensors",
          topics: [...chapters[0].topics, { key: "light", text: "Light" }],
        },
      ]}
      assignments={[{ teacherId: "teacher", topicKey: "angle" }]}
    />,
  );
  await user.click(screen.getByRole("button", { name: /Sensors/ }));
  await user.click(screen.getByRole("button", { name: "Edit " + slide.title }));
  const modal = within(screen.getByRole("dialog"));
  const teacher = modal.getByLabelText("Teacher");
  const save = modal.getByRole("button", { name: "Save slide" });
  await choose(teacher, "Dr. Ahmed");
  expect(
    modal.getByText("This topic belongs to Dr. Rahman: Angular displacement"),
  ).toBeTruthy();
  // Nothing is saved before somebody decides.
  vi.mocked(saveLectureSlideAction).mockClear();
  await user.click(save);
  expect(saveLectureSlideAction).not.toHaveBeenCalled();

  // Nothing was lost by looking at the other teacher.
  await choose(teacher, "Dr. Rahman");
  expect(modal.queryByText(/belongs to/)).toBeNull();
  expect(modal.getByText("2 selected")).toBeTruthy();

  await choose(teacher, "Dr. Ahmed");
  vi.mocked(saveLectureSlideAction).mockResolvedValueOnce({
    ok: false,
    error: "No.",
  });
  await user.click(modal.getByLabelText("Take it off this slide"));
  await user.click(save);
  expect(saveLectureSlideAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ topicKeys: ["light"], takeTopics: false }),
  );
  await user.click(modal.getByLabelText("Give it to Dr. Ahmed instead"));
  await user.click(save);
  expect(saveLectureSlideAction).toHaveBeenLastCalledWith(
    expect.objectContaining({
      teacherAssignmentId: "second",
      topicKeys: ["angle", "light"],
      takeTopics: true,
    }),
  );
});

it("asks before it closes over a slide that was typed", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      slides={[]}
      teachers={teachers}
      topics={chapters}
      editor={editor}
    />,
  );
  const open = () =>
    user.click(screen.getByRole("button", { name: "Add slide" }));
  await open();
  // A search is nothing to lose.
  await user.type(screen.getByRole("searchbox"), "ang");
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();

  await open();
  await user.type(screen.getByLabelText("Title"), "Week 1");
  await user.keyboard("{Escape}");
  await user.click(screen.getByRole("button", { name: "Keep writing" }));
  expect(screen.getByLabelText("Title")).toHaveProperty("value", "Week 1");
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  await user.click(screen.getByRole("button", { name: "Close it" }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("validates the first slide inside its dialog and saves the selected topic", async () => {
  const user = userEvent.setup();
  render(
    <LectureSlides
      slides={[]}
      teachers={teachers}
      topics={chapters}
      editor={editor}
    />,
  );
  expect(screen.queryByLabelText("Google Drive link")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Add slide" }));
  const modal = within(
    screen.getByRole("dialog", { name: "Add lecture slide" }),
  );
  await user.type(modal.getByLabelText("Title"), "Week 1");
  const save = modal.getByRole("button", { name: "Save slide" });
  const link = modal.getByLabelText("Google Drive link");
  await user.type(link, "invalid");
  await user.click(save);
  expect(modal.getByText(/not the link of a file/)).toBeTruthy();
  await user.clear(link);
  await user.type(
    link,
    "https://drive.google.com/drive/folders/1QEgOgQwAcAjjdEn4H33",
  );
  await user.click(save);
  expect(modal.getByText(/This is a folder/)).toBeTruthy();
  await user.clear(link);
  const driveUrl = "https://drive.google.com/file/d/1QEgOgQwAcAjjdEn4H33/view";
  await user.type(link, driveUrl);
  await user.click(modal.getByLabelText("Angular displacement"));
  await user.click(save);
  expect(saveLectureSlideAction).toHaveBeenCalledWith(
    expect.objectContaining({
      ...editor,
      driveUrl,
      title: "Week 1",
      teacherAssignmentId: "teacher",
      topicKeys: ["angle"],
    }),
  );
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("provides book links to readers and a modal for editors", async () => {
  address.query = "part=book";
  const user = userEvent.setup();
  const books = [
    {
      id: "b",
      courseId: "course",
      title: "Controls",
      author: "A. Roy",
      url: "https://drive.google.com/file/d/1OAoNUBBJMWa1uOYG11s/view",
    },
  ];
  const view = render(<CourseBooks books={books} />);
  expect(screen.getByRole("link", { name: "Preview Controls" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Download Controls" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Add book" })).toBeNull();
  view.rerender(<CourseBooks books={books} editor={editor} />);
  await user.click(screen.getByRole("button", { name: "Add book" }));
  await user.type(screen.getByLabelText("Title"), "Mechanics");
  await user.click(screen.getByRole("button", { name: "Save book" }));
  expect(changeCourseBookAction).toHaveBeenCalledWith(
    expect.objectContaining({ ...editor, title: "Mechanics", remove: false }),
  );
});

it("shows what somebody else saved for the same book", async () => {
  address.query = "part=book";
  const user = userEvent.setup();
  const book = {
    id: "b",
    courseId: "course",
    title: "Controls",
    author: "A. Roy",
    url: null,
  };
  const { rerender } = render(<CourseBooks books={[book]} editor={editor} />);
  await user.click(screen.getByRole("button", { name: "Edit Controls" }));
  await user.type(screen.getByLabelText("Title"), " 2");
  vi.mocked(changeCourseBookAction).mockResolvedValueOnce({
    ok: false,
    error: "Somebody changed this book meanwhile.",
    stale: true,
  });
  const save = screen.getByRole("button", { name: "Save book" });
  await user.click(save);
  expect(changeCourseBookAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ title: "Controls 2", seen: book }),
  );
  await user.click(screen.getByRole("button", { name: "Load the latest" }));
  const theirs = { ...book, author: "B. Sen" };
  rerender(<CourseBooks books={[theirs]} editor={editor} />);
  expect(screen.getByRole("status").textContent).toContain("B. Sen");
  expect(screen.queryByRole("alert")).toBeNull();
  await user.click(save);
  expect(changeCourseBookAction).toHaveBeenLastCalledWith(
    expect.objectContaining({ title: "Controls 2", seen: theirs }),
  );
});
