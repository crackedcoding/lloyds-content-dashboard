"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Hash } from "lucide-react";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";
import Link from "next/link";

export function RecentOrdersTable() {
  const [mounted, setMounted] = useState(false);
  const { orders } = useStore();

  useEffect(() => setMounted(true), []);

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Card className="shadow-sm border-gray-100 mt-6 overflow-hidden">
      <CardHeader className="pb-4 bg-white border-b border-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-foreground">Recent Orders</CardTitle>
            <CardDescription className="text-sm mt-1">Track the latest active content requests</CardDescription>
          </div>
          <Link href="/orders" className="text-sm font-medium text-primary hover:underline">
            View All
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {!mounted ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading recent orders...</div>
        ) : recentOrders.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">No recent orders found.</div>
        ) : (
          <div className="flex flex-col">
            {recentOrders.map((order, i) => (
              <Link 
                href={`/orders/${order.id}`}
                key={order.id} 
                className={`flex items-center justify-between p-4 bg-white hover:bg-gray-50/50 transition-colors cursor-pointer ${
                  i !== recentOrders.length - 1 ? "border-b border-gray-50" : ""
                }`}
              >
                {/* Left Section: Hash & Title */}
                <div className="flex items-center flex-1 min-w-0">
                  <Hash className="w-4 h-4 text-muted-foreground/40 mr-3 flex-shrink-0" />
                  <span className="font-medium text-sm text-foreground hover:text-primary transition-colors truncate max-w-[250px] sm:max-w-md">
                    {order.title}
                  </span>
                </div>

                {/* Middle Section: Meta Info */}
                <div className="flex items-center gap-6 md:gap-10 mx-6 flex-shrink-0 text-sm text-muted-foreground">
                  <div className="hidden sm:flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(order.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="w-24 flex justify-end">
                    <OrderStatusBadge status={order.status} />
                  </div>
                </div>

                {/* Right Section: Avatars */}
                <div className="flex items-center -space-x-2 flex-shrink-0">
                  {order.assignees.slice(0, 2).map((user, idx) => (
                    <Avatar key={idx} className="w-7 h-7 border-2 border-white">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  ))}
                  {order.assignees.length > 2 && (
                    <div className="w-7 h-7 rounded-full bg-orange-50 text-orange-600 text-[10px] font-bold flex items-center justify-center border-2 border-white z-10">
                      +{order.assignees.length - 2}
                    </div>
                  )}
                  {order.assignees.length === 0 && (
                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center border-2 border-white text-[10px] font-bold text-gray-400">
                      ?
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
