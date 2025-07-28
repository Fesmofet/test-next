import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";
import { Post } from "../services/posts-service";

// Component configuration interface
interface ComponentConfig {
  type: string;
  props?: Record<string, any>;
  children?: ComponentConfig[];
  conditions?: {
    host?: string[];
    theme?: string[];
    isBot?: boolean;
  };
}

// Component registry type
type ComponentRegistry = {
  [key: string]: React.ComponentType<any>;
};

// Component factory for dynamic composition
export class ComponentFactory {
  private registry: ComponentRegistry = {};

  // Register a component
  register(name: string, component: React.ComponentType<any>) {
    this.registry[name] = component;
  }

  // Create component from config
  createComponent(
    config: ComponentConfig,
    context: {
      preferences: HostPreferences;
      renderStrategy: RenderStrategy;
      isBot: boolean;
      posts?: Post[];
      postsLoading?: boolean;
    }
  ): React.ReactElement | null {
    // Check conditions
    if (!this.shouldRender(config, context)) {
      return null;
    }

    const Component = this.registry[config.type];
    if (!Component) {
      console.warn(`Component ${config.type} not found in registry`);
      return null;
    }

    // Merge props with context
    const props = {
      ...config.props,
      ...context,
      key: `${config.type}-${Math.random()}`
    };

    // Handle children
    if (config.children && config.children.length > 0) {
      const children = config.children
        .map(child => this.createComponent(child, context))
        .filter(Boolean);
      
      return React.createElement(Component, props, ...children);
    }

    return React.createElement(Component, props);
  }

  // Check if component should render based on conditions
  private shouldRender(config: ComponentConfig, context: any): boolean {
    if (!config.conditions) return true;

    const { conditions } = config;
    
    if (conditions.host && !conditions.host.includes(context.preferences.theme)) {
      return false;
    }
    
    if (conditions.theme && !conditions.theme.includes(context.preferences.theme)) {
      return false;
    }
    
    if (conditions.isBot !== undefined && conditions.isBot !== context.isBot) {
      return false;
    }

    return true;
  }

  // Create layout from configuration
  createLayout(
    layoutConfig: ComponentConfig[],
    context: {
      preferences: HostPreferences;
      renderStrategy: RenderStrategy;
      isBot: boolean;
      posts?: Post[];
      postsLoading?: boolean;
    }
  ): React.ReactElement[] {
    return layoutConfig
      .map(config => this.createComponent(config, context))
      .filter(Boolean) as React.ReactElement[];
  }
}

// Predefined component configurations for different hosts
export const layoutConfigurations = {
  'localhost:3000': [
    {
      type: 'Header',
      props: { variant: 'default' },
      conditions: { host: ['localhost:3000'] }
    },
    {
      type: 'Hero',
      props: { variant: 'gradient' },
      conditions: { host: ['localhost:3000'] }
    },
    {
      type: 'Content',
      props: { variant: 'grid' },
      children: [
        {
          type: 'PostsSection',
          props: { variant: 'grid' }
        },
        {
          type: 'FeaturesSection',
          props: { variant: 'cards' }
        }
      ]
    },
    {
      type: 'Footer',
      props: { variant: 'simple' }
    }
  ],
  'site-a.com': [
    {
      type: 'Header',
      props: { variant: 'minimal' },
      conditions: { host: ['site-a.com'] }
    },
    {
      type: 'Hero',
      props: { variant: 'banner' },
      conditions: { host: ['site-a.com'] }
    },
    {
      type: 'Content',
      props: { variant: 'list' },
      children: [
        {
          type: 'PostsSection',
          props: { variant: 'list' }
        },
        {
          type: 'FeaturesSection',
          props: { variant: 'table' }
        }
      ]
    },
    {
      type: 'Footer',
      props: { variant: 'detailed' }
    }
  ],
  'site-b.com': [
    {
      type: 'Header',
      props: { variant: 'transparent' },
      conditions: { host: ['site-b.com'] }
    },
    {
      type: 'Hero',
      props: { variant: 'fullscreen' },
      conditions: { host: ['site-b.com'] }
    },
    {
      type: 'Content',
      props: { variant: 'masonry' },
      children: [
        {
          type: 'PostsSection',
          props: { variant: 'masonry' }
        },
        {
          type: 'FeaturesSection',
          props: { variant: 'grid' }
        }
      ]
    },
    {
      type: 'Footer',
      props: { variant: 'minimal' }
    }
  ]
};

// Hook to use component factory
export function useComponentFactory() {
  const factory = new ComponentFactory();
  
  // Register all components
  factory.register('Header', HeaderComponent);
  factory.register('Hero', HeroComponent);
  factory.register('Content', ContentComponent);
  factory.register('Footer', FooterComponent);
  factory.register('PostsSection', PostsSectionComponent);
  factory.register('FeaturesSection', FeaturesSectionComponent);
  
  return factory;
}

// Example components (you can move these to separate files)
function HeaderComponent({ variant, preferences, renderStrategy }: any) {
  const variants = {
    default: DefaultHeader,
    minimal: MinimalHeader,
    transparent: TransparentHeader
  };
  
  const HeaderVariant = variants[variant as keyof typeof variants] || DefaultHeader;
  return <HeaderVariant preferences={preferences} renderStrategy={renderStrategy} />;
}

function HeroComponent({ variant, preferences, isBot }: any) {
  const variants = {
    gradient: GradientHero,
    banner: BannerHero,
    fullscreen: FullscreenHero
  };
  
  const HeroVariant = variants[variant as keyof typeof variants] || GradientHero;
  return <HeroVariant preferences={preferences} isBot={isBot} />;
}

function ContentComponent({ variant, children }: any) {
  const variants = {
    grid: GridContent,
    list: ListContent,
    masonry: MasonryContent
  };
  
  const ContentVariant = variants[variant as keyof typeof variants] || GridContent;
  return <ContentVariant>{children}</ContentVariant>;
}

function FooterComponent({ variant, preferences, isBot }: any) {
  const variants = {
    simple: SimpleFooter,
    detailed: DetailedFooter,
    minimal: MinimalFooter
  };
  
  const FooterVariant = variants[variant as keyof typeof variants] || SimpleFooter;
  return <FooterVariant preferences={preferences} isBot={isBot} />;
}

function PostsSectionComponent({ variant, posts, preferences, postsLoading }: any) {
  // Implementation for posts section
  return <div>Posts Section - {variant}</div>;
}

function FeaturesSectionComponent({ variant, preferences }: any) {
  // Implementation for features section
  return <div>Features Section - {variant}</div>;
}

// Import React for JSX
import React from 'react';

// Re-export the header/hero/content/footer components from HostSpecificLayout
import { 
  DefaultHeader, 
  MinimalHeader, 
  TransparentHeader,
  GradientHero,
  BannerHero,
  FullscreenHero,
  GridContent,
  ListContent,
  MasonryContent,
  SimpleFooter,
  DetailedFooter,
  MinimalFooter
} from './HostSpecificLayout'; 