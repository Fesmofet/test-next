import { UAParser } from 'ua-parser-js';

export class BotDetectionService {
  private botPatterns = [
    /googlebot/i,
    /bingbot/i,
    /slurp/i,
    /duckduckbot/i,
    /baiduspider/i,
    /yandexbot/i,
    /facebookexternalhit/i,
    /twitterbot/i,
    /rogerbot/i,
    /linkedinbot/i,
    /embedly/i,
    /quora link preview/i,
    /showyoubot/i,
    /outbrain/i,
    /pinterest\/0\./i,
    /developers\.google\.com\/\+\/web\/snippet\//i,
    /whatsapp/i,
    /telegram/i,
    /skype/i,
    /applebot/i,
    /discordbot/i,
    /slackbot/i,
    /crawl/i,
    /spider/i,
    /bot/i,
    /headlesschrome/i,
    /phantomjs/i,
    /puppeteer/i,
    /playwright/i
  ];

  private socialMediaBots = [
    /facebookexternalhit/i,
    /twitterbot/i,
    /linkedinbot/i,
    /whatsapp/i,
    /telegram/i,
    /discordbot/i,
    /slackbot/i
  ];

  isBot(userAgent: string): boolean {
    if (!userAgent) return false;

    return this.botPatterns.some(pattern => pattern.test(userAgent));
  }

  isSocialMediaBot(userAgent: string): boolean {
    if (!userAgent) return false;

    return this.socialMediaBots.some(pattern => pattern.test(userAgent));
  }

  getBotInfo(userAgent: string) {
    const parser = new UAParser(userAgent);
    const result = parser.getResult();

    return {
      isBot: this.isBot(userAgent),
      isSocialMediaBot: this.isSocialMediaBot(userAgent),
      browser: result.browser,
      engine: result.engine,
      os: result.os,
      device: result.device,
      userAgent
    };
  }

  shouldUseSSR(userAgent: string): boolean {
    return this.isBot(userAgent) || this.isSocialMediaBot(userAgent);
  }
}