# 🚀 GigFlow Deployment Guide (Vercel Edition)

This guide will walk you through deploying the GigFlow MERN stack using **Vercel** for both the frontend and the backend.

---

## 1. Backend: Vercel (Express Serverless)

### Setup Steps:
1.  Go to [Vercel.com](https://vercel.com/) and log in.
2.  Click **Add New...** and select **Project**.
3.  Import your GitHub repository: `https://github.com/Vatsal636/GigFlow-`.
4.  Configure the project:
    *   **Project Name**: `gigflow-backend`
    *   **Framework Preset**: `Other` (⚠️ Set this to Other)
    *   **Root Directory**: `server` (⚠️ Click "Edit" and select the `server` folder).
5.  Open the **Environment Variables** section and add:
    *   `MONGODB_URI`: Your MongoDB Atlas Connection String.
    *   `JWT_SECRET`: A long random string.
    *   `CLIENT_URL`: `https://gigflow-crm.vercel.app` (Your frontend URL).
    *   `NODE_ENV`: `production`
6.  Click **Deploy**.
7.  Once deployed, copy your backend URL (e.g., `https://gigflow-backend.vercel.app`).

---

## 2. Frontend: Vercel (React)

### Setup Steps:
1.  Go to [Vercel.com](https://vercel.com/) and click **Add New...** > **Project**.
2.  Import the same GitHub repository.
3.  Configure the project:
    *   **Project Name**: `gigflow-crm`
    *   **Framework Preset**: `Vite`
    *   **Root Directory**: `client` (⚠️ Click "Edit" and select the `client` folder).
4.  Open the **Environment Variables** section:
    *   **Key**: `VITE_API_BASE_URL`
    *   **Value**: `https://gigflow-backend.vercel.app/api` (The URL from Step 1 + `/api`).
5.  Click **Deploy**.

---

## 🛠️ Post-Deployment Check
1.  In your **Backend** project on Vercel, make sure the `CLIENT_URL` environment variable matches your actual **Frontend** URL for CORS security.
2.  If the backend URL changes, update the `VITE_API_BASE_URL` in the **Frontend** project and redeploy.

---

## 🏗️ Local Testing (Pre-push)
Run the build locally to ensure everything is perfect:
```bash
cd server && npm run build
cd ../client && npm run build
```
