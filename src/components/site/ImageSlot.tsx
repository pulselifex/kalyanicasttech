import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

/** Clearly labelled slot for an approved company photograph that has not been supplied yet. */
export function ImageSlot({ brief, className, dark }: { brief?: string | undefined; className?: string; dark?: boolean }) {
  return (
    <figure
      className={cn(
        "relative flex min-h-64 flex-col justify-end p-6",
        dark ? "border border-primary-foreground/20 text-primary-foreground" : "hatch border border-border text-muted-foreground",
        className,
      )}
    >
      <Camera className="absolute right-5 top-5 h-5 w-5 opacity-50" aria-hidden />
      <span className={cn("eyebrow", dark ? "text-signal" : "text-primary")}>Approved photograph required</span>
      {brief && <figcaption className="mt-2 max-w-md text-sm leading-relaxed">{brief}</figcaption>}
    </figure>
  );
}
