// Single source of truth for the visible FAQ section AND the FAQPage JSON-LD
// schema (Google requires both to match).
export const FAQS = [
  [
    "What is Vyom?",
    "Created by Kushal (Build with Kushal), Vyom is a free, open-source Jarvis-style AI assistant and personal AI agent with two bodies: an Android mobile app (APK) and a desktop app for Windows, macOS, and Linux PCs. Both share one self-hosted AI brain so your assistant stays in sync across every device.",
  ],
  [
    "How do I control my PC from my Android phone?",
    "Install the Vyom Android APK and the Vyom PC app, deploy your serverless AI backend, and enter the same secret code on both devices. From then on, voice commands and prompts sent from your phone are relayed through the shared brain to control your PC remotely in real time.",
  ],
  [
    "What do I need to deploy the Cloudflare backend?",
    "A free Cloudflare account and five commands: install Wrangler, log in, open the project folder, run wrangler deploy, then set your secret with wrangler secret put VYOM_SECRET_CODE. The full walkthrough is in the Deploy section above.",
  ],
  [
    "Is Vyom free?",
    "The apps are free downloads, and the backend comfortably fits Cloudflare's free Workers tier — for a personal two-device setup, you will likely pay nothing.",
  ],
  [
    "Which AI model powers Vyom?",
    "The brain is model-agnostic: point your deployed worker at any OpenAI-compatible endpoint — GLM, GPT, Claude, or a local gateway — and both bodies inherit it.",
  ],
  [
    "Does Vyom work offline?",
    "Wake word and on-device basics stay alive offline, but the shared brain needs a round-trip to your Worker — that's what keeps both bodies in sync.",
  ],
];
