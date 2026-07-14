import { drizzle } from 'drizzle-orm/node-postgres';

import * as authSchema from './schema/auth-schema.ts';
import * as mySchema from './schema/schema.ts';

const totalSchema = {
  ...authSchema,
  ...mySchema
}

const db = drizzle(process.env.DATABASE_URL!, {
  schema: totalSchema
});

export default db;