# 技術理解筆記

這裡放我對這個 repo 背後技術的理解：它用了什麼、為什麼這樣做、還有哪些替代做法。

## 這個 repo 的架構

```
index.html ──(Vite build)──> dist/ ──(GitHub Actions)──> GitHub Pages
```

- **原始碼**：`index.html` 加上 `src/`，純 HTML、CSS、JS，沒有框架。
- **建置**：用 Vite 打包到 `dist/`。`base: "./"` 讓資源路徑維持相對路徑，網站放在
  `https://<user>.github.io/<repo>/` 底下也能正常顯示。
- **部署**：push 到 `main` 之後，`.github/workflows/deploy.yml` 會先跑 CI，再建置，
  最後把 `dist/` 上傳到 GitHub Pages。Pages 的來源設成「GitHub Actions」，不是某個分支。

## 1. GitHub Pages 與自訂網域

- 參考：[GitHub Pages 自訂網域教學](https://medium.com/zrealm-ios-dev/github-pages-%E8%87%AA%E8%A8%82%E7%B6%B2%E5%9F%9F%E6%95%99%E5%AD%B8-483af5d93297)
- 筆記：
  - 自訂網域要在 `public/` 放 `CNAME` 檔，Vite 會原封不動複製到網站根目錄。
  - 設定前先在 GitHub 做網域驗證（Verified domains），避免網域被別人接管。

## 2. GitHub Pages 實作入門

- 參考：[GitHub Pages Quickstart](https://docs.github.com/en/pages/quickstart)
- 筆記：
  - 官方 quickstart 是從分支直接發布。這個 repo 改用 GitHub Actions 發布，
    才能在部署前先跑 format、lint、build 檢查。

## 3. Jekyll：用 Ruby 把 Markdown 轉成 HTML

- 參考：[無痛轉移 Medium 到自架網站](https://medium.com/zrealm-ios-dev/%E7%84%A1%E7%97%9B%E8%BD%89%E7%A7%BB-medium-%E5%88%B0%E8%87%AA%E6%9E%B6%E7%B6%B2%E7%AB%99-a0c08d579ab1)
- 筆記：
  - Jekyll 是 GitHub Pages 內建的靜態網站產生器：用 Markdown 寫文章，Jekyll 轉成 HTML。
  - 這個 repo 目前沒有用 Jekyll，而是用 Vite。如果之後要加部落格文章，可以考慮兩條路：
    導入 Jekyll，或者用 Vite 生態系的 Markdown 方案。

## 4. RWD（響應式設計）

- 詳細筆記：[rwd.md](rwd.md)
- 筆記：
  - RWD 就是 CSS：同一份 HTML/CSS 依螢幕寬度自動調整，不用做手機版和電腦版兩個網站。
  - 這個網站已經是 RWD：有 viewport meta，外框用 `max-width: 480px`，尺寸用 `clamp()`，
    排列用 `flex-wrap`。沒有寬度斷點（media query），因為單欄頁面不需要。
  - 不用每個元素都改：在外框等少數關鍵位置設規則，裡面的元素就會跟著調整。
  - 寫法原則：mobile-first、能縮放就不加斷點、斷點依內容決定。用 DevTools 從 320px 拖到 1440px 測試。
  - Tailwind、Bootstrap 只是把 media query 包成 class 名稱。這個網站的規模用不到。
