"use client";

import { useLang } from "@resume/ui";
import { useState } from "react";

/** 門檻與 UsageMonitor 一致:80% 轉黃、95% 轉紅。 */
function level(value: number): "ok" | "warn" | "high" {
  return value >= 95 ? "high" : value >= 80 ? "warn" : "ok";
}
const stroke = {
  ok: "var(--color-infra)",
  warn: "var(--color-warning)",
  high: "var(--color-danger)",
} as const;

function Ring({ r, width, value }: { r: number; width: number; value: number }) {
  const c = 2 * Math.PI * r;
  return (
    <>
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth={width} />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={stroke[level(value)]}
        strokeWidth={width}
        strokeDasharray={`${(c * value) / 100} ${c}`}
        transform="rotate(-90 50 50)"
        className="transition-[stroke] duration-DEFAULT"
      />
    </>
  );
}

function Rings({ inner, outer, size }: { inner: number; outer: number; size: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="shrink-0">
      <Ring r={42} width={14} value={outer} />
      <Ring r={22} width={14} value={inner} />
    </svg>
  );
}

/** 用量雙環:同一個圖示要在 16px 托盤和大面板都讀得懂。 */
export function UsageRings() {
  const { t } = useLang();
  const [claude, setClaude] = useState(62);
  const [codex, setCodex] = useState(84);
  const word = {
    ok: t("正常", "Normal"),
    warn: t("偏高", "High"),
    high: t("快用完", "Nearly out"),
  };
  const rows = [
    { id: "claude", name: t("內環 Claude", "Inner: Claude"), value: claude, set: setClaude },
    { id: "codex", name: t("外環 Codex", "Outer: Codex"), value: codex, set: setCodex },
  ];
  return (
    <div className="card-surface rounded-lg border border-border p-4 sm:p-6">
      <div className="flex items-center justify-center gap-6 sm:gap-8 pb-5">
        <Rings inner={claude} outer={codex} size={168} />
        <div className="flex flex-col gap-4 text-xs text-text-muted">
          {[32, 16].map((px) => (
            <div key={px} className="flex items-center gap-3">
              <span className="flex w-6 justify-center">
                <Rings inner={claude} outer={codex} size={px} />
              </span>
              {t(`${px}px 托盤圖示`, `${px}px tray icon`)}
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-3 border-t border-border pt-4">
        {rows.map((r) => (
          <label key={r.id} className="grid gap-1 text-sm">
            <span className="flex justify-between gap-3">
              <span>{r.name}</span>
              <span className="tabular-nums font-medium">
                {r.value}% · {word[level(r.value)]}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={r.value}
              onChange={(e) => r.set(Number(e.target.value))}
              aria-valuetext={`${r.value}%，${word[level(r.value)]}`}
              className="h-11 w-full accent-[var(--color-brand)]"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
