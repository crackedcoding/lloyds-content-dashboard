"use client";

import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function BillingSettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { profile } = useStore();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Billing & Plans</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage your active plan and payment methods.</p>
      </div>

      <div className="p-5 border border-primary/20 bg-primary/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">Current Plan</span>
          <h3 className="text-xl font-bold mt-1">{profile.plan}</h3>
          <p className="text-sm text-muted-foreground mt-1">Up to 20,000 words / month</p>
        </div>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">Manage Plan</Button>
      </div>

      <div className="space-y-4 pt-4">
        <h3 className="font-semibold text-sm">Payment Methods</h3>
        <div className="p-4 border border-gray-100 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">VISA</div>
            <span className="text-sm font-medium">•••• 4242</span>
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground">Remove</Button>
        </div>
        <Button variant="outline" size="sm" className="w-full border-dashed">Add Payment Method</Button>
      </div>
    </div>
  );
}
