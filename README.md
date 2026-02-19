# ifoison.ai Clone

A complete replica of ifoison.ai, built with Next.js 13, NestJS, and PostgreSQL.

## Project Structure

- `frontend/`: Next.js 13 frontend application (App Router)
- `backend/`: NestJS backend API application
- `docker-compose.yml`: Docker services configuration (PostgreSQL, Redis)

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- pnpm (recommended) or npm

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in the values
3. Install dependencies:

```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

### Running Locally

Start the database and cache:

```bash
docker-compose up -d postgres redis
```

Start the backend:

```bash
cd backend
npm run start:dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to view the application.

## Documentation

- [Product Requirements](./.trae/documents/creao-ai-product-requirements.md)
- [Technical Architecture](./.trae/documents/creao-ai-technical-architecture.md)
