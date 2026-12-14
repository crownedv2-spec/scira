import { type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  framework: 'nextjs',
  functions: {
    'app/api/**/*': {
      maxDuration: 300,
    },
  },
  crons: [
    {
      path: '/api/clean_images',
      schedule: '0 0 * * *'
    },
  ],
};
