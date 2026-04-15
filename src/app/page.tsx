"use client";

import { Diamond, KeyRound, RefreshCw, Save, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MaterialSelector } from "@/components/live-copilot/material-selector";
import { PromptCard } from "@/components/live-copilot/prompt-card";
import { MATERIAL_OPTIONS, PROMPT_CARDS } from "@/lib/constants";
import { getMockScript } from "@/lib/mock-data";
import { ScriptApiResponse } from "@/lib/types";

const STORAGE_KEY = "live_copilot_minimax_api_key";

export default function Home() {
  const [selectedMaterial, setSelectedMaterial] = useState("蓝水翡翠");
  const vibe = "professional";
  const [script, setScript] = useState(() => getMockScript("professional").scripts);
  const [source, setSource] = useState<"llm" | "mock">("mock");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsReady, setSettingsReady] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [savedApiKey, setSavedApiKey] = useState("");
  const [settingsMessage, setSettingsMessage] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) || "";
    setApiKeyInput(saved);
    setSavedApiKey(saved);
    setSettingsReady(true);
  }, []);

  const handleSaveApiKey = () => {
    const trimmed = apiKeyInput.trim();
    localStorage.setItem(STORAGE_KEY, trimmed);
    setSavedApiKey(trimmed);
    setSettingsMessage(trimmed ? "API Key 已保存" : "API Key 为空，已清空本地保存");
  };

  const handleClearApiKey = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKeyInput("");
    setSavedApiKey("");
    setSettingsMessage("已清空本地 API Key");
  };

  const generateScript = useCallback(
    async (reason: "auto" | "regenerate") => {
      setLoading(true);
      setError(null);

      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };

        if (savedApiKey) {
          headers["x-minimax-api-key"] = savedApiKey;
        }

        const response = await fetch("/api/script", {
          method: "POST",
          headers,
          body: JSON.stringify({
            materialName: selectedMaterial,
            vibe,
            regenerateNonce: reason === "regenerate" ? `${Date.now()}` : undefined,
          }),
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(payload?.error || "生成失败");
        }

        const data = payload as ScriptApiResponse;
        setScript(data.scripts);
        setSource("llm");
      } catch (err) {
        const message = err instanceof Error ? err.message : "生成失败";
        setError(message);

        const fallback = getMockScript("professional");
        setScript(fallback.scripts);
        setSource("mock");
      } finally {
        setLoading(false);
      }
    },
    [selectedMaterial, vibe, savedApiKey]
  );

  useEffect(() => {
    if (!settingsReady) {
      return;
    }
    generateScript("auto");
  }, [generateScript, settingsReady]);

  const statusText = useMemo(() => {
    if (loading) return "AI 正在生成中...";
    if (source === "llm") return "当前内容来自 MiniMax 实时生成";
    return "当前内容来自本地 Mock（API 不可用时回退）";
  }, [loading, source]);

  return (
    <div className="relative min-h-screen bg-[var(--color-page)] pb-24">
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[var(--color-page)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[430px] items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Diamond className="h-5 w-5 text-[var(--color-ink)]" />
            <h1 className="font-headline text-lg font-extrabold tracking-tight">Live Copilot</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-xs font-semibold text-slate-700"
              onClick={() => setSettingsOpen(true)}
              type="button"
            >
              <KeyRound className="h-3.5 w-3.5" />
              API 设置
            </button>
            <button
              className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-xs font-semibold text-slate-700"
              onClick={() => generateScript("regenerate")}
              type="button"
              disabled={loading}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              重新生成
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[430px] space-y-5 px-4 pt-5">
        <MaterialSelector options={MATERIAL_OPTIONS} value={selectedMaterial} onChange={setSelectedMaterial} />

        <div className="rounded-xl border border-[var(--color-line)] bg-white px-3 py-2 text-xs text-slate-600">
          {statusText}
          <div className="mt-1 text-[11px] text-slate-500">
            当前 Key 来源：{savedApiKey ? "页面保存的用户 Key" : "服务器 .env Key"}
          </div>
        </div>

        {error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">API 错误：{error}</div>
        ) : null}

        <section className="space-y-3">
          {PROMPT_CARDS.map((card) => (
            <PromptCard key={card.key} accentClass={card.accentClass} content={script[card.key]} title={card.title} />
          ))}
        </section>
      </main>

      {settingsOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-4 sm:items-center">
          <div className="w-full max-w-md rounded-2xl border border-[var(--color-line)] bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-headline text-base font-bold text-slate-900">MiniMax API 设置</h2>
              <button className="rounded-full p-1 text-slate-500 hover:bg-slate-100" onClick={() => setSettingsOpen(false)} type="button">
                <X className="h-4 w-4" />
              </button>
            </div>

            <label className="mb-2 block text-xs font-semibold text-slate-600">API Key（保存在当前浏览器）</label>
            <input
              className="w-full rounded-xl border border-[var(--color-line)] px-3 py-2 text-sm text-slate-800 outline-none focus:border-slate-400"
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="输入 MiniMax API Key"
            />

            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              说明：保存后会自动复用，不需要每次重新填写。若留空，将改为使用服务器 .env 中的 Key。
            </p>

            {settingsMessage ? <p className="mt-2 text-xs text-emerald-700">{settingsMessage}</p> : null}

            <div className="mt-4 flex items-center gap-2">
              <button
                className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                onClick={handleSaveApiKey}
                type="button"
              >
                <Save className="h-3.5 w-3.5" />
                保存
              </button>
              <button
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-white px-4 py-2 text-xs font-semibold text-slate-700"
                onClick={handleClearApiKey}
                type="button"
              >
                <Trash2 className="h-3.5 w-3.5" />
                清空
              </button>
              <button
                className="ml-auto rounded-full border border-[var(--color-line)] bg-white px-4 py-2 text-xs font-semibold text-slate-700"
                onClick={() => setSettingsOpen(false)}
                type="button"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-100/60 blur-3xl" />
      </div>
    </div>
  );
}
