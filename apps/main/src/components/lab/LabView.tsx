"use client";

import { useLang } from "@resume/ui";
import { ArrowRight } from "lucide-react";
import { type ReactNode } from "react";
import { SiteShell } from "../SiteShell";
import { CaseCrumb } from "../design/CaseParts";
import { BeamLab } from "./BeamLab";
import { LedgerForm } from "./LedgerForm";
import { RequestPath } from "./RequestPath";
import { StampDemo } from "./StampDemo";
import { UsageRings } from "./UsageRings";

interface Piece {
  id: string;
  title: string;
  problem: string;
  answer: string;
  source: string;
  href: string;
  demo: ReactNode;
}

/** 互動實驗室:從各作品抽出來、可以直接操作的介面元件。 */
export function LabView() {
  const { t } = useLang();
  const erp = t("製造業 ERP", "Manufacturing ERP");
  const pieces: Piece[] = [
    {
      id: "ledger",
      title: t("會告訴你差多少的表單", "A form that says what is missing"),
      problem: t("借貸不平衡時，按鈕只變灰，使用者不知道要改哪裡。", "When entries do not balance, a greyed-out button gives no clue what to fix."),
      answer: t("直接說差多少、差在哪一邊。在稅額貸方填 50 試試。", "Say how much is missing and on which side. Try entering 50 as the VAT credit."),
      source: erp,
      href: "/projects/erp-system/",
      demo: <LedgerForm />,
    },
    {
      id: "stamp",
      title: t("蓋下去才算數的狀態", "A status you stamp"),
      problem: t("彩色標籤要先記住意思，才看得懂。", "Coloured labels mean nothing until you learn the code."),
      answer: t("借用蓋章的動作，只有核准那一刻會動。", "Borrow the gesture of stamping, and animate only the approval."),
      source: t("墨青帳房設計案例", "Ink Ledger case study"),
      href: "/design/ink-ledger/",
      demo: <StampDemo />,
    },
    {
      id: "beams",
      title: t("紅綠色盲也分得出的警示", "Warnings that work without colour"),
      problem: t("兩種危險來源只差在顏色，有些玩家看起來一模一樣。", "Two kinds of danger differed only by colour, and some players could not tell them apart."),
      answer: t("保留顏色，再加上形狀。切換色覺和形狀，比較看看。", "Keep the colour and add shape. Switch both and compare."),
      source: t("魂晶獵手美術改版", "Soulshard Hunter art pass"),
      href: "/design/soulshard-art/",
      demo: <BeamLab />,
    },
    {
      id: "rings",
      title: t("縮到 16px 還看得懂的儀表", "A gauge that survives 16px"),
      problem: t("AI 工具的用量藏在各自的網頁，快用完才發現。", "AI usage limits hide on separate pages, so you notice too late."),
      answer: t("兩個環放進系統托盤：80% 轉黃，95% 轉紅。拖曳試試。", "Two rings in the system tray: amber at 80%, red at 95%. Drag to try."),
      source: "UsageMonitor",
      href: "/projects/usage-monitor/",
      demo: <UsageRings />,
    },
    {
      id: "route",
      title: t("可以一站一站走的架構圖", "An architecture diagram you can walk"),
      problem: t("架構圖一次攤開所有細節，看的人不知道從哪裡開始。", "Diagrams show everything at once and leave readers without a starting point."),
      answer: t("拆成兩條路，一次只講一站，而且每站都說明原因。", "Split it into two routes, one stop at a time, each with its reason."),
      source: t("這個網站", "This site"),
      href: "/#about",
      demo: <RequestPath />,
    },
  ];

  return (
    <SiteShell>
      <div className="container pt-5 pb-8">
        <CaseCrumb current={t("互動實驗室", "Interaction lab")} />
        <header className="mt-6 mb-7 max-w-measure">
          <h1 className="mb-4 leading-[1.15]" style={{ fontSize: "clamp(34px,5.6vw,60px)" }}>
            {t("互動實驗室", "Interaction lab")}
          </h1>
          <p className="text-lg text-text-muted">
            {t(
              "五個從作品裡抽出來的小介面，每個解決一個具體問題。都可以直接操作，也能只用鍵盤。",
              "Five small interfaces taken from my projects, each solving one specific problem. All of them work right here, by keyboard too.",
            )}
          </p>
        </header>
        {pieces.map((p) => (
          <section
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-h`}
            className="grid gap-5 border-t border-border-strong py-8 scroll-mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-9"
          >
            <div className="lg:sticky lg:top-[96px] lg:self-start">
              <h2 id={`${p.id}-h`} className="mb-4 text-xl leading-[1.3] sm:text-2xl">
                {p.title}
              </h2>
              <p className="mb-3 text-text-muted">{p.problem}</p>
              <p className="font-medium">{p.answer}</p>
              <a href={p.href} className="link-underline mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-brand">
                {t(`來自：${p.source}`, `From: ${p.source}`)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="min-w-0">{p.demo}</div>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
