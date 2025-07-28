import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";
import { Navigation, FooterNavigation } from "./Navigation";
import Image from "next/image";

interface HostSpecificLayoutProps {
  preferences: HostPreferences;
  renderStrategy: RenderStrategy;
  isBot?: boolean;
  children: React.ReactNode;
}

// Layout configurations for different hosts
const layoutConfigs = {
  'localhost:3000': {
    layout: 'startup',
    components: {
      header: 'default',
      hero: 'gradient',
      content: 'grid',
      footer: 'simple'
    }
  },
  'site-a.com': {
    layout: 'corporate',
    components: {
      header: 'minimal',
      hero: 'banner',
      content: 'list',
      footer: 'detailed'
    }
  },
  'site-b.com': {
    layout: 'modern',
    components: {
      header: 'transparent',
      hero: 'fullscreen',
      content: 'masonry',
      footer: 'minimal'
    }
  }
};

// Component registry for different layouts
const componentRegistry = {
  // Header variants
  header: {
    default: DefaultHeader,
    minimal: MinimalHeader,
    transparent: TransparentHeader
  },
  // Hero variants
  hero: {
    gradient: GradientHero,
    banner: BannerHero,
    fullscreen: FullscreenHero
  },
  // Content variants
  content: {
    grid: GridContent,
    list: ListContent,
    masonry: MasonryContent
  },
  // Footer variants
  footer: {
    simple: SimpleFooter,
    detailed: DetailedFooter,
    minimal: MinimalFooter
  }
};

export function HostSpecificLayout({ preferences, renderStrategy, isBot = false, children }: HostSpecificLayoutProps) {
  const host = preferences?.theme || 'localhost:3000';
  const config = layoutConfigs[host as keyof typeof layoutConfigs] || layoutConfigs['localhost:3000'];
  
  const HeaderComponent = componentRegistry.header[config.components.header as keyof typeof componentRegistry.header];
  const HeroComponent = componentRegistry.hero[config.components.hero as keyof typeof componentRegistry.hero];
  const ContentComponent = componentRegistry.content[config.components.content as keyof typeof componentRegistry.content];
  const FooterComponent = componentRegistry.footer[config.components.footer as keyof typeof componentRegistry.footer];

  return (
    <div className={`min-h-screen ${getLayoutClasses(config.layout)}`}>
      <HeaderComponent preferences={preferences} renderStrategy={renderStrategy} />
      <HeroComponent preferences={preferences} isBot={isBot} />
      <ContentComponent>
        {children}
      </ContentComponent>
      <FooterComponent preferences={preferences} isBot={isBot} />
    </div>
  );
}

// Layout-specific CSS classes
function getLayoutClasses(layout: string): string {
  const layoutClasses = {
    startup: 'bg-gray-50',
    corporate: 'bg-white',
    modern: 'bg-black text-white'
  };
  return layoutClasses[layout as keyof typeof layoutClasses] || 'bg-gray-50';
}

// Header Components
function DefaultHeader({ preferences, renderStrategy }: { preferences: HostPreferences; renderStrategy: RenderStrategy }) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Image
              src={preferences?.branding.logo || "/waivio-logo.svg"}
              alt="Logo"
              width={120}
              height={40}
              priority
            />
            <div className="text-sm text-gray-600 hidden sm:block">
              Theme: {preferences?.theme} | Layout: {preferences?.layout} | Render: {renderStrategy.mode}
            </div>
          </div>
          <Navigation />
        </div>
      </div>
    </header>
  );
}

function MinimalHeader({ preferences, renderStrategy }: { preferences: HostPreferences; renderStrategy: RenderStrategy }) {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <Image
            src={preferences?.branding.logo || "/waivio-logo.svg"}
            alt="Logo"
            width={100}
            height={32}
            priority
          />
          <Navigation />
        </div>
      </div>
    </header>
  );
}

function TransparentHeader({ preferences, renderStrategy }: { preferences: HostPreferences; renderStrategy: RenderStrategy }) {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Image
            src={preferences?.branding.logo || "/waivio-logo.svg"}
            alt="Logo"
            width={120}
            height={40}
            priority
            className="filter brightness-0 invert"
          />
          <Navigation />
        </div>
      </div>
    </header>
  );
}

// Hero Components
function GradientHero({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {preferences?.seo.title || 'Waivio Next'}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          {preferences?.seo.description}
        </p>
        
        {isBot && (
          <div className="mt-4 text-sm text-white/80">
            <p><strong>Keywords:</strong> {preferences?.seo.keywords.join(', ')}</p>
          </div>
        )}
        
        <div className="flex flex-wrap justify-center gap-4">
          {preferences?.features?.slice(0, 4).map((feature, index) => (
            <span key={index} className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerHero({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {preferences?.seo.title || 'Waivio Next'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {preferences?.seo.description}
          </p>
        </div>
      </div>
    </section>
  );
}

function FullscreenHero({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black text-white relative">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-black opacity-90"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-6xl md:text-8xl font-bold mb-8">
          {preferences?.seo.title || 'Waivio Next'}
        </h1>
        <p className="text-2xl md:text-3xl mb-12 opacity-90">
          {preferences?.seo.description}
        </p>
      </div>
    </section>
  );
}

// Content Components
function GridContent({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {children}
    </main>
  );
}

function ListContent({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {children}
    </main>
  );
}

function MasonryContent({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
        {children}
      </div>
    </main>
  );
}

// Footer Components
function SimpleFooter({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-400">
          <strong>{isBot ? 'Server-Side Rendered' : 'Client-Side Rendered'}</strong> for optimal {isBot ? 'SEO' : 'user experience'}
        </p>
      </div>
    </footer>
  );
}

function DetailedFooter({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Waivio</h3>
            <p className="text-gray-400">
              Building the future of web applications with modern technologies and best practices.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <FooterNavigation />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <p className="text-gray-400">
              <strong>{isBot ? 'Server-Side Rendered' : 'Client-Side Rendered'}</strong> for optimal {isBot ? 'SEO and crawler compatibility' : 'user experience'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MinimalFooter({ preferences, isBot }: { preferences: HostPreferences; isBot: boolean }) {
  return (
    <footer className="bg-transparent py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-500">
          © 2024 Waivio. All rights reserved.
        </p>
      </div>
    </footer>
  );
} 