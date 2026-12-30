import "./globals.css";
import { FAQS } from "../lib/faq-data.js";
import { GITHUB_URL, SITE_URL, YOUTUBE_URL } from "../lib/site.js";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VYOM — Free Jarvis AI Assistant & AI Agent for Android and PC by Kushal",
  description:
    "VYOM by Kushal is a free, open-source Jarvis AI assistant and personal AI agent for Android and PC. Download the Android APK or PC app, control your PC remotely from mobile with voice commands, and sync both devices with one shared AI brain.",
  authors: [{ name: "Kushal", url: YOUTUBE_URL }],
  creator: "Kushal",
  publisher: "Kushal",
  category: "Technology",
  keywords: [
    "VYOM",
    "VYOM AI",
    "VYOM by Kushal",
    "Kushal",
    "Build with Kushal",
    "Jarvis AI",
    "Jarvis AI assistant",
    "Jarvis for Android",
    "Jarvis app for Android APK",
    "Jarvis for PC",
    "Jarvis for Windows",
    "personal AI assistant",
    "free AI assistant",
    "open source AI assistant",
    "AI agent for Android",
    "AI agent for PC",
    "voice assistant for PC",
    "control PC from mobile",
    "remote PC control from Android",
    "self-hosted AI assistant",
    "Cloudflare Workers AI",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "VYOM",
    title: "VYOM — Free Jarvis AI Assistant & AI Agent for Android and PC by Kushal",
    description:
      "VYOM by Kushal is a free Jarvis-style AI assistant and personal AI agent for Android and PC. Control your PC from mobile with voice commands and one shared AI brain.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VYOM — Jarvis AI Assistant for Android and PC by Kushal",
    description:
      "Free Jarvis-style AI assistant & voice AI agent for Android and PC by Kushal. Control your PC from mobile with one shared brain.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  themeColor: "#050509",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#kushal`,
      name: "Kushal",
      alternateName: "Build with Kushal",
      url: YOUTUBE_URL,
      sameAs: [YOUTUBE_URL, GITHUB_URL],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "VYOM",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      founder: { "@id": `${SITE_URL}/#kushal` },
      sameAs: [YOUTUBE_URL, GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: "VYOM by Kushal",
      description:
        "Official website for VYOM, a free Jarvis AI assistant and personal AI agent for Android and PC created by Kushal.",
      publisher: { "@id": `${SITE_URL}/#org` },
      author: { "@id": `${SITE_URL}/#kushal` },
    },
    {
      "@type": "SoftwareApplication",
      name: "VYOM — Jarvis AI Assistant by Kushal",
      url: SITE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Android, Windows, macOS, Linux",
      softwareVersion: "1.0.0",
      keywords:
        "Jarvis AI assistant, personal AI agent, AI assistant for Android, AI assistant for PC, control PC from mobile, voice assistant, Kushal",
      description:
        "Free, open-source Jarvis-style dual-body AI assistant and voice AI agent by Kushal: an Android mobile app and a PC desktop app sharing one self-hosted AI brain.",
      featureList: [
        "Free Jarvis-style AI assistant & voice agent for Android (mobile APK)",
        "Personal AI assistant for PC (Windows, macOS, Linux)",
        "Remote control your PC from your Android phone via one shared relay",
        "Shared memory and real-time session handoff between mobile and desktop",
        "Hands-free wake word ('Hey Vyom') on mobile and hotkeys on PC",
        "One-secret-code encrypted device pairing",
        "Self-hosted serverless backend you control end-to-end",
        "Model-agnostic: works with GPT, Claude, Gemini, GLM, or local LLMs",
      ],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${SITE_URL}/#kushal` },
      creator: { "@id": `${SITE_URL}/#kushal` },
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
