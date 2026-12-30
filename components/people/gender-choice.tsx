import { GENDERS, genderNames } from "@/lib/gender";

/** Male or female, for a form. The browser asks for it when it is missing. */
export default function GenderChoice({ note }: { note?: string }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-medium">Gender</legend>
      <div className="grid grid-cols-2 gap-2">
        {GENDERS.map((gender) => (
          <label
            key={gender}
            className="border-input has-checked:border-action has-checked:bg-selected has-checked:text-action has-focus-visible:outline-ring flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-base has-checked:font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name="gender"
              value={gender}
              required
              className="accent-action size-4"
            />
            {genderNames[gender]}
          </label>
        ))}
      </div>
      <p className="text-muted-foreground text-sm">
        {note ??
          "You see the profile pictures of your own gender only. It can’t be changed later."}
      </p>
    </fieldset>
  );
}
