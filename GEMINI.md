# Content Writer SaaS Dashboard
**Last Updated:** Phase 2 Complete (UI Shell + Local Zustand Interactivity)

## Project Overview
This repository contains a full-stack SaaS client dashboard created for a content writing business. It allows clients to track active content orders, submit new content requests, and manage preferences. 

The application is built around a modern Next.js stack, heavily favoring React Server Components (where applicable) alongside highly interactive client components backed by `zustand`. It leverages a clean, minimalist design aesthetic (dark sidebar `#111827`, orange `#f97316` primary accents, vast white space, rounded corners) inspired by premium bespoke UI dashboards.

## Technology Stack
- **Framework:** Next.js 16+ (App Router)
- **Styling:** Tailwind CSS v4 + `shadcn/ui` components
- **State Management:** Zustand (with persist middleware targeting `localStorage`)
- **Tables & Data:** `@tanstack/react-table`
- **Charts:** `recharts`
- **Forms & Validation:** `react-hook-form` + `zod`
- **Icons:** `lucide-react`
- **Notifications UI:** `sonner`

## Directory Structure
- `src/app/(dashboard)`: Authenticated dashboard routes (Orders, Settings, Profile, Notifications).
- `src/components/layout`: Core UI shell elements (Sidebar, Topbar).
- `src/components/dashboard`: Widgets for the main dashboard (StatsCard, ProgressChart, RecentOrders).
- `src/components/orders`: Reusable pieces for order management (OrderStatusBadge, OrdersTable, NewOrderForm, OrderTimeline).
- `src/lib/types.ts`: TypeScript definitions matching the ultimate database schema.
- `src/lib/mock-data.ts`: Fixtures driving the offline UI.
- `src/lib/store.ts`: The central Zustand global state.

## Current Progress

### ✅ Phase 1: UI Shell 
- Created a fully responsive 2-column layout (Sidebar + Main View).
- Styled all components matching a clean, custom design system rather than default boilerplate.
- Built static UI implementations for the Dashboard stats, Orders Table, New Order Form, and Order Detail pages.

### ✅ Phase 2: Local Interactivity (Zustand Mock Data)
- Replaced static fixtures with a robust Zustand global store utilizing the `persist` middleware.
- Modifying settings, creating orders, and marking notifications as read all resolve synchronously across the offline prototype. Form submissions trigger `sonner` toasts and page redirects.

## Future Instructions for AI Models & Developers

If you are picking up this project, here is the upcoming roadmap and instructions:

### 🚀 Phase 3: Supabase Auth + Database (Next Step)
- **Goal:** Strip away the `zustand` mock data and replace it with real queries against a Supabase backend.
- **Action Items:**
  1. Initialize Supabase locally or via project URL.
  2. Map `src/lib/types.ts` into actual Postgres tables (`orders`, `order_events`, `profiles`, `notifications`).
  3. Install `@supabase/supabase-js` and `@supabase/ssr`.
  4. Create `lib/supabase/client.ts` and `lib/supabase/server.ts`.
  5. Implement `middleware.ts` to protect all `/(dashboard)` routes and redirect unauthenticated traffic to `/login`.
  6. Enable Row Level Security (RLS) so users only see their own orders based on their `user_id`.

### 🚀 Phase 4: Landing Page
- Build out the public marketing page at `src/app/(marketing)/page.tsx`.
- Must include: Hero, Features, Pricing Tiers, and a CTA funneling to the signup flow.

### 🚀 Phase 5: Deployment & Hardening
- Implement Playwright E2E tests covering the critical path (Signup → Order Creation → Settings alteration).
- Configure `netlify.toml` for deployment.
- Verify security headers and error boundaries.

---
**Model Note:** When continuing work on this repository, please prioritize reading `src/lib/types.ts` and `src/lib/store.ts` to understand the data flow shape. Avoid running massive global regex replacements as the UI utilizes nested Tailwind v4 structures heavily.
