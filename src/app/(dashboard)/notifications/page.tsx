"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Bell, CheckCircle2, FileText, MessageSquare, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function NotificationsPage() {
  const [mounted, setMounted] = useState(false);
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useStore();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const getIconData = (type: string) => {
    switch (type) {
      case "success": return { icon: CheckCircle2, iconColor: "text-emerald-500", bg: "bg-emerald-50" };
      case "info": return { icon: MessageSquare, iconColor: "text-blue-500", bg: "bg-blue-50" };
      case "warning": return { icon: AlertCircle, iconColor: "text-orange-500", bg: "bg-orange-50" };
      default: return { icon: Bell, iconColor: "text-slate-500", bg: "bg-slate-50" };
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated on your orders and account activity.</p>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={markAllNotificationsAsRead}
          disabled={!notifications.some(n => !n.read)}
        >
          Mark all as read
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {notifications.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-sm">No notifications yet.</div>
        ) : (
          notifications.map((note) => {
            const { icon: Icon, iconColor, bg } = getIconData(note.type);
            
            // Format time
            const date = new Date(note.createdAt);
            let timeStr = "";
            const now = new Date();
            const diffHr = Math.floor((now.getTime() - date.getTime()) / 3600000);
            if (diffHr < 24) timeStr = `${diffHr} hours ago`;
            else timeStr = date.toLocaleDateString();

            return (
              <Card key={note.id} className={`border-gray-100 shadow-sm transition-colors hover:bg-slate-50/50 ${!note.read ? 'bg-white' : 'bg-slate-50/30'}`}>
                <CardContent className="p-4 flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${bg}`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-sm ${!note.read ? 'font-semibold text-foreground' : 'font-medium text-foreground/80'}`}>
                        {note.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">{timeStr}</span>
                    </div>
                    <p className={`text-sm mt-1 ${!note.read ? 'text-foreground/90' : 'text-muted-foreground'}`}>
                      {note.body}
                    </p>
                    {!note.read && (
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => markNotificationAsRead(note.id)}>View Details</Button>
                        <Button variant="ghost" size="sm" onClick={() => markNotificationAsRead(note.id)}>Dismiss</Button>
                      </div>
                    )}
                  </div>
                  {!note.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
