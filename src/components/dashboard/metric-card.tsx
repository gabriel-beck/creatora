import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// A small inline sparkline from a list of values.
function Sparkline({ points }: { points: number[] }) {
  if (points.length < 2) return null;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * 100;
    const y = 32 - ((p - min) / range) * 30 - 1;
    return `${x},${y}`;
  });
  return (
    <svg viewBox="0 0 100 32" className="h-8 w-full overflow-visible" preserveAspectRatio="none">
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke="var(--brand)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function MetricCard({
  label,
  value,
  delta,
  sublabel,
  spark,
}: {
  label: string;
  value: string;
  delta?: number;
  sublabel?: string;
  spark?: number[];
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{label}</p>
          {delta !== undefined && (
            <Badge
              variant={positive ? "success" : "default"}
              className={cn(!positive && "bg-destructive/12 text-destructive")}
            >
              {positive ? <TrendingUp /> : <TrendingDown />}
              {Math.abs(delta)}%
            </Badge>
          )}
        </div>
        <p className="font-display text-3xl tabular-nums">{value}</p>
      </CardHeader>
      <CardContent className="pt-0">
        {spark ? (
          <Sparkline points={spark} />
        ) : (
          sublabel && (
            <p className="text-xs text-muted-foreground">{sublabel}</p>
          )
        )}
      </CardContent>
    </Card>
  );
}
