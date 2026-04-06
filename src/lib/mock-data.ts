import { Order, OrderEvent, AppProfile, AppNotification } from './types';

export const mockUsers = {
  joe: { id: "u1", name: "Joe Smith", avatar: "https://i.pravatar.cc/150?u=joe" },
  sarah: { id: "u2", name: "Sarah Connor", avatar: "https://i.pravatar.cc/150?u=sarah" },
  alice: { id: "u3", name: "Alice Doe", avatar: "https://i.pravatar.cc/150?u=alice" },
  bob: { id: "u4", name: "Bob Martin", avatar: "https://i.pravatar.cc/150?u=bob" },
  system: { id: "sys", name: "System", avatar: "https://i.pravatar.cc/150?u=system" },
  currentUser: { id: "augustus", name: "Augustus Admin", avatar: "https://i.pravatar.cc/150?u=augustus" },
};

export const initialProfile: AppProfile = {
  id: mockUsers.currentUser.id,
  fullName: mockUsers.currentUser.name,
  email: "augustus@contentbusiness.com",
  company: "Liber Tech",
  avatarUrl: mockUsers.currentUser.avatar,
  plan: "Pro Tier",
  preferences: {
    emailOrderUpdates: true,
    emailNewMessages: true,
    emailMarketing: false,
  },
};

export const initialOrders: Order[] = [
  {
    id: "ORD-1201",
    title: "10 Blog Posts about AI Synth Training",
    contentType: "Blog Post",
    wordCount: 5000,
    topic: "AI Synth Training",
    keywords: ["AI Synthesis", "Voice Models", "Machine Learning", "Audio Generation"],
    notes: "Please focus on practical applications. Avoid overly dense technical jargon. Tone should be professional yet accessible.",
    deadline: "2024-09-12",
    status: "in_review",
    progress: 75,
    assignees: [mockUsers.joe, mockUsers.sarah],
    fileUrl: "BlogPost_v1.docx",
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
  },
  {
    id: "ORD-1202",
    title: "Voice Over Script for Promo Video",
    contentType: "Video Script",
    wordCount: 300,
    topic: "Product Launch",
    keywords: ["Engaging", "Upbeat", "Promo"],
    deadline: "2024-09-14",
    status: "pending",
    progress: 0,
    assignees: [mockUsers.alice],
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: "ORD-1203",
    title: "Landing Page Copy for Project X",
    contentType: "Website Copy",
    wordCount: 1500,
    topic: "SaaS Product",
    keywords: ["Conversion", "Clean", "Minimal", "SaaS"],
    deadline: "2024-09-18",
    status: "in_progress",
    progress: 40,
    assignees: [mockUsers.bob, mockUsers.joe],
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 12000000).toISOString(),
  },
  {
    id: "ORD-1204",
    title: "Q3 Email Newsletter Drafts",
    contentType: "Email",
    wordCount: 800,
    topic: "Company Updates",
    keywords: ["Updates", "Q3", "Milestones"],
    deadline: "2024-09-20",
    status: "completed",
    progress: 100,
    assignees: [mockUsers.sarah],
    fileUrl: "Newsletters_final.zip",
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: "ORD-1205",
    title: "Product Descriptions for E-commerce",
    contentType: "E-commerce",
    wordCount: 2500,
    topic: "Winter Collection",
    keywords: ["Apparel", "Winter", "Cozy"],
    deadline: "2024-09-25",
    status: "revision",
    progress: 90,
    assignees: [mockUsers.joe],
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export const initialOrderEvents: OrderEvent[] = [
  {
    id: "evt_1",
    orderId: "ORD-1201",
    eventType: "file_upload",
    message: "Uploaded draft 'BlogPost_v1.docx'",
    user: mockUsers.sarah,
    createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 hrs ago
  },
  {
    id: "evt_2",
    orderId: "ORD-1201",
    eventType: "status_change",
    message: "Changed status to In Review",
    user: mockUsers.joe,
    createdAt: new Date(Date.now() - 7300000).toISOString(), 
  },
  {
    id: "evt_3",
    orderId: "ORD-1201",
    eventType: "note_added",
    message: "Added an internal note",
    user: mockUsers.currentUser,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // yesterday
  },
  {
    id: "evt_4",
    orderId: "ORD-1201",
    eventType: "order_created",
    message: "Order was created",
    user: mockUsers.system,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
];

export const initialNotifications: AppNotification[] = [
  {
    id: "notif_1",
    title: "Order Completed",
    body: "Your order 'Q3 Email Newsletter Drafts' has been marked as completed. You can now download the deliverables.",
    read: false,
    type: "success",
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "notif_2",
    title: "New Comment",
    body: "Augustus Admin left a comment on '10 Blog Posts about AI Synth Training'.",
    read: false,
    type: "info",
    createdAt: new Date(Date.now() - 18000000).toISOString(), // 5 hours ago
  },
  {
    id: "notif_3",
    title: "File Uploaded",
    body: "A new draft was uploaded to 'Voice Over Script for Promo Video'.",
    read: true,
    type: "info",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];
