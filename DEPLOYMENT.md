# Deployment Guide

## Option 1: Local Deployment (For Testing)
1. **Start Database**: Ensure PostgreSQL is running.
2. **Start Backend**:
   ```bash
   cd server
   npm run start:dev
   ```
   Server will run at `http://localhost:4000`.

3. **Start Frontend**:
   ```bash
   cd client
   npm run dev
   ```
   App will run at `http://localhost:3000`.

## Option 2: Cloud Deployment (Vercel + Railway/Render)

### Database (PostgreSQL)
1. Create a PostgreSQL database on **Railway** (https://railway.app) or **Supabase** (https://supabase.com).
2. Get the `DATABASE_URL` connection string.
3. Update `server/.env` with this URL (or set it in your cloud provider's environment variables).
4. Run migrations:
   ```bash
   cd server
   npx prisma db push
   ```

### Backend (NestJS)
1. Deploy the `server` directory to **Railway** or **Render**.
2. Set Environment Variables:
   - `DATABASE_URL`: (from step above)
   - `OPENAI_API_KEY`: Your OpenAI key
   - `PORT`: 4000
3. Get the deployment URL (e.g., `https://my-api.onrender.com`).

### Frontend (Next.js)
1. Deploy the `client` directory to **Vercel**.
2. Set Environment Variables:
   - `NEXT_PUBLIC_API_URL`: Your backend URL (e.g., `https://my-api.onrender.com`).
3. Vercel will give you the live link (e.g., `https://my-app.vercel.app`).
