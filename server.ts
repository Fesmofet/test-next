import express from 'express';
import next from 'next';
import { HostPreferencesService } from './src/services/host-preferences';
import { BotDetectionService } from './src/services/bot-detection';
import { MiddlewareManager } from './src/services/middleware-manager';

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

  server.use(express.json());

  server.use(async (req, res, nextFn) => {
    const host = req.get('host') || 'default';
    const userAgent = req.get('user-agent') || '';
    
    const isBot = botDetectionService.isBot(userAgent);
    const hostPreferences = await hostPreferencesService.getPreferences(host);

    req.customContext = {
      host,
      userAgent,
      isBot,
      hostPreferences,
      renderMode: isBot ? 'ssr' : 'csr'
    };

    nextFn();
  });

  middlewareManager.applyMiddlewares(server);

  server.get('*', (req, res) => {
    return handle(req, res);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});