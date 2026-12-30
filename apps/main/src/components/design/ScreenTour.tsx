"use client";

import { useLang } from "@resume/ui";
import { useEffect, useRef, useState } from "react";
import css from "./ink-ledger.module.css";

const W = 1440;
const H = 900;

/** 講解步驟;rect 是在 1440×900 截圖上的位置 [x, y, 寬, 高],zoom 為鏡頭倍率。 */
interface Step {
  rect: [number, number, number, number];
  zoom: number;
  title: string;
  body: string;
}

/**
 * 捲動講解:截圖固定,文字捲到哪一段,鏡頭就移到對應位置。
 * 文字永遠可見;沒有 JS 或減少動效時,只是不會平滑移動。
 */
export function ScreenTour() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(refs.current.indexOf(e.target as HTMLLIElement));
          }
        }
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const steps: Step[] = [
    {
      rect: [0, 56, 260, 844],
      zoom: 1,
      title: t("側欄永遠是墨青", "The sidebar is always ink"),
      body: t(
        "切到深色模式，側欄也不會翻成別的顏色。使用者不管在哪個模式，都認得出這是同一套系統。",
        "It keeps its colour in dark mode too, so the product stays recognisable in either theme.",
      ),
    },
    {
      rect: [268, 70, 200, 62],
      zoom: 2.4,
      title: t("襯線字只給標題和關鍵數字", "Serif is for headings and key figures"),
      body: t(
        "帳房的氣質放在標題就夠了。表格、表單、按鈕全用無襯線字，長時間看才不累。",
        "Headings carry the ledger character. Tables, forms and buttons stay sans-serif for long working sessions.",
      ),
    },
    {
      rect: [930, 244, 62, 260],
      zoom: 1.9,
      title: t("數字靠右、等寬", "Numbers align right, in equal widths"),
      body: t(
        "小數點對齊後，直的掃一眼就能比大小，不必逐列讀。",
        "With decimals lined up, a column can be compared at a glance instead of row by row.",
      ),
    },
    {
      rect: [992, 284, 72, 212],
      zoom: 2.2,
      title: t("還沒核准，就沒有章", "No approval, no seal"),
      body: t(
        "待審只是灰框，核准才蓋朱印。狀態靠形狀區分，不必先記住顏色代表什麼。",
        "Pending is a plain grey outline; only approval earns the vermilion seal. Shape carries the status, not a colour code.",
      ),
    },
  ];
  const step = steps[active] ?? (steps[0] as Step);
  const [x, y, w, h] = step.rect;
  // 鏡頭對準講解區塊中心,並夾在圖片範圍內不露邊。
  const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
  const left = clamp((x + w / 2) / W - 0.5 / step.zoom, 1 - 1 / step.zoom);
  const top = clamp((y + h / 2) / H - 0.5 / step.zoom, 1 - 1 / step.zoom);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-8">
      <div className="sticky top-16 z-10 -mx-5 bg-[var(--paper)] px-5 py-3 lg:mx-0 lg:top-[calc(50vh-260px)] lg:self-start lg:p-0">
        <div className="relative aspect-[8/5] overflow-hidden rounded-lg border border-[var(--paper-line)] shadow-md">
          <div
            className={css.camera}
            style={{ transform: `scale(${step.zoom}) translate(${-left * 100}%, ${-top * 100}%)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/design/erp-leave.webp"
              alt={t(
                "墨青帳房的請假審核畫面：深墨青側欄、白底表格，已核准的列蓋有朱印。",
                "Leave approval screen in Ink Ledger: ink sidebar, white table, approved rows marked with a vermilion seal.",
              )}
              width={W}
              height={H}
              className="block h-full w-full"
            />
            {steps.map((s, i) => (
              <span
                key={s.title}
                aria-hidden="true"
                className={css.focus}
                style={{
                  left: `${(s.rect[0] / W) * 100}%`,
                  top: `${(s.rect[1] / H) * 100}%`,
                  width: `${(s.rect[2] / W) * 100}%`,
                  height: `${(s.rect[3] / H) * 100}%`,
                  borderWidth: 2 / s.zoom,
                  opacity: i === active ? 1 : 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <ol className="lg:py-[12vh]">
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`flex min-h-[44vh] flex-col justify-center transition-opacity duration-slow lg:min-h-[52vh] ${i === active ? "" : "lg:opacity-60"}`}
          >
            <h3 className={`${css.serif} mb-3 text-xl`}>{s.title}</h3>
            <p className="text-[var(--paper-muted)]">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
