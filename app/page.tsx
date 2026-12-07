"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadPrompts, savePrompts } from "@/lib/store";
import { categoryBadgeClass, type PromptItem } from "@/lib/types";

function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return Promise.resolve(ok);
}

export default function HomePage() {
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tool, setTool] = useState("All");
  const [favOnly, setFavOnly] = useState(false);
  const [selected, setSelected] = useState<PromptItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setPrompts(loadPrompts());
    setLoaded(true);
  }, []);

  const categories = useMemo(() => {
    const set = new Set(prompts.map((p) => p.category));
    return ["All", ...Array.from(set).sort()];
  }, [prompts]);

  const tools = useMemo(() => {
    const set = new Set(prompts.map((p) => p.tool));
    return ["All", ...Array.from(set).sort()];
  }, [prompts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter((p) => {
      if (favOnly && !p.favorite) return false;
      if (category !== "All" && p.category !== category) return false;
      if (tool !== "All" && p.tool !== tool) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.description} ${p.prompt} ${p.category} ${p.tool} ${p.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [prompts, query, category, tool, favOnly]);

  const stats = useMemo(
    () => ({
      total: prompts.length,
      categories: new Set(prompts.map((p) => p.category)).size,
      favorites: prompts.filter((p) => p.favorite).length,
    }),
    [prompts]
  );

  function toggleFavorite(id: string) {
    setPrompts((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p));
      savePrompts(next);
      return next;
    });
    setSelected((prev) => (prev && prev.id === id ? { ...prev, favorite: !prev.favorite } : prev));
  }

  async function handleCopy(p: PromptItem) {
    const ok = await copyText(p.prompt);
    if (ok) {
      setCopiedId(p.id);
      setTimeout(() => setCopiedId((cur) => (cur === p.id ? null : cur)), 1800);
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="mt-8 mb-8">
        <div className="neu rounded-4xl px-6 py-10 sm:px-10 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(500px 220px at 20% 0%, rgba(255,255,255,0.8), transparent 70%), radial-gradient(500px 220px at 85% 100%, rgba(201,155,74,0.18), transparent 70%)",
            }}
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay">Private · Personal · Yours</p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-tight">
              Every prompt you love,
              <br />
              <span className="text-clay">in one soft place.</span>
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-ink-soft text-[15px] leading-relaxed">
              Save your own video prompts, find them in seconds, and copy them straight into your
              favourite AI video tool. No accounts, no cloud — it lives in your browser.
            </p>
            <div className="mt-6 max-w-xl mx-auto relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prompts, tags, tools…"
                className="input-neu !py-4 !pl-12 !rounded-full text-base"
                aria-label="Search prompts"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint text-lg">⌕</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4 sm:gap-6 mb-8">
        {[
          { label: "Total prompts", value: stats.total, icon: "✦" },
          { label: "Categories", value: stats.categories, icon: "▦" },
          { label: "Favourites", value: stats.favorites, icon: "♥" },
        ].map((s) => (
          <div key={s.label} className="neu rounded-3xl px-4 py-5 sm:px-6 text-center">
            <div className="text-clay text-xl">{s.icon}</div>
            <div className="mt-1 text-2xl sm:text-3xl font-bold text-ink">{loaded ? s.value : "—"}</div>
            <div className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink-faint font-semibold mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFavOnly((v) => !v)}
            className={`chip ${favOnly ? "chip-active" : ""}`}
            aria-pressed={favOnly}
          >
            ♥ Favourites only
          </button>
          <span className="w-px h-6 bg-[#d5c6a8] mx-1 hidden sm:block" />
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`chip ${category === c ? "chip-active" : ""}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint mr-1">Tool</span>
          {tools.map((t) => (
            <button key={t} onClick={() => setTool(t)} className={`chip ${tool === t ? "chip-active" : ""}`}>
              {t}
            </button>
          ))}
          <span className="ml-auto text-sm text-ink-faint">
            {loaded ? `${filtered.length} prompt${filtered.length === 1 ? "" : "s"}` : ""}
          </span>
        </div>
      </section>

      {/* Grid */}
      {!loaded ? (
        <p className="text-center text-ink-faint py-16">Loading your vault…</p>
      ) : filtered.length === 0 ? (
        <div className="neu rounded-4xl px-6 py-14 text-center">
          <p className="text-4xl">○</p>
          <p className="mt-3 text-lg font-semibold text-ink">Nothing found</p>
          <p className="text-ink-soft text-sm mt-1">Try a different search or clear the filters.</p>
          <button
            className="btn-neu px-5 py-2.5 text-sm font-semibold text-ink mt-5"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setTool("All");
              setFavOnly(false);
            }}
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="glass-card shadow-neu-sm hover:shadow-neu-hover rounded-3xl p-5 flex flex-col transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelected(p)}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`badge ${categoryBadgeClass(p.category)}`}>{p.category}</span>
                <button
                  className="icon-btn !w-9 !h-9 shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(p.id);
                  }}
                  aria-label={p.favorite ? "Remove from favourites" : "Add to favourites"}
                  title={p.favorite ? "Favourited" : "Add to favourites"}
                >
                  <span className={p.favorite ? "text-clay text-lg" : "text-ink-faint text-lg"}>{p.favorite ? "♥" : "♡"}</span>
                </button>
              </div>

              <h2 className="mt-3 text-lg font-bold text-ink leading-snug">{p.title}</h2>
              <p className="mt-1.5 text-sm text-ink-soft leading-relaxed line-clamp-3 flex-1">{p.description}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white/60 text-ink-soft border border-white/70">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-white/70 flex items-center justify-between">
                <span className="text-xs font-semibold text-ink-faint uppercase tracking-wider">◈ {p.tool}</span>
                <button
                  className="btn-accent px-4 py-2 text-xs font-bold"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(p);
                  }}
                >
                  {copiedId === p.id ? "✓ Copied" : "Copy prompt"}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      <p className="text-center mt-10">
        <Link href="/admin" className="btn-neu inline-block px-5 py-3 text-sm font-semibold text-ink">
          ＋ Add your own prompt in Admin
        </Link>
      </p>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-[#4a443b]/30 backdrop-blur-sm" />
          <div
            className="relative glass-card shadow-neu-lg rounded-4xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={`badge ${categoryBadgeClass(selected.category)}`}>{selected.category}</span>
                <span className="badge ml-2 bg-white/60 text-ink-soft border border-white/70">◈ {selected.tool}</span>
              </div>
              <button className="icon-btn shrink-0" onClick={() => setSelected(null)} aria-label="Close">
                ✕
              </button>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-ink leading-tight">{selected.title}</h2>
            <p className="mt-2 text-ink-soft leading-relaxed">{selected.description}</p>

            <p className="label-neu mt-6">Full prompt</p>
            <div className="neu-pressed rounded-3xl p-5">
              <p className="text-[15px] leading-relaxed text-ink whitespace-pre-wrap">{selected.prompt}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selected.tags.map((t) => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/60 text-ink-soft border border-white/70">
                  #{t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="btn-accent px-6 py-3 text-sm font-bold" onClick={() => handleCopy(selected)}>
                {copiedId === selected.id ? "✓ Copied to clipboard" : "Copy full prompt"}
              </button>
              <button className="btn-neu px-6 py-3 text-sm font-semibold text-ink" onClick={() => toggleFavorite(selected.id)}>
                {selected.favorite ? "♥ Favourited" : "♡ Add to favourites"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
