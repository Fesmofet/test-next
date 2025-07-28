import Image from "next/image";
import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";
import { Navigation, FooterNavigation } from "./Navigation";

interface SharedLayoutProps {
  preferences: HostPreferences;
  renderStrategy: RenderStrategy;
  isBot?: boolean;
  children: React.ReactNode;
}

export function SharedLayout({ 
  preferences, 
  renderStrategy, 
  isBot = false, 
  children 
}: SharedLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {preferences?.seo.title || 'Waivio Next'}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {preferences?.seo.description}
          </p>
          
          {/* SEO-optimized content for bots */}
          {isBot && (
            <div className="mt-4 text-sm text-white/80">
              <p><strong>Keywords:</strong> {preferences?.seo.keywords.join(', ')}</p>
              <p><strong>Render Strategy:</strong> {renderStrategy.mode}</p>
              <p><strong>SEO Optimized:</strong> {renderStrategy.seoOptimized ? 'Yes' : 'No'}</p>
            </div>
          )}
          
          <div className="flex flex-wrap justify-center gap-4">
            {preferences?.features?.slice(0, 4).map((feature, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      {/* Footer */}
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
    </div>
  );
} 