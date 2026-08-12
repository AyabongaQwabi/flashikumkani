import { SITE_URL } from "../lib/seo";

// Flash Ikumkani is an artist promoting his own music — visibility in AI
// answer engines (ChatGPT, Perplexity, Claude, Google AI Overviews) is a
// promotional asset, not a risk, so AI crawlers are explicitly allowed
// alongside standard search engines. See AEO_GEO.md for the reasoning.
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/"
      },
      // Search engines
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      // AI answer engines / assistants — allowed for citation + training
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Applebot", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
      { userAgent: "meta-externalagent", allow: "/" },
      { userAgent: "Bytespider", allow: "/" },
      { userAgent: "CCBot", allow: "/" }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL
  };
}
