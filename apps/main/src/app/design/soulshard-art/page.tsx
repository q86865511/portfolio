import type { Metadata } from "next";
import { SoulshardArtView } from "@/components/design/SoulshardArtView";
import { designMetadata } from "@/lib/seo";
import { Providers } from "@/app/providers";

export const metadata: Metadata = designMetadata({
  title: "魂晶獵手美術改版案例 / Soulshard Hunter Art Pass",
  description:
    "網頁動作遊戲的可讀性改版：圖示、角色尺度與色盲也分得出的預警光束，附改版前後對照。",
  path: "/design/soulshard-art/",
});

export default function Page() {
  return (
    <Providers>
      <SoulshardArtView />
    </Providers>
  );
}
