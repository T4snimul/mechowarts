import Block from "@/components/shared/block";
import { formatDateLabel } from "@/lib/schedule/dates";

const GOAL = 4;

/** Seven squares for the last seven days. A missed day has no penalty. */
export default function FocusDays({
  days,
}: {
  days: { date: string; done: boolean }[];
}) {
  const count = days.filter((day) => day.done).length;
  return (
    <Block
      title={
        count < GOAL
          ? `${count} of ${GOAL} focus days`
          : `${count} focus days, goal met`
      }
    >
      {/* Stats and Leagues count from Saturday instead. */}
      <p className="text-muted-foreground -mt-2 mb-3 text-sm">
        In the last seven days
      </p>
      <ol className="grid grid-cols-7 gap-1.5 text-center text-sm">
        {days.map(({ date, done }) => {
          const [weekday, rest] = formatDateLabel(date).split(", ");
          return (
            <li key={date} className="text-muted-foreground min-w-0">
              <span
                aria-hidden
                className={
                  "mb-1 block h-7 rounded-xs border-[1.5px] " +
                  (done
                    ? "border-earned bg-earned"
                    : "border-dash border-dashed")
                }
              />
              {weekday}
              <span className="sr-only">
                {rest && ` ${rest}`}
                {done ? ", focused" : ", no session"}
              </span>
            </li>
          );
        })}
      </ol>
    </Block>
  );
}
