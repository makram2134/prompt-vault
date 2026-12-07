import { DEFAULT_PIN, PIN_KEY, STORAGE_KEY, type PromptItem } from "./types";
import { SEED_PROMPTS } from "./seed";

export function loadPrompts(): PromptItem[] {
  if (typeof window === "undefined") return SEED_PROMPTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PROMPTS));
      return SEED_PROMPTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as PromptItem[];
    return SEED_PROMPTS;
  } catch {
    return SEED_PROMPTS;
  }
}

export function savePrompts(prompts: PromptItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
  } catch {
    // storage full or unavailable — export is the fallback
  }
}

export function getPin(): string {
  if (typeof window === "undefined") return DEFAULT_PIN;
  return window.localStorage.getItem(PIN_KEY) ?? DEFAULT_PIN;
}

export function setPin(pin: string): void {
  window.localStorage.setItem(PIN_KEY, pin);
}

export function exportPrompts(prompts: PromptItem[]): void {
  const blob = new Blob([JSON.stringify(prompts, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `prompt-vault-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImport(text: string): PromptItem[] | null {
  try {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) return null;
    const cleaned = parsed.filter(
      (p) => p && typeof p.title === "string" && typeof p.prompt === "string"
    ) as PromptItem[];
    return cleaned.map((p, i) => ({
      id: typeof p.id === "string" && p.id ? p.id : `imported-${Date.now()}-${i}`,
      title: p.title,
      category: typeof p.category === "string" && p.category ? p.category : "General",
      tool: typeof p.tool === "string" && p.tool ? p.tool : "Any tool",
      description: typeof p.description === "string" ? p.description : "",
      prompt: p.prompt,
      tags: Array.isArray(p.tags) ? p.tags.filter((t) => typeof t === "string") : [],
      favorite: p.favorite === true,
      createdAt: typeof p.createdAt === "number" ? p.createdAt : Date.now(),
    }));
  } catch {
    return null;
  }
}
