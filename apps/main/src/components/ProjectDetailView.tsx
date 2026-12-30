"use client";

import { ProjectDetail, useLang, type ProjectDetailNav } from "@resume/ui";
import {
  DESIGN_CASES,
  getProject,
  hasDetailPage,
  homeOrder,
  isWip,
} from "@/lib/projects";
import { SiteShell } from "./SiteShell";

export function ProjectDetailView({ slug }: { slug: string }) {
  const { t } = useLang();
  const project = getProject(slug);
  if (!project) return null;

  // 上一個/下一個依首頁呈現順序,只在有詳情頁的專案間移動。
  const detailList = homeOrder().filter(hasDetailPage);
  const idx = detailList.findIndex((p) => p.slug === slug);
  const prevP = idx > 0 ? detailList[idx - 1] : undefined;
  const nextP =
    idx >= 0 && idx < detailList.length - 1 ? detailList[idx + 1] : undefined;

  const toNav = (p: typeof project): ProjectDetailNav => ({
    slug: p.slug,
    titleZh: p.titleZh,
    titleEn: p.titleEn,
  });

  const status = isWip(slug)
    ? {
        status: "wip" as const,
        label: t("進行中", "WIP"),
        ariaLabel: t("狀態：開發中", "Status: work in progress"),
      }
    : project.liveUrl
      ? {
          status: "live" as const,
          label: t("已上線", "Live"),
          ariaLabel: t("狀態：可線上使用", "Status: live"),
        }
      : undefined;

  return (
    <SiteShell>
        <ProjectDetail
          title={t(project.titleZh, project.titleEn)}
          oneLiner={t(project.oneLinerZh, project.oneLinerEn)}
          description={t(project.descZh, project.descEn)}
          highlights={project.highlights.map((h) => t(h.zh, h.en))}
          techStack={project.techStack}
          challenges={t(project.challengesZh, project.challengesEn)}
          githubUrl={project.githubUrl}
          liveUrl={project.liveUrl}
          cover={project.cover}
          kind={
            project.kindZh
              ? t(project.kindZh, project.kindEn ?? project.kindZh)
              : undefined
          }
          period={
            project.periodZh
              ? t(project.periodZh, project.periodEn ?? project.periodZh)
              : undefined
          }
          repoName={project.repoName}
          status={status}
          designHref={DESIGN_CASES[slug]}
          prev={prevP ? toNav(prevP) : undefined}
          next={nextP ? toNav(nextP) : undefined}
        />
    </SiteShell>
  );
}
