"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import {
  getSnowAvailableSnapshot,
  getSnowEnabledSnapshot,
  getSnowServerSnapshot,
  subscribeSnowState,
  toggleSnowEnabled,
} from "@/components/WinterSnow";

export default function SnowToggle() {
  const available = useSyncExternalStore(
    subscribeSnowState,
    getSnowAvailableSnapshot,
    getSnowServerSnapshot
  );
  const enabled = useSyncExternalStore(
    subscribeSnowState,
    getSnowEnabledSnapshot,
    getSnowServerSnapshot
  );

  if (!available) return null;

  return (
    <button
      type="button"
      onClick={toggleSnowEnabled}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn snow off" : "Turn snow on"}
      title={enabled ? "Turn snow off" : "Turn snow on"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
        enabled
          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]"
      }`}
    >
      <Snowflake className="h-4 w-4" />
    </button>
  );
}

