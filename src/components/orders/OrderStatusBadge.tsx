import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type OrderStatus = "pending" | "in_progress" | "in_review" | "completed" | "revision";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    pending: "bg-gray-100 text-gray-600 hover:bg-gray-200",
    in_progress: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    in_review: "bg-orange-50 text-orange-600 hover:bg-orange-100",
    completed: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    revision: "bg-red-50 text-red-600 hover:bg-red-100",
  };

  const labels: Record<OrderStatus, string> = {
    pending: "Pending",
    in_progress: "In Progress",
    in_review: "In Review",
    completed: "Completed",
    revision: "Revision",
  };

  return (
    <Badge variant="secondary" className={cn("font-medium border-none rounded-md px-2.5 py-0.5", styles[status])}>
      {labels[status]}
    </Badge>
  );
}
