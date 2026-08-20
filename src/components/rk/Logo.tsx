import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Compact official mark for cards and headers. */
export function LogoMark({ className = "size-11" }: { className?: string }) {
  return (
    <img
      src={images.logo}
      alt="EKATRIT"
      className={cn("shrink-0 object-contain object-center", className)}
    />
  );
}

/** Full official lockup for hero and brand moments. */
export function LogoLockup({
  className,
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <img
      src={images.logo}
      alt="EKATRIT — Har Haath, Ek Saath."
      className={cn("h-20 w-auto max-w-[240px] object-contain object-center", className)}
    />
  );
}

/** Slim header wordmark — official logo everywhere the gold EKATRIT text used to sit. */
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <img
      src={images.logo}
      alt="EKATRIT"
      className={cn("h-9 w-auto max-w-[9.5rem] object-contain object-left", className)}
    />
  );
}
