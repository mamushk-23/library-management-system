# Library Management System

## Features
- **Book Catalog:** Browse, search, and filter books by genre.
- **User Authentication:** Secure JWT-based login and registration.
- **Role-Based Access:** Librarian-only routes for managing books and genres.
- **Borrow Tracking:** Users can request to borrow books; librarians can approve and calculate fines.
- **Space Booking:** Users can book study spaces with server-side conflict detection.
- **Reading List:** Persistent local storage reading list for users.

## Tech Stack
- **Frontend:** React (Vite), React Router, Context API
- **Backend:** NestJS, Prisma ORM, PostgreSQL
- **Testing:** Jest (Unit and E2E tests)

## Setup Instructions
1. Clone the repository.
2. Install backend dependencies: \cd library-management-system && npm install\
3. Install frontend dependencies: \cd client && npm install\
4. Set up your \.env\ file with your PostgreSQL \DATABASE_URL\ and \JWT_SECRET\.
5. Run database migrations: \
px prisma migrate dev\
6. Start the backend: \
pm run start:dev\
7. Start the frontend: \cd client && npm run dev\

## Live URLs
- **Frontend:** [Insert your Vercel/Netlify URL here]
- **Backend:** [Insert your Render/Railway URL here]

## Screenshots
*(Add screenshots of your app here before submitting!)*
