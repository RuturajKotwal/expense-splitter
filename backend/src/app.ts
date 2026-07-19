import express from 'express';
import cookieSession from 'cookie-session';
import authRoutes from './routes/auth.routes.js';
import groupsRoutes from './routes/groups.routes.js';
import expensesRoutes from './routes/expenses.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(
    cookieSession({
      name: 'session',
      keys: [process.env.SESSION_SECRET ?? 'dev-secret'],
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === 'true',
      sameSite: 'lax',
    })
  );

  app.use('/api/auth', authRoutes);
  app.use('/api/groups', groupsRoutes);
  app.use('/api/expenses', expensesRoutes);

  app.use(errorHandler);

  return app;
}