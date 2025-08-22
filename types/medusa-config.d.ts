export type MedusaConfig = {
  projectConfig: {
    database_url: string;
    database_type: "postgres" | "sqlite";
    store_cors: string;
    admin_cors: string;
    redis_url: string;
    jwt_secret: string;
    cookie_secret: string;
    store_url?: string;
    admin_url?: string;
    database_logging?: boolean;
  };
  plugins: string[];
  modules: Record<string, any>;
};
