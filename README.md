# Simple CRUD App - React + Node.js + Supabase

A simple CRUD application built with React, Node.js/Express, and Supabase with a clean, modern UI.

## Features

- ✅ Create items with title and description
- ✅ Read/view all items
- ✅ Update existing items
- ✅ Delete items
- ✅ Simple and responsive UI
- ✅ Clean code structure

## Project Structure

```
├── backend/          # Node.js/Express API
│   ├── server.js     # Main server file
│   ├── package.json  # Dependencies
│   └── .env.example  # Environment variables template
│
├── frontend/         # React application
│   ├── public/       # Static files
│   ├── src/          # React components
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── components/
│   │       ├── ItemForm.js
│   │       └── ItemList.js
│   └── package.json  # Dependencies
```

## Setup Instructions

### 1. Supabase Setup

1. Go to [supabase.com](https://supabase.com) and sign up
2. Create a new project
3. In the SQL Editor, create a table named `items`:

```sql
CREATE TABLE items (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX items_created_at_idx ON items(created_at DESC);
```

4. Get your **Supabase URL** and **API Key** from Project Settings > API

### 2. Backend Setup

```bash
cd backend

# Copy .env.example to .env
cp .env.example .env

# Edit .env and add your Supabase credentials
# SUPABASE_URL=your_url
# SUPABASE_KEY=your_key

# Install dependencies
npm install

# Start the server
npm start

# For development with auto-reload
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

Frontend will open at `http://localhost:3000`

## API Endpoints

- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item
- `GET /health` - Health check

## Usage

1. Enter a title and optional description
2. Click "Add Item" to create
3. View all items in the list below
4. Click "Edit" to modify an item
5. Click "Delete" to remove an item

## Tech Stack

- **Frontend**: React 18, Axios, CSS3
- **Backend**: Node.js, Express, Supabase JS Client
- **Database**: Supabase (PostgreSQL)

## Environment Variables

### Backend (.env)
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_api_key
PORT=5000
```

## Troubleshooting

**CORS Error**: Make sure the backend is running on port 5000
**Database Error**: Verify your Supabase credentials in the backend .env file
**Items not loading**: Check browser console for errors and ensure backend is connected to Supabase

## License

MIT
