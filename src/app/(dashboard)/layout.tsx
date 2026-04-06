import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { createClient } from "@/lib/supabase/server";
import StoreInitializer from "@/components/StoreInitializer";
import { redirect } from "next/navigation";
import { Order, OrderEvent, AppProfile, AppNotification } from "@/lib/types";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  
  if (authError || !authData.user) {
    redirect("/login");
  }

  const userId = authData.user.id;

  // 1. Fetch Profile
  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  const profile: AppProfile = profileData ? {
    id: profileData.id,
    fullName: profileData.full_name || "User",
    company: profileData.company || "",
    avatarUrl: profileData.avatar_url || `https://ui-avatars.com/api/?name=User`,
    plan: profileData.plan || "Starter",
    preferences: profileData.preferences || {
      emailOrderUpdates: true,
      emailNewMessages: true,
      emailMarketing: false,
    },
    email: authData.user.email || ""
  } : {
    id: userId,
    fullName: "User",
    company: "",
    avatarUrl: `https://ui-avatars.com/api/?name=User`,
    plan: "Starter",
    preferences: {
      emailOrderUpdates: true,
      emailNewMessages: true,
      emailMarketing: false,
    },
    email: authData.user.email || ""
  };

  // 2. Fetch Orders
  const { data: ordersData } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const orders: Order[] = (ordersData || []).map((o: any) => ({
    id: o.id,
    title: o.title,
    contentType: o.content_type,
    wordCount: o.word_count,
    topic: o.topic,
    keywords: o.keywords || [],
    tone: o.tone,
    notes: o.notes,
    deadline: o.deadline,
    status: o.status,
    progress: o.progress,
    assignees: o.assignees || [],
    fileUrl: o.file_url,
    createdAt: o.created_at,
    updatedAt: o.updated_at,
  }));

  // 3. Fetch Order Events
  const { data: eventsData } = await supabase
    .from("order_events")
    .select("*")
    .order("created_at", { ascending: false });

  const orderEvents: OrderEvent[] = (eventsData || []).map((e: any) => ({
    id: e.id,
    orderId: e.order_id,
    eventType: e.event_type,
    message: e.message,
    user: e.user, 
    createdAt: e.created_at,
  }));

  // 4. Fetch Notifications
  const { data: notifsData } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const notifications: AppNotification[] = (notifsData || []).map((n: any) => ({
    id: n.id,
    title: n.title,
    body: n.body,
    read: n.read,
    type: n.type,
    createdAt: n.created_at,
  }));

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <StoreInitializer 
        orders={orders} 
        orderEvents={orderEvents} 
        profile={profile} 
        notifications={notifications}
        userId={userId}
      />
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
