import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ className, variant = "primary", children, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-sm px-5 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
        variant === "primary" &&
          "bg-ivory text-ink-1 hover:bg-brass hover:text-ivory",
        variant === "secondary" &&
          "border border-ivory/20 bg-transparent text-ivory hover:border-brass/70 hover:text-brass",
        variant === "ghost" && "text-ivory/80 hover:text-brass",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
