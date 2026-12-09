import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTH_LOOKUP: Record<string, number> = Object.fromEntries(
  MONTH_NAMES.flatMap((name, index) => [
    [name.toLowerCase(), index],
    [name.slice(0, 3).toLowerCase(), index],
  ])
);

// Format one side of a period without ever relying on Date parsing of
// non-ISO strings (mobile Safari rejects e.g. new Date("Nov 2025")).
// Accepts "Present", "YYYY", "YYYY-MM", and legacy "Mon YYYY" / "Month YYYY".
const formatPeriodPart = (part: string): string => {
  const value = (part ?? "").trim();
  if (!value) return value;
  if (/^present$/i.test(value)) return "Present";
  if (/^\d{4}$/.test(value)) return value;

  const isoMatch = value.match(/^(\d{4})-(\d{1,2})$/);
  if (isoMatch) {
    const monthIndex = Number(isoMatch[2]) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${MONTH_NAMES[monthIndex]} ${isoMatch[1]}`;
    }
    return value;
  }

  const namedMatch = value.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (namedMatch) {
    const monthIndex = MONTH_LOOKUP[namedMatch[1].toLowerCase()];
    if (monthIndex !== undefined) {
      return `${MONTH_NAMES[monthIndex]} ${namedMatch[2]}`;
    }
  }

  return value;
};

export const formatPeriod = (period: string) => {
  // Split on the spaced range separator only, so ISO "YYYY-MM" stays intact.
  const [start, end] = (period ?? "").split(/\s+-\s+/);
  if (end === undefined) return formatPeriodPart(start ?? "");
  return `${formatPeriodPart(start)} - ${formatPeriodPart(end)}`;
};

export function portableTextToPlainText(blocks: any[] = []): string {
  return (
    blocks
      ?.map((block) =>
        block._type === "block"
          ? block.children?.map((child: any) => child.text).join("")
          : ""
      )
      .join(" ") ?? ""
  );
}
