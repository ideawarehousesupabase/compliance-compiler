import { cn } from "@/lib/utils";

type Status = string;

const map: Record<string, string> = {
  "Compliant": "bg-success/10 text-success border-success/20",
  "Complete": "bg-success/10 text-success border-success/20",
  "Partially Compliant": "bg-warning/15 text-warning-foreground border-warning/30",
  "Pending": "bg-warning/15 text-warning-foreground border-warning/30",
  "Requires Review": "bg-destructive/10 text-destructive border-destructive/20",
  "Review Required": "bg-destructive/10 text-destructive border-destructive/20",
  "High": "bg-destructive/10 text-destructive border-destructive/20",
  "Medium": "bg-warning/15 text-warning-foreground border-warning/30",
  "Low": "bg-info/10 text-info border-info/20",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
      map[status] ?? "bg-muted text-muted-foreground border-border",
      className,
    )}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
