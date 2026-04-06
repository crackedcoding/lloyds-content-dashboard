import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { OrderProgressChart } from "@/components/dashboard/OrderProgressChart";
import { RecentOrdersTable } from "@/components/dashboard/RecentOrdersTable";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8 pb-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span className="text-3xl">👋</span> Welcome Back, Lloyd
          </h1>
          <p className="text-muted-foreground mt-1">View and track all your order requests and activities here</p>
        </div>
        <Link href="/orders/new">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Order
          </Button>
        </Link>
      </div>

      {/* Top Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StatsCard />
        </div>
        <div className="lg:col-span-1">
          <OrderProgressChart />
        </div>
      </div>

      {/* Bottom Area */}
      <div>
        <RecentOrdersTable />
      </div>
    </div>
  );
}
