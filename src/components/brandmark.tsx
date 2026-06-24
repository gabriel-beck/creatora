import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brandmark({
  href = "/",
  className,
  size = "md",
}: {
  href?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const glyph = size === "lg" ? "size-9" : size === "sm" ? "size-7" : "size-8";
  const text =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-lg" : "text-xl";

  const inner = (
    <span className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 981.8 1084.1"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("shrink-0", glyph)}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bm-grad" x1="0" y1="0" x2="981.8" y2="1084.1" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="oklch(0.55 0.22 290)" />
            <stop offset="100%" stopColor="oklch(0.72 0.14 22)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#bm-grad)"
          d="M239.3,477.9c-48.9,71.8-80.1,160.3-71.2,246.1,12.3,119,99.5,202.1,209.8,240.1,146.5,50.4,308.4,15,431.1-77,40.3-30.2,73.8-65.3,102.5-106.5,9.7-13.9,36.8-21.6,55.9-7.5s13.9,16.9,14.1,28.6c.3,14.7-5.8,25.9-13.2,38-44.1,72-105.6,130.1-177.5,172.8-174.9,103.8-391.9,93.9-557.8-23.2C80.3,881.4-10.8,697.8,1,508.7c7.4-118.4,52.8-231.4,128.5-322.8C221.4,75,357,7.1,501.3.5c119.5-5.4,235.5,32.3,330.2,104,45.5,34.4,84.8,74.9,115.1,122.8,9.2,14.6,8.2,32.5,1.3,46.7-14.1,23.2-41,26.3-63.7,11.6-88-88.3-208.9-132.5-334.3-120.7-217.6,20.5-395.3,186.6-452,394.8-23.6,86.5-22.2,173.9,12.6,256.5l25.6,51.5-16.4-41.8c-42.9-133.7.8-270.2,87.2-377.1,53.2-65.8,120.5-118.3,197.2-154.2,45.8-21.4,93-38.2,146-40.9-124.9,36.6-235.6,113.9-310.8,224.3Z"
        />
        <path
          fill="url(#bm-grad)"
          d="M649.3,645.8c-20.4,40.5-59.7,65.8-101.3,70.2-46,4.8-89.7-14.1-117.6-50.2-32.4-42-37.2-97-11.8-143.5,24-43.9,71.3-70.7,123.8-67.7,43.4,2.5,81.5,27.5,102.4,61.6,25,40.9,25.8,87.3,4.5,129.5Z"
        />
        <path
          fill="url(#bm-grad)"
          d="M936.3,559.2c-19.9-5.9-28.5-26.2-23.7-43.7s23.1-29.7,42.5-25.3c19.6,4.5,29.7,24.3,25.9,42.6-4,19.4-23.9,32.6-44.7,26.4Z"
        />
      </svg>
      <span className={cn("font-display", text)}>Creatora</span>
    </span>
  );

  return href ? (
    <Link href={href} aria-label="Creatora home">
      {inner}
    </Link>
  ) : (
    inner
  );
}
