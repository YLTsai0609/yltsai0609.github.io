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
