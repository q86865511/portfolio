"use client";

import { useLang } from "@resume/ui";
import { useState } from "react";

interface Stop {
  name: string;
  what: string;
  why: string;
}

/** 本站部署架構的可點版本;內容對應 infra/ 與 deploy-main.yml 的實際設定。 */
export function RequestPath() {
  const { t } = useLang();
  const [route, setRoute] = useState<"visit" | "deploy">("visit");
  const [index, setIndex] = useState(0);

  const routes: Record<"visit" | "deploy", Stop[]> = {
    visit: [
      {
        name: t("訪客", "Visitor"),
        what: t("輸入 terrychou.com 或任一子網域。", "Opens terrychou.com or any subdomain."),
        why: t("所有網站共用同一個入口，網址是唯一差別。", "Every site shares one entry point; only the hostname differs."),
      },
      {
        name: t("Cloudflare 邊緣", "Cloudflare edge"),
        what: t("處理 HTTPS 憑證，靜態檔直接從快取回應。", "Terminates HTTPS and serves static files from cache."),
        why: t("主機不必自己管憑證，也少接很多流量。", "The server manages no certificates and handles far less traffic."),
      },
      {
        name: "Tunnel",
        what: t("主機主動連到 Cloudflare，請求沿這條連線進來。", "The server dials out to Cloudflare, and requests arrive over that connection."),
        why: t("主機不用開任何入站埠，外面掃不到服務。", "No inbound ports are open, so there is nothing to scan."),
      },
      {
        name: "Caddy",
        what: t("依網域分流，並把 /api 轉給對應的後端。", "Routes by hostname and proxies /api to the right backend."),
        why: t("一台機器放多個網站，新增一站只要多一段設定。", "One machine hosts many sites; adding one takes one more config block."),
      },
    ],
    deploy: [
      {
        name: t("推送", "Push"),
        what: t("推到 GitHub，依更動的路徑決定跑哪條流程。", "A push to GitHub picks a pipeline by the paths changed."),
        why: t("改一個網站，不會重建其他網站。", "Changing one site never rebuilds the others."),
      },
      {
        name: t("雲端建置", "Cloud build"),
        what: t("GitHub 的機器負責建置網站與產生 PDF 履歷。", "GitHub's machines build the site and generate the résumé PDFs."),
        why: t("吃資源的工作不佔用正在服務的主機。", "Heavy work stays off the machine serving visitors."),
      },
      {
        name: t("主機部署", "Deploy"),
        what: t("主機上的 runner 下載成品並同步到網站目錄。", "A runner on the server downloads the build and syncs it into place."),
        why: t("runner 也是主動連出去，同樣不必開入站埠。", "The runner also connects outward, so ports stay closed."),
      },
      {
        name: t("健康檢查", "Health check"),
        what: t("確認首頁、程式檔與 404 頁都真的拿得到。", "Confirms the home page, script files and 404 page are really reachable."),
        why: t("只檢查服務活著，抓不到「檔案少一半」的白畫面。", "A liveness check alone misses a half-synced site that loads blank."),
      },
      {
        name: t("清除快取", "Purge cache"),
        what: t("清掉 Cloudflare 上的舊檔。", "Clears old files from Cloudflare."),
        why: t("訪客馬上看到新版，不用手動處理。", "Visitors see the new version right away."),
      },
    ],
  };
  const stops = routes[route];
  const stop = stops[index] ?? (stops[0] as Stop);

  return (
    <div className="card-surface rounded-lg border border-border p-4 sm:p-6">
      <div className="mb-5 inline-flex rounded-md border border-border-strong p-1" role="group" aria-label={t("選擇路徑", "Choose a route")}>
        {(
          [
            ["visit", t("一次瀏覽", "A visit")],
            ["deploy", t("一次更新", "A deploy")],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={route === id}
            onClick={() => {
              setRoute(id);
              setIndex(0);
            }}
            className="min-h-[44px] rounded-sm px-4 text-sm text-text-muted aria-pressed:bg-surface-2 aria-pressed:font-medium aria-pressed:text-text"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-[190px_1fr]">
        <ol className="relative">
          <span aria-hidden="true" className="absolute left-[15px] top-6 bottom-6 w-[2px] bg-[var(--color-border-strong)]" />
          {stops.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-current={i === index ? "step" : undefined}
                onClick={() => setIndex(i)}
                className="relative flex min-h-[48px] w-full items-center gap-3 rounded-md pr-2 text-left text-sm text-text-muted hover:text-text aria-[current=step]:font-bold aria-[current=step]:text-text"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums transition-colors duration-DEFAULT ${
                    i <= index
                      ? "border-infra bg-infra text-text-onbrand"
                      : "border-border-strong bg-surface"
                  }`}
                >
                  {i + 1}
                </span>
                {s.name}
              </button>
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="rounded-md bg-surface-2 p-5 min-h-[200px]">
          <p className="text-lg font-bold mb-3">{stop.name}</p>
          <p className="mb-4">{stop.what}</p>
          <p className="text-sm text-text-muted">
            <span className="font-medium text-text">{t("為什麼：", "Why: ")}</span>
            {stop.why}
          </p>
        </div>
      </div>
    </div>
  );
}
