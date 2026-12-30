"use client";

import { useLang } from "@resume/ui";
import { useState } from "react";
import css from "../design/ink-ledger.module.css";

type Side = "debit" | "credit";
type Line = Record<Side, string>;

const START: Line[] = [
  { debit: "1050", credit: "" },
  { debit: "", credit: "1000" },
  { debit: "", credit: "" },
];

/** 金額字串 → 分(整數);格式不對回傳 null。用整數相加,避免浮點誤差。 */
function toCents(raw: string): number | null {
  const text = raw.replace(/,/g, "").trim();
  if (text === "") return 0;
  const m = /^(\d{1,10})(?:\.(\d{0,2}))?$/.exec(text);
  if (!m) return null;
  return Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0"));
}

const money = (cents: number) =>
  (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/** 借貸平衡表單:不平衡就不能過帳,並直接說差多少、差在哪一邊。 */
export function LedgerForm() {
  const { t } = useLang();
  const [lines, setLines] = useState<Line[]>(START);
  const [posted, setPosted] = useState(false);

  const accounts = [
    t("應收帳款", "Accounts receivable"),
    t("銷貨收入", "Sales revenue"),
    t("銷項稅額", "Output VAT"),
  ];
  const cents = lines.map((l) => ({
    debit: toCents(l.debit),
    credit: toCents(l.credit),
  }));
  const invalid = cents.some((l) => l.debit === null || l.credit === null);
  const total = (side: Side) =>
    cents.reduce((sum, l) => sum + (l[side] ?? 0), 0);
  const debit = total("debit");
  const credit = total("credit");
  const diff = debit - credit;
  const balanced = !invalid && diff === 0 && debit > 0;

  const message = posted
    ? t("已過帳（示範，沒有送出任何資料）。", "Posted (demo only, nothing was sent).")
    : invalid
      ? t("金額只能填數字，最多兩位小數。", "Amounts must be numbers with up to two decimals.")
      : balanced
        ? t("借貸平衡，可以過帳。", "Balanced. Ready to post.")
        : debit === 0 && credit === 0
          ? t("先填入金額。", "Enter an amount first.")
          : diff > 0
            ? t(`貸方還差 ${money(diff)}。`, `Credit is short by ${money(diff)}.`)
            : t(`借方還差 ${money(-diff)}。`, `Debit is short by ${money(-diff)}.`);

  const edit = (i: number, side: Side, value: string) => {
    setPosted(false);
    setLines((prev) =>
      prev.map((l, j) => (j === i ? { ...l, [side]: value } : l)),
    );
  };

  return (
    <form
      className={`${css.scope} rounded-lg border border-[var(--paper-line)] bg-[var(--paper)] p-4 sm:p-6 text-[var(--paper-text)]`}
      onSubmit={(e) => {
        e.preventDefault();
        if (balanced) setPosted(true);
      }}
    >
      <div className="rounded-md border border-[var(--paper-line)] bg-[var(--paper-card)] overflow-hidden">
        <table className="w-full table-fixed text-sm">
          <thead className="bg-[var(--paper-2)] text-[var(--ink-strong)]">
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-medium w-[36%]">
                {t("科目", "Account")}
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                {t("借方", "Debit")}
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                {t("貸方", "Credit")}
              </th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="border-t border-[var(--paper-line)]">
                <th scope="row" className="px-3 text-left font-normal break-words">
                  {accounts[i]}
                </th>
                {(["debit", "credit"] as const).map((side) => (
                  <td key={side} className="p-1 sm:p-2">
                    <input
                      inputMode="decimal"
                      autoComplete="off"
                      value={line[side]}
                      placeholder="0"
                      aria-invalid={cents[i]?.[side] === null}
                      aria-label={`${accounts[i]} ${side === "debit" ? t("借方", "debit") : t("貸方", "credit")}`}
                      onChange={(e) => edit(i, side, e.target.value)}
                      className="w-full min-h-[44px] rounded-md border border-[var(--paper-line)] bg-[var(--paper-card)] px-2 text-right text-base tabular-nums text-[var(--paper-text)] placeholder:text-[var(--paper-muted)] aria-[invalid=true]:border-[var(--seal)]"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot className={`${css.serif} border-t border-[var(--paper-line)]`}>
            <tr>
              <th scope="row" className="px-3 py-3 text-left">
                {t("合計", "Total")}
              </th>
              <td className="px-3 py-3 text-right tabular-nums">{money(debit)}</td>
              <td className="px-3 py-3 text-right tabular-nums">{money(credit)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <p role="status" className="text-sm font-medium">
          {message}
        </p>
        <button
          type="submit"
          disabled={!balanced || posted}
          className={`${css.button} ${css.primary} shrink-0`}
        >
          {t("過帳", "Post entry")}
        </button>
      </div>
    </form>
  );
}
