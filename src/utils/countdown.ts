export interface CountdownParts {
  days: number;
  hours: number;
  mins: number;
  secs: number;
  isPast: boolean;
}

/**
 * Pure countdown breakdown from nowMs to targetIso.
 * Clamps safely to zero once the wedding moment has arrived.
 */
export function calculateCountdown(targetIso: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, mins: 0, secs: 0, isPast: true };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, mins: 0, secs: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return { days, hours, mins, secs, isPast: false };
}

export function formatTwoDigits(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : `${safe}`;
}
