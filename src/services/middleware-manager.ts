import { Express, Request, Response, NextFunction } from 'express';
import { PerformanceMonitor } from './performance-monitor';
import { ConfigManager } from './config-manager';

export type CustomMiddleware = (req: Request, res: Response, next: NextFunction) => void | Promise<void>;

export interface MiddlewareConfig {
  name: string;
  middleware: CustomMiddleware;
  order: number;
  enabled: boolean;
  conditions?: {
    hosts?: string[];
    paths?: string[];
    methods?: string[];
  };
}

export class MiddlewareManager {
  private middlewares: MiddlewareConfig[] = [];
  constructor() {
    this.middlewares = [
      {
        name: 'security-headers',
        middleware: this.securityHeadersMiddleware.bind(this),
        order: 1,
        enabled: true
      },
      {
        name: 'cors',
        middleware: this.corsMiddleware.bind(this),
        order: 2,
        enabled: true
      },
      {
        name: 'analytics',
        middleware: this.analyticsMiddleware.bind(this),
        order: 10,
        enabled: true
      },
      {
        name: 'request-logging',
        middleware: this.requestLoggingMiddleware.bind(this),
        order: 20,
        enabled: process.env.NODE_ENV === 'development'
      }
    ];
  }

  applyMiddlewares(app: Express): void {
    const sortedMiddlewares = this.middlewares
      .filter(config => config.enabled)
      .sort((a, b) => a.order - b.order);

    for (const config of sortedMiddlewares) {
      if (config.conditions) {
        app.use(this.createConditionalMiddleware(config));
      } else {
        app.use(config.middleware);
      }
    }
  }

  addMiddleware(config: MiddlewareConfig): void {
    const existingIndex = this.middlewares.findIndex(m => m.name === config.name);
    
    if (existingIndex >= 0) {
      this.middlewares[existingIndex] = config;
    } else {
      this.middlewares.push(config);
    }
  }

  removeMiddleware(name: string): void {
    this.middlewares = this.middlewares.filter(m => m.name !== name);
  }

  enableMiddleware(name: string): void {
    const middleware = this.middlewares.find(m => m.name === name);
    if (middleware) {
      middleware.enabled = true;
    }
  }

  disableMiddleware(name: string): void {
    const middleware = this.middlewares.find(m => m.name === name);
    if (middleware) {
      middleware.enabled = false;
    }
  }

  private createConditionalMiddleware(config: MiddlewareConfig): CustomMiddleware {
    return (req: Request, res: Response, next: NextFunction) => {
      const conditions = config.conditions!;
      
      if (conditions.hosts) {
        const host = req.get('host');
        if (host && !conditions.hosts.includes(host)) {
          return next();
        }
      }
      
      if (conditions.paths) {
        if (!conditions.paths.some(path => req.path.startsWith(path))) {
          return next();
        }
      }
      
      if (conditions.methods) {
        if (!conditions.methods.includes(req.method)) {
          return next();
        }
      }
      
      config.middleware(req, res, next);
    };
  }

  private securityHeadersMiddleware: CustomMiddleware = (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    if (req.secure || req.get('X-Forwarded-Proto') === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    
    next();
  };

  private corsMiddleware: CustomMiddleware = (req, res, next) => {
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['*'];
    const origin = req.get('Origin');
    
    if (allowedOrigins.includes('*') || (origin && allowedOrigins.includes(origin))) {
      res.setHeader('Access-Control-Allow-Origin', origin || '*');
    }
    
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    
    if (req.method === 'OPTIONS') {
      res.status(200).end();
      return;
    }
    
    next();
  };

  private analyticsMiddleware: CustomMiddleware = async (req, res, next) => {
    const startTime = Date.now();
    
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const logData = {
        timestamp: new Date().toISOString(),
        method: req.method,
        url: req.url,
        host: req.get('host'),
        userAgent: req.get('user-agent'),
        statusCode: res.statusCode,
        duration,
        isBot: req.customContext?.isBot || false,
        renderMode: req.customContext?.renderStrategy?.mode || 'unknown'
      };
      
      if (process.env.NODE_ENV === 'development') {
        console.log('Analytics:', logData);
      }
    });
    
    next();
  };

  private requestLoggingMiddleware: CustomMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url} - Host: ${req.get('host')} - UA: ${req.get('user-agent')?.substring(0, 50)}...`);
    next();
  };
}