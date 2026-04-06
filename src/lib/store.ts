import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderEvent, AppProfile, AppNotification } from './types';
import { createClient } from '@/lib/supabase/client';

export interface AppState {
  userId?: string;
  // Orders
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'progress' | 'status'>) => Promise<Order>;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
  
  // Order Events
  orderEvents: OrderEvent[];
  addOrderEvent: (orderId: string, eventType: string, message: string) => void;

  // Profile & Preferences
  profile: AppProfile;
  updateProfile: (profile: Partial<AppProfile>) => void;
  updatePreferences: (preferences: Partial<AppProfile['preferences']>) => Promise<void>;

  // Notifications
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}

export const useStore = create<AppState>()((set, get) => ({
      userId: undefined,
      orders: [],
      
      addOrder: async (newOrderData) => {
        const supabase = createClient();
        const userId = get().userId;
        if (!userId) throw new Error("Not authenticated");

        const newOrder: Order = {
          ...newOrderData,
          id: `ORD-${Date.now().toString().slice(-6)}`,
          status: 'pending',
          progress: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Insert into Supabase
        const { error } = await supabase.from('orders').insert({
          id: newOrder.id,
          user_id: userId,
          title: newOrder.title,
          content_type: newOrder.contentType,
          word_count: newOrder.wordCount,
          keywords: newOrder.keywords,
          notes: newOrder.notes,
          deadline: newOrder.deadline,
          status: newOrder.status,
          progress: newOrder.progress,
          assignees: newOrder.assignees
        });

        if (error) {
          console.error("Supabase Error:", error);
          throw new Error("Failed to create order");
        }

        set((state) => ({
          orders: [newOrder, ...state.orders]
        }));

        await get().addOrderEvent(newOrder.id, 'order_created', 'Order was created');
        
        return newOrder;
      },

      updateOrderStatus: async (id, status) => {
        const supabase = createClient();
        const userId = get().userId;
        if (userId) {
          await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', id).eq('user_id', userId);
        }

        set((state) => ({
          orders: state.orders.map(order => 
            order.id === id ? { ...order, status, updatedAt: new Date().toISOString() } : order
          )
        }));
        await get().addOrderEvent(id, 'status_change', `Changed status to ${status.replace('_', ' ')}`);
      },

      deleteOrder: async (id) => {
        const supabase = createClient();
        const userId = get().userId;
        if (userId) {
          await supabase.from('orders').delete().eq('id', id).eq('user_id', userId);
        }

        set((state) => ({
          orders: state.orders.filter(order => order.id !== id),
          orderEvents: state.orderEvents.filter(event => event.orderId !== id)
        }));
      },

      orderEvents: [],

      addOrderEvent: async (orderId, eventType, message) => {
        const supabase = createClient();
        const userId = get().userId;
        const newEvent = {
          id: `evt_${Date.now()}`,
          orderId,
          eventType,
          message,
          user: { id: userId || "", name: get().profile.fullName, avatar: get().profile.avatarUrl },
          createdAt: new Date().toISOString()
        };

        if (userId) {
          await supabase.from('order_events').insert({
            id: newEvent.id,
            order_id: orderId,
            event_type: eventType,
            message: message,
            user_id: userId
          });
        }

        set((state) => ({
          orderEvents: [newEvent, ...state.orderEvents]
        }));
      },

      profile: {
        id: "",
        fullName: "",
        email: "",
        company: "",
        avatarUrl: "",
        plan: "Starter",
        preferences: {
          emailOrderUpdates: true,
          emailNewMessages: true,
          emailMarketing: false,
        }
      },

      updateProfile: async (profileUpdates) => {
        const supabase = createClient();
        const userId = get().userId;
        if (userId) {
          await supabase.from('profiles').update({
            full_name: profileUpdates.fullName ?? get().profile.fullName,
            company: profileUpdates.company ?? get().profile.company,
          }).eq('id', userId);
        }

        set((state) => ({
          profile: { ...state.profile, ...profileUpdates }
        }));
      },

      updatePreferences: async (prefUpdates) => {
        const supabase = createClient();
        const userId = get().userId;
        const newPreferences = { ...get().profile.preferences, ...prefUpdates };
        
        if (userId) {
          await supabase.from('profiles').update({ preferences: newPreferences }).eq('id', userId);
        }

        set((state) => ({
          profile: { ...state.profile, preferences: newPreferences }
        }));
      },

      notifications: [],

      markNotificationAsRead: async (id) => {
        const supabase = createClient();
        const userId = get().userId;
        if (userId) {
          await supabase.from('notifications').update({ read: true }).eq('id', id).eq('user_id', userId);
        }

        set((state) => ({
          notifications: state.notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
          )
        }));
      },

      markAllNotificationsAsRead: async () => {
        const supabase = createClient();
        const userId = get().userId;
        if (userId) {
          await supabase.from('notifications').update({ read: true }).eq('user_id', userId).eq('read', false);
        }

        set((state) => ({
          notifications: state.notifications.map(n => ({ ...n, read: true }))
        }));
      },
    }));
