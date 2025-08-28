import { config } from 'dotenv';

export function loadEnv() {
  const result = config();
  
  if (result.error && !process.env.MONGO_URI) {
    console.warn('No .env found. Using process env or defaults.');
  }

  ['MONGO_URI', 'JWT_SECRET'].forEach((k) => {
    if (!process.env[k]) {
      console.warn(`[env] ${k} is not set`);
    }
  });
}
