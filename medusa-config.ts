import { MedusaConfig } from "./types/medusa-config";

const plugins: string[] = [
  "medusa-fulfillment-manual",
  "medusa-payment-manual",
  // "medusa-plugin-sendgrid",
  // "@medusajs/event-bus-local",
];

const config: MedusaConfig = {
  projectConfig: {
    database_type: "postgres",
    database_url:
      process.env.DATABASE_URL ||
      "postgres://postgres:postgres@localhost:5432/medusa",
    redis_url: process.env.REDIS_URL || "redis://localhost:6379",
    jwt_secret: "supersecret",
    cookie_secret: "supersecret",
    store_cors: "",
    admin_cors: "",
  },
  plugins: [
    "medusa-fulfillment-manual",
    "medusa-payment-manual",
    "@medusajs/event-bus-local",
  ],
  modules: {},
};

export default config;
