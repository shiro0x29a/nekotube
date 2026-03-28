# Nekotube 🐱

A full-stack cat video streaming application built with Next.js, NestJS, and Prisma.

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Mantine v7** - UI components
- **React Query (TanStack Query)** - Data fetching
- **i18next** - Internationalization (EN/RU)
- **Zod** - Schema validation
- **Axios** - HTTP client

### Backend
- **NestJS** - Node.js framework
- **Prisma** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Passport** - Auth strategy
- **Zod** - Validation

## Features

- 📺 Video catalog with pagination
- 🔍 Search videos by title
- 📁 Categories and tags
- 🔐 User authentication (login/register)
- 👤 Admin panel for video management
- 🌓 Theme switcher (light/dark/system)
- 🌐 i18n support (English/Russian)

## Prerequisites

- Node.js 18+
- PostgreSQL
- Yarn 4+

## Installation

1. **Clone and install dependencies:**
```bash
yarn install
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials.

3. **Set up database:**
```bash
# Generate Prisma client
yarn prisma:generate

# Run migrations
yarn prisma:migrate

# Seed database with initial data
yarn prisma:seed
```

## Running the Application

**Run both frontend and backend:**
```bash
yarn dev
```

**Run separately:**
```bash
# Backend only
yarn dev:backend

# Frontend only
yarn dev:frontend
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4001
- API Docs (Swagger): http://localhost:4001/api

## Default Admin Account

- **Email:** admin@nekotube.com
- **Password:** admin123

## Project Structure

```
nekotube/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── auth/
│       ├── users/
│       ├── videos/
│       ├── categories/
│       └── tags/
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       ├── providers/
│       └── types/
└── package.json
```

## API Endpoints

- `GET /videos` - Get all videos (with pagination, search, filters)
- `GET /videos/:id` - Get single video
- `POST /videos` - Create video (auth required)
- `PUT /videos/:id` - Update video (auth required)
- `DELETE /videos/:id` - Delete video (auth required)
- `GET /categories` - Get all categories
- `GET /tags` - Get all tags
- `POST /auth/login` - Login
- `POST /auth/register` - Register

## License

MIT
