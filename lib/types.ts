export type PromptItem = {
  id: string;
  title: string;
  category: string;
  tool: string;
  description: string;
  prompt: string;
  tags: string[];
  favorite: boolean;
  createdAt: number;
};

export const STORAGE_KEY = "prompt-vault-data-v1";
export const PIN_KEY = "prompt-vault-pin";
export const DEFAULT_PIN = "1234";

export const TOOL_OPTIONS = ["Seedance", "Flow", "Kling", "Runway", "Pika", "Luma", "Sora", "Any tool"];

export const CATEGORY_COLORS: Record<string, string> = {
  Cinematic: "bg-clay-soft text-clay-dark",
  Food: "bg-gold-soft text-[#8a6a25]",
  Animals: "bg-sage-soft text-sage",
  Nature: "bg-[#dde8d5] text-[#4c6440]",
  History: "bg-[#e8ddc8] text-[#7a5c2e]",
  Product: "bg-[#e2e6ef] text-[#4a5a7a]",
  Comedy: "bg-[#f6e3d3] text-[#a05a2c]",
  Travel: "bg-[#d8e8e6] text-[#2f6b64]",
};

export function categoryBadgeClass(category: string): string {
  return CATEGORY_COLORS[category] ?? "bg-cream-200 text-ink-soft";
}

export function newId(): string {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
