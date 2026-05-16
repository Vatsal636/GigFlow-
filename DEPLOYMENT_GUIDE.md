# 🚀 GigFlow Deployment Guide

This guide will walk you through deploying the GigFlow MERN stack using **Vercel** for the frontend and **Render** for the backend.

---

## 1. Backend: Render (Node.js)

### Setup Steps:
1.  Go to [Render.com](https://render.com/) and log in.
2.  Click **New +** and select **Web Service**.
3.  Connect your GitHub repository: `https://github.com/Vatsal636/GigFlow-`.
4.  Configure the service:
    *   **Name**: `gigflow-backend`
    *   **Region**: Select the one closest to you (e.g., Singapore or US East).
    *   **Branch**: `main`
    *   **Root Directory**: `server` (⚠️ This is important!)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install && npm run build`
    *   **Start Command**: `npm start`
5.  Click **Advanced** to add **Environment Variables**:
    *   `MONGODB_URI`: Your MongoDB Atlas Connection String.
    *   `JWT_SECRET`: A long random string (e.g., `yoursecret123`).
    *   `CLIENT_URL`: `*` (You can update this to your Vercel URL later for security).
    *   `NODE_ENV`: `production`
6.  Click **Create Web Service**.

---

## 2. Frontend: Vercel (React)

### Setup Steps:
1.  Go to [Vercel.com](https://vercel.com/) and log in.
2.  Click **Add New...** and select **Project**.
3.  Import your GitHub repository: `https://github.com/Vatsal636/GigFlow-`.
4.  Configure the project:
    *   **Project Name**: `gigflow-crm`
    *   **Framework Preset**: `Vite` (It should auto-detect this).
    *   **Root Directory**: `client` (⚠️ Click "Edit" and select the `client` folder).
5.  Open the **Environment Variables** section:
    *   **Key**: `VITE_API_BASE_URL`
    *   **Value**: `https://your-backend-url.onrender.com/api` (Copy this from your Render dashboard).
6.  Click **Deploy**.

---

## 🛠️ Post-Deployment Check
1.  Once Vercel gives you a URL (e.g., `https://gigflow-crm.vercel.app`), go back to your **Render Dashboard**.
2.  Update the `CLIENT_URL` environment variable from `*` to your actual Vercel URL.
3.  Restart the Render service.

---

## 🏗️ Local Testing (Pre-push)
If you haven't already, run the build locally to ensure everything compiles:
```bash
# In server directory
npm run build

# In client directory
npm run build
```
