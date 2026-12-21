const GIFTS = [
  { id: "buddha-hat", name: "聖誕交換禮物 佛祖帽 佛系頭套", price: 299, budget: "300", style: "fun", styleLabel: "趣味搞怪", scene: "天堂地獄派對", tag: "話題王", desc: "針織保暖又自帶喜感，適合派對整人或反差主題。", pros: "成本低、笑果強", cons: "日常實穿性低" },
  { id: "grassphere-tea", name: "小草作 聖誕五入綜合茶禮", price: 349, budget: "300", style: "scent", styleLabel: "香氛療癒", scene: "公司／班級抽籤", tag: "零踩雷", desc: "五種台灣花果茶風味茶包，常溫好保存，不挑性別與尺寸。", pros: "安全牌、包裝有質感", cons: "消耗品" },
  { id: "prank-kit", name: "Talking Tables 14件復古整人玩具組", price: 367, budget: "300", style: "fun", styleLabel: "趣味搞怪", scene: "朋友聚會破冰", tag: "互動感高", desc: "內含 14 種無螢幕復古互動小道具，拆開當場就能一起玩。", pros: "適合多人互動", cons: "偏一次性娛樂" },
  { id: "jewelry-box", name: "聖誕交換禮物禮盒 5件精選飾品", price: 499, budget: "500", style: "practical", styleLabel: "實用質感", scene: "姊妹淘／女生聚會", tag: "儀式感", desc: "一次集結 5 件飾品搭配禮盒包裝，開箱視覺豐富。", pros: "份量感足、拍照好看", cons: "受眾較集中" },
  { id: "smartho-lamp", name: "SMARTHO 聖誕超值情境燈福袋", price: 500, budget: "500", style: "practical", styleLabel: "實用質感", scene: "租屋族／熬夜族", tag: "實用＋梗", desc: "兼顧夜間照明與趣味設定，擺書桌或床頭都實用。", pros: "兼具功能與幽默感", cons: "款式隨機出貨" },
  { id: "hinoki-handcream", name: "檜山坊 x Dinner 檜木精油護手霜 2入組", price: 581, budget: "500", style: "scent", styleLabel: "香氛療癒", scene: "全場通用首選", tag: "插畫聯名", desc: "台灣檜木木質調結合手繪插畫限定包裝，附聖誕小卡。", pros: "男女皆宜、冬天實用", cons: "香氣喜好因人而異" },
  { id: "nostalgia-kettle", name: "Nostalgia 復古不鏽鋼電熱水壺 1.7L", price: 2181, budget: "2000", style: "home", styleLabel: "居家大禮", scene: "指定交換／搬家禮", tag: "顏值擔當", desc: "1500W 快速加熱與古典溫度計錶盤，奶油色系百搭居家。", pros: "存在感強、高頻率使用", cons: "需留意電壓與體積" },
  { id: "quaxwell-kettle", name: "Quaxwell 復古霧面電茶壺 1.7L", price: 2616, budget: "2000", style: "home", styleLabel: "居家大禮", scene: "質感生活送禮", tag: "溫控進階", desc: "食品級不鏽鋼內膽搭配霧面白金外觀與精準溫控顯示。", pros: "溫控實用、外觀體面", cons: "預算門檻較高" }
];

(function initTheme() {
  const saved = localStorage.getItem("gift-atelier-theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const sync = () => {
    btn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️ 淺色模式" : "🌙 深色模式";
  };
  sync();
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("gift-atelier-theme", next);
    sync();
  });
})();

const fmt = (n) => `NT$ ${Number(n).toLocaleString("zh-Hant-TW")}`;

function openModal(gift) {
  if (!gift) return;
  document.getElementById("modalStyle").textContent = `${gift.styleLabel} · ${gift.scene}`;
  document.getElementById("modalTitle").textContent = gift.name;
  document.getElementById("modalPrice").textContent = fmt(gift.price);
  document.getElementById("modalDesc").textContent = gift.desc;
  document.getElementById("modalPros").textContent = gift.pros;
  document.getElementById("modalCons").textContent = gift.cons;
  document.getElementById("giftModal").classList.add("open");
}

function closeModal() {
  document.getElementById("giftModal")?.classList.remove("open");
}

document.addEventListener("click", (e) => {
  if (e.target.id === "giftModal" || e.target.id === "closeModal") closeModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

(function initHome() {
  const featuredGrid = document.getElementById("featuredGrid");
  const spotlight = document.getElementById("spotlightCard");
  if (!featuredGrid && !spotlight) return;

  const pickRandom = () => {
    const g = GIFTS[Math.floor(Math.random() * GIFTS.length)];
    if (!spotlight) return;
    spotlight.innerHTML = `
      <div class="spotlight-tag">今日抽籤靈感 · ${g.tag}</div>
      <h2>${g.name}</h2>
      <div class="price-pill">${fmt(g.price)} · ${g.styleLabel}</div>
      <p style="color:var(--muted);font-size:0.93rem;margin-bottom:16px;">${g.desc}</p>
      <div class="actions">
        <button class="btn btn-pine" id="spotDetail">查看優缺點</button>
        <button class="btn btn-secondary" id="spotRespin">再抽一次</button>
      </div>`;
    document.getElementById("spotDetail").onclick = () => openModal(g);
    document.getElementById("spotRespin").onclick = pickRandom;
  };
  pickRandom();

  if (featuredGrid) {
    const picks = [GIFTS[1], GIFTS[5], GIFTS[6]];
    featuredGrid.innerHTML = picks.map((g) => `
      <article class="card">
        <div>
          <div class="card-meta"><span class="badge">${g.styleLabel}</span><span class="price">${fmt(g.price)}</span></div>
          <h3 style="margin-top:10px;">${g.name}</h3>
          <p style="margin-top:6px;">${g.desc}</p>
        </div>
        <div class="card-foot"><span>${g.scene}</span><button class="link-btn" data-id="${g.id}">詳情 →</button></div>
      </article>`).join("");
    featuredGrid.querySelectorAll(".link-btn").forEach((b) => {
      b.onclick = () => openModal(GIFTS.find((x) => x.id === b.dataset.id));
    });
  }
})();

(function initGifts() {
  const grid = document.getElementById("giftsGrid");
  if (!grid) return;

  let budget = "all", style = "all", keyword = "", sort = "default", pickedId = null;
  const countEl = document.getElementById("resultCount");

  function render() {
    let list = GIFTS.filter((g) => {
      const q = keyword.trim().toLowerCase();
      return (budget === "all" || g.budget === budget)
        && (style === "all" || g.style === style)
        && (!q || [g.name, g.desc, g.scene, g.styleLabel].some((t) => t.toLowerCase().includes(q)));
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

    countEl.textContent = `共 ${list.length} 款符合條件的禮物`;
    grid.innerHTML = list.length ? list.map((g) => `
      <article class="card ${g.id === pickedId ? "picked" : ""}">
        <div>
          <div class="card-meta"><span class="badge">${g.styleLabel} · ${g.tag}</span><span class="price">${fmt(g.price)}</span></div>
          <h3 style="margin-top:10px;">${g.name}</h3>
          <p style="margin-top:6px;">${g.desc}</p>
        </div>
        <div class="card-foot"><span>${g.id === pickedId ? "✨ 抽中這一款" : g.scene}</span><button class="link-btn" data-id="${g.id}">查看詳情 →</button></div>
      </article>`).join("") : `<div class="card" style="grid-column:1/-1;text-align:center;">找不到符合的禮物</div>`;

    grid.querySelectorAll(".link-btn").forEach((b) => {
      b.onclick = () => openModal(GIFTS.find((x) => x.id === b.dataset.id));
    });
  }

  document.querySelectorAll("[data-budget]").forEach((btn) => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-budget]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active"); budget = btn.dataset.budget; pickedId = null; render();
  }));
  document.querySelectorAll("[data-style]").forEach((btn) => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-style]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active"); style = btn.dataset.style; pickedId = null; render();
  }));
  document.getElementById("searchInput").addEventListener("input", (e) => { keyword = e.target.value; pickedId = null; render(); });
  document.getElementById("sortSelect").addEventListener("change", (e) => { sort = e.target.value; render(); });
  document.getElementById("randomPickBtn").addEventListener("click", () => {
    const list = GIFTS.filter((g) => (budget === "all" || g.budget === budget) && (style === "all" || g.style === style));
    if (!list.length) return;
    const chosen = list[Math.floor(Math.random() * list.length)];
    pickedId = chosen.id; render(); openModal(chosen);
  });
  render();
})();