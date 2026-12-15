// Feed demo on the "Recommendation & Tech" tab: one video homepage, two personas.
// Every 7.5s the feed fades out, shows a re-ranking skeleton, then the other
// persona's videos cascade in. Runs only while the demo is on screen.
//
// Videos are real uploads by Taiwanese creators (ids, titles and view counts
// read from each channel's public YouTube feed in December 2026). Thumbnails
// load from YouTube's image CDN; each card links to the video.

const personas = [
  {
    q: "日本 自駕 秘境",
    chips: ["全部", "旅遊", "美食", "挑戰", "Vlog", "日本"],
    videos: [
      [
        "cex8KM602aI",
        "日本最後秘境！搭船才能到的神秘溫泉旅館！從立山黑部到合掌村的自駕獨旅【Joeman】",
        "Joeman",
        "99 萬",
      ],
      ["pq4T5RJEQXI", "我在法國開了一間台灣熱炒店！", "Ku's dream酷的夢", "395 萬"],
      [
        "DHmwI-l0jIA",
        "新加坡便利商店一日三餐挑戰! 現在後悔還來得及嗎? feat. 建文",
        "阿滴",
        "124 萬",
      ],
      [
        "_0jepTB0N-w",
        "日本咖哩要全拌？東京印度料理有多好吃？一口氣吃三間 Tabelog 百名店！【千千進食中】",
        "千千進食中",
        "31 萬",
      ],
      [
        "2uuIzSYgF_A",
        "【徒步環島Day15：高雄路竹-台南東區】終於知道亞妮為什麼不來了吧",
        "蔡阿嘎",
        "3.5 萬",
      ],
      ["-dx0ee-sBos", "英國航空最終章！為了一杯酒、飛一萬公里【Joeman】", "Joeman", "22 萬"],
    ],
  },
  {
    q: "為什麼 冷知識",
    chips: ["全部", "歷史", "知識", "說書", "科技", "冷知識"],
    videos: [
      [
        "Z5L6hwVWWFg",
        "【最長影片】1小時講完《奧德賽》完整版 | 老高與小茉 Mr & Mrs Gao",
        "老高與小茉",
        "315 萬",
      ],
      [
        "usDlrPbr0Ew",
        "巔峰3億用戶【滿手好牌的 MSN 為什麼消失了？】微軟到底幹了什麼蠢事？",
        "cheap",
        "91 萬",
      ],
      [
        "Xp6EaO_l_b4",
        "你不是不夠自律，只是一直用錯方法！「駭入大腦」的行為設計術！｜啾讀｜啾啾鞋",
        "啾啾鞋",
        "51 萬",
      ],
      ["DQGrPstFRVI", "2030 冰河期 | 老高與小茉 Mr & Mrs Gao", "老高與小茉", "307 萬"],
      [
        "uKVeUSGifiM",
        "城池超難打 明明可以繞《古代軍隊為什麼不繞過去？》【世紀帝國】解說",
        "cheap",
        "69 萬",
      ],
      [
        "tv10_9o7EO4",
        "古人想像的未來黑科技！？除了飛行車，竟然還有這些預言！｜啾啾鞋",
        "啾啾鞋",
        "21 萬",
      ],
    ],
  },
  {
    q: "秋冬穿搭 推薦",
    chips: ["全部", "穿搭", "美妝", "咖啡廳", "購物", "Vlog"],
    videos: [
      [
        "oQkLNAfIyPs",
        "2026 衣櫥必備清單 秋冬就買這9件！｜Fall Winter Shopping List｜小鄭杰西卡",
        "小鄭杰西卡 Jessica Zheng",
        "5.4 萬",
      ],
      [
        "3jQs7PuIgkM",
        "韓國美妝店又進化了 MUSINSA BEAUTY、OLIVE YOUNG COLOR GROUND逛店+彩妝開箱",
        "Kimi紀卜心",
        "12 萬",
      ],
      [
        "h8LnrtgLBjo",
        "秋冬穿搭 小資女&大學生都能駕馭！16套穿搭 winter lookbook｜林瑄 Shiuan",
        "林瑄 Hey! Shiuan",
        "15 萬",
      ],
      ["MArVMHUQ0Ko", "Top 5 Must-Visit Cafés in Taipei!", "Celia Ting", "8.4 萬"],
      [
        "jxqhxlNPkWY",
        "2026下半年專櫃彩妝欠買清單！乾肌光感底妝、超服貼遮瑕、手殘也能畫的持久眼影！",
        "Ashley艾嘻哩",
        "5.5 萬",
      ],
      [
        "jQZ5g24gvfU",
        "一週穿搭VLOG 參加活動超充實! 台北咖啡廳推薦/BLACKPINK高雄演唱會/超好吃巴斯克",
        "4M8ER",
        "6.7 萬",
      ],
    ],
  },
  {
    q: "AI 新創 開箱",
    chips: ["全部", "科技", "汽車", "AI", "新創", "開箱"],
    videos: [
      [
        "tM1hqwCAa-0",
        "台灣第一台無人駕駛計程車！未來的我們都不需要開車了！特斯拉Cybercab開箱【Joeman】",
        "Joeman",
        "160 萬",
      ],
      [
        "Mg8XaEOw6tw",
        "最美台灣AI科學家在矽谷創業！他們如何獲得最知名創投的百萬美金投資？【What’s Next?】EP1",
        "Kelly Tsai",
        "16 萬",
      ],
      [
        "cFCXVhXWyl8",
        "開箱藍寶堅尼3000萬油電超跑 Revuelto限量色，公開奢華交車體驗而且還很科技",
        "3cTim哥生活日常",
        "18 萬",
      ],
      [
        "MizPJ0b_KKA",
        "iPhone Duo全台首開！一台炒到10萬的摺疊機其實值得？深度分析實測【Joeman】",
        "Joeman",
        "169 萬",
      ],
      [
        "ADiJIMRR8QU",
        "AI正在創造矽谷「一人公司」黃金時代？一人就能營收破億美金，我們應該辭職創業嗎？",
        "Kelly Tsai",
        "6.8 萬",
      ],
      [
        "fC_E_gcOoEE",
        "【阿格力】三版本Model Y對決，最超值首選RWD、預算夠就直上Performance",
        "阿格力博識和小豪siouhao",
        "17 萬",
      ],
    ],
  },
  {
    q: "量子力學 科普",
    chips: ["全部", "物理", "科普", "健身", "心理學", "實驗"],
    videos: [
      [
        "IltoID66BV0",
        "一小時略懂量子力學｜雙狹縫干涉、黑體輻射、薛丁格的貓、光電效應、物質波、多重宇宙",
        "PanSci 泛科學",
        "255 萬",
      ],
      [
        "MzLZXUnekuI",
        "健身房新手【4天練全身課表】每天只做CP值最高的三個精華動作！│健人訓練",
        "健人蓋伊",
        "233 萬",
      ],
      [
        "bAh5jzk-M5A",
        "表面上生氣，但只是有某些需求一直沒被滿足。怎麼穿過情緒找到背後的訊息？｜文森讀書會",
        "文森說書",
        "5.1 萬",
      ],
      [
        "khpvF0vm9pE",
        "愛因斯坦都無法接受的量子世界？台大教授張慶瑞帶你看懂量子力學【我還想問...】",
        "我想問的是...",
        "25 萬",
      ],
      ["gLiemyBko1s", "普通人增肌最差的方法：胸肩背腿分開練！【卓叔增重】", "卓叔增重", "76 萬"],
      ["_dQ9QIHdQqI", "家中自製巨型爆漿分子料理【LIS實驗室】", "LIS 情境科學教材", "13 萬"],
    ],
  },
];

const channelColor = {
  Joeman: "#e4572e",
  "Ku's dream酷的夢": "#2e86de",
  阿滴: "#f39c12",
  千千進食中: "#e84393",
  蔡阿嘎: "#27ae60",
  老高與小茉: "#8e44ad",
  cheap: "#16a085",
  啾啾鞋: "#c0392b",
  "小鄭杰西卡 Jessica Zheng": "#d35400",
  Kimi紀卜心: "#e84393",
  "林瑄 Hey! Shiuan": "#b8860b",
  "Celia Ting": "#6c5ce7",
  Ashley艾嘻哩: "#fd79a8",
  "4M8ER": "#0984e3",
  "Kelly Tsai": "#00b894",
  "3cTim哥生活日常": "#2d3436",
  阿格力博識和小豪siouhao: "#636e72",
  "PanSci 泛科學": "#0a8f5a",
  健人蓋伊: "#e17055",
  文森說書: "#a0522d",
  "我想問的是...": "#3867d6",
  卓叔增重: "#20bf6b",
  "LIS 情境科學教材": "#f7b731",
};

// Each persona stays on screen for HOLD ms; five personas make a 30s loop.
const HOLD = 6000;
const demo = document.getElementById("demo");

if (demo) {
  const grid = document.getElementById("grid");
  const chips = document.getElementById("chips");
  const q = document.getElementById("q");
  const me = document.getElementById("me");
  const ranking = document.getElementById("ranking");
  const trait = document.getElementById("trait");
  const pills = [...demo.querySelectorAll(".pp")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  // Warm the image cache so a switch never waits on the network. Done on first
  // view, so visitors who never open this tab make no requests to YouTube.
  let warmed = false;
  const warm = () => {
    if (warmed) return;
    warmed = true;
    for (const p of personas) for (const [id] of p.videos) new Image().src = thumb(id);
  };

  const cards = (p) =>
    p.videos
      .map(
        ([id, title, ch, views], i) => `
      <a class="vid" style="--i:${i}" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
        <span class="th">
          <img src="${thumb(id)}" alt="" loading="lazy" />
          <span class="bar"></span>
        </span>
        <span class="vm">
          <span class="ch" style="background:${channelColor[ch] || "#555"}">${esc(ch[0])}</span>
          <span>
            <span class="vt">${esc(title)}</span>
            <span class="vc">${esc(ch)} · ${esc(views)}次觀看</span>
          </span>
        </span>
      </a>`,
      )
      .join("");

  const skeleton = () =>
    Array.from(
      { length: 6 },
      () =>
        `<span class="vid sk"><span class="th"></span><span class="vt"></span><span class="vc"></span></span>`,
    ).join("");

  let cur = 0;
  let timers = [];
  let running = false;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  function fadeInImages() {
    for (const img of grid.querySelectorAll("img")) {
      if (img.complete) img.classList.add("ld");
      else img.addEventListener("load", () => img.classList.add("ld"), { once: true });
    }
  }

  function show(i, animate) {
    stop();
    cur = i;
    const p = personas[i];

    pills.forEach((b, k) => {
      b.setAttribute("aria-pressed", String(k === i));
      b.classList.remove("run");
    });
    me.textContent = pills[i].querySelector(".av").textContent;
    trait.textContent = pills[i].querySelector("small").textContent;
    me.className = `me av${i}`;
    chips.innerHTML = p.chips.map((c, k) => `<span style="--i:${k}">${esc(c)}</span>`).join("");

    if (!animate || still) {
      q.textContent = p.q;
      grid.innerHTML = cards(p);
      fadeInImages();
      return;
    }

    void pills[i].offsetWidth; // restart the progress bar
    pills[i].classList.add("run");

    // 1. old feed fades, skeleton + "re-ranking" badge, query types itself
    grid.classList.add("out");
    q.textContent = "";
    later(() => {
      grid.innerHTML = skeleton();
      grid.classList.remove("out");
      ranking.hidden = false;
    }, 250);
    [...p.q].forEach((_, k) => later(() => (q.textContent = p.q.slice(0, k + 1)), 300 + k * 90));

    // 2. new feed cascades in
    later(() => {
      ranking.hidden = true;
      grid.innerHTML = cards(p);
      fadeInImages();
    }, 1300);

    // 3. "hover" two picks, as if the viewer is about to watch them
    const hot = (k, on) => grid.children[k]?.classList.toggle("hot", on);
    later(() => hot(0, true), 2200);
    later(() => hot(0, false), 3700);
    later(() => hot(2, true), 3900);
    later(() => hot(2, false), 5500);

    later(() => show((i + 1) % personas.length, true), HOLD);
  }

  pills.forEach((b, k) => b.addEventListener("click", () => show(k, running)));

  show(0, false);

  // Play only while visible (the tab may be hidden or scrolled away).
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) warm();
      if (e.isIntersecting && !running && !still) {
        running = true;
        show(cur, true);
      } else if (!e.isIntersecting && running) {
        running = false;
        stop();
        pills.forEach((b) => b.classList.remove("run"));
      }
    },
    { threshold: 0.3 },
  ).observe(demo);
}
