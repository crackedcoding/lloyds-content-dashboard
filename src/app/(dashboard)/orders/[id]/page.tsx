"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { useStore } from "@/lib/store";
import { useEffect, useState, use } from "react";
import { toast } from "sonner";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [mounted, setMounted] = useState(false);
  const { orders, orderEvents } = useStore();
  const resolvedParams = use(params);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="p-10 text-center text-muted-foreground">Loading details...</div>;
  }

  const order = orders.find(o => o.id === resolvedParams.id);
  const events = orderEvents.filter(e => e.orderId === resolvedParams.id);

  if (!order) {
    return <div className="p-10 text-center text-red-500">Order not found.</div>;
  }

  // Calculate dynamic progress mapped to status.
  let progress = order.progress;
  if (order.status === 'completed') progress = 100;
  else if (order.status === 'in_review') progress = 75;
  else if (order.status === 'in_progress') progress = 40;
  else if (order.status === 'revision') progress = 60;
  else progress = 10;

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6 py-6">
      <div className="flex items-center justify-between">
        <Link href="/orders">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground -ml-2">
            <ArrowLeft className="w-4 h-4" /> Back to Orders
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex" onClick={() => toast.info("Edit functionality will be unlocked in Phase 3.")}>Edit Request</Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => toast.success("Commenting functionality coming in Phase 3.")}>
            Add Comment
          </Button>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-foreground">{order.title}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <div className="text-sm text-muted-foreground flex items-center gap-4">
            <span>Order ID: <span className="font-medium text-foreground">{order.id}</span></span>
            <span>Type: <span className="font-medium text-foreground">{order.contentType}</span></span>
            <span>Target: <span className="font-medium text-foreground">{order.wordCount.toLocaleString()} words</span></span>
          </div>
        </div>
        <div className="flex flex-col items-end text-sm">
          <span className="text-muted-foreground mb-1">Deadline</span>
          <span className="font-semibold text-red-600">{new Date(order.deadline).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Progress Bar Area */}
      <Card className="border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-gray-100 flex items-center justify-between">
          <span className="font-medium text-sm">Production Progress</span>
          <span className="text-sm font-semibold text-primary">{progress}%</span>
        </div>
        <div className="p-6">
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-primary h-full rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 text-xs text-muted-foreground font-medium px-1">
            <div className="flex flex-col items-start gap-1 text-foreground">
              <CheckCircle2 className={`w-4 h-4 ${progress > 5 ? 'text-primary' : 'text-slate-300'}`} />
              <span>Received</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-foreground">
              <CheckCircle2 className={`w-4 h-4 ${progress > 30 ? 'text-primary' : 'text-slate-300'}`} />
              <span>In Progress</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-primary">
              <div className={`w-4 h-4 rounded-full border-2 ${progress >= 75 ? 'border-primary bg-primary' : 'border-slate-200 bg-white'}`} />
              <span className={progress >= 75 ? 'text-primary' : 'text-muted-foreground'}>In Review</span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className={`w-4 h-4 rounded-full border-2 ${progress === 100 ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200 bg-white'}`} />
              <span className={progress === 100 ? 'text-emerald-500' : 'text-muted-foreground'}>Completed</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Details & Files */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Order Brief & Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {order.notes || "No additional notes provided."}
              </p>
              {order.keywords && order.keywords.length > 0 && (
                <div className="mt-6">
                  <span className="text-sm font-medium">Keywords provided:</span>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {order.keywords.map((kw) => (
                      <span key={kw} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>Deliverables & Files</span>
                <Button variant="ghost" size="sm" className="hidden sm:flex text-primary">Upload File</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {order.fileUrl ? (
                <div className="border border-gray-100 rounded-xl p-4 flex items-center justify-between bg-white hover:border-gray-200 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold group-hover:text-primary transition-colors">{order.fileUrl}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">2.4 MB • Uploaded recently</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-slate-400 group-hover:text-primary transition-colors">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground text-center py-6">
                  No files have been uploaded yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Timeline */}
        <div className="lg:col-span-1">
          <Card className="border-gray-100 shadow-sm h-full">
            <CardHeader>
              <CardTitle className="text-base">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <OrderTimeline events={events} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
