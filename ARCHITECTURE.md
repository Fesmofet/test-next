# Service Architecture Documentation

## Overview

This Next.js application implements a multi-tenant service architecture with dynamic SSR/CSR rendering, host-based customization, and an extensible middleware system.

## Key Features

- **Dynamic Rendering**: Automatic SSR for bots/crawlers, CSR for regular users
- **Host-Based Customization**: Different themes, layouts, and configurations per domain
- **Bot Detection**: Comprehensive user-agent detection for SEO optimization
- **Extensible Middleware**: Plugin-based middleware system for custom logic
- **Configuration Management**: Environment-based configuration with feature flags

## Architecture Components

### 1. Custom Server (`server.ts`)

The Express-based custom server handles:
- Host detection and preference loading
- Bot detection and render mode selection
- Middleware application
- Request routing to Next.js

### 2. Services

#### `BotDetectionService`
- Detects bots, crawlers, and social media bots
- Determines appropriate rendering strategy
- Supports comprehensive user-agent patterns

#### `HostPreferencesService`
- Manages host-specific configurations
- Implements caching for performance
- Supports dynamic preference updates

#### `RenderStrategyService`
- Determines optimal rendering mode per request
- Supports SSR, CSR, and hybrid rendering
- Path-based rendering strategy selection
- Performance and SEO optimization

#### `MiddlewareManager`
- Manages custom middleware pipeline
- Supports conditional middleware application
- Includes built-in security and analytics middleware

#### `ConfigManager`
- Centralizes configuration management
- Supports environment-based settings
- Provides feature flag functionality
- Singleton pattern for global access

#### `PerformanceMonitor`
- Tracks request performance metrics
- Provides real-time statistics
- Supports performance analytics
- Memory and response time monitoring

### 3. Components

#### `HostProvider`
- React context for host preferences
- Handles client-side preference fetching
- Provides loading and error states

#### `DynamicLayout`  
- Applies host-specific styling and layout
- Supports theme switching
- Responsive design adaptation

### 4. API Routes

#### `/api/host-preferences`
- Exposes host preferences for client-side access
- Supports dynamic preference fetching

#### `/api/performance`
- Exposes performance metrics and statistics
- Supports real-time monitoring and debugging
- Configurable time window for data analysis

## Request Flow

1. **Request Reception**: Express server receives request
2. **Host Detection**: Extracts and normalizes host header
3. **Bot Detection**: Analyzes user-agent for bot patterns
4. **Preference Loading**: Fetches host-specific configuration
5. **Middleware Processing**: Applies conditional middleware
6. **Render Strategy Selection**: 
   - Bot → SSR with full HTML and SEO optimization
   - SEO-critical paths → Hybrid rendering
   - Performance-critical paths → CSR
   - Default → CSR with hydration
7. **Performance Monitoring**: Track metrics and cache headers
8. **Response**: Sends appropriate content with optimized headers

## Configuration

### Environment Variables

```bash
# Server Configuration
PORT=3000
HOSTNAME=localhost
NODE_ENV=development

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_BOT_DETECTION=true
ENABLE_HOST_CUSTOMIZATION=true
ENABLE_SECURITY_HEADERS=true
ENABLE_STREAMING=false
ENABLE_PRELOADING=true
ENABLE_ABTESTING=false

# Performance Configuration
CACHE_TTL=300000
MAX_CACHE_SIZE=100
ENABLE_COMPRESSION=true
ENABLE_MINIFICATION=true

# Security Configuration
ALLOWED_ORIGINS=*
ENABLE_CSP=true
ENABLE_HSTS=true
MAX_REQUEST_SIZE=10mb
```

### Host Configuration

Host preferences are configured in `HostPreferencesService`:

```typescript
{
  'site-a.com': {
    theme: 'corporate',
    branding: {
      primaryColor: '#059669',
      logo: '/site-a-logo.svg'
    },
    seo: {
      title: 'Site A - Corporate Platform'
    }
  }
}
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

### Adding Custom Middleware

```typescript
middlewareManager.addMiddleware({
  name: 'custom-auth',
  middleware: authMiddleware,
  order: 5,
  enabled: true,
  conditions: {
    paths: ['/api/protected']
  }
});
```

### Adding New Host

```typescript
hostPreferencesService.addHostConfiguration('new-site.com', {
  theme: 'modern',
  branding: {
    primaryColor: '#dc2626'
  }
});
```

## Performance Considerations

- **Caching**: Host preferences cached with TTL
- **Conditional Rendering**: Minimal SSR overhead
- **Middleware Optimization**: Conditional application
- **Bundle Splitting**: Dynamic imports for host-specific code

## Security Features

- **Security Headers**: HSTS, XSS protection, content type options
- **CORS Configuration**: Configurable origin restrictions
- **Input Validation**: Host header normalization
- **Error Handling**: Graceful fallbacks

## Monitoring & Analytics

- Request logging with performance metrics
- Bot detection analytics
- Host-specific usage tracking
- Error monitoring integration points

## Extensibility

The architecture supports:
- Custom rendering strategies
- Plugin-based middleware
- Dynamic host configuration
- Feature flag management
- A/B testing framework
- Custom analytics providers

## Future Enhancements

- Database-backed host configuration
- Real-time preference updates
- Advanced caching strategies
- Edge deployment optimization
- Internationalization support