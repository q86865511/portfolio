"use client";

import css from "./ink-ledger.module.css";

export type DocState = "draft" | "pending" | "approved" | "posted";

const CJK = /^[\u3400-\u9fff]+$/;

/**
 * 朱印狀態章(重現 ERPSystem 的 SealBadge)。
 * 三個字以內的中文用圓章,放不下的標籤(如 Approved)改用同款矩形章。
 */
export function SealStamp({
  state,
  label,
  size = 14,
  drop = false,
}: {
  state: DocState;
  label: string;
  /** 章內字級(px),其餘尺寸依此等比。 */
  size?: number;
  drop?: boolean;
}) {
  const circle = label.length <= 3 && CJK.test(label);
  const shape = {
    draft: css.draft,
    pending: css.pending,
    approved: circle ? css.stamp : css.stampRect,
    posted: css.inkStamp,
  }[state];
  return (
    <span
      data-state={state}
      className={`${shape} ${drop && state === "approved" ? css.drop : ""}`}
      style={{ fontSize: size }}
    >
      {label}
    </span>
  );
}
