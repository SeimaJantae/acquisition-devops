import 'dotenv/config';
import { neon, nenoConfigs } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

const sql = neon(process.env.DATABASE_URL, nenoConfigs());
const db = drizzle(sql);

export default { db, sql };  