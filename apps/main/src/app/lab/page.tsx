import type { Metadata } from "next";
import { LabView } from "@/components/lab/LabView";
import { fontSerifTC } from "@/lib/fonts";
import { designMetadata } from "@/lib/seo";
import { Providers } from "@/app/providers";

export const metadata: Metadata = designMetadata({
  title: "互動實驗室 / Interaction Lab",
  description:
    "五個從作品抽出來、可以直接操作的小介面，每個解決一個具體問題。",
  path: "/lab/",
});

export default function Page() {
  return (
    <Providers>
      <div className={fontSerifTC.variable}>
        <LabView />
      </div>
    </Providers>
  );
}
