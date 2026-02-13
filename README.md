# Smart Marks - Smart Bookmark App

## 🌐 Live URL
**[https://smartbookmark-gamma.vercel.app](https://smartbookmark-gamma.vercel.app)**

A simple, powerful, and real-time bookmark manager built for the Screening Task.

## Features

- **Google OAuth**: Secure login using Google (via Supabase Auth).
- **Private Bookmarks**: Each user can only see and manage their own bookmarks (RLS enforced).
- **Real-time Updates**: Bookmark list updates instantly across tabs using Supabase Realtime (Channels API).
- **CRUD Operations**: Add and delete bookmarks with a modern, responsive UI.
- **Premium Design**: Built with Next.js 15, Tailwind CSS 4, and Framer Motion for a smooth UX.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Backend/Auth**: Supabase (Auth, Database, Realtime)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Setup Instructions

1. **Clone the repo**:
   ```bash
   git clone <repo-url>
   cd abstractbit
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Supabase Setup**:
   - Create a new project on [Supabase](https://supabase.com/).
   - Enable **Google Provider** in Authentication > Providers.
   - Run the SQL schema provided in `supabase/schema.sql` in the Supabase SQL Editor.
   - Enabling Realtime for the `bookmarks` table (included in the SQL schema).

4. **Environment Variables**:
   Create a `.env.local` file with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run Locally**:
   ```bash
   npm run dev
   ```

## Problems & Solutions

### 1. Real-time Synchronization across Tabs
**Problem**: Traditional state management wouldn't reflect changes made in another tab without a refresh.
**Solution**: Implemented Supabase's `postgres_changes` listener in a `useEffect` hook. This allows the application to subscribe to database events (INSERT, DELETE) and update the local state instantly when the database changes.

### 2. Protecting User Data (RLS)
**Problem**: How to ensure one user cannot access or delete another user's bookmarks via API calls.
**Solution**: Utilized Supabase Row Level Security (RLS). Defined policies that check `auth.uid() = user_id`, ensuring that even if someone tried to bypass the UI, the database itself would reject unauthorized requests.

### 3. Google OAuth Redirects
**Problem**: Handling the code exchange for the session during the OAuth flow.
**Solution**: Implemented a server-side callback route (`/auth/callback`) that exchanges the query code for a session token using `@supabase/ssr`, ensuring a seamless and secure login experience.

### 4. Modern Aesthetics with Tailwind 4
**Problem**: Adapting to the new Tailwind CSS 4 `@theme` and `@import` syntax.
**Solution**: Leveraged the new CSS-first configuration to define a custom, premium color palette and glassmorphic utilities directly in `globals.css`, keeping the styling lean and modern.

---

Built with ❤️ by Antigravity (AI Assistant)
