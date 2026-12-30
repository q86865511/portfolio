"use client";

import { useLang } from "@resume/ui";
import { useState } from "react";
import css from "../design/ink-ledger.module.css";
import { SealStamp, type DocState } from "../design/SealStamp";

const ORDER: DocState[] = ["draft", "pending", "approved", "posted"];

/** 傳票從草稿到過帳:只有核准那一刻會蓋章。 */
export function StampDemo() {
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [moved, setMoved] = useState(false);
  const state = ORDER[step] as DocState;
  const labels: Record<DocState, string> = {
    draft: t("草稿", "Draft"),
    pending: t("待審", "Pending"),
    approved: t("已核准", "Approved"),
    posted: t("已過帳", "Posted"),
  };
  const next = [
    t("送審", "Submit"),
    t("核准", "Approve"),
    t("過帳", "Post"),
    t("重新開始", "Start over"),
  ][step];

  return (
    <div className={`${css.scope} rounded-lg border border-[var(--paper-line)] bg-[var(--paper)] p-4 sm:p-6 text-[var(--paper-text)]`}>
      <div className="rounded-md border border-[var(--paper-line)] bg-[var(--paper-card)] p-5">
        <div className="flex items-center justify-between gap-4 min-h-[92px]">
          <div>
            <p className={`${css.serif} text-lg`}>
              {t("轉帳傳票", "Journal voucher")}
            </p>
            <p className="font-mono text-xs text-[var(--paper-muted)] mt-1">
              JE-000128
            </p>
          </div>
          <div className="flex h-[92px] items-center" role="status">
            <SealStamp
              key={state}
              state={state}
              label={labels[state]}
              size={state === "approved" ? 22 : 15}
              drop={moved}
            />
          </div>
        </div>
        <dl className="mt-3 border-t border-[var(--paper-line)] text-sm">
          {[
            [t("應收帳款", "Accounts receivable"), "1,050.00"],
            [t("銷貨收入", "Sales revenue"), "1,000.00"],
            [t("銷項稅額", "Output VAT"), "50.00"],
          ].map(([name, value]) => (
            <div
              key={name}
              className="flex justify-between gap-4 border-b border-[var(--paper-line)] py-2"
            >
              <dt>{name}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        type="button"
        className={`${css.button} ${step === 3 ? css.plain : css.primary} mt-4 w-full sm:w-auto`}
        onClick={() => {
          setMoved(true);
          setStep((s) => (s + 1) % ORDER.length);
        }}
      >
        {next}
      </button>
    </div>
  );
}
