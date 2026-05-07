## Quick Start Guide

### Step 1: Set Up Supabase Database

1. Create an account at [supabase.com](https://supabase.com)
2. Create a new project
3. Run this SQL to create the items table:

```sql
CREATE TABLE items (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

4. Copy your **Project URL** and **API Key** from Settings

### Step 2: Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_api_key_here
PORT=5000
```

### Step 3: Install & Run Backend

```bash
npm install
npm start
```

Backend runs on `http://localhost:5000`

### Step 4: Install & Run Frontend

```bash
cd ../frontend
npm install
npm start
```

Frontend opens at `http://localhost:3000`

## Done! 🎉

Your CRUD app is ready to use!
