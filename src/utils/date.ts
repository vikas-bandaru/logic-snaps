export function getTodayKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function getYesterdayKey(now: Date = new Date()): string {
  return new Date(now.getTime() - 864e5).toISOString().slice(0, 10);
}
