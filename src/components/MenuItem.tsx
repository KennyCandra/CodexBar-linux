import type { ReactNode } from "react";

interface MenuItemProps {
  icon?: ReactNode;
  label: string;
  onClick?: () => void;
}

export function MenuItem({ icon, label, onClick }: MenuItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2.5 px-1 py-[6px] text-[13px] text-text-primary hover:bg-surface-hover rounded-md transition-colors text-left cursor-default"
    >
      {icon && <span className="text-text-secondary w-4 shrink-0">{icon}</span>}
      {!icon && <span className="w-4 shrink-0" />}
      {label}
    </button>
  );
}
