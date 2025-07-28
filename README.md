# Waivio Next - Multi-Tenant SSR/CSR Application

A Next.js application with dynamic Server-Side Rendering (SSR) for bots and Client-Side Rendering (CSR) for regular users, featuring host-based customization and extensible middleware.

## 🚀 Key Features

- **Dynamic Rendering Strategy**: Automatic SSR for bots/crawlers, CSR for regular users
- **Multi-Tenant Support**: Different themes, layouts, and configurations per domain
- **Bot Detection**: Comprehensive user-agent detection for SEO optimization
- **Extensible Middleware**: Plugin-based middleware system for custom logic
- **Performance Optimized**: Caching, streaming, and performance monitoring
- **SEO Ready**: Structured data, meta tags, and Open Graph support

## 🏗️ Architecture

### Rendering Strategy
- **Bots/Crawlers**: Full SSR with SEO-optimized content and structured data
- **Regular Users**: CSR with hydration for optimal user experience
- **Hybrid Mode**: SSR with client-side hydration for SEO-critical pages

### Request Flow
1. Request received with host and user-agent
2. Bot detection and host preference loading
3. Render strategy determination
4. Middleware processing
5. Server-side or client-side rendering
6. Response with optimized headers

## 🛠️ Installation

```bash
npm install
```

## 🚀 Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🧪 Testing

Run the rendering strategy tests:

```bash
node test-rendering.js
```

This will test different user agents to verify SSR/CSR behavior.

## 🏭 Production Build

```bash
npm run build
npm start
```

## 🌐 Multi-Tenant Configuration

### Host-Specific Settings

The application supports different configurations per domain:

```typescript
// Example configurations in HostPreferencesService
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
```

### Adding New Hosts

```typescript
hostPreferencesService.addHostConfiguration('new-site.com', {
  theme: 'modern',
  branding: {
    primaryColor: '#dc2626'
  }
});
```

## 🔧 Configuration

### Environment Variables

```bash
# Server Configuration
PORT=3000
HOSTNAME=localhost
NODE_ENV=production

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_BOT_DETECTION=true
ENABLE_HOST_CUSTOMIZATION=true
ENABLE_SECURITY_HEADERS=true

# Performance Configuration
CACHE_TTL=300000
MAX_CACHE_SIZE=100
ENABLE_COMPRESSION=true

# Security Configuration
ALLOWED_ORIGINS=*
ENABLE_CSP=true
ENABLE_HSTS=true
```

## 📊 Performance Monitoring

Access performance metrics at `/api/performance`:

```bash
curl http://localhost:3000/api/performance
```

Returns cache stats, performance metrics, and system information.

## 🔍 Bot Detection

The application detects various bots and crawlers:

- Search engines (Google, Bing, Yandex)
- Social media (Facebook, Twitter, LinkedIn)
- Messaging platforms (WhatsApp, Telegram)
- SEO tools and crawlers

## 🎨 Customization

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

### Custom Render Strategies

Extend the `RenderStrategyService` to add custom rendering logic based on:
- Path patterns
- User agent patterns
- Host-specific rules
- Performance requirements

## 🚀 Deployment

### Vercel

```bash
vercel --prod
```

### Docker

```bash
docker build -t waivio-next .
docker run -p 3000:3000 waivio-next
```

### AWS/Cloud Providers

The application is compatible with:
- AWS Lambda
- Google Cloud Functions
- Azure Functions
- Any Node.js hosting platform

## 📈 Performance Features

- **LRU Caching**: Host preferences cached with TTL
- **Conditional Rendering**: Minimal SSR overhead
- **Middleware Optimization**: Conditional application
- **Bundle Splitting**: Dynamic imports for host-specific code
- **Streaming**: Support for streaming responses
- **Preloading**: Intelligent data preloading

## 🔒 Security Features

- **Security Headers**: HSTS, XSS protection, content type options
- **CORS Configuration**: Configurable origin restrictions
- **Input Validation**: Host header normalization
- **Error Handling**: Graceful fallbacks

## 📝 API Endpoints

- `GET /api/host-preferences` - Get host-specific configuration
- `GET /api/performance` - Performance metrics and statistics

## 🧪 Testing Strategy

1. **Unit Tests**: Service layer testing
2. **Integration Tests**: API endpoint testing
3. **Rendering Tests**: SSR/CSR behavior verification
4. **Performance Tests**: Load testing and optimization

## 🔄 Future Enhancements

- Database-backed host configuration
- Real-time preference updates
- Advanced caching strategies (Redis)
- Edge deployment optimization
- Internationalization support
- A/B testing framework
- Advanced analytics integration

## 📄 License

MIT License - see LICENSE file for details.
