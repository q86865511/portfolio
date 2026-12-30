"use client";

import { CompareSlider, useLang } from "@resume/ui";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SiteShell } from "../SiteShell";
import { StampDemo } from "../lab/StampDemo";
import { CaseCrumb, CaseText } from "./CaseParts";
import css from "./ink-ledger.module.css";
import { ScreenTour } from "./ScreenTour";
import { SealStamp } from "./SealStamp";

const DESIGN_DOC =
  "https://github.com/q86865511/ERPSystem/blob/main/frontend/design.md";

/** 案例:製造業 ERP 的「墨青帳房」設計系統。內容依據 ERPSystem 的 design.md 與 README。 */
export function InkLedgerView() {
  const { t } = useLang();
  const serif = css.serif;

  return (
    <SiteShell>
      <article className={`${css.scope} bg-[var(--paper)] text-[var(--paper-text)]`}>
        {/* 頁首:墨青滿版 + 截圖壓在交界上 */}
        <header className="bg-[var(--ink-band)] text-white">
          <div className="container pt-5 pb-[clamp(110px,20vw,250px)]">
            <CaseCrumb current={t("墨青帳房", "Ink Ledger")} className="text-[#b0ccc7]" />
            <h1 className={`${serif} mt-6 leading-[1.15]`} style={{ fontSize: "clamp(42px,8vw,88px)" }}>
              {t("墨青帳房", "Ink Ledger")}
            </h1>
            <p className="mt-5 max-w-[36ch] text-lg text-[#dce7e2] sm:text-xl">
              {t(
                "把台灣的帳簿與印鑑，做成一套 ERP 的介面。",
                "An ERP interface built from Taiwan's ledgers and company seals.",
              )}
            </p>
            <dl className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm">
              {[
                [t("產品", "Product"), t("製造業 ERP", "Manufacturing ERP")],
                [t("範圍", "Scope"), t("設計系統與前端", "Design system and front end")],
                [t("定案", "Finalised"), "2026/7"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[#b0ccc7]">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>
        <div className="container -mt-[clamp(80px,17vw,210px)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/design/erp-light.webp"
            alt={t(
              "ERP 報表總覽：墨青側欄、白色卡片，圖表用墨青、藤黃與磚紅。",
              "ERP reports overview: ink sidebar, white cards, charts in ink green, ochre and brick.",
            )}
            width={1440}
            height={900}
            className="block w-full rounded-lg border border-[var(--paper-line)] shadow-lg"
          />
        </div>

        <section className="container py-9">
          <CaseText title={t("先決定要讓人相信什麼", "Start with what people need to believe")} headingClassName={serif}>
            <p>
              {t(
                "這是第三版。前兩版從主色出發：先是陶土色，再來是企業藍。到了這一版，我換一個問法：每天面對訂單和傳票的人，打開系統時需要相信什麼？",
                "This is the third version. The first two started from a colour: terracotta, then corporate blue. This time I asked something else: what do people who handle orders and vouchers all day need to believe when they open the system?",
              )}
            </p>
            <p>
              {t(
                "答案是「數字可靠，而且有人負責」。在台灣，這件事早就有現成的樣子：帳簿，和蓋下去的印章。",
                "That the numbers are right, and that someone stands behind them. Taiwan already has a form for that: the ledger, and the seal pressed onto it.",
              )}
            </p>
          </CaseText>
        </section>

        {/* 用色比例:面積即規則 */}
        <section aria-labelledby="ink-colour" className="border-y border-[var(--paper-line)]">
          <div className="container py-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <h2 id="ink-colour" className={`${serif} leading-[1.25]`} style={{ fontSize: "clamp(24px,3.2vw,34px)" }}>
                {t("紅色越少，印章越有份量", "The less red there is, the more a seal means")}
              </h2>
              <p className="text-[var(--paper-muted)]">
                {t(
                  "朱紅只給印章和危險操作。規範裡直接寫死：一個畫面上朱紅超過兩處，就是用錯了。",
                  "Vermilion is reserved for seals and destructive actions. The guideline is blunt: more than two spots of it on one screen is a mistake.",
                )}
              </p>
            </div>
          </div>
          <div className="flex h-[clamp(150px,22vw,260px)] text-sm" role="img" aria-label={t("用色比例示意：紙白最多、墨青次之、朱紅最少", "Colour proportions: mostly paper, some ink, very little vermilion")}>
            <div className="flex flex-[66] items-end border-r border-[#e5e2d9] bg-[#faf9f6] p-4 text-[#1c2321]">
              <span>{t("宣紙白", "Paper")}<br /><span className="font-mono text-xs">#FAF9F6</span></span>
            </div>
            <div className="flex flex-[30] items-end bg-[#123f3c] p-4 text-white">
              <span>{t("墨青", "Ink")}<br /><span className="font-mono text-xs">#123F3C</span></span>
            </div>
            <div className="flex-[4] bg-[#c43d2f]" />
          </div>
          <p className="container py-3 text-right text-sm text-[var(--paper-muted)]">
            {t("朱印", "Vermilion")} <span className="font-mono text-xs">#C43D2F</span>
          </p>
        </section>

        {/* 朱印:可以直接操作 */}
        <section className="container py-9 grid items-center gap-7 lg:grid-cols-2 lg:gap-9">
          <CaseText title={t("核准，就是蓋章", "Approving means stamping")} headingClassName={serif}>
            <p>
              {t(
                "一般系統用彩色標籤表示狀態，使用者得先記住哪個顏色是什麼意思。這裡直接借用大家看得懂的動作：核准之後，章才會落下。",
                "Most systems use coloured labels, and people have to learn the code. This one borrows a gesture everyone knows: the seal lands only after approval.",
              )}
            </p>
            <p>
              {t(
                "整套系統只有這一個動作有表演性，時間 180 毫秒。按一次就懂，看一百次也不煩。",
                "It is the only theatrical motion in the system and lasts 180 ms: clear the first time, unobtrusive the hundredth.",
              )}
            </p>
          </CaseText>
          <StampDemo />
        </section>

        {/* 捲動講解 */}
        <section aria-labelledby="ink-tour" className="container pb-8">
          <h2 id="ink-tour" className={`${serif} mb-5 leading-[1.25]`} style={{ fontSize: "clamp(24px,3.2vw,34px)" }}>
            {t("一個畫面裡的四條規則", "Four rules on one screen")}
          </h2>
          <ScreenTour />
        </section>

        {/* 深淺模式 */}
        <section className="border-t border-[var(--paper-line)] bg-[var(--paper-2)] py-9">
          <div className="container">
            <div className="mb-6">
              <CaseText title={t("深色模式不是反轉顏色", "Dark mode is not an inversion")} headingClassName={serif}>
                <p>
                  {t(
                    "墨青在深色背景上會看不清楚，所以圖表和按鈕各自換成較亮的一階。每組配色都有自動測試檢查對比，共 52 項，不合格就擋下來。",
                    "Ink disappears on a dark ground, so charts and buttons each step up to a lighter shade. 52 automated tests check contrast across both themes and fail the build when a pair falls short.",
                  )}
                </p>
              </CaseText>
            </div>
            <CompareSlider
              beforeSrc="/design/erp-light.webp"
              afterSrc="/design/erp-dark.webp"
              width={1440}
              height={900}
              beforeLabel={t("淺色", "Light")}
              afterLabel={t("深色", "Dark")}
              alt={t("同一張 ERP 報表畫面的淺色與深色版本", "The same ERP reports screen in light and dark themes")}
              sliderLabel={t("拖曳比較淺色與深色", "Drag to compare light and dark")}
            />
          </div>
        </section>

        {/* 規則碰到現實 */}
        <section className="container py-9">
          <CaseText title={t("規則碰到現實時", "Where the rules met reality")} headingClassName={serif}>
            <p className="text-[var(--paper-muted)]">
              {t("這三處是實際套用後，才補進規範的例外。", "Three exceptions added to the guideline after putting it to use.")}
            </p>
          </CaseText>
          <div className="mt-6 border-t border-[var(--paper-line)]">
            {[
              {
                title: t("英文放不進圓章", "English does not fit a round seal"),
                body: t(
                  "圓章適合三個字以內的中文。「Approved」會擠出去，所以改用同樣雙框、同樣傾斜的矩形章。",
                  "A circle suits up to three Chinese characters. “Approved” overflows, so it gets a rectangular seal with the same double frame and tilt.",
                ),
                proof: (
                  <>
                    <SealStamp state="approved" label="已核准" size={16} />
                    <SealStamp state="approved" label="Approved" size={16} />
                  </>
                ),
              },
              {
                title: t("完整的章會撐高表格", "A full seal stretches table rows"),
                body: t(
                  "完整的章直徑 40px，放進列表，那一列就會比別列高。列表改用 28px 的等比縮小版，詳情頁才用完整章。",
                  "The full seal is 40px across and would make its row taller than the rest. Lists use a proportional 28px version; detail pages keep the full one.",
                ),
                proof: (
                  <>
                    <SealStamp state="approved" label="已核准" size={11} />
                    <SealStamp state="approved" label="已核准" size={8} />
                  </>
                ),
              },
              {
                title: t("灰字差一點點", "The grey was just short"),
                body: t(
                  "「待審」原本的灰字對比是 4.47:1，離無障礙標準 4.5:1 只差一點。肉眼看不出來，量了才知道，最後改深。",
                  "The original grey for “Pending” measured 4.47:1, just under the 4.5:1 accessibility minimum. Invisible to the eye, obvious once measured, so it went darker.",
                ),
                proof: (
                  <>
                    <span className="rounded-md border border-[#cfccc2] bg-white px-3 py-2 text-sm text-[#77786f]">{t("待審", "Pending")}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span className="rounded-md border border-[#cfccc2] bg-white px-3 py-2 text-sm text-[#4a4d46]">{t("待審", "Pending")}</span>
                  </>
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="grid gap-4 border-b border-[var(--paper-line)] py-6 md:grid-cols-[220px_1fr_240px] md:items-center md:gap-6"
              >
                <h3 className={`${serif} text-lg`}>{item.title}</h3>
                <p className="text-[var(--paper-muted)]">{item.body}</p>
                <div className="flex min-h-[64px] items-center gap-4 md:justify-end">{item.proof}</div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a className={`${css.button} ${css.primary} gap-2`} href="https://erp.terrychou.com" target="_blank" rel="noopener noreferrer">
              {t("打開 ERP", "Open the ERP")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a className={`${css.button} ${css.plain} gap-2`} href={DESIGN_DOC} target="_blank" rel="noopener noreferrer">
              {t("完整設計規範", "Full design guideline")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link className={`${css.button} ${css.plain}`} href="/projects/erp-system/">
              {t("看工程內容", "See the engineering")}
            </Link>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
