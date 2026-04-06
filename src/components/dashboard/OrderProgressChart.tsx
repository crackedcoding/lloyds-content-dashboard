"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useStore } from "@/lib/store";
import { useEffect, useState, useMemo } from "react";

const COLORS = ["#10b981", "#f97316", "#e2e8f0"]; // Emerald, Orange, Gray

export function OrderProgressChart() {
  const [mounted, setMounted] = useState(false);
  const { orders } = useStore();

  useEffect(() => setMounted(true), []);

  const data = useMemo(() => {
    const completed = orders.filter(o => o.status === 'completed').length;
    const inProgress = orders.filter(o => o.status === 'in_progress' || o.status === 'in_review').length;
    const pending = orders.filter(o => o.status === 'pending' || o.status === 'revision').length;
    
    // Fallback data if everything is 0 just to draw an empty circle
    if (completed === 0 && inProgress === 0 && pending === 0) {
      return [{ name: "Empty", value: 1 }];
    }

    return [
      { name: "Completed", value: completed },
      { name: "In Progress", value: inProgress },
      { name: "Pending", value: pending },
    ].filter(item => item.value > 0);
  }, [orders]);

  return (
    <Card className="shadow-sm border-gray-100 h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">Order Status Pipeline</CardTitle>
        <CardDescription className="text-xs">Based on all active tasks</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-[200px]">
        {mounted ? (
          <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip 
                  contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" }}
                />
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => {
                    const color = entry.name === "Completed" ? COLORS[0] 
                      : entry.name === "In Progress" ? COLORS[1] 
                      : entry.name === "Pending" ? COLORS[2] 
                      : "#f1f5f9";
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-full w-full flex items-center justify-center text-sm text-muted-foreground">Loading chart...</div>
        )}
      </CardContent>
    </Card>
  );
}
