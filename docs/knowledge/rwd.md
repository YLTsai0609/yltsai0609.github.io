# RWD（響應式設計）

## RWD 是什麼

RWD（Responsive Web Design）是指同一份 HTML/CSS 依螢幕寬度自動調整版面，不用為手機和電腦各做一個網站。
實作上主要靠四樣東西：

1. **viewport 設定**：告訴手機瀏覽器「用裝置的實際寬度排版」。沒有這行，手機會把頁面當成 980px
   寬的桌面版再縮小顯示。
2. **流動尺寸**：用 `%`、`vw`、`max-width`、`clamp()`、`min()`，不寫死 px 寬度。
3. **彈性排版**：用 Flexbox 和 Grid，空間不夠時自動換行或重排。
4. **media query**：在特定寬度切換樣式，例如 `@media (min-width: 768px) { ... }`，讓桌面版從一欄變兩欄。

## 這個網站有用嗎？有，而且是前三種

- `index.html` 有 `<meta name="viewport" content="width=device-width, initial-scale=1" />`。
- `src/style.css`：內容寬度設成 `width: 100%; max-width: 480px`。手機上佔滿畫面，電腦上停在 480px 置中。
- 頭像用 `clamp(150px, 42vw, 190px)`，跟著螢幕寬度縮放，但不會小於 150px 或大於 190px。
- 標題字級用 `clamp(28px, 7vw, 36px)`。
- 社群圖示用 `flex-wrap: wrap` 加上隨寬度變化的間距，太擠時會換行。
- 用 `min(100%, 300px)` 限制最大寬度。

唯一沒用到的是針對螢幕寬度的 media query。整份 CSS 只有一個 `@media`，是 `prefers-reduced-motion`
（使用者關閉動畫時用的），不是控制版面的。這種做法叫 **intrinsic / fluid design**：元素自己會縮放，
所以不需要斷點。單欄的 link-in-bio 頁面這樣做剛好，在電腦上看起來就是一條置中的窄欄，跟 Linktree 一樣。

## 寫 RWD 的流程

1. **先放 viewport meta**，每個頁面都要。
2. **Mobile-first**：先把手機版（約 360px 寬）做好，再往大螢幕擴充。大螢幕的差異寫在
   `@media (min-width: ...)` 裡。
3. **能縮放就不要加斷點**：優先用 `max-width`、`clamp()`、`flex-wrap`、
   `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`。版面真的需要改變時才加 media query，
   例如桌面版改成兩欄。
4. **斷點依內容決定，不要依機型**：把視窗慢慢拉寬，在畫面開始難看的寬度加斷點，不必追 iPhone 或 iPad 的尺寸。
5. **圖片**：設定 `max-width: 100%; height: auto`，避免撐破版面。
6. **測試**：
   - 用 `npm run dev` 開起來。
   - 在 Chrome DevTools 按 Cmd+Shift+M 進入裝置模式，從 320px 拖到 1440px，看會不會出現水平捲軸、
     文字被切掉或按鈕太小（觸控目標至少約 44px）。
   - 最後用真的手機看一次。

如果之後想讓桌面版不只是一條窄欄（例如把兩個 tab 的內容並排），那時才需要加第一個 `@media (min-width: ...)`。

## RWD 寫在 CSS 裡，但不用每個元素都改

RWD 是寫在 CSS 裡的，不是另外的程式或框架。

大部分元素本來就會自動適應寬度：文字會自動換行，區塊元素預設佔滿父層寬度。只需要在幾個關鍵位置設規則，
裡面的東西就會跟著調整。以這個網站為例，整份約 550 行的 CSS 裡，真正跟 RWD 有關的只有大約 6 行。
其中最主要的是這一行：

```css
max-width: 480px; /* 外框限寬，裡面所有東西跟著走 */
```

所以實務上 RWD 是寫 CSS 時的習慣，不是做完網站後再逐一修改：

- 寬度用 `max-width`，不寫死 `width: 400px`
- 一排東西用 `flex-wrap`
- 字級和尺寸用 `clamp()`

照這些習慣寫，網站一開始就是 RWD。

## 有框架嗎？有，但底層一樣是 CSS

| 框架                           | 寫法                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **Tailwind CSS**（目前最流行） | 在 HTML 的 class 前加斷點前綴：`<div class="flex-col md:flex-row">`，意思是「預設直排，螢幕 ≥768px 時橫排」 |
| **Bootstrap**                  | 用預先定義好的 12 欄格線：`<div class="col-12 col-md-6">`                                                   |

這些框架做的事，是把常用的 media query 包成 class 名稱，讓你不用自己寫 `@media`。編譯後產生的還是 CSS。

## 這個網站需要框架嗎？

不需要。網站是單欄、只有一頁，現在的 CSS 已經能在手機和電腦上正常顯示。加 Tailwind 等於把整份
`src/style.css` 改寫成 class 名稱，對這個規模來說工程比效益大。如果之後要做多頁、版面複雜的網站
（例如作品集加部落格），再考慮 Tailwind 比較划算。
