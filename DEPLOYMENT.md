# Deployment Guide

## Backend (NestJS + PostgreSQL)
1. Created a PostgreSQL database on Render/Railway.
2. Updated the \DATABASE_URL\ in the environment variables.
3. Connected the GitHub repository to Render as a Web Service.
4. Set the build command to \
pm install && npx prisma generate && npm run build\.
5. Set the start command to \
ode dist/main\.

## Frontend (React/Vite)
1. Connected the GitHub repository to Vercel/Netlify.
2. Set the Root Directory to \client\.
3. Set the Build Command to \
pm install && npm run build\.
4. Set the Output Directory to \dist\.
5. Added \VITE_API_URL\ to the environment variables pointing to the live backend URL.

## Issues Resolved
- **CORS:** Enabled CORS in \main.ts\ to allow the frontend to communicate with the backend.
- **Database Connections:** Used Prisma's \onModuleInit\ and \onModuleDestroy\ to gracefully handle database connections in the serverless/cloud environment.
