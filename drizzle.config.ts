import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  dialect: 'sqlite', 
  driver: 'd1-http', 
  dbCredentials: {
    accountId: '<YOUR_ACCOUNT_ID>',
    databaseId: '<YOUR_D1_DATABASE_ID>',
    token: '<YOUR_CF_API_TOKEN>',
  },
} satisfies Config;
