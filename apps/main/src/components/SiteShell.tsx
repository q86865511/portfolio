"use client";

import { Footer, Nav, useLang } from "@resume/ui";
import { type ReactNode } from "react";
import { contactLinks, downloadLinks, navLinks, profile } from "@/lib/site";

/** 首頁以外各頁共用的外殼:跳至內容、導覽、頁尾。 */
export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useLang();
  return (
    <>
      <a href="#main" className="skip-link">
        {t("跳至主要內容", "Skip to content")}
      </a>
      <Nav
        links={navLinks}
        brandName={profile.brand}
        pdfHref={t("/resume-zh.pdf", "/resume-en.pdf")}
      />
      <main id="main">{children}</main>
      <Footer
        brandName={profile.brand}
        navLinks={navLinks.filter((l) => l.href !== "/#contact")}
        contactLinks={contactLinks}
        downloadLinks={downloadLinks}
        year={Number(process.env.NEXT_PUBLIC_BUILD_YEAR)}
      />
    </>
  );
}
