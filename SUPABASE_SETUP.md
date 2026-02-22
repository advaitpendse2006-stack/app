# Supabase Setup Guide

Follow these steps to set up the backend for the AI Accountability System.

## 1. Create a Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in your project details and wait for the database to launch

## 2. Get Your API Credentials

1. In your project, go to **Settings** > **API**
2. Copy the **Project URL**
3. Copy the **anon/public** key (under "Project API keys")

## 3. Configure Environment Variables

1. Create a `.env` file in the project root
2. Add your credentials (replace with your actual values):
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## 4. Run the Database Schema

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New query"
3. Paste and run the following SQL:

```sql
-- Daily goals table
CREATE TABLE goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Track completion dates for streak calculation
CREATE TABLE goal_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  goal_id UUID REFERENCES goals(id) ON DELETE CASCADE NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT
);

-- Enable RLS
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE goal_completions ENABLE ROW LEVEL SECURITY;

-- Policies: users can only access their own data
CREATE POLICY "Users can CRUD own goals" ON goals
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can CRUD own completions" ON goal_completions
  FOR ALL USING (auth.uid() = user_id);
```

## 5. Enable Google OAuth (Optional)

1. In Supabase Dashboard: **Authentication** > **Providers** > **Google**
2. Enable Google provider
3. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com/):
   - Create OAuth 2.0 Client ID (Web application)
   - Add authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
4. Paste Client ID and Client Secret into Supabase Google provider settings
5. In **Authentication** > **URL Configuration**, add Site URL: `http://localhost:5173` (for local dev)
