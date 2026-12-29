/** A problem the person can fix. Its message is shown to them. */
export class ActionError extends Error {
  stale: boolean;
  constructor(message: string, stale = false) {
    super(message);
    this.stale = stale;
  }
}

export function requireText(value: unknown, label: string, maxLength: number) {
  if (typeof value !== "string") {
    throw new ActionError(`${label} is required.`);
  }
  const trimmed = value.trim();
  if (!trimmed) throw new ActionError(`${label} is required.`);
  if (trimmed.length > maxLength) {
    throw new ActionError(`${label} must be ${maxLength} characters or fewer.`);
  }
  return trimmed;
}

export function optionalText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

export function requireInteger(
  value: unknown,
  label: string,
  min: number,
  max: number,
) {
  if (typeof value !== "number" || !Number.isInteger(value)) {
    throw new ActionError(`${label} must be a whole number.`);
  }
  if (value < min || value > max) {
    throw new ActionError(`${label} must be between ${min} and ${max}.`);
  }
  return value;
}
