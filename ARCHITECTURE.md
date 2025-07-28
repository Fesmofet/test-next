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

#### `PostsService`
- Manages post data fetching and caching
- Supports pagination and filtering
- Implements mock data for development
- Provides TypeScript interfaces for post structure

### 3. Components

#### `HostProvider`
- React context for host preferences
- Handles client-side preference fetching
- Provides loading and error states

#### `DynamicLayout`  
- Applies host-specific styling and layout
- Supports theme switching
- Responsive design adaptation

#### `HostSpecificLayout`
- **Configuration-driven layout system** for multi-host support
- **Component variants**: Different header, hero, content, footer styles per host
- **Deep nesting support**: Handles infinite component nesting
- **Host-specific configurations**: Each domain gets its own layout config
- **Component registry**: Dynamic component composition

#### `ComponentFactory`
- **Dynamic component composition** system
- **Conditional rendering**: Show/hide components based on host, theme, bot status
- **Registry pattern**: Register components dynamically
- **Type-safe configuration**: Full TypeScript support for component configs
- **Layout configurations**: JSON-based layout definitions per host

#### `SharedLayout` (Legacy)
- **Unified layout component** for common UI structure
- **Eliminates code duplication** between server and client pages
- **Consistent UI**: Both pages look identical
- **Easy maintenance**: Single source of truth for layout

#### `PostsContent`
- **Shared content component** for posts display
- **Loading states**: Skeleton loading for better UX
- **Features section**: Dynamic feature display
- **Bot-specific messaging**: Different content for bots vs users

#### `PostCard` & `PostsList`
- **Individual post display** with images, metadata, tags
- **Responsive grid/list layouts** based on host preferences
- **Hover effects** and smooth transitions
- **SEO-optimized** image handling

#### `Navigation`
- **Client-side only navigation** to avoid hydration issues
- **Loading states** with skeleton placeholders
- **Browser extension compatibility** with suppressHydrationWarning
- **Smooth transitions** and responsive design

### 4. Layout Architecture

#### Component Composition Strategy
```
HostSpecificLayout
├── Header (default/minimal/transparent)
├── Hero (gradient/banner/fullscreen)
├── Content (grid/list/masonry)
│   ├── PostsSection
│   └── FeaturesSection
└── Footer (simple/detailed/minimal)
```

#### Configuration-Driven Layouts
```typescript
// Each host gets its own layout configuration
'localhost:3000': {
  header: 'default',    // Full header with logo + nav
  hero: 'gradient',     // Purple gradient hero
  content: 'grid',      // Grid layout for posts
  footer: 'simple'      // Simple footer
}

'site-a.com': {
  header: 'minimal',    // Minimal header
  hero: 'banner',       // Simple banner
  content: 'list',      // List layout
  footer: 'detailed'    // Detailed footer
}

'site-b.com': {
  header: 'transparent', // Transparent overlay header
  hero: 'fullscreen',    // Full-screen hero
  content: 'masonry',    // Masonry layout
  footer: 'minimal'      // Minimal footer
}
```

#### Component Factory System
- **Dynamic composition**: Build layouts from JSON configuration
- **Conditional rendering**: Components show/hide based on conditions
- **Registry pattern**: Register components dynamically
- **Deep nesting**: Support for infinite component nesting
- **Type safety**: Full TypeScript support for configurations

#### Benefits of Flexible Architecture
- ✅ **No code duplication** - Single component definitions
- ✅ **Easy to extend** - Add new hosts by adding config
- ✅ **Flexible composition** - Mix and match components
- ✅ **Conditional rendering** - Show different components per host
- ✅ **Type safety** - Full TypeScript support
- ✅ **Performance** - Only render what's needed
- ✅ **Maintainable** - Clear separation of concerns

### 5. API Routes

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
5. **Layout Selection**: Determines host-specific layout configuration
6. **Component Composition**: Factory creates component tree from config
7. **Middleware Processing**: Applies conditional middleware
8. **Render Strategy Selection**: 
   - Bot → SSR with full HTML and SEO optimization
   - SEO-critical paths → Hybrid rendering
   - Performance-critical paths → CSR
   - Default → CSR with hydration
9. **Performance Monitoring**: Track metrics and cache headers
10. **Response**: Sends appropriate content with optimized headers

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
- **Custom rendering strategies** with host-specific optimization
- **Plugin-based middleware** with conditional application
- **Dynamic host configuration** with JSON-based layouts
- **Component factory system** for infinite nesting and composition
- **Feature flag management** with environment-based controls
- **A/B testing framework** with host-specific variants
- **Custom analytics providers** with performance monitoring
- **Layout composition** with configuration-driven component trees
- **Host-specific theming** with dynamic style application
- **Conditional rendering** based on host, theme, and user agent

## Future Enhancements

- **Database-backed host configuration** with dynamic updates
- **Real-time preference updates** with WebSocket integration
- **Advanced caching strategies** with Redis and CDN optimization
- **Edge deployment optimization** with Vercel Edge Functions
- **Internationalization support** with host-specific locales
- **Visual layout builder** for non-technical users
- **Component marketplace** for third-party layouts
- **Advanced analytics** with host-specific metrics
- **Performance optimization** with automatic code splitting
- **SEO automation** with dynamic meta tag generation