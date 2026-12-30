"use client";

import { Footer, Hero, Nav, Section, useLang } from "@resume/ui";
import { Boxes, Code2, Cpu, Gamepad2, Layers } from "lucide-react";
import {
  contactLinks,
  downloadLinks,
  eduItems,
  navLinks,
  profile,
  serviceNote,
  skillGroups,
  type SkillGroup,
} from "@/lib/site";
import { isWip, liveHosts, liveProjects, projectsByTier } from "@/lib/projects";
import { DesignSection } from "./DesignSection";
import { ProjectsSection } from "./ProjectsSection";

const skillIcon: Record<SkillGroup["icon"], typeof Cpu> = {
  fullstack: Layers,
  ml: Cpu,
  devops: Boxes,
  languages: Code2,
  game: Gamepad2,
};

/** 三軸色系統:全端/中性=藍、AI-ML=紫、DevOps=綠。 */
const skillIconClass: Record<SkillGroup["category"], string> = {
  neutral: "text-brand",
  ml: "text-accent",
  infra: "text-infra",
};

export function HomeView() {
  const { t } = useLang();

  const footerNav = navLinks.filter((l) => l.href !== "/#contact");
  const pdfHref = t("/resume-zh.pdf", "/resume-en.pdf");
  // 統計列:全部由真實資料計算,不寫死;作品數只算已完成的代表作 + notable,
  // 不把課程作業、小工具與開發中專案灌進總數。
  const live = liveProjects();
  const liveDemos = live.length;
  const tiers = projectsByTier();
  const mainWorks = [...tiers.featured, ...tiers.notable].filter(
    (p) => !isWip(p.slug),
  ).length;
  const liveNamesZh = live.map((p) => p.titleZh).join("、");
  const liveNamesEn = live.map((p) => p.titleEn).join(", ");
  const languagesCount =
    skillGroups.find((g) => g.icon === "languages")?.items.length ?? 0;
  const stats = [
    {
      value: String(liveDemos),
      labelZh: "上線網站",
      labelEn: "live sites",
    },
    {
      value: String(mainWorks),
      labelZh: "主要作品",
      labelEn: "major projects",
    },
    {
      value: String(languagesCount),
      labelZh: "程式語言",
      labelEn: "languages",
    },
  ];

  // 歷程時間軸:退伍後的獨立開發(期間取自 projects.json)+ 兵役 + 學歷(真實日期)。
  const journey = [
    {
      period: t("2026 – 現在", "2026 – now"),
      titleZh: "獨立開發 · 開放工作機會",
      titleEn: "Independent builder · open to opportunities",
      descZh: `從零打造並上線 ${liveDemos} 個網站（${liveNamesZh}），目前開發回合制收集 RPG《輪迴盟約 Cyclepact》（Unity 6），主線已可玩到結局。`,
      descEn: `Built and shipped ${liveDemos} live sites (${liveNamesEn}); currently building Cyclepact, a turn-based collection RPG in Unity 6 whose main story is now playable to the end.`,
      now: true,
    },
    {
      period: t(serviceNote.periodZh, serviceNote.periodEn),
      titleZh: serviceNote.titleZh,
      titleEn: serviceNote.titleEn,
      descZh: serviceNote.descZh,
      descEn: serviceNote.descEn,
      now: false,
    },
    ...eduItems.map((e) => ({
      period: e.period,
      titleZh: e.schoolZh,
      titleEn: e.schoolEn,
      descZh: e.degreeZh,
      descEn: e.degreeEn,
      now: false,
    })),
  ];

  return (
    <>
      <a href="#main" className="skip-link">
        {t("跳至主要內容", "Skip to content")}
      </a>

      <Nav links={navLinks} brandName={profile.brand} pdfHref={pdfHref} />

      <main id="main">
        {/* HERO */}
        <Hero
          name={`${profile.nameZh} Terry`}
          role={
            <>
              <span className="text-brand">{t("全端", "Full-stack")}</span>
              <span className="text-text-subtle font-medium"> / </span>
              <span className="text-accent">
                {t("AI-ML 部署", "AI-ML deployment")}
              </span>
              <span className="text-text-subtle font-medium"> / </span>
              <span className="text-infra">DevOps</span>
              <span className="text-text"> {t("工程師", "engineer")}</span>
            </>
          }
          ledeZh="CS 碩士，擁有把 AI 系統實際建構並部署到生產環境的實務經驗。從推論最佳化、容器化到 CI/CD 與雲端部署一條龍。喜歡能跑、可維護、有架構的東西。"
          ledeEn="A CS Master's graduate with hands-on experience building and deploying AI systems in production — from inference optimization and containerization to CI/CD and cloud deployment. I like things that run, that are maintainable, and that have real architecture."
          statusZh="開放工作機會"
          statusEn="Open to opportunities"
          githubUrl={profile.github}
          linkedinUrl={profile.linkedin}
          email={profile.email}
          locationZh={`${profile.locationZh} / 遠端`}
          locationEn={`${profile.locationEn} / Remote`}
          eduZh="資訊工程 碩士"
          eduEn="M.S. in CSIE"
          pdfHref={pdfHref}
          diagramHosts={liveHosts()}
        />

        {/* 統計列:真實數字(專案數 / live demo 數 / 語言數皆由資料計算) */}
        <div className="container">
          {/* 手機也維持三欄:數字一眼掃完,不佔掉三列高度 */}
          <dl className="border-y border-border grid grid-cols-3 divide-x divide-[var(--color-border)]">
            {stats.map((s) => (
              <div
                key={s.labelEn}
                className="flex flex-col sm:flex-row sm:items-baseline gap-x-3 px-3 sm:px-5 first:pl-0 py-4"
              >
                <dt className="order-2 text-xs sm:text-sm text-text-muted">
                  {t(s.labelZh, s.labelEn)}
                </dt>
                <dd className="order-1 text-2xl font-bold leading-none tabular-nums">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 先給可當場驗證的上線作品(HR 30 秒內就能點開),研究代表作接在後面。 */}
        {liveDemos > 0 && (
          <Section
            id="projects"
            title={t("線上作品", "Live products")}
            intro={t(
              "都已上線，點開就能直接操作。",
              "Deployed and ready to use: open any of them right now.",
            )}
          >
            <ProjectsSection group="live" />
          </Section>
        )}

        <Section
          id="featured"
          title={t("研究代表作", "Research highlights")}
          intro={t(
            "從模型部署到智慧導航，看看我如何整合系統、處理工程取捨。",
            "From model deployment to smart navigation: systems integration and engineering trade-offs in practice.",
          )}
        >
          <ProjectsSection group="featured" />
          <a
            href="#more-projects"
            className="link-underline inline-flex items-center min-h-[44px] mt-4 text-sm font-medium text-brand"
          >
            {t("瀏覽其他作品 ↓", "Explore more projects ↓")}
          </a>
        </Section>

        <Section
          id="design"
          title={t("設計與互動", "Design & interaction")}
          intro={t(
            "介面為什麼長這樣，以及可以直接操作的元件。",
            "Why the interfaces look the way they do, plus components you can try.",
          )}
        >
          <DesignSection />
        </Section>

        {/* ABOUT:左=關於我+歷程,右=本站即證據 */}
        <Section
          id="about"
          title={t("關於我", "About")}
          intro={t(
            "把模型從筆記本帶到生產環境，並讓整條鏈路自動化、可維運。",
            "Taking models from notebooks to production — and making the whole pipeline automated and operable.",
          )}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-start">
            <div className="text-text-muted leading-[1.8] flex flex-col gap-4 max-w-measure">
              <p>
                {t(
                  "我是周暐倫（Terry），國立中央大學資工碩士。專長橫跨三條主線：全端應用開發、把機器學習模型送上線（推論最佳化、Triton 服務、效能監控），以及讓一切自動化部署且可維運的 DevOps。",
                  "I'm Terry (Wei-Lun) Chou, a CS Master's graduate from National Central University. My work spans three tracks: full-stack application development, shipping ML models to production (inference optimization, Triton serving, performance monitoring), and the DevOps that makes everything deploy automatically and stay operable.",
                )}
              </p>
              <p>
                {t(
                  "我喜歡有清楚架構、能長期維護的系統，並把無障礙與工程細節視為品質的一部分。",
                  "I gravitate toward systems with clear architecture that last, and I treat accessibility and engineering details as part of quality.",
                )}
              </p>
              <h3 className="text-lg text-text mt-3">
                {t("這個網站怎麼跑起來的", "How this site runs")}
              </h3>
              <p>
                {t(
                  `網站自架在 Oracle Cloud ARM 主機上，經 Cloudflare Tunnel 對外，主機不開任何入站埠；推送到 GitHub 後，CI/CD 依路徑分流自動建置與部署。上面 ${liveDemos} 個線上作品也跑在同一套架構上。`,
                  `This site is self-hosted on an Oracle Cloud ARM machine and published through a Cloudflare Tunnel with no inbound ports open; pushing to GitHub triggers path-filtered CI/CD that builds and deploys it. The ${liveDemos} live products above run on the same setup.`,
                )}
              </p>
            </div>

            <div className="card-surface border border-border rounded-lg shadow-sm p-6">
              <h3 className="text-lg mb-4">{t("歷程", "Journey")}</h3>
              <ol className="relative border-l border-border-strong ml-[5px] flex flex-col gap-5">
                {journey.map((item) => (
                  <li key={item.period} className="pl-5 relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5.5px] top-[6px] w-[10px] h-[10px] rounded-full ${
                        item.now
                          ? "bg-success shadow-[0_0_0_3px_var(--color-success-dim)]"
                          : "bg-brand"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-bold">
                        {t(item.titleZh, item.titleEn)}
                      </span>
                      <span className="font-mono text-xs text-text-subtle">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-text-muted mt-1">
                      {t(item.descZh, item.descEn)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        {/* SKILLS */}
        <Section
          id="skills"
          title={t("技術棧", "Tech stack")}
          intro={t(
            "三條主線：全端應用、把 ML 模型送上線、以及讓一切自動化部署且可維運。",
            "Three tracks: full-stack apps, shipping ML to production, and automating deployment and operations.",
          )}
        >
          <dl className="border-t border-border">
            {skillGroups.map((group) => {
              const Icon = skillIcon[group.icon];
              return (
                <div
                  key={group.titleEn}
                  className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-x-6 gap-y-2 py-4 border-b border-border"
                >
                  <dt className="flex items-center gap-3 font-bold">
                    <Icon
                      className={`h-5 w-5 shrink-0 ${skillIconClass[group.category]}`}
                      aria-hidden="true"
                    />
                    {t(group.titleZh, group.titleEn)}
                  </dt>
                  <dd className="flex flex-wrap gap-x-5 gap-y-1 text-text-muted">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Section>

        <Section
          id="more-projects"
          title={t("其他作品", "More projects")}
          intro={t(
            "開發中的遊戲、維運工具與小品，課程專案收在最下方。",
            "A game in development, operations tools and small projects, with coursework at the bottom.",
          )}
        >
          <ProjectsSection group="more" />
        </Section>
      </main>

      <Footer
        brandName={profile.brand}
        navLinks={footerNav}
        contactLinks={contactLinks}
        downloadLinks={downloadLinks}
        year={Number(process.env.NEXT_PUBLIC_BUILD_YEAR)}
      />
    </>
  );
}
