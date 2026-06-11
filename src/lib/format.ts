const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

export const userTimezone = tz;

export const dayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
  timeZone: tz,
});

export const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
  timeZone: tz,
});

export function formatTimezoneLabel(): string {
  return tz.replace(/_/g, " ");
}

export function venueCity(venue: string): string {
  return venue.split(",")[1]?.trim() ?? "";
}

export function venueStadium(venue: string): string {
  return venue.split(",")[0]?.trim() ?? venue;
}
