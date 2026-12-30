import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("詳情頁的導覽、頁尾與品牌連結能回到首頁區塊", async ({ page }) => {
  const targets = [
    ["專案", "projects"],
    ["關於", "about"],
    ["技能", "skills"],
    ["聯絡", "contact"],
  ] as const;
  for (const [label, id] of targets) {
    await page.goto("/projects/ai-deployment-pipeline/");
    await page
      .getByRole("navigation", { name: "主導覽", exact: true })
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  await page.goto("/projects/ai-deployment-pipeline/");
  const footer = page.getByRole("navigation", {
    name: "頁尾導覽",
    exact: true,
  });
  for (const [label, id] of targets.slice(0, 3)) {
    await expect(
      footer.getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", `/#${id}`);
  }
  await page.getByRole("link", { name: "周暐倫 · Terry", exact: true }).click();
  await expect(page).toHaveURL(/\/#main$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "周暐倫 Terry",
  );
});

test("詳情頁依語言提供履歷下載及易讀專案名稱", async ({ page }) => {
  await page.goto("/projects/smart-pedestrian-navigation/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "智慧導航系統",
  );
  await expect(
    page.getByRole("link", { name: "下載履歷", exact: true }),
  ).toHaveAttribute("href", "/resume-zh.pdf");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Smart Navigation System",
  );
  await expect(
    page.getByRole("link", { name: "Download résumé", exact: true }),
  ).toHaveAttribute("href", "/resume-en.pdf");
  await expect(page).not.toHaveTitle(/Traffic.Light/);
});

test("手機詳情頁可下載履歷並透過選單回到首頁", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/projects/erp-system/");
  await expect(
    page.getByRole("link", { name: "下載 PDF 履歷", exact: true }),
  ).toHaveAttribute("href", "/resume-zh.pdf");
  await page.getByRole("button", { name: "開啟選單", exact: true }).click();
  await page
    .getByRole("navigation", { name: "行動版導覽", exact: true })
    .getByRole("link", { name: "技能", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#skills$/);
  await expect(page.locator("#skills")).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "開啟選單", exact: true }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("首頁先展示線上作品再接研究代表作，其他作品不重複列出上線專案", async ({ page }) => {
  await page.goto("/");
  const sectionIds = await page
    .locator("main > section[id]")
    .evaluateAll((sections) => sections.map((section) => section.id));
  expect(sectionIds).toEqual([
    "projects",
    "featured",
    "design",
    "about",
    "skills",
    "more-projects",
  ]);
  await expect(page.locator("#projects article")).toHaveCount(4);
  await expect(page.locator("#featured article")).toHaveCount(2);
  await expect(page.locator("#projects img")).toHaveCount(4);
  // 卡片標題一律先到站內詳情頁,線上版由按鈕直連。
  await expect(
    page.locator("#projects").getByRole("link", { name: /魂晶獵手/ }),
  ).toHaveAttribute("href", "/projects/soulshard-hunter/");
  // 上線專案只出現在第一區,其他作品不再重複。
  await expect(
    page
      .locator("#more-projects")
      .getByRole("heading", { name: "製造業 ERP 系統", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByText("上線網站", { exact: true }).first(),
  ).toBeAttached();
  await expect(page.getByText("展示專案", { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "瀏覽其他作品 ↓", exact: true }).click();
  await expect(page.locator("#more-projects")).toBeInViewport();
});

test("作品卡片呈現易讀標題、代表技術與精簡摘要", async ({ page }) => {
  await page.goto("/");
  const featured = page.locator("#featured article").filter({
    has: page.getByRole("heading", {
      name: "AI 模型部署與監控平台",
      exact: true,
    }),
  });
  await expect(featured).toHaveCount(1);
  await expect(featured.getByText("TensorRT", { exact: true })).toBeVisible();
  await expect(featured.getByText("Triton", { exact: true })).toBeVisible();
  // repo 名只在詳情頁顯示,首頁卡片不放(對 HR 是雜訊)。
  await expect(
    featured.getByText("AI-Deployment-Pipeline", { exact: true }),
  ).toHaveCount(0);
  await expect(featured.getByText(/自動化模型轉換、效能評測/)).toBeVisible();
  await expect(
    page
      .locator("#featured")
      .getByRole("heading", { name: "智慧導航系統", exact: true }),
  ).toBeVisible();
  const privateProject = page.locator("#more-projects article").filter({
    has: page.getByRole("heading", { name: "輪迴盟約 Cyclepact", exact: true }),
  });
  await expect(
    privateProject.getByRole("link", { name: "GitHub", exact: true }),
  ).toHaveCount(0);
  await expect(
    privateProject.getByText("進行中", { exact: true }),
  ).toBeAttached();
  const detail = await page.request.get("/projects/ai-deployment-pipeline/");
  expect(detail.ok()).toBeTruthy();
  expect(await detail.text()).toContain("自動化管線會針對多種批次大小");
});

test("重排後首頁在手機、平板及桌面皆無水平溢出", async ({ page }) => {
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${width}px 的中文版不應水平溢出`).toBeLessThanOrEqual(2);
    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Live products", exact: true }),
    ).toBeVisible();
    const englishOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(
      englishOverflow,
      `${width}px 的英文版不應水平溢出`,
    ).toBeLessThanOrEqual(2);
    await page.getByRole("button", { name: "繁", exact: true }).click();
  }
});

test("?lang=en 可直接開啟英文版，詳情頁依首頁順序導覽並使用專屬分享圖", async ({
  page,
}) => {
  await page.goto("/?lang=en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Terry");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "Live products", exact: true }),
  ).toBeVisible();
  // 參數套用後即從網址移除,使用者改回中文後重新整理不會被 ?lang=en 蓋回去。
  await expect(page).not.toHaveURL(/lang=/);
  await page.getByRole("button", { name: "繁", exact: true }).click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "線上作品", exact: true }),
  ).toBeVisible();

  await page.goto("/?lang=zh");
  await expect(
    page.getByRole("heading", { name: "線上作品", exact: true }),
  ).toBeVisible();

  await page.goto("/projects/erp-system/");
  await expect(
    page.locator('meta[property="og:image"]'),
  ).toHaveAttribute("content", /\/og\/erp-system\.jpg$/);
  const og = await page.request.get("/og/erp-system.jpg");
  expect(og.ok()).toBeTruthy();
  await expect(
    page.getByRole("navigation", { name: "專案導覽", exact: true }),
  ).toContainText("Steam 特價追蹤站");
});

test("小品預設只露 3 張可展開；首屏部署架構圖可被輔助技術讀到", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(
    page.getByRole("img", { name: "本站部署架構", exact: true }),
  ).toBeVisible();
  const mini = page.locator("#mini-projects article");
  await expect(mini).toHaveCount(3);
  const toggle = page.getByRole("button", { name: /顯示全部 \d+ 個小品/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  expect(await mini.count()).toBeGreaterThan(3);
  await expect(
    page.getByRole("button", { name: "收起", exact: true }),
  ).toHaveAttribute("aria-expanded", "true");

  await page.goto("/projects/ai-deployment-pipeline/");
  await expect(
    page.getByText("AI-Deployment-Pipeline", { exact: true }),
  ).toBeVisible();
});

test("手機版線上作品先露兩張（ERP 在前），可展開其餘", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const cards = page.locator("#projects article");
  await expect(cards.first()).toContainText("製造業 ERP 系統");
  await expect(cards.nth(0)).toBeVisible();
  await expect(cards.nth(1)).toBeVisible();
  await expect(cards.nth(2)).toBeHidden();
  await page
    .getByRole("button", { name: /顯示全部 \d+ 個線上作品/ })
    .click();
  await expect(cards.nth(3)).toBeVisible();
});
