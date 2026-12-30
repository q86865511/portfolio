"use client";

import { useLang } from "@resume/ui";
import Link from "next/link";
import { type ReactNode } from "react";

/** 案例頁麵包屑:回首頁「設計與互動」區塊。 */
export function CaseCrumb({ current, className = "text-text-muted" }: { current: string; className?: string }) {
  const { t } = useLang();
  return (
    <nav aria-label={t("麵包屑", "Breadcrumb")} className={`flex items-center gap-2 text-sm ${className}`}>
      <Link href="/#design" className="link-underline inline-flex min-h-[44px] items-center">
        {t("設計", "Design")}
      </Link>
      <span aria-hidden="true">/</span>
      <span>{current}</span>
    </nav>
  );
}

/** 案例頁的窄欄文字段落:標題 + 內文,與滿版圖交錯。 */
export function CaseText({
  title,
  headingClassName = "",
  children,
}: {
  title: string;
  headingClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className="max-w-[62ch]">
      <h2 className={`mb-4 leading-[1.25] ${headingClassName}`} style={{ fontSize: "clamp(24px,3.2vw,34px)" }}>
        {title}
      </h2>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}
