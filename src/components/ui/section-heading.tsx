import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  invert = false,
}: {
  kicker: string;
  title: string;
  description?: string | null;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div
      className={cn(
        "space-y-2.5",
        align === "center" && "mx-auto max-w-3xl text-center",
      )}
    >
      <Badge
        className={cn(
          invert && "border-white/15 bg-white/10 text-white backdrop-blur-sm",
        )}
      >
        {kicker}
      </Badge>
      <div className="space-y-2">
        <h2
          className={cn(
            "text-[1.55rem] font-semibold leading-[1.08] tracking-tight sm:text-[1.72rem] md:text-[2.55rem]",
            invert ? "text-white" : "text-[#17362f]",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "max-w-2xl text-[0.92rem] leading-[1.55] sm:text-sm md:text-base",
              "clamp-2",
              invert ? "text-white/75" : "text-[#5c7167]",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
