// Single toggle: flip to false once Coach Jerrald activates/pays for the website.
export const PREVIEW_EXPIRY_ENABLED = true;

// Preview window extended +6 days, ending January 4, 2027 at 8:21 AM PHT (UTC+08:00).
export const PREVIEW_EXPIRES_AT_ISO = '2027-01-04T08:21:00+08:00';
export const PREVIEW_EXPIRES_AT_MS = Date.parse(PREVIEW_EXPIRES_AT_ISO);

export interface RemainingTime {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getRemainingTime(nowMs: number = Date.now()): RemainingTime {
  const diff = PREVIEW_EXPIRES_AT_MS - nowMs;
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { expired: false, days, hours, minutes, seconds };
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}
