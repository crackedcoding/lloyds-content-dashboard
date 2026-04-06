"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Clock, FileEdit, Bell } from "lucide-react";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";

export function StatsCard() {
  const [mounted, setMounted] = useState(false);
  const { orders, notifications } = useStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeOrders = orders.filter(o => o.status === 'in_progress').length;
  const pendingReview = orders.filter(o => o.status === 'in_review').length;
  const wordsWritten = orders.reduce((acc, order) => acc + (order.status === 'completed' ? order.wordCount : 0), 0);
  const unreadNotes = notifications.filter(n => !n.read).length;

  const stats = [
    {
      title: "Active Orders",
      value: mounted ? activeOrders : "-",
      icon: MessageSquare,
      baseColor: "bg-blue-50/50",
      iconColor: "text-blue-500",
    },
    {
      title: "Pending Review",
      value: mounted ? pendingReview : "-",
      icon: Clock,
      baseColor: "bg-indigo-50/50",
      iconColor: "text-indigo-500",
    },
    {
      title: "Words Written",
      value: mounted ? `${(wordsWritten / 1000).toFixed(1)}k` : "-",
      icon: FileEdit,
      baseColor: "bg-emerald-50/50",
      iconColor: "text-emerald-500",
    },
    {
      title: "Notifications",
      value: mounted ? unreadNotes : "-",
      icon: Bell,
      baseColor: "bg-orange-50/50",
      iconColor: "text-orange-500",
    },
  ];

  return (
    <Card className="shadow-sm border-gray-100 h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">Content Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {stats.map((stat, i) => (
            <div key={i} className={`p-4 rounded-xl flex flex-col justify-between h-28 ${stat.baseColor}`}>
              <div className="flex justify-between items-start">
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <span className="text-xs font-semibold text-muted-foreground mt-2">{stat.title}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
