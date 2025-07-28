import Image from "next/image";
import { headers } from "next/headers";
import { BotDetectionService } from "../services/bot-detection";
import { HostPreferencesService } from "../services/host-preferences";
import { RenderStrategyService } from "../services/render-strategy";
import { ClientPage } from "../components/ClientPage";
import { ServerPage } from "../components/ServerPage";

export default async function Home() {
  const headersList = await headers();
  const host = headersList.get('host') || 'default';
  const userAgent = headersList.get('user-agent') || '';
  const path = headersList.get('x-path') || '/';
  
  const hostPreferencesService = new HostPreferencesService();
  const botDetectionService = new BotDetectionService();
  const renderStrategyService = new RenderStrategyService();
  
  const preferences = await hostPreferencesService.getPreferences(host);
  const isBot = botDetectionService.isBot(userAgent);
  const renderStrategy = renderStrategyService.determineRenderStrategy(
    userAgent,
    preferences,
    path
  );

  // For bots, render server-side with full content
  if (isBot || renderStrategy.mode === 'ssr') {
    return (
      <ServerPage 
        preferences={preferences}
        isBot={isBot}
        renderStrategy={renderStrategy}
      />
    );
  }

  // For regular users, render client-side with hydration
  return (
    <ClientPage 
      preferences={preferences}
      renderStrategy={renderStrategy}
    />
  );
}