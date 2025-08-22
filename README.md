# Medusa v1 Store Setup

This guide explains how to set up and run a Medusa v1 store using Docker Compose, migrate the database, seed initial data, and start the development server.

---

## 1. Prerequisites

- Docker & Docker Compose
- Node.js (v18 recommended)
- npm or yarn

---

## 2. Clone the Repository

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

---

## 3. Environment Setup

Create a .env file in the project root:

```bash
touch .env
```

Add the following content to .env (update values as needed):

```env
# Server
MEDUSA_DEV_PORT=9000

# Database
DATABASE_URL=postgres://medusa:medusa@localhost:5432/medusa

# Redis
REDIS_URL=redis://localhost:6379

# Payment providers
STRIPE_API_KEY=sk_test_123456
PAYPAL_CLIENT_ID=paypal_client_id
PAYPAL_CLIENT_SECRET=paypal_secret
```

## 4. Install Node Packages

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

## 5. Start Dependencies

Start PostgreSQL and Redis using Docker Compose:

```bash
docker-compose up -d
```

Check services:

```bash
docker-compose ps
```

## 6. Run Database Migrations

Apply migrations to create the database schema:

```bash
npx medusa migrations run
```

7. Seed Initial Data
   Seed the store with products, users, regions, shipping options, payment providers, and fulfillment providers:

```bash
npx medusa seed --seed-file ./data/seed.json
```

Ensure seed.json exists in the data/ folder.

## 8. Start the Development Server

Run Medusa in development mode:

```bash
npx medusa develop
```

Default URL: http://localhost:9000

Hot reload enabled.

## 9. Verify Setup

List products: GET http://localhost:9000/store/products

Admin users: GET http://localhost:9000/admin/users (requires admin auth)

Payment providers: GET http://localhost:9000/admin/payment-providers (requires admin auth)

Fulfillment providers: GET http://localhost:9000/admin/fulfillment-providers (requires admin auth)

## 10. Optional Checks

Test Redis:

```bash
redis-cli ping
```

Test PostgreSQL connection:

```bash
docker exec -it <postgres-container> psql -U medusa -d medusa
```

## 11. Notes

For production:

Update .env with real credentials.

Use external database and Redis instances.

Enable SSL and monitoring.

Seed data can be customized in ./data/seed.json.

Scheduled jobs should be non-blocking to avoid slowing the server.

Compatible with Medusa v1.20.x and TypeORM v0.2.x.

## 12. Common Commands

```bash
# Start server
npx medusa develop

# Run migrations
npx medusa migrations run

# Seed data
npx medusa seed --seed-file ./data/seed.json

# Stop Docker services
docker-compose down
```
