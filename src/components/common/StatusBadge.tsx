import { cn } from "@/lib/utils";

type Status = "pending" | "approved" | "rejected" | "active" | "inactive" | "checked-in" | "checked-out";

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  pending: {
    label: "대기중",
    className: "bg-warning/15 text-warning-foreground border border-warning/30",
  },
  approved: {
    label: "승인됨",
    className: "bg-success/15 text-success border border-success/30",
  },
  rejected: {
    label: "거절됨",
    className: "bg-destructive/15 text-destructive border border-destructive/30",
  },
  active: {
    label: "운영중",
    className: "bg-success/15 text-success border border-success/30",
  },
  inactive: {
    label: "중단",
    className: "bg-muted text-muted-foreground border border-border",
  },
  "checked-in": {
    label: "출근",
    className: "bg-primary/15 text-primary border border-primary/30",
  },
  "checked-out": {
    label: "퇴근",
    className: "bg-muted text-muted-foreground border border-border",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "status-badge",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
