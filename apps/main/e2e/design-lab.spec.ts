import { expect, test } from "@playwright/test";

const PAGES = ["/design/ink-ledger/", "/design/soulshard-art/", "/lab/"];

test("首頁設計區塊連到三個頁面，詳情頁也有設計案例入口", async ({ page }) => {
  await page.goto("/");
  for (const href of PAGES) {
    await expect(page.locator(`#design a[href="${href}"]`)).toHaveCount(1);
  }
  await page.goto("/projects/erp-system/");
  await page.getByRole("link", { name: "看設計案例" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "墨青帳房" }),
  ).toBeVisible();
});

for (const path of PAGES) {
  test(`${path} 在手機與桌機、中英文皆無水平溢出`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const lang of ["zh", "en"]) {
        await page.goto(`${path}?lang=${lang}`);
        await expect(page.locator("html")).toHaveAttribute(
          "lang",
          lang === "zh" ? "zh-Hant" : "en",
        );
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, `${width}px ${lang}`).toBeLessThanOrEqual(1);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("借貸表單會說明差額，平衡後才能過帳", async ({ page }) => {
  await page.goto("/lab/");
  const form = page.locator("#ledger form");
  const post = form.getByRole("button", { name: "過帳" });
  await expect(form.getByRole("status")).toHaveText("貸方還差 50.00。");
  await expect(post).toBeDisabled();
  await form.getByRole("textbox", { name: "銷項稅額 貸方" }).fill("abc");
  await expect(form.getByRole("status")).toContainText("只能填數字");
  await form.getByRole("textbox", { name: "銷項稅額 貸方" }).fill("50");
  await expect(form.getByRole("status")).toHaveText("借貸平衡，可以過帳。");
  await post.click();
  await expect(form.getByRole("status")).toContainText("已過帳");
});

test("朱印、光束與架構路徑可操作", async ({ page }) => {
  await page.goto("/lab/");
  const stamp = page.locator("#stamp");
  await expect(stamp.locator('[data-state="pending"]')).toBeVisible();
  await stamp.getByRole("button", { name: "核准" }).click();
  await expect(stamp.locator('[data-state="approved"]')).toHaveText("已核准");

  const beams = page.locator("#beams");
  await beams.getByLabel("加上形狀差異").check();
  await expect(beams.getByRole("status")).toContainText("橫檔");

  const route = page.locator("#route");
  await route.getByRole("button", { name: "一次更新" }).click();
  await route.getByRole("button", { name: /健康檢查/ }).click();
  await expect(route.getByText("為什麼：")).toBeVisible();
  await expect(route.getByText(/檔案少一半/)).toBeVisible();
});

test("對照圖可用鍵盤移動", async ({ page }) => {
  await page.goto("/design/soulshard-art/");
  const slider = page.getByRole("slider", { name: "拖曳比較圖示改版前後" });
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("51");
});

test("捲動講解會跟著文字切換鏡頭", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/design/ink-ledger/");
  const camera = page.locator('img[src="/design/erp-leave.webp"]').locator("..");
  await expect(camera).toHaveAttribute("style", /scale\(1\)/);
  await page
    .getByRole("heading", { name: "還沒核准，就沒有章" })
    .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(camera).toHaveAttribute("style", /scale\(2\.2\)/);
});

test("點卡片時封面掛上與詳情頁相同的轉場名稱", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#live-projects article").first();
  await card.evaluate((el) => {
    el.addEventListener("click", (e) => e.preventDefault());
  });
  await card.getByRole("link", { name: "看詳情" }).click();
  await expect(card.locator("[data-cover]")).toHaveCSS(
    "view-transition-name",
    "project-cover",
  );
});
