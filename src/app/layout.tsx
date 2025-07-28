import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { HostProvider } from "../components/HostProvider";
import { DynamicLayout } from "../components/DynamicLayout";
import { headers } from "next/headers";
import { HostPreferencesService } from "../services/host-preferences";
import { BotDetectionService } from "../services/bot-detection";
import { RenderStrategyService } from "../services/render-strategy";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get('host') || 'default';
  const userAgent = headersList.get('user-agent') || '';
  
  const hostPreferencesService = new HostPreferencesService();
  const botDetectionService = new BotDetectionService();
  const renderStrategyService = new RenderStrategyService();
  
  const preferences = await hostPreferencesService.getPreferences(host);
  const isBot = botDetectionService.isBot(userAgent);
  const renderStrategy = renderStrategyService.determineRenderStrategy(
    userAgent,
    preferences,
    headersList.get('x-path') || '/'
  );

  return {
    title: preferences.seo.title,
    description: preferences.seo.description,
    keywords: preferences.seo.keywords,
    openGraph: {
      title: preferences.seo.title,
      description: preferences.seo.description,
      siteName: preferences.seo.title,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: preferences.seo.title,
      description: preferences.seo.description,
    },
    // Add structured data for SEO
    other: {
      'render-strategy': renderStrategy.mode,
      'is-bot': isBot.toString(),
    }
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const host = headersList.get('host') || 'default';
  const userAgent = headersList.get('user-agent') || '';
  
  const hostPreferencesService = new HostPreferencesService();
  const botDetectionService = new BotDetectionService();
  const renderStrategyService = new RenderStrategyService();
  
  const preferences = await hostPreferencesService.getPreferences(host);
  const isBot = botDetectionService.isBot(userAgent);
  const renderStrategy = renderStrategyService.determineRenderStrategy(
    userAgent,
    preferences,
    headersList.get('x-path') || '/'
  );

  return (
    <html lang="en">
      <head>
        {/* Add structured data for bots */}
        {isBot && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": preferences.seo.title,
                "description": preferences.seo.description,
                "url": `https://${host}`,
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": `https://${host}/search?q={search_term_string}`,
                  "query-input": "required name=search_term_string"
                }
              })
            }}
          />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        data-render-mode={renderStrategy.mode}
        data-is-bot={isBot}
      >
        <HostProvider 
          initialPreferences={preferences}
          renderStrategy={renderStrategy}
          isBot={isBot}
        >
          <DynamicLayout>
            {children}
          </DynamicLayout>
        </HostProvider>
      </body>
    </html>
  );
}
