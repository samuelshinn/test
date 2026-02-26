import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  CLIENT_URL: z.string().url(),
  AZURE_TENANT_ID: z.string().min(1),
  AZURE_CLIENT_ID: z.string().min(1),
  AZURE_CLIENT_SECRET: z.string().min(1),
  SHAREPOINT_SITE_ID: z.string().min(1),
  SHAREPOINT_LIST_ID: z.string().min(1),
  GRAPH_SCOPE: z.string().default('https://graph.microsoft.com/.default')
});

export const env = envSchema.parse(process.env);
