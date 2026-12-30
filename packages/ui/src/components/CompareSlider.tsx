"use client";

import { MoveHorizontal } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/cn";

export interface CompareSliderProps {
  beforeSrc: string;
  afterSrc: string;
  /** 兩張圖尺寸必須相同。 */
  width: number;
  height: number;
  beforeLabel: string;
  afterLabel: string;
  /** 整組對照圖的替代文字。 */
  alt: string;
  /** 滑桿的無障礙名稱。 */
  sliderLabel: string;
  /** 像素圖用最近鄰縮放。 */
  pixelated?: boolean;
  className?: string;
}

/**
 * 左右拖曳對照圖。真正的控制項是蓋滿畫面的原生 range,
 * 所以滑鼠、觸控、方向鍵與螢幕閱讀器都能操作;沒有 JS 時停在一半一半。
 */
export function CompareSlider({
  beforeSrc,
  afterSrc,
  width,
  height,
  beforeLabel,
  afterLabel,
  alt,
  sliderLabel,
  pixelated = false,
  className,
}: CompareSliderProps) {
  const [pos, setPos] = useState(50);
  const img = cn(
    "block w-full h-auto select-none",
    pixelated && "[image-rendering:pixelated]",
  );
  const tag =
    "absolute bottom-3 rounded-md bg-[rgba(11,18,32,0.82)] px-2 py-1 text-xs font-medium text-white pointer-events-none transition-opacity duration-DEFAULT";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-border shadow-sm focus-within:shadow-[var(--ring)]",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterSrc}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        draggable={false}
        className={img}
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeSrc}
          alt=""
          width={width}
          height={height}
          loading="lazy"
          draggable={false}
          className={img}
        />
      </div>
      <span className={cn(tag, "left-3", pos < 18 && "opacity-0")}>
        {beforeLabel}
      </span>
      <span className={cn(tag, "right-3", pos > 82 && "opacity-0")}>
        {afterLabel}
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-[2px] -ml-px bg-white shadow-[0_0_0_1px_rgba(11,18,32,0.35)] pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-6 w-6 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-[#0b1220] shadow-md">
          <MoveHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={sliderLabel}
        aria-valuetext={`${beforeLabel} ${pos}% / ${afterLabel} ${100 - pos}%`}
        className="absolute inset-0 m-0 h-full w-full cursor-ew-resize opacity-0 [touch-action:pan-y]"
      />
    </div>
  );
}
