import express from 'express';
import next from 'next';
import { HostPreferencesService } from './src/services/host-preferences';
import { BotDetectionService } from './src/services/bot-detection';
import { MiddlewareManager } from './src/services/middleware-manager';
import { RenderStrategyService } from './src/services/render-strategy';
import crypto from 'crypto';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  const hostPreferencesService = new HostPreferencesService();
  const botDetectionService = new BotDetectionService();
  const middlewareManager = new MiddlewareManager();
  const renderStrategyService = new RenderStrategyService();

  server.use(express.json());

  server.use(async (req, res, nextFn) => {
    const host = req.get('host') || 'default';
    const userAgent = req.get('user-agent') || '';
    const path = req.path;
    const requestId = crypto.randomUUID();
    const timestamp = Date.now();
    
    const isBot = botDetectionService.isBot(userAgent);
    const hostPreferences = await hostPreferencesService.getPreferences(host);
    const renderStrategy = renderStrategyService.determineRenderStrategy(
      userAgent,
      hostPreferences,
      path
    );

    req.customContext = {
      host,
      userAgent,
      isBot,
      hostPreferences,
      renderStrategy,
      path,
      timestamp,
      requestId
    };

    // Apply cache headers based on render strategy
    const cacheHeaders = renderStrategyService.getCacheHeaders(renderStrategy);
    Object.entries(cacheHeaders).forEach(([key, value]) => {
      res.setHeader(key, value);
    });

    nextFn();
  });

  middlewareManager.applyMiddlewares(server);

  server.get('*', (req, res) => {
    // Pass additional headers for Next.js App Router
    req.headers['x-path'] = req.path;
    req.headers['x-host'] = req.get('host') || 'default';
    req.headers['x-user-agent'] = req.get('user-agent') || '';
    req.headers['x-is-bot'] = req.customContext?.isBot?.toString() || 'false';
    
    return handle(req, res);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});