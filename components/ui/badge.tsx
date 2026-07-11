import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "gold" | "green" | "yellow" | "red" | "blue";

const tones: Record<Tone, string> = {
  default: "bg-muted text-muted-foreground",
  gold: "bg-gold/15 text-gold-dark dark:text-gold-light",
  green: "bg-green-500/15 text-green-600 dark:text-green-400",
  yellow: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400",
  red: "bg-red-500/15 text-red-600 dark:text-red-400",
  blue: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
