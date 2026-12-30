# 流程架構（給人看的說明）

## 一次出刊怎麼跑

1. Orca 的排程在週一到週五早上，在主人的 Mac 上啟動一個 Claude session；跟姊妹刊 AI 探索誌共用 Colima 沙盒，兩刊不同時跑。
2. session 取得這個 repo，讀 `CLAUDE.md`（營運手冊），用 `oss-episode` skill（`.claude/skills/oss-episode/SKILL.md`）一步一步做。
3. 能寫死的步驟都交給 `ops/bin/oss.py`：
   - `preflight`：環境、推送權限、資料格式、流程工具（repo 的 `.venv` 與 `ops/node_modules`）、Colima 沙盒（沒跑就 `colima start`，並驗證 VM 只掛載沙盒資料夾）
   - `sandbox up / run / pull / path`：在 Colima 容器裡跑第三方程式，結果安全地帶回本集資料夾
   - `plan`：解析 `feedback.md`，算出這集的編號、格式、層級、主鏡頭、領域順序
   - `new`：建立本集骨架
   - `check`：結構、連結、大小、HTML、JS 語法、資料格式、沙盒紀錄、金鑰與符號連結
   - `qa`：真實 Chromium 的桌機／手機／深色截圖、錯誤、溢出、互動測試、無障礙、縮圖、死控制項探索
   - `live`：發布後等 Pages 部署完成，到**線上網址**重跑截圖、互動測試與探索（點每個按鈕、拖每個能拖的東西），確認首頁與 RSS；之後 agent 必須親手玩過並用 `live --played` 記錄，gate 才會放行
   - `register`、`build`：寫入資料、產生 RSS 與總覽
   - `finish`、`publish`：寫執行紀錄、推送（失敗推到 wip 分支）
   - `abort`：記錄失敗
   - `gate`：判斷是否完成
4. 發布前有獨立審查員（`.claude/agents/oss-reviewer.md`）查核事實、看截圖、依 `ops/rubric.md` 評分，不過就修。
5. `.claude/settings.json` 的 hooks：
   - session 一開始自動印出目前狀態（新的工作區會順便裝好流程工具）
   - 每個 Bash 指令先過 `sandbox_guard.py`：在主機上直接裝套件、clone、建置、跑 docker 會被擋
   - 本集還沒發布（或記錄失敗）前，擋住 session 結束（最多擋 4 次）
6. 每次學到的事寫進 `ops/LESSONS.md`，下次開工先讀。

## 沙盒的界線

| 在哪裡跑 | 什麼 |
|---|---|
| Colima 容器（profile `ai-explorer`，映像 `ops/sandbox/Dockerfile`） | 主角的 clone、npm／pip／uv 安裝、npx、建置、模型權重下載、會 import 第三方套件的 lab 腳本 |
| 主機（主人的 Mac） | `oss.py`（Python 標準函式庫）、git 推送、版本鎖定的流程工具：`.venv`（Playwright＋Chromium、jsonschema、Pillow）與 `ops/node_modules`（axe-core、html-validate、impeccable，`npm ci --ignore-scripts`）。qa／live 用 Chromium 打開頁面 |

- profile 跟 AI 探索誌共用：VM 只掛載 `/Users/Shared/ai-explorer-sandbox`，本刊用裡面的 `work/oss-<runId>`；容器只掛載這次 run 的子資料夾，不掛 repo、不帶環境變數或憑證、不轉送 SSH agent、不掛 docker socket，`--cap-drop ALL`、記憶體 5 GB、4 核。改掛載或 profile 設定時兩個 repo 要一起改。
- 容器寫出的檔案只能用 `oss.py sandbox pull` 帶回：拒絕符號連結與特殊檔案、拒絕寫到本集資料夾（或 `vendor/<名稱-版本>/`）以外。

## 防呆設計

| 可能出錯的地方 | 怎麼防 |
|---|---|
| 忘了某個步驟、提早說「做完了」 | `.run/current.json` 進度檔＋`gate`＋Stop hook |
| 第三方程式在主機上跑、碰到主人的憑證 | Colima 沙盒＋`sandbox_guard.py` hook＋`check` 要求 `lab/sandbox.log` |
| 選題邏輯算錯、重複介紹 | `plan` 用程式算；`check` 擋重複主角 |
| 資料檔被改壞 | 只透過 `register` 寫入，寫入前驗證 schema；狀態從各集資料推導，可重複執行 |
| 拿到舊資料 | 查詢帶日期範圍或 `?v=`；候選一律用 git 驗證最近 commit |
| 頁面壞掉、手機破版、Demo 不能動 | `check`＋`qa`（真實瀏覽器）＋互動測試＋人眼看截圖 |
| 文字牆、找不到重點、看起來像模板 | 版型（主線 ≤1500 字、深入內容收合）＋frontend-design skill＋impeccable 偵測＋設計審查員 |
| 本機正常、線上壞掉；看起來能用其實沒反應 | `live`：線上網址重測＋自動探索＋agent 親手實玩（gate 強制） |
| 事實錯誤、自我感覺良好 | 獨立審查員＋評分門檻 |
| 主人同時改 feedback.md 造成推送衝突 | `publish` 自動 rebase 與重試 |
| 推送失敗、做到一半 | 半成品推到 `wip/` 分支；`runs.json` 記錄失敗，首頁看得到 |
| 同一天被觸發兩次 | `plan` 偵測到今天已出刊就停 |

## 手動操作

想自己加一集：在 Claude Code 裡打開這個 repo，說「出一集」。
想看流程工具：`python3 ops/bin/oss.py --help`。
