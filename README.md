# AI Accountability System

A lightweight productivity and habit accountability web app. Create daily goals, mark them complete, add notes, and track your streaks over time.

---

## Step-by-Step: How to Start the Application

### Step 1: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

Wait for all packages to install.

---

### Step 2: Create a Supabase Project

1. Go to **[supabase.com/dashboard](https://supabase.com/dashboard)**
2. Sign in or create an account
3. Click **"New Project"**
4. Enter a project name and password (save the password)
5. Choose a region and click **"Create new project"**
6. Wait 1–2 minutes for the database to be ready

---

### Step 3: Get Your API Credentials

1. In your Supabase project, click **Settings** (gear icon) in the left sidebar
2. Click **API** under "Project Settings"
3. Copy these two values:
   - **Project URL** (e.g. `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

---

### Step 4: Create the `.env` File

1. In your project folder (`C:\Users\Advait\OneDrive\Desktop\app`), create a new file named `.env`
2. Open it in a text editor and add (replace with your actual values):

```
VITE_SUPABASE_URL=paste_your_project_url_here
VITE_SUPABASE_ANON_KEY=paste_your_anon_key_here
```

3. Save the file

---

### Step 5: Set Up the Database Tables

1. In Supabase Dashboard, click **SQL Editor** in the left sidebar
2. Click **"New query"**
3. Copy the SQL below and paste it into the editor
4. Click **"Run"** (or press Ctrl+Enter)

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

5. You should see "Success. No rows returned" — that means it worked.

---

### Step 6: Configure Auth URL (for local development)

1. In Supabase Dashboard, go to **Authentication** > **URL Configuration**
2. Under **Site URL**, add: `http://localhost:5173`
3. Click **Save**

---

### Step 7: Run the Application

1. In your terminal, run:

```bash
npm run dev
```

2. You should see output like:
   ```
   VITE v7.x.x  ready in xxx ms
   ➜  Local:   http://localhost:5173/
   ```

3. Open your browser and go to: **http://localhost:5173**

4. You should see the login page. Sign up with email or (if configured) Google.

---

## Quick Reference

| Step | Action |
|------|--------|
| 1 | `npm install` |
| 2 | Create Supabase project at supabase.com |
| 3 | Copy Project URL and anon key from Settings > API |
| 4 | Create `.env` file with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` |
| 5 | Run the SQL schema in Supabase SQL Editor |
| 6 | Add `http://localhost:5173` to Auth URL Configuration |
| 7 | Run `npm run dev` and open http://localhost:5173 |

---

## Optional: Google Sign-In

To enable "Sign in with Google", see [SUPABASE_SETUP.md](SUPABASE_SETUP.md) section 5.

---

## Troubleshooting

- **White screen?** Make sure `.env` exists and has the correct values. Restart `npm run dev` after creating or editing `.env`.
- **"Failed to load app"?** Check the browser console (F12) for error details.
- **Can't sign up?** Ensure you ran the SQL schema (Step 5) and added the Site URL (Step 6).
