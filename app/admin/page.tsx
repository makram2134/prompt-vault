"use client";

import { useEffect, useRef, useState } from "react";
import {
  exportPrompts,
  getPin,
  loadPrompts,
  parseImport,
  savePrompts,
  setPin,
} from "@/lib/store";
import { TOOL_OPTIONS, categoryBadgeClass, newId, type PromptItem } from "@/lib/types";

type FormState = {
  title: string;
  category: string;
  newCategory: string;
  tool: string;
  description: string;
  prompt: string;
  tags: string;
};

const EMPTY_FORM: FormState = {
  title: "",
  category: "",
  newCategory: "",
  tool: "Seedance",
  description: "",
  prompt: "",
  tags: "",
};

export default function AdminPage() {
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPrompts(loadPrompts());
    setLoaded(true);
  }, []);

  const categories = Array.from(new Set(prompts.map((p) => p.category))).sort();

  function flash(msg: string) {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3500);
  }

  function persist(next: PromptItem[]) {
    setPrompts(next);
    savePrompts(next);
  }

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pinInput === getPin()) {
      setUnlocked(true);
      setPinError("");
    } else {
      setPinError("Wrong PIN — try again.");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const category = form.newCategory.trim() || form.category || "General";
    if (!form.title.trim() || !form.prompt.trim()) {
      flash("Title and prompt text are required.");
      return;
    }
    const tags = form.tags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    if (editingId) {
      const next = prompts.map((p) =>
        p.id === editingId
          ? {
              ...p,
              title: form.title.trim(),
              category,
              tool: form.tool,
              description: form.description.trim(),
              prompt: form.prompt.trim(),
              tags,
            }
          : p
      );
      persist(next);
      flash("Prompt updated.");
    } else {
      const item: PromptItem = {
        id: newId(),
        title: form.title.trim(),
        category,
        tool: form.tool,
        description: form.description.trim(),
        prompt: form.prompt.trim(),
        tags,
        favorite: false,
        createdAt: Date.now(),
      };
      persist([item, ...prompts]);
      flash("Prompt added to your vault.");
    }
    setForm(EMPTY_FORM);
    setEditingId(null);
  }

  function startEdit(p: PromptItem) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      category: p.category,
      newCategory: "",
      tool: p.tool,
      description: p.description,
      prompt: p.prompt,
      tags: p.tags.join(", "),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: string) {
    persist(prompts.filter((p) => p.id !== id));
    setConfirmDeleteId(null);
    flash("Prompt deleted.");
  }

  function handleImportFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImport(String(reader.result ?? ""));
      if (!parsed) {
        flash("That file is not a valid prompt backup (JSON array expected).");
        return;
      }
      const existing = new Map(prompts.map((p) => [p.id, p]));
      parsed.forEach((p) => existing.set(p.id, p));
      persist(Array.from(existing.values()));
      flash(`Imported ${parsed.length} prompt${parsed.length === 1 ? "" : "s"} (merged by ID).`);
    };
    reader.readAsText(file);
  }

  function handleChangePin(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{4,8}$/.test(newPin)) {
      flash("PIN must be 4–8 digits.");
      return;
    }
    setPin(newPin);
    setNewPin("");
    flash("Admin PIN updated.");
  }

  if (!loaded) return <p className="text-center text-ink-faint py-16">Loading…</p>;

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto mt-10">
        <div className="neu rounded-4xl p-8 text-center">
          <div
            className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-2xl shadow-neu-sm"
            style={{ background: "linear-gradient(145deg,#f8f3ea,#eae2d1)" }}
          >
            🔒
          </div>
          <h1 className="mt-4 text-2xl font-bold text-ink">Admin panel</h1>
          <p className="mt-2 text-sm text-ink-soft leading-relaxed">
            Enter your admin PIN to add, edit or delete prompts. Default PIN is{" "}
            <strong className="text-clay">1234</strong> — change it below after unlocking.
          </p>
          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, "").slice(0, 8))}
              placeholder="• • • •"
              className="input-neu !text-center !text-2xl !tracking-[0.5em]"
              aria-label="Admin PIN"
              autoFocus
            />
            {pinError && <p className="text-sm font-semibold text-clay-dark">{pinError}</p>}
            <button type="submit" className="btn-accent w-full py-3.5 text-sm font-bold">
              Unlock admin
            </button>
          </form>
          <button
            className="btn-neu px-5 py-2.5 text-xs font-semibold text-ink mt-4"
            onClick={() => (window.location.href = "/")}
          >
            ← Back to library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Admin panel</h1>
          <p className="text-ink-soft text-sm mt-1">
            {prompts.length} prompts · {categories.length} categories — changes save to this browser instantly.
          </p>
        </div>
        <button className="btn-neu px-4 py-2.5 text-sm font-semibold text-ink" onClick={() => setUnlocked(false)}>
          Lock panel
        </button>
      </div>

      {message && (
        <div className="mt-5 glass rounded-2xl px-5 py-3 text-sm font-semibold text-ink shadow-neu-xs">{message}</div>
      )}

      {/* Add / edit form */}
      <section className="neu rounded-4xl p-6 sm:p-8 mt-6">
        <h2 className="text-xl font-bold text-ink">{editingId ? "Edit prompt" : "Add a new prompt"}</h2>
        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-neu" htmlFor="f-title">Title *</label>
              <input
                id="f-title"
                className="input-neu"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Sunset over the harbour"
              />
            </div>
            <div>
              <label className="label-neu" htmlFor="f-tool">AI tool</label>
              <select
                id="f-tool"
                className="input-neu"
                value={form.tool}
                onChange={(e) => setForm({ ...form, tool: e.target.value })}
              >
                {TOOL_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label-neu" htmlFor="f-category">Category</label>
              <select
                id="f-category"
                className="input-neu"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value, newCategory: "" })}
              >
                <option value="">— Choose or create below —</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-neu" htmlFor="f-newcat">Or new category</label>
              <input
                id="f-newcat"
                className="input-neu"
                value={form.newCategory}
                onChange={(e) => setForm({ ...form, newCategory: e.target.value })}
                placeholder="e.g. Sci-Fi"
              />
            </div>
          </div>

          <div>
            <label className="label-neu" htmlFor="f-desc">Short description</label>
            <input
              id="f-desc"
              className="input-neu"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="One line — what does this prompt make?"
            />
          </div>

          <div>
            <label className="label-neu" htmlFor="f-prompt">Full prompt *</label>
            <textarea
              id="f-prompt"
              rows={5}
              className="input-neu resize-y"
              value={form.prompt}
              onChange={(e) => setForm({ ...form, prompt: e.target.value })}
              placeholder="Write the full prompt here — 2–4 sentences describing the shot, light, movement and mood…"
            />
          </div>

          <div>
            <label className="label-neu" htmlFor="f-tags">Tags (comma separated)</label>
            <input
              id="f-tags"
              className="input-neu"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="sunset, harbour, drone"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-accent px-6 py-3 text-sm font-bold">
              {editingId ? "Save changes" : "＋ Add prompt"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-neu px-6 py-3 text-sm font-semibold text-ink"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setEditingId(null);
                }}
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Backup + PIN */}
      <section className="grid gap-5 md:grid-cols-2 mt-6">
        <div className="glass-card shadow-neu-sm rounded-3xl p-6">
          <h2 className="text-lg font-bold text-ink">Backup &amp; restore</h2>
          <p className="text-sm text-ink-soft mt-1 leading-relaxed">
            Your prompts live in this browser only. Export a JSON backup now, and import it on any
            device to restore everything.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <button className="btn-accent px-5 py-2.5 text-sm font-bold" onClick={() => exportPrompts(prompts)}>
              ↓ Export JSON
            </button>
            <button className="btn-neu px-5 py-2.5 text-sm font-semibold text-ink" onClick={() => fileRef.current?.click()}>
              ↑ Import JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleImportFile(f);
                e.target.value = "";
              }}
            />
          </div>
        </div>

        <div className="glass-card shadow-neu-sm rounded-3xl p-6">
          <h2 className="text-lg font-bold text-ink">Change admin PIN</h2>
          <p className="text-sm text-ink-soft mt-1 leading-relaxed">
            The PIN is stored in this browser. Pick 4–8 digits and keep it somewhere safe.
          </p>
          <form onSubmit={handleChangePin} className="flex gap-3 mt-4">
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
              placeholder="New PIN"
              className="input-neu flex-1"
              aria-label="New admin PIN"
            />
            <button type="submit" className="btn-neu px-5 py-2.5 text-sm font-semibold text-ink shrink-0">
              Update PIN
            </button>
          </form>
        </div>
      </section>

      {/* Manage list */}
      <section className="mt-8">
        <h2 className="text-xl font-bold text-ink">Manage prompts</h2>
        <div className="mt-4 space-y-3">
          {prompts.map((p) => (
            <div key={p.id} className="glass-card shadow-neu-xs rounded-3xl px-5 py-4 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[220px]">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-ink">{p.title}</span>
                  <span className={`badge ${categoryBadgeClass(p.category)}`}>{p.category}</span>
                  <span className="text-xs text-ink-faint">◈ {p.tool}</span>
                  {p.favorite && <span className="text-clay text-sm">♥</span>}
                </div>
                <p className="text-sm text-ink-soft mt-1 line-clamp-1">{p.description}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-neu px-4 py-2 text-xs font-bold text-ink" onClick={() => startEdit(p)}>
                  Edit
                </button>
                {confirmDeleteId === p.id ? (
                  <>
                    <button
                      className="px-4 py-2 text-xs font-bold text-white rounded-2xl"
                      style={{ background: "linear-gradient(145deg,#c0392b,#96281b)" }}
                      onClick={() => handleDelete(p.id)}
                    >
                      Confirm delete
                    </button>
                    <button className="btn-neu px-4 py-2 text-xs font-semibold text-ink" onClick={() => setConfirmDeleteId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className="btn-neu px-4 py-2 text-xs font-bold text-clay-dark"
                    onClick={() => setConfirmDeleteId(p.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
