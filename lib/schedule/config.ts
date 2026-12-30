export function getScheduleAdminEmail() {
  const configured = process.env.SCHEDULE_ADMIN_EMAIL?.trim().toLowerCase();
  return configured && configured.length > 0 ? configured : null;
}

export function isScheduleAdminEmail(email: string | null | undefined) {
  const adminEmail = getScheduleAdminEmail();
  return Boolean(adminEmail && email && email.toLowerCase() === adminEmail);
}

/** The administrator's own roll, which their student email starts with. */
export const adminRoll = () => getScheduleAdminEmail()?.split("@")[0];

export const isAdminRoll = (roll: string) =>
  isScheduleAdminEmail(roll + "@student.ruet.ac.bd");

export function seriesLabel(code: string) {
  return `${code} Series`;
}
