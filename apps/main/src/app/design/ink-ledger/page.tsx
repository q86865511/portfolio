import type { Metadata } from "next";
import { InkLedgerView } from "@/components/design/InkLedgerView";
import { fontSerifTC } from "@/lib/fonts";
import { designMetadata } from "@/lib/seo";
import { Providers } from "@/app/providers";

export const metadata: Metadata = designMetadata({
  title: "墨青帳房：ERP 設計系統案例 / Ink Ledger",
  description:
    "把台灣的帳簿與印鑑做成一套 ERP 介面：用色比例、朱印狀態、深色模式，以及規則碰到現實時的取捨。",
  path: "/design/ink-ledger/",
});

export default function Page() {
  return (
    <Providers>
      <div className={fontSerifTC.variable}>
        <InkLedgerView />
      </div>
    </Providers>
  );
}
