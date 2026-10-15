import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

/** Clearly labelled slot for an approved company photograph that has not been supplied yet. */
export function ImageSlot({ brief, className, dark }: { brief?: string | undefined; className?: string; dark?: boolean }) {
  return (
    <figure
      className={cn(
        "relative flex min-h-64 flex-col justify-end border-l-2 p-6 sm:p-8",
        dark ? "border-signal bg-primary-foreground/5 text-primary-foreground" : "hatch border-primary text-muted-foreground",
        className,
      )}
    >
      <Camera className="absolute right-6 top-6 h-5 w-5 opacity-50" aria-hidden />
      <span className={cn("eyebrow", dark ? "text-signal" : "text-primary")}>Approved photograph required</span>
      {brief && <figcaption className="mt-2 max-w-md text-sm leading-relaxed">{brief}</figcaption>}
    </figure>
  );
}
