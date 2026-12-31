/** Text somebody wrote, in which web addresses can be pressed. */
export default function LinkedText({ children }: { children: string }) {
  return children
    .split(/((?:https?:\/\/|\bwww\.)[^\s<>"]+[^\s<>".,!?;:)\]])/i)
    .map((part, i) =>
      i % 2 ? (
        <a
          key={i}
          href={/^www\./i.test(part) ? "https://" + part : part}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          {part}
        </a>
      ) : (
        part
      ),
    );
}
