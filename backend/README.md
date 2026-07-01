# Fullstack Study Backend

Backend study project built with Bun, Fastify, Prisma, PostgreSQL, and Zod.

## Stack

- Bun
- TypeScript
- Fastify
- Prisma
- PostgreSQL
- Zod

## Requirements

- Bun
- Docker and Docker Compose

## Setup

Install dependencies:

```bash
bun install
```

Create a `.env` file with the database connection:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/restaurant"
```

Start PostgreSQL:

```bash
docker compose up -d
```

Run Prisma migrations:

```bash
bun --bun run prisma migrate dev
```

Generate the Prisma client:

```bash
bun --bun run prisma generate
```

## Running

Start the API:

```bash
bun run start
```

The server runs on `http://localhost:3000`.

## Current Routes

### Create Restaurant

```http
POST /restaurants
Content-Type: application/json
```

Body:

```json
{
  "name": "Pizza House",
  "plan": "standard"
}
```

## Project Structure

```txt
src/
  app.ts
  server.ts
  lib/
    prisma.ts
  modules/
    restaurants/
      repository.ts
      routes.ts
      schema.ts
      service.ts
  shared/
    errors/
      app-error.ts
      index.ts
    http/
      error-handler.ts
prisma/
  schema.prisma
  migrations/
```

## Error Handling

The API uses a global Fastify error handler. Application errors are represented by `AppError`, validation errors are handled through Zod, and unexpected errors return a generic `500` response.
