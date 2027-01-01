"use client";

import {
  Check,
  CircleCheck,
  Download,
  FilePlus2,
  Plus,
  Printer,
  Share2,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import Bench from "@/components/shared/bench";
import CoursePart from "@/components/shared/course-part";
import FilterPills from "@/components/shared/filter-pills";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { coverLink } from "@/lib/cover-handoff";
import {
  clearCoverMemory,
  OPEN,
  readCoverMemory,
  saveCoverMemory,
} from "@/lib/cover-memory";
import type { CoverTools } from "@/lib/cover-pdf";
import {
  addEntry,
  coverFileName,
  entryIssue,
  kinds,
  nextNumber,
  printIssue,
  readRoll,
  studentDepartments,
  suggestDates,
  type Cover,
  type CoverEntry,
  type CoverKind,
  type CoverStyle,
  type CoverTeacher,
} from "@/lib/report-cover";
import { formatDayPhrase } from "@/lib/schedule/dates";
import { cn } from "@/lib/utils";
import type { CoverMakerProps } from "./cover-maker";
import CoverPreview, { CREST } from "./cover-preview";

const OTHER = "other";
const MOST = 20;
const MOST_COURSES = 15;
const styles: [keyof CoverStyle, string][] = [
  ["logo", "RUET logo"],
  ["boxes", "Boxes around the names"],
  ["session", "Your session"],
  ["marks", "Space for marks and a signature"],
];
const usual: CoverStyle = {
  logo: true,
  boxes: false,
  session: true,
  marks: false,
};
const departments = Object.values(studentDepartments).sort();
const nobody: CoverTeacher = { name: "", designation: "", department: "" };
const loadPdf = () => import("@/lib/cover-pdf");
/** Where Itqan prints covers. Without it, there is no print button. */
const itqan = process.env.NEXT_PUBLIC_ITQAN_URL;

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
function TextField({
  id,
  label,
  onText,
  ...props
}: {
  id: string;
  label: string;
  onText: (text: string) => void;
} & ComponentProps<typeof Input>) {
  return (
    <Field id={id} label={label}>
      <Input
        id={id}
        maxLength={200}
        autoComplete="off"
        onChange={(e) => onText(e.target.value)}
        {...props}
      />
    </Field>
  );
}
/** A step of the form on a sheet of its own, with its number when it has one. */
function Group({
  title,
  step,
  done,
  aside,
  children,
}: {
  title: string;
  step?: number;
  /** Everything it asks for is there. */
  done?: boolean;
  aside?: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section className="sheet @container min-w-0">
      <div className="mb-3 flex min-h-8 items-center gap-3">
        {step && (
          <span
            aria-hidden
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] text-base font-semibold tabular-nums",
              done ? "border-earned bg-earned text-sheet" : "border-ink",
            )}
          >
            {done ? <Check className="size-4" strokeWidth={3} /> : step}
          </span>
        )}
        <h2 id={id} className="text-section text-ink min-w-0 flex-1">
          {title}
        </h2>
        {aside && (
          <span className="text-muted-foreground text-sm">{aside}</span>
        )}
      </div>
      <fieldset
        aria-labelledby={id}
        className={cn("grid min-w-0 gap-4", step && "@md:pl-10")}
      >
        {children}
      </fieldset>
    </section>
  );
}

/** The form on the left and the cover on the bench beside it. */
export const COLUMNS =
  "grid grid-cols-[minmax(0,1fr)] items-start gap-[1.125rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:grid-cols-[minmax(0,1fr)_27rem]";

export default function CoverForm({
  people,
  student,
  today,
  children,
}: CoverMakerProps & { today: string }) {
  const kept = student?.roll ?? OPEN;
  const ownName = student?.name ?? "";
  const [memory, setMemory] = useState(() => readCoverMemory(kept));
  const courses = student?.courses ?? memory.courses ?? [];
  const fresh = (code: string, kind: CoverKind): CoverEntry[] => {
    const dates = courses.find((c) => c.code === code)?.dates ?? [];
    const last = memory.numbers?.[code + " " + kind];
    return [
      {
        number: last ? nextNumber(last) : "01",
        topic: "",
        done: suggestDates(dates, today).done,
      },
    ];
  };
  const usualKind = (code: string): CoverKind =>
    courses.find((c) => c.code === code)?.lab === false
      ? "Assignment"
      : "Lab report";

  const [picked, setPicked] = useState(courses[0]?.code ?? OTHER);
  const course = courses.find((item) => item.code === picked);
  /** Those with a report to hand in are one press, the others are in a list. */
  const labs = student ? courses.filter((item) => item.lab) : [];
  const [other, setOther] = useState(!course?.lab || !labs.length);
  const [kind, setKind] = useState<CoverKind>(usualKind(picked));
  const [entries, setEntries] = useState(() => fresh(picked, kind));
  const [shown, setShown] = useState(0);
  const [submitted, setSubmitted] = useState(
    suggestDates(course?.dates ?? [], today).submitted,
  );
  const [own, setOwn] = useState({ code: "", title: "" });
  const [left, setLeft] = useState<string[]>([]);
  // Without a course there is no teacher to tick, so start with one to fill in.
  const [added, setAdded] = useState<CoverTeacher[]>(course ? [] : [nobody]);
  const [name, setName] = useState(memory.name ?? ownName);
  const [group, setGroup] = useState(memory.group ?? "");
  const [section, setSection] = useState(memory.section ?? "");
  const [typedRoll, setTypedRoll] = useState(memory.roll ?? "");
  const [typedDepartment, setDepartment] = useState(memory.department);
  const [typedSession, setSession] = useState(memory.session);
  const roll = student?.roll ?? typedRoll.trim();
  const department =
    student?.department ?? typedDepartment ?? readRoll(roll).department;
  const session = student?.session ?? typedSession ?? readRoll(roll).session;
  const [style, setStyle] = useState({ ...usual, ...memory.style });
  const [report, setReport] = useState<File | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 4000);
    return () => clearTimeout(timer);
  }, [saved]);
  const [tools, setTools] = useState<CoverTools | null>(null);
  useEffect(() => {
    let here = true;
    loadPdf()
      .then((pdf) => pdf.loadCoverTools())
      .then((loaded) => here && setTools(loaded))
      .catch(
        () =>
          here &&
          setProblem(
            "The preview didn’t load. Check your internet and reload.",
          ),
      );
    return () => {
      here = false;
    };
  }, []);

  const lab = kind === "Lab report";
  const covers: Cover[] = entries.map((entry) => ({
    ...entry,
    kind,
    code: course?.code ?? own.code,
    course: course?.title ?? own.title,
    teachers: [
      ...(course?.teachers.filter((t) => !left.includes(t.name)) ?? []),
      ...added.filter((t) => t.name.trim()),
    ],
    name,
    roll,
    department,
    section,
    group,
    session,
    submitted,
    style,
  }));
  const seen = Math.min(shown, covers.length - 1);
  const unprinted = tools ? printIssue(covers, tools.missing) : "";
  const unnamed = covers.filter(({ topic }) => !topic.trim()).length;
  const canShare =
    typeof navigator.canShare === "function" &&
    navigator.canShare({
      files: [new File([], "a.pdf", { type: "application/pdf" })],
    });

  function pick(code: string) {
    const next = usualKind(code);
    setPicked(code);
    setKind(next);
    setEntries(fresh(code, next));
    setShown(0);
    setLeft([]);
    setAdded(code === OTHER ? [nobody] : []);
    setSubmitted(
      suggestDates(courses.find((c) => c.code === code)?.dates ?? [], today)
        .submitted,
    );
  }
  const change = (at: number, part: Partial<CoverEntry>) => {
    setShown(at);
    setEntries(entries.map((e, i) => (i === at ? { ...e, ...part } : e)));
  };
  const changeAdded = (at: number, part: Partial<CoverTeacher>) =>
    setAdded(added.map((t, i) => (i === at ? { ...t, ...part } : t)));

  /** What someone without an account would otherwise type again next time. */
  const typedDetails = (last: Cover) => {
    const code = last.code.trim();
    const used = {
      code,
      title: last.course,
      lab: course?.lab ?? lab,
      teachers: last.teachers,
      dates: [],
    };
    return {
      roll,
      department: typedDepartment,
      session: typedSession,
      section,
      courses: code
        ? [used, ...courses.filter((c) => c.code !== code)].slice(
            0,
            MOST_COURSES,
          )
        : courses,
    };
  };

  /** Keeps what they typed for the next cover. */
  function remember() {
    const last = covers[covers.length - 1];
    const next = {
      name: name.trim() && name !== ownName ? name : undefined,
      group,
      style,
      numbers: {
        ...memory.numbers,
        ...(last.code && last.number
          ? { [last.code + " " + kind]: last.number }
          : {}),
      },
      ...(student ? {} : typedDetails(last)),
    };
    setMemory(next);
    saveCoverMemory(kept, next);
    if (!student && course) {
      // The course now remembers these teachers itself.
      setLeft([]);
      setAdded([]);
    }
  }

  async function make(share: boolean) {
    setBusy(true);
    setProblem("");
    try {
      const pdf = await loadPdf();
      let logo = null;
      if (style.logo) {
        const response = await fetch(CREST.src);
        if (!response.ok) throw new Error("No logo");
        logo = {
          bytes: new Uint8Array(await response.arrayBuffer()),
          ratio: CREST.ratio,
        };
      }
      const pages = report ? await report.arrayBuffer() : undefined;
      if (pages) {
        const trouble = await pdf.checkReport(pages);
        if (trouble) return setProblem(trouble);
      }
      const bytes = await pdf.makeCoverPdf(covers, { logo, report: pages });
      const file = new File([bytes as BlobPart], coverFileName(covers), {
        type: "application/pdf",
      });
      if (share) await navigator.share({ files: [file] });
      else {
        const url = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = url;
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        setSaved(true);
      }
      remember();
    } catch (error) {
      // Closing the share sheet is not a problem.
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setProblem("The PDF wasn’t made. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  const chooser = (
    <>
      <div className="min-w-0 max-sm:-mx-4 max-sm:overflow-clip max-sm:px-4">
        <FilterPills
          label="Kind"
          value={kind}
          onChange={(value) => {
            setKind(value as CoverKind);
            setEntries(fresh(picked, value as CoverKind));
          }}
          options={kinds.map((item) => ({ value: item, label: item }))}
        />
      </div>
      <div
        className="grid gap-4 @md:grid-cols-2"
        data-guide={labs.length ? undefined : "cover-course"}
      >
        {courses.length > 0 && (
          <div className="@md:col-span-2">
            <Field id="cover-course" label="Course">
              <Select value={picked} onValueChange={pick}>
                <SelectTrigger id="cover-course" className="w-full min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((item) => (
                    <SelectItem key={item.code} value={item.code}>
                      {item.code} · {item.title}
                    </SelectItem>
                  ))}
                  <SelectItem value={OTHER}>Another course</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
        )}
        {!course && (
          <>
            <TextField
              id="own-code"
              label="Course code"
              maxLength={20}
              value={own.code}
              onText={(code) => setOwn({ ...own, code })}
            />
            <TextField
              id="own-title"
              label="Course title"
              value={own.title}
              onText={(title) => setOwn({ ...own, title })}
            />
          </>
        )}
      </div>
    </>
  );
  const you = (
    <Group
      title={student ? "Submitted by" : "You"}
      step={student ? undefined : 1}
      done={!!name.trim() && !!roll}
    >
      <div className="grid gap-4 @md:grid-cols-2">
        <TextField
          id="cover-name"
          label="Your name"
          maxLength={100}
          value={name}
          onText={setName}
        />
        {!student && (
          <>
            <TextField
              id="cover-roll"
              label="Roll number"
              inputMode="numeric"
              maxLength={12}
              value={typedRoll}
              onText={setTypedRoll}
            />
            <Field id="cover-department" label="Department">
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger id="cover-department" className="w-full min-w-0">
                  <SelectValue placeholder="Choose a department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <TextField
              id="cover-session"
              label="Session"
              maxLength={20}
              value={session}
              onText={setSession}
            />
            <TextField
              id="cover-section"
              label="Section, if you have one"
              maxLength={20}
              value={section}
              onText={setSection}
            />
          </>
        )}
        <TextField
          id="cover-group"
          label="Group, if you have one"
          maxLength={40}
          value={group}
          onText={setGroup}
        />
      </div>
      {!student && (
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 text-sm">
          <p>Your details stay in this browser, so you only type them once.</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              clearCoverMemory(kept);
              window.location.reload();
            }}
          >
            Clear them
          </Button>
        </div>
      )}
    </Group>
  );
  return (
    <div className={COLUMNS}>
      <form
        id="cover-form"
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          void make(false);
        }}
      >
        {children}
        {!student && you}
        {labs.length > 0 && (
          <Group title="Which report?">
            <div
              className="grid gap-3 @md:grid-cols-2"
              data-guide="cover-course"
            >
              {labs.map((item) => {
                const { done, submitted } = suggestDates(item.dates, today);
                return (
                  <label
                    key={item.code}
                    className="border-line hover:border-dash has-checked:border-action has-focus-visible:outline-ring relative flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border p-3 has-checked:ring-1 has-checked:ring-(--action) has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
                  >
                    <input
                      type="radio"
                      name="cover-lab"
                      className="peer sr-only"
                      checked={picked === item.code && !other}
                      onChange={() => {
                        pick(item.code);
                        setOther(false);
                      }}
                    />
                    <CoursePart code={item.code} lab />
                    <span className="min-w-0 flex-1">
                      <span className="text-ink block text-base leading-snug font-semibold wrap-anywhere">
                        {item.title}
                      </span>
                      <span className="text-muted-foreground block text-sm tabular-nums">
                        {item.code}
                        {done && ", due " + formatDayPhrase(today, submitted)}
                      </span>
                    </span>
                    <CircleCheck
                      aria-hidden
                      className="text-action invisible size-5 shrink-0 peer-checked:visible"
                    />
                  </label>
                );
              })}
            </div>
            {!other && (
              <Button
                type="button"
                variant="ghost"
                className="text-action -mx-3 -my-1 justify-self-start px-3"
                onClick={() => setOther(true)}
              >
                Another course or an assignment
              </Button>
            )}
            {other && chooser}
          </Group>
        )}
        <Group
          title={lab ? "What did you do?" : "The work"}
          step={student ? undefined : 2}
          done={
            !!(course?.code ?? own.code).trim() &&
            entries.every(({ topic }) => topic.trim())
          }
        >
          {!labs.length && chooser}
          <ol className="grid gap-6">
            {entries.map((entry, i) => {
              const issue = entryIssue(entry, kind, submitted);
              return (
                <li
                  key={i}
                  className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 @lg:grid-cols-[5rem_minmax(0,1fr)_10rem]"
                  onFocus={() => setShown(i)}
                >
                  <TextField
                    id={"number-" + i}
                    label="Number"
                    maxLength={12}
                    value={entry.number}
                    onText={(number) => change(i, { number })}
                  />
                  <TextField
                    id={"topic-" + i}
                    label={lab ? "Name of the experiment" : "Topic"}
                    value={entry.topic}
                    onText={(topic) => change(i, { topic })}
                  />
                  {lab && (
                    <div className="@max-lg:col-span-2">
                      <TextField
                        id={"done-" + i}
                        label="Date of experiment"
                        type="date"
                        value={entry.done}
                        onText={(done) => change(i, { done })}
                      />
                    </div>
                  )}
                  {issue && (
                    <p
                      role="alert"
                      className="text-destructive col-span-full text-sm"
                    >
                      {issue}
                    </p>
                  )}
                  {entries.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="col-span-full justify-self-start"
                      aria-label={"Remove cover " + (i + 1)}
                      onClick={() => {
                        setEntries(entries.filter((_, n) => n !== i));
                        setShown(Math.max(0, i - 1));
                      }}
                    >
                      <X aria-hidden /> Remove
                    </Button>
                  )}
                </li>
              );
            })}
          </ol>
          {entries.length < MOST && (
            <Button
              type="button"
              variant="outline"
              className="justify-self-start"
              data-guide="cover-more"
              onClick={() => {
                setEntries(addEntry(entries, course?.dates ?? [], submitted));
                setShown(entries.length);
              }}
            >
              <Plus aria-hidden />{" "}
              {lab ? "Add another experiment" : "Add another cover"}
            </Button>
          )}
          <div className="sm:max-w-60">
            <TextField
              id="submitted"
              label="Date of submission"
              type="date"
              value={submitted}
              onText={setSubmitted}
            />
          </div>
        </Group>

        <Group
          title={student ? "Submitted to" : "Your teacher"}
          step={student ? undefined : 3}
          done={covers[0].teachers.length > 0}
        >
          {!!course?.teachers.length && (
            <div className="grid">
              {course.teachers.map((teacher) => (
                <Label
                  key={teacher.name}
                  className="min-h-11 text-base font-normal"
                >
                  <Checkbox
                    checked={!left.includes(teacher.name)}
                    onCheckedChange={(on) =>
                      setLeft(
                        on
                          ? left.filter((item) => item !== teacher.name)
                          : [...left, teacher.name],
                      )
                    }
                  />
                  {teacher.name}
                </Label>
              ))}
            </div>
          )}
          {added.map((teacher, i) => (
            <div key={i} className="grid gap-4 @md:grid-cols-2">
              <TextField
                id={"teacher-" + i}
                label="Teacher"
                list="ruet-teachers"
                value={teacher.name}
                onText={(text) =>
                  changeAdded(
                    i,
                    people.find((person) => person.name === text) ?? {
                      name: text,
                    },
                  )
                }
              />
              <TextField
                id={"designation-" + i}
                label="Position"
                value={teacher.designation}
                onText={(designation) => changeAdded(i, { designation })}
              />
              <TextField
                id={"department-" + i}
                label="Department"
                value={teacher.department}
                onText={(department) => changeAdded(i, { department })}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="self-end justify-self-start"
                aria-label={"Remove teacher " + (teacher.name || i + 1)}
                onClick={() => setAdded(added.filter((_, n) => n !== i))}
              >
                <X aria-hidden /> Remove
              </Button>
            </div>
          ))}
          <datalist id="ruet-teachers">
            {/* Two teachers can share a name. */}
            {people.map((person, i) => (
              <option key={i} value={person.name}>
                {person.designation}
              </option>
            ))}
          </datalist>
          {added.length < 3 && (
            <Button
              type="button"
              variant="outline"
              className="justify-self-start"
              onClick={() => setAdded([...added, nobody])}
            >
              <Plus aria-hidden /> Add a teacher
            </Button>
          )}
        </Group>

        {student && you}

        {covers.length === 1 && (
          <Group title="Join your report" aside="Optional">
            <div
              data-guide="cover-report"
              className="border-dash hover:border-action has-focus-visible:outline-ring relative flex items-center gap-4 rounded-xl border border-dashed p-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 sm:p-5"
            >
              <FilePlus2 aria-hidden className="text-ink size-7 shrink-0" />
              <div className="min-w-0">
                <Label
                  htmlFor="cover-report"
                  className="text-base leading-snug font-semibold wrap-anywhere"
                >
                  {report ? report.name : "Choose the PDF of your report"}
                </Label>
                <p
                  id="cover-report-help"
                  className="text-muted-foreground mt-0.5 text-sm"
                >
                  {report
                    ? "The cover becomes its first page. Press here to choose another one."
                    : "Or drop it here. The cover becomes its first page, and the file stays on your device."}
                </p>
              </div>
              {/* Over all of it, so that a file can be dropped anywhere. */}
              <input
                id="cover-report"
                type="file"
                accept="application/pdf,.pdf"
                aria-describedby="cover-report-help"
                className="absolute inset-0 cursor-pointer opacity-0"
                onChange={(e) => {
                  setProblem("");
                  setReport(e.target.files?.[0] ?? null);
                }}
              />
            </div>
          </Group>
        )}
      </form>

      <Bench
        as="div"
        className="mx-auto w-full max-w-xl min-w-0 sm:p-6 lg:sticky lg:top-0 lg:max-w-none"
      >
        <figure className="mx-auto max-w-sm lg:max-w-[max(14rem,calc((100svh-15rem)*0.707))]">
          {covers.length > 1 && (
            <figcaption className="text-muted-foreground mb-2 text-sm">
              Cover {seen + 1} of {covers.length}
            </figcaption>
          )}
          {tools ? (
            <CoverPreview cover={covers[seen]} tools={tools} />
          ) : (
            <Skeleton className="aspect-[210/297] w-full rounded-none" />
          )}
        </figure>
        <div className="mt-5 grid gap-3">
          {unprinted && (
            <p role="alert" className="text-danger text-base">
              {unprinted}
            </p>
          )}
          {problem && (
            <p role="alert" className="text-danger text-base">
              {problem}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button
              form="cover-form"
              size="lg"
              className="text-base max-sm:w-full"
              disabled={busy || !tools}
            >
              {saved ? <Check aria-hidden /> : <Download aria-hidden />}
              {busy
                ? "Making the PDF"
                : saved
                  ? "Saved to your device"
                  : covers.length > 1
                    ? "Download " + covers.length + " covers"
                    : report
                      ? "Download the report"
                      : "Download the cover"}
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="text-base"
                >
                  <SlidersHorizontal aria-hidden /> Look
                </Button>
              </PopoverTrigger>
              <PopoverContent aria-label="How it looks" className="w-80 gap-0">
                <h2 className="text-section text-ink mb-1">How it looks</h2>
                {styles.map(([key, label]) => (
                  <Label
                    key={key}
                    className="min-h-11 justify-between text-base font-normal"
                  >
                    {label}
                    <Switch
                      checked={style[key]}
                      onCheckedChange={(on) =>
                        setStyle({ ...style, [key]: on })
                      }
                    />
                  </Label>
                ))}
              </PopoverContent>
            </Popover>
            {canShare && (
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="text-base"
                disabled={busy || !tools}
                onClick={() => void make(true)}
              >
                <Share2 aria-hidden /> Share
              </Button>
            )}
            {itqan && (
              <Button asChild size="lg" variant="outline" className="text-base">
                <a
                  href={coverLink(itqan, covers)}
                  target="_blank"
                  rel="noopener"
                  onClick={remember}
                >
                  <Printer aria-hidden /> Print at Itqan
                </a>
              </Button>
            )}
          </div>
          {!!unnamed && (
            <p className="text-muted-foreground text-sm">
              {covers.length > 1
                ? `${unnamed} of ${covers.length} covers have no `
                : "This cover has no "}
              {lab ? "name of the experiment" : "topic"} yet, so that line is
              left out.
            </p>
          )}
          {itqan && report && covers.length === 1 && (
            <p className="text-muted-foreground text-sm">
              Itqan gets the cover. Add your report to the order there.
            </p>
          )}
        </div>
      </Bench>
    </div>
  );
}
