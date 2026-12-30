"use client";

import { Reveal, useLang } from "@resume/ui";
import { ArrowRight } from "lucide-react";
import { type ReactNode } from "react";
import { BeamStage } from "./lab/BeamLab";

/** 首頁「設計與互動」入口:左邊一張主打案例,右邊兩張。 */
export function DesignSection() {
  const { t } = useLang();
  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      <Reveal className="h-full">
        <DesignCard
          href="/design/ink-ledger/"
          title={t("墨青帳房：ERP 設計系統", "Ink Ledger: an ERP design system")}
          desc={t(
            "把帳簿與印鑑做成介面。看我怎麼訂規則，又在哪些地方改掉規則。",
            "Ledgers and seals turned into an interface: the rules I set, and where I had to change them.",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/design/erp-leave.webp"
            alt=""
            loading="lazy"
            width={1440}
            height={900}
            className="block h-full w-full object-cover object-left-top"
          />
        </DesignCard>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <Reveal className="h-full" delay={70}>
          <DesignCard
            href="/design/soulshard-art/"
            title={t("魂晶獵手：美術改版", "Soulshard Hunter: art pass")}
            desc={t("拖曳比較前後差異。", "Drag to compare before and after.")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/design/soulshard-icons-after.webp"
              alt=""
              loading="lazy"
              width={1488}
              height={486}
              className="block w-full [image-rendering:pixelated]"
            />
          </DesignCard>
        </Reveal>
        <Reveal className="h-full" delay={140}>
          <DesignCard
            href="/lab/"
            title={t("互動實驗室", "Interaction lab")}
            desc={t("五個可以直接操作的小介面。", "Five small interfaces you can use right away.")}
          >
            <BeamStage shapes />
          </DesignCard>
        </Reveal>
      </div>
    </div>
  );
}

function DesignCard({
  href,
  title,
  desc,
  children,
}: {
  href: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="card-surface group flex h-full flex-col overflow-hidden rounded-lg border border-border shadow-sm transition-all duration-DEFAULT ease-ease hover:-translate-y-[3px] hover:border-border-strong hover:shadow-md"
    >
      <div className="min-h-0 flex-1 overflow-hidden border-b border-border bg-[#262a35]">
        {children}
      </div>
      <div className="p-5">
        <h3 className="mb-2 flex items-center justify-between gap-3 text-lg transition-colors group-hover:text-brand">
          {title}
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </h3>
        <p className="text-sm text-text-muted">{desc}</p>
      </div>
    </a>
  );
}
