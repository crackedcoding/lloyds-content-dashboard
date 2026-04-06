import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { OrdersTable } from "@/components/orders/OrdersTable";
import Link from "next/link";

export default function OrdersPage() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8 pb-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">All Orders</h1>
          <p className="text-muted-foreground mt-1">Manage and track your content requests</p>
        </div>
        <Link href="/orders/new">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Order
          </Button>
        </Link>
      </div>

      {/* Main Table Area */}
      <div>
        <OrdersTable />
      </div>
    </div>
  );
}
