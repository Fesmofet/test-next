import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { HostProvider } from "../components/HostProvider";
import { DynamicLayout } from "../components/DynamicLayout";
import { headers } from "next/headers";
import { HostPreferencesService } from "../services/host-preferences";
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
  
  const hostPreferencesService = new HostPreferencesService();
  const preferences = await hostPreferencesService.getPreferences(host);

  return {
    title: preferences.seo.title,
    description: preferences.seo.description,
    keywords: preferences.seo.keywords,
    openGraph: {
      title: preferences.seo.title,
      description: preferences.seo.description,
      siteName: preferences.seo.title,
    },
    twitter: {
      card: 'summary_large_image',
      title: preferences.seo.title,
      description: preferences.seo.description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const host = headersList.get('host') || 'default';
  
  const hostPreferencesService = new HostPreferencesService();
  const preferences = await hostPreferencesService.getPreferences(host);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <HostProvider initialPreferences={preferences}>
          <DynamicLayout>
            {children}
          </DynamicLayout>
        </HostProvider>
      </body>
    </html>
  );
}
