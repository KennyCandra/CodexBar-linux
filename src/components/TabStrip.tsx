import type { ReactNode } from "react";
import type { ProviderData } from "../types/provider";
import { SunIcon, MoonIcon } from "../icons";

const IconContainer = ({ children, className }: { children: ReactNode; className: string }) => (
  <div className={`flex items-center justify-center p-[2px] rounded bg-white dark:bg-white/90 shadow-sm ${className}`}>
    {children}
  </div>
);

const providerIcons: Record<string, (cls: string) => ReactNode> = {
  claude: (cls) => (
    <IconContainer className={cls}>
      <img src="/claude.svg" alt="Claude" className="w-full h-full object-contain" />
    </IconContainer>
  ),
  cursor: (cls) => (
    <IconContainer className={cls}>
      <img src="/cursor.svg" alt="Cursor" className="w-full h-full object-contain" />
    </IconContainer>
  ),
  codex: (cls) => (
    <IconContainer className={cls}>
      <img src="/openai.svg" alt="Codex" className="w-full h-full object-contain" />
    </IconContainer>
  ),
};

interface TabStripProps {
  providers: ProviderData[];
  selected: string;
  onSelect: (id: string) => void;
  dark: boolean;
  onToggleTheme: () => void;
}

export function TabStrip({ providers, selected, onSelect, dark, onToggleTheme }: TabStripProps) {
  return (
    <div className="tab-strip flex items-center gap-1 px-3 pt-3 pb-2 bg-surface-secondary">
      {providers.map((p) => {
        const active = p.id === selected;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors ${
              active
                ? "bg-tab-active-bg text-tab-active-text"
                : "text-text-secondary hover:bg-surface-hover"
            }`}
          >
            {providerIcons[p.id]?.(`w-4 h-4 ${active ? "text-tab-active-text" : "text-text-muted"}`)}
            <span>{p.name}</span>
          </button>
        );
      })}

      <div className="ml-auto">
        <button
          onClick={onToggleTheme}
          className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
          aria-label="Toggle theme"
        >
          {dark ? (
            <SunIcon className="w-4 h-4 text-text-muted" />
          ) : (
            <MoonIcon className="w-4 h-4 text-text-muted" />
          )}
        </button>
      </div>
    </div>
  );
}
