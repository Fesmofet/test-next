'use client';

import Image from "next/image";
import { useHost } from "./HostProvider";
import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";

interface ClientPageProps {
  preferences: HostPreferences;
  renderStrategy: RenderStrategy;
}

export function ClientPage({ preferences: initialPreferences, renderStrategy }: ClientPageProps) {
  const { preferences, loading } = useHost();

  // Use initial preferences for SSR hydration, fallback to client preferences
  const currentPreferences = preferences || initialPreferences;

  if (loading && !currentPreferences) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="flex items-center gap-4">
          <Image
            className="dark:invert"
            src={currentPreferences?.branding.logo || "/next.svg"}
            alt="Logo"
            width={180}
            height={38}
            priority
          />
          <div className="text-sm text-gray-600">
            Theme: {currentPreferences?.theme} | Layout: {currentPreferences?.layout} | Render: {renderStrategy.mode}
          </div>
        </div>
        
        <div 
          className="p-4 rounded-lg"
          style={{
            backgroundColor: `${currentPreferences?.branding.primaryColor}20` || '#3b82f620',
            borderColor: currentPreferences?.branding.primaryColor || '#3b82f6',
            borderWidth: '1px'
          }}
        >
          <h1 className="text-2xl font-bold mb-2" style={{ color: currentPreferences?.branding.primaryColor }}>
            {currentPreferences?.seo.title || 'Waivio Next'}
          </h1>
          <p className="text-gray-700">{currentPreferences?.seo.description}</p>
        </div>

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
          <li className="mt-2 tracking-[-.01em]">
            Current host configuration: <strong>{currentPreferences?.theme}</strong> theme with <strong>{currentPreferences?.layout}</strong> layout
          </li>
          <li className="tracking-[-.01em]">
            <strong>Client-Side Rendered</strong> with hydration for optimal user experience
          </li>
        </ol>

        {currentPreferences?.features && (
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Enabled Features:</h3>
            <ul className="list-disc list-inside text-sm">
              {currentPreferences.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center text-white gap-2 hover:opacity-80 font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            style={{ backgroundColor: currentPreferences?.branding.primaryColor || '#3b82f6' }}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid transition-colors flex items-center justify-center hover:bg-gray-100 font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            style={{ 
              borderColor: currentPreferences?.branding.secondaryColor || '#64748b',
              color: currentPreferences?.branding.secondaryColor || '#64748b'
            }}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
} 