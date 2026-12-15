# Tech Stack

Language and major packages only. "JD" = how many of the 10 front-end job descriptions in
[docs/jd/](docs/jd/) mention it. This file is not part of the built site.

## Used in this repo

| 語言       | 套件 / 工具    | 用途                                          | 對比 Python                                                      | JD     |
| ---------- | -------------- | --------------------------------------------- | ---------------------------------------------------------------- | ------ |
| HTML       | N/A            | 頁面結構與內容                                | Jinja2 模板產出的那份 HTML                                       | 5/10   |
| CSS        | N/A            | 樣式、版面、配色                              | matplotlib `rcParams` / seaborn theme                            | 6/10   |
| JavaScript | N/A            | 瀏覽器端互動（分頁切換），base language       | Python 本身                                                      | 8/10   |
| JavaScript | Node.js 24     | 在本機與 CI 執行開發工具（網站本身不跑 Node） | CPython 直譯器；`.nvmrc` ≈ `.python-version`                     | 2/10   |
| JavaScript | npm            | 套件管理、scripts                             | pip / uv；`package.json` ≈ `pyproject.toml`，lock 檔 ≈ `uv.lock` | —      |
| JavaScript | Vite           | 開發伺服器（即時重載）＋ production 打包      | `python -m build` ＋ `flask run --debug`                         | 1/10 ¹ |
| YAML       | GitHub Actions | CI（格式、lint、build）與 CD（部署）          | 同一套；本機對應 tox / nox                                       | 2/10 ² |
| N/A        | GitHub Pages   | 靜態網站託管                                  | Read the Docs / Streamlit Community Cloud                        | —      |

¹ 只有 1 篇點名 build tool（webpack、esbuild），與 Vite 同類。
² 計的是 "CI/CD"。

小工具不列入表格：Prettier（≈ Black / ruff format）、html-validate（≈ ruff，對 HTML）、Dependabot、EditorConfig。

## JD 常見、本 repo 未使用

| 語言       | 套件 / 工具 | 用途                  | 對比 Python                | JD   |
| ---------- | ----------- | --------------------- | -------------------------- | ---- |
| TypeScript | N/A         | 帶型別的 JavaScript   | type hints ＋ mypy         | 8/10 |
| JavaScript | React       | 元件化 UI 框架        | Streamlit 的元件與狀態模型 | 8/10 |
| JavaScript | GraphQL     | API 查詢語言          | Strawberry / Graphene      | 3/10 |
| JavaScript | Angular     | 元件化 UI 框架        | Django（大而全）           | 3/10 |
| JavaScript | Vue.js      | 元件化 UI 框架        | Flask（輕量）              | 2/10 |
| JavaScript | Next.js     | React ＋ 伺服器端渲染 | Django ＋ templates        | 2/10 |
