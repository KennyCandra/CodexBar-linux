import { useState, useEffect } from "react";
import "./App.css";
import { providers } from "./data/providers";
import { TabStrip, ProviderCard, MenuActions, Divider, CursorUsageCard, ClaudeUsageCard, CodexUsageCard } from "./components";
import type { CursorUsageResponse } from "./components/CursorUsageCard";
import type { ClaudeUsageResponse } from "./components/ClaudeUsageCard";
import type { CodexUsageResponse } from "./components/CodexUsageCard";
import { invoke } from "@tauri-apps/api/core";

function App() {
  const [selected, setSelected] = useState("cursor");
  const [dark, setDark] = useState(false);
  const [cursorData, setCursorData] = useState<CursorUsageResponse | null>(null);
  const [claudeData, setClaudeData] = useState<ClaudeUsageResponse | null>(null);
  const [codexData, setCodexData] = useState<CodexUsageResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const provider = providers.find((p) => p.id === selected) ?? providers[0];

  const fetchCursorUsage = async () => {
    setLoading(true);
    try {
      const data = await invoke<CursorUsageResponse>("get_usage", { provider: "cursor" });
      setCursorData(data);
    } catch (e) {
      setCursorData({ error: "invocation_error", description: String(e) });
    } finally {
      setLoading(false);
    }
  };

  const fetchClaudeUsage = async () => {
    setLoading(true);
    try {
      const data = await invoke<ClaudeUsageResponse>("get_usage", { provider: "claude" });
      setClaudeData(data);
    } catch (e) {
      setClaudeData({
        type: "error",
        error: { type: "invocation_error", message: String(e) },
        request_id: "",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchCodexUsage = async () => {
    setLoading(true);
    try {
      const data = await invoke<CodexUsageResponse>("get_usage", { provider: "codex" });
      setCodexData(data);
    } catch (e) {
      setCodexData({ error: "invocation_error", description: String(e) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selected === "cursor" && !cursorData) {
      fetchCursorUsage();
    }
    if (selected === "claude" && !claudeData) {
      fetchClaudeUsage();
    }
    if (selected === "codex" && !codexData) {
      fetchCodexUsage();
    }
  }, [selected]);

  return (
    <div className="w-full h-full bg-surface overflow-y-auto">
      <TabStrip
        providers={providers}
        selected={selected}
        onSelect={setSelected}
        dark={dark}
        onToggleTheme={() => setDark(!dark)}
      />

      <div className="px-4 pt-4 pb-4 bg-surface-card flex flex-col gap-4">
        {selected === "cursor" ? (
          <>
            {loading && (
              <p className="text-[12px] text-text-muted text-center py-4 animate-pulse">
                Fetching Cursor usage…
              </p>
            )}
            {cursorData && !loading && <CursorUsageCard data={cursorData} />}
            {cursorData && !loading && (
              <>
                <Divider />
                <button
                  onClick={fetchCursorUsage}
                  className="text-[11px] text-accent-cursor hover:underline self-center"
                >
                  ↻ Refresh
                </button>
              </>
            )}
          </>
        ) : selected === "claude" ? (
          <>
            {loading && (
              <p className="text-[12px] text-text-muted text-center py-4 animate-pulse">
                Fetching Claude usage…
              </p>
            )}
            {claudeData && !loading && <ClaudeUsageCard data={claudeData} />}
            {claudeData && !loading && (
              <>
                <Divider />
                <button
                  onClick={fetchClaudeUsage}
                  className="text-[11px] text-accent-claude hover:underline self-center"
                >
                  ↻ Refresh
                </button>
              </>
            )}
          </>
        ) : selected === "codex" ? (
          <>
            {loading && (
              <p className="text-[12px] text-text-muted text-center py-4 animate-pulse">
                Fetching Codex usage…
              </p>
            )}
            {codexData && !loading && <CodexUsageCard data={codexData} />}
            {codexData && !loading && (
              <>
                <Divider />
                <button
                  onClick={fetchCodexUsage}
                  className="text-[11px] text-emerald-500 hover:underline self-center"
                >
                  ↻ Refresh
                </button>
              </>
            )}
          </>
        ) : (
          <ProviderCard provider={provider} />
        )}

        <Divider />
        <MenuActions />
      </div>
    </div>
  );
}

export default App;
