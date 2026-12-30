"use client";

import { useLang } from "@resume/ui";
import { useId, useState } from "react";

/** 光束參數取自 Soulshard-Hunter 的 BEAM_STYLE(world.js)。 */
const BEAMS = [
  { id: "boss", color: "#ff5a3c", y: 40, lw: 5, core: 2, ah: 11.5, aw: 7.5, dot: 4, rung: true, dash: undefined, hollow: false },
  { id: "event", color: "#ffc23c", y: 90, lw: 4, core: 1.4, ah: 9.5, aw: 5.5, dot: 3, rung: false, dash: "10 9", hollow: true },
  { id: "player", color: "#9adcff", y: 140, lw: 3, core: 1, ah: 5.5, aw: 3, dot: 2.2, rung: false, dash: undefined, hollow: false },
] as const;

const INK = "#0a0c14";
const X0 = 18;
const X1 = 372;

export type BeamName = (typeof BEAMS)[number]["id"];

/** 三種預警光束。shapes=false 時只剩顏色與粗細,重現改版前的樣子。 */
export function BeamStage({
  shapes,
  labels,
  filter,
}: {
  shapes: boolean;
  /** 依 boss、event、player 順序;省略則不顯示文字(純裝飾)。 */
  labels?: readonly [string, string, string];
  filter?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 172"
      className="block w-full"
      style={{ background: "#262a35" }}
      aria-hidden="true"
    >
      <g style={filter ? { filter } : undefined}>
        <rect width="400" height="172" fill="#262a35" />
        {/* 地磚明暗格,模擬遊戲地板 */}
        <g fill="#30343f">
          {[0, 2, 4, 6].map((c) =>
            [0, 1, 2].map((r) => (
              <rect key={`${c}-${r}`} x={(c + (r % 2)) * 57.2} y={r * 57.4} width="57.2" height="57.4" />
            )),
          )}
        </g>
        {BEAMS.map((b, i) => {
          const ah = shapes ? b.ah : 9;
          const aw = shapes ? b.aw : 6;
          const dash = shapes ? b.dash : undefined;
          const hollow = shapes && b.hollow;
          const end = X1 - ah;
          return (
            <g key={b.id}>
              {labels && (
                <text x={X0 - 4} y={b.y - 14} fill="#e9eef7" fontSize="11.5" style={{ fontFamily: "var(--font-sans)" }}>
                  {labels[i]}
                </text>
              )}
              <path d={`M${X0} ${b.y}H${end}`} stroke={INK} strokeWidth={b.lw + 2} strokeDasharray={dash} />
              <path d={`M${X0} ${b.y}H${end}`} stroke={b.color} strokeWidth={b.lw} strokeDasharray={dash} />
              <path d={`M${X0} ${b.y}H${end}`} stroke="#fff" strokeOpacity="0.85" strokeWidth={b.core} strokeDasharray={dash} />
              {shapes && b.rung &&
                Array.from({ length: 19 }, (_, n) => X0 + 9 + n * 18).map((x) => (
                  <g key={x}>
                    <path d={`M${x} ${b.y - 6.5}v13`} stroke={INK} strokeWidth="5" />
                    <path d={`M${x} ${b.y - 6.5}v13`} stroke={b.color} strokeWidth="3" />
                  </g>
                ))}
              <circle cx={X0} cy={b.y} r={shapes ? b.dot + 1 : 4} fill={b.color} stroke={INK} />
              <path
                d={`M${X1} ${b.y}l${-ah} ${-aw}v${aw * 2}z`}
                fill={hollow ? INK : "#fff"}
                stroke={hollow ? "#fff" : INK}
                strokeWidth={hollow ? 2 : 1}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** Machado 等人(2009)的色覺模擬矩陣,嚴重度 1.0,作用於線性 RGB(feColorMatrix 預設)。 */
const VISION = {
  normal: null,
  protan: "0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0",
  deutan: "0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.01182 0.04294 0.968881 0 0 0 0 0 1 0",
  tritan: "1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.3039 0 0 0 0 0 1 0",
  grey: "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0",
} as const;
type Vision = keyof typeof VISION;

/** 色覺模擬 × 形狀開關:證明「不能只靠顏色」。 */
export function BeamLab() {
  const { t } = useLang();
  const uid = useId().replace(/:/g, "");
  const [vision, setVision] = useState<Vision>("deutan");
  const [shapes, setShapes] = useState(false);
  const options: [Vision, string][] = [
    ["normal", t("一般", "Typical")],
    ["protan", t("紅色盲", "Protanopia")],
    ["deutan", t("綠色盲", "Deuteranopia")],
    ["tritan", t("藍色盲", "Tritanopia")],
    ["grey", t("灰階", "Greyscale")],
  ];

  return (
    <div className="card-surface rounded-lg border border-border overflow-hidden">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {Object.entries(VISION).map(
            ([id, values]) =>
              values && (
                <filter key={id} id={`${uid}-${id}`}>
                  <feColorMatrix type="matrix" values={values} />
                </filter>
              ),
          )}
        </defs>
      </svg>
      <BeamStage
        shapes={shapes}
        labels={[
          t("首領攻擊", "Boss attack"),
          t("場地事件", "Arena event"),
          t("玩家技能", "Player skill"),
        ]}
        filter={vision === "normal" ? undefined : `url(#${uid}-${vision})`}
      />
      <div className="p-4 sm:p-5 grid gap-4">
        <fieldset>
          <legend className="text-sm font-medium mb-2">
            {t("模擬色覺", "Simulated vision")}
          </legend>
          <div className="flex flex-wrap gap-2">
            {options.map(([id, label]) => (
              <label
                key={id}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-border-strong px-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-dim has-[:checked]:font-medium has-[:focus-visible]:shadow-[var(--ring)]"
              >
                <input
                  type="radio"
                  name={`${uid}-vision`}
                  checked={vision === id}
                  onChange={() => setVision(id)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-3 text-sm font-medium">
          <input
            type="checkbox"
            checked={shapes}
            onChange={(e) => setShapes(e.target.checked)}
            className="h-5 w-5 accent-[var(--color-brand)]"
          />
          {t("加上形狀差異（改版後）", "Add shape cues (after the fix)")}
        </label>
        <p role="status" className="text-sm text-text-muted">
          {shapes
            ? t(
                "橫檔、虛線空心箭頭、細線小箭頭：不看顏色也分得出三種來源。",
                "Rungs, a dashed line with a hollow arrow, a thin line with a small arrow: three sources, no colour needed.",
              )
            : t(
                "只靠顏色和粗細。切到綠色盲，首領和場地事件會變得很像。",
                "Colour and thickness only. In deuteranopia the boss and arena beams look nearly the same.",
              )}
        </p>
      </div>
    </div>
  );
}
