import type { QueueStatus } from "@/types/tracking";
import { Badge } from "@/components/ui/badge";

const LABELS: Record<QueueStatus, string> = {
  waiting: "Waiting",
  running: "Running",
  completed: "Completed",
  skipped: "Skipped",
  cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: QueueStatus }) {
  return <Badge variant={status}>{LABELS[status]}</Badge>;
}
