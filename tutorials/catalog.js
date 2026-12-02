const lessons = [
  {
    "slug": "excel-christmas-tree",
    "tool": "Excel",
    "title": "用 Excel 做一棵會逐顆點燈的聖誕樹",
    "summary": "和 AI 一起製作聖誕樹，從 IF 函數、燈光步數到 VBA 自動點燈。",
    "keywords": "聖誕樹 點燈 IF 函數 VBA AI",
    "label": "聖誕樹點燈 ｜ 燈光步數",
    "sample": "●　●　●　　★",
    "published": null
  },
  {
    "slug": "excel-batch-images",
    "tool": "Excel",
    "title": "依檔名，把整批照片放進 Excel",
    "summary": "讓 AI 幫你寫 VBA，把照片嵌入對應的商品列，篩選時也能跟著移動。",
    "keywords": "批次插圖 插入圖片 商品照片 儲存格 VBA",
    "label": "圖片名稱 ｜ 商品名稱 ｜ 圖片",
    "sample": "001.jpg　　畫作 A　　▧",
    "published": null
  },
  {
    "slug": "drive-file-list",
    "tool": "Google 試算表",
    "title": "把雲端資料夾整理成檔案清單",
    "summary": "一次把 Google Drive 裡的檔名、連結與修改時間列進試算表。",
    "keywords": "整理檔名 雲端硬碟 GAS Google Sheets Apps Script",
    "label": "檔案名稱 ｜ 連結 ｜ 修改時間",
    "sample": "企劃書　　　↗　　　11/22",
    "published": null
  },
  {
    "slug": "canva-table-finder",
    "tool": "Canva",
    "title": "用 Canva AI 做婚禮桌號查詢網站",
    "summary": "讓賓客用手機輸入部分名字，就能找到桌號、查看同桌名單。",
    "keywords": "查桌號 桌次 座位表 婚禮 尾牙 賓客名單",
    "label": "賓客桌號查詢",
    "sample": "搜尋「娜美」　→　第 1 桌",
    "published": null
  }
];
const shelf = document.querySelector('[data-catalog]');
const isHome = shelf.dataset.catalog === 'home';
const root = isHome ? 'tutorials/' : '';
let limit = 12;
function make(tag, content, cls) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (cls) node.className = cls;
  return node;
}
function card(item) {
  const link = make('a', '', 'lesson-card');
  link.href = root + item.slug + '/index.html';
  const preview = make('div', '', 'lesson-preview');
  preview.dataset.tool = item.tool;
  preview.setAttribute('aria-hidden','true');
  const sheet = make('div','','mini-sheet');
  sheet.append(make('b',item.label),make('span',item.sample));
  preview.append(sheet);
  const copy = make('div','','lesson-copy');
  copy.append(make('small',item.tool),make('h3',item.title),make('p',item.summary),make('strong','閱讀教學 →'));
  link.append(preview,copy);
  return link;
}
const sortedLessons = [...lessons].sort((a, b) =>
  (b.published || '').localeCompare(a.published || '')
);

function render() {
  shelf.replaceChildren(...sortedLessons.slice(0, isHome ? 3 : limit).map(card));
  if (isHome) return;

  document.querySelector('#lesson-count').textContent = '共 ' + sortedLessons.length + ' 篇教學';
  document.querySelector('#lesson-more').hidden = sortedLessons.length <= limit;
}

if (!isHome) {
  document.querySelector('#lesson-more').onclick = () => {
    limit += 12;
    render();
  };
}
render();
