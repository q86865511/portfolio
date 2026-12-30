"use client";

import { Button, CompareSlider, useLang } from "@resume/ui";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "../SiteShell";
import { BeamLab } from "../lab/BeamLab";
import { CaseCrumb, CaseText } from "./CaseParts";

/** 案例:魂晶獵手的可讀性改版。數字依據該 repo 的 ROUND28/29 紀錄與回歸報告。 */
export function SoulshardArtView() {
  const { t } = useLang();
  const labels = {
    beforeLabel: t("改版前", "Before"),
    afterLabel: t("改版後", "After"),
  };

  return (
    <SiteShell>
      <article>
        <header className="container pt-5 pb-7">
          <CaseCrumb current={t("魂晶獵手美術改版", "Soulshard Hunter art pass")} />
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-8">
            <h1 className="leading-[1.15]" style={{ fontSize: "clamp(34px,5.6vw,60px)" }}>
              {t("六十隻怪圍上來時，還看得懂嗎？", "Sixty enemies on screen. Can you still read it?")}
            </h1>
            <p className="text-lg text-text-muted">
              {t(
                "《魂晶獵手》是網頁動作遊戲。這次美術改版不求更華麗，只求一眼分得出：這是什麼、會不會傷到我。",
                "Soulshard Hunter is a browser action game. This art pass aimed for legibility, not spectacle: what is that, and will it hurt me?",
              )}
            </p>
          </div>
        </header>

        <section className="container pb-9">
          <CompareSlider
            {...labels}
            beforeSrc="/design/soulshard-icons-before.webp"
            afterSrc="/design/soulshard-icons-after.webp"
            width={1488}
            height={486}
            pixelated
            alt={t("二十四個能力圖示的改版前後對照", "Twenty-four ability icons before and after the redesign")}
            sliderLabel={t("拖曳比較圖示改版前後", "Drag to compare icons before and after")}
          />
          <div className="mt-7 grid gap-6 lg:grid-cols-2 lg:gap-9">
            <CaseText title={t("圖示：先想清楚是什麼東西", "Icons: decide what the object is first")}>
              <p>
                {t(
                  "舊圖示都是方塊加一個抽象符號，縮小後只剩顏色能分辨。改版後，每個圖示都是具體的東西：法杖、磚牆、燈籠、獎盃。",
                  "The old icons were squares with an abstract mark; at small sizes only colour told them apart. Now each one is a concrete object: a wand, a brick wall, a lantern, a trophy.",
                )}
              </p>
            </CaseText>
            <div className="self-end border-t border-border-strong pt-4">
              <h3 className="mb-2 text-lg">{t("第一次做錯了", "The first attempt was wrong")}</h3>
              <p className="text-text-muted">
                {t(
                  "我原本規定「同類圖示用同一種外框」，結果連裡面的東西也畫成同一個輪廓，比改之前更難認。那一批整批退回。之後先列出每個圖示要畫什麼、確認沒有重複，才開始畫。",
                  "My rule was “one frame per category”, and the objects inside ended up sharing one outline too, making them harder to read than before. I rejected the whole batch. From then on, every icon was listed and checked for duplicates before drawing began.",
                )}
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-surface-2 py-9">
          <div className="container grid items-center gap-7 lg:grid-cols-[1fr_1.35fr] lg:gap-8">
            <CaseText title={t("角色與敵人：把格子用滿", "Characters and enemies: use the space")}>
              <p>
                {t(
                  "最小的敵人只佔格子的四成，在畫面上看起來比實際威脅小。我訂了尺度標準：每個角色和敵人至少填滿 55%。",
                  "The smallest enemy filled only about 40% of its tile and looked less dangerous than it was. I set a scale rule: every character and enemy fills at least 55%.",
                )}
              </p>
              <p className="text-text-muted">
                {t(
                  "只改圖，不動血量、速度和碰撞範圍。圖中挑的是改動最大的十個；多數角色只微調明暗，還有五個完全沒動。",
                  "Only the art changed; health, speed and hit areas did not. Shown here are ten of the biggest changes. Most characters got minor shading edits, and five were left alone.",
                )}
              </p>
            </CaseText>
            <CompareSlider
              {...labels}
              beforeSrc="/design/soulshard-sprites-before.webp"
              afterSrc="/design/soulshard-sprites-after.webp"
              width={930}
              height={324}
              pixelated
              alt={t("五名角色與五隻敵人的改版前後對照", "Five characters and five enemies before and after")}
              sliderLabel={t("拖曳比較角色與敵人改版前後", "Drag to compare sprites before and after")}
            />
          </div>
        </section>

        <section className="container py-9 grid items-start gap-7 lg:grid-cols-[1.2fr_1fr] lg:gap-9">
          <BeamLab />
          <CaseText title={t("預警光束：不能只靠顏色", "Warning beams: colour is not enough")}>
            <p>
              {t(
                "首領用紅橙、場地事件用琥珀，看起來分得很清楚。模擬紅綠色盲之後，兩條幾乎變成同一種黃。",
                "Boss beams were red-orange and arena beams amber, which looked clear enough. Under simulated red-green colour blindness they turned almost the same yellow.",
              )}
            </p>
            <p>
              {t(
                "顏色沒有換，改成多給一條線索：首領加橫檔，場地事件改虛線配空心箭頭，玩家維持細線。自己切換看看，差別很直接。",
                "The colours stayed. Each source gained a second cue instead: rungs for the boss, dashes and a hollow arrow for the arena, a thin line for the player. Toggle it and see.",
              )}
            </p>
            <p className="text-sm text-text-muted">
              {t("此處依遊戲原始碼的參數重畫，並非遊戲截圖。", "Redrawn here from the parameters in the game's source, not a screenshot.")}
            </p>
          </CaseText>
        </section>

        <section className="container pb-9">
          <div className="border-t border-border-strong pt-7">
            <CaseText title={t("怎麼確認真的有變好", "Checking that it worked")}>
              <p>
                {t(
                  "在十種場景各放 61 隻敵人截圖，確認玩家仍找得到自己；再把場景縮成 320×180 的灰階圖，十張都還認得出是哪裡。",
                  "I staged 61 enemies in each of ten environments and checked that the player could still be found, then shrank the scenes to 320×180 greyscale. All ten remained recognisable.",
                )}
              </p>
              <p className="text-text-muted">
                {t(
                  "還沒做到的是找真人測試。目前的結論來自截圖和量測，不是玩家回饋。",
                  "What is still missing is testing with real players. These conclusions rest on screenshots and measurements, not feedback.",
                )}
              </p>
            </CaseText>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as="a" href="https://soulshard.terrychou.com" target="_blank" rel="noopener noreferrer">
                {t("玩玩看", "Play it")}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button as="a" variant="secondary" href="/projects/soulshard-hunter/">
                {t("看工程內容", "See the engineering")}
              </Button>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
