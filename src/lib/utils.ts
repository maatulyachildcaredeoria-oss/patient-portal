import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeTokenInput(value: string): string {
  return value.trim().toUpperCase();
}

export function formatWaitMinutes(minutes?: number): string {
  if (minutes == null || minutes <= 0) return "Less than a minute";
  if (minutes === 1) return "1 minute";
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (remainder === 0) return `${hours} hr`;
  return `${hours} hr ${remainder} min`;
}

export function formatTimeRange(opening?: string, closing?: string): string {
  if (!opening || !closing) return "Mon – Sat · 9:00 AM – 6:00 PM";
  return `Mon – Sat · ${to12Hour(opening)} – ${to12Hour(closing)}`;
}

function to12Hour(time: string): string {
  const [hourPart, minutePart] = time.split(":");
  const hour = Number(hourPart);
  const minute = minutePart ?? "00";
  const suffix = hour >= 12 ? "PM" : "AM";
  const normalized = hour % 12 || 12;
  return `${normalized}:${minute} ${suffix}`;
}
