export type OrderStatus = "pending" | "in_progress" | "in_review" | "completed" | "revision";

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
}

export interface Order {
  id: string;
  title: string;
  contentType: string;
  wordCount: number;
  topic?: string;
  keywords: string[];
  tone?: string;
  notes?: string;
  deadline: string;
  status: OrderStatus;
  progress: number;
  assignees: UserProfile[];
  fileUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderEvent {
  id: string;
  orderId: string;
  eventType: string;
  message: string;
  user: UserProfile;
  createdAt: string;
}

export interface AppProfile {
  id: string;
  fullName: string;
  email: string;
  company: string;
  avatarUrl: string;
  plan: string;
  preferences: {
    emailOrderUpdates: boolean;
    emailNewMessages: boolean;
    emailMarketing: boolean;
  };
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  type: "success" | "info" | "warning";
  createdAt: string;
}
