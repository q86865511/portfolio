import type { Metadata } from "next";
/**
 * SEO 單一來源:站點正式網址與名稱。
 * layout / sitemap / robots / generateMetadata 全部引用此處,避免硬編散落各檔。
 */
export const SITE_URL = "https://terrychou.com";
export const SITE_NAME = "周暐倫 Terry Chou — 全端 / AI-ML / DevOps 工程師";

/** 將站內相對路徑組成絕對網址(供 OG url / sitemap 使用)。 */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** 設計案例與互動實驗室頁的 metadata(標題、描述、canonical、社群預覽)。 */
export function designMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const image = { url: "/og.png", width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "zh_TW",
      alternateLocale: ["en_US"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
