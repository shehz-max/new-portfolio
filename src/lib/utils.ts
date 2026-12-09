import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPeriod = (period: string) => {
  const formatPart = (part: string) => {
    if (part === "Present" || /^\d{4}$/.test(part.trim())) return part;
    return new Date(part).toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
  };
  const [start, end] = period.split(" - ");
  return `${formatPart(start)} - ${formatPart(end)}`;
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
