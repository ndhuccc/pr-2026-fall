# 課程進度與決策紀錄(COURSE_STATE)

> **給 AI agent**:每次工作開始先讀本檔,結束前更新本檔。
> 勾選 `[x]` 表示完成;不要刪除舊紀錄,新紀錄加在「決策與異動紀錄」最上方。
> 此檔會被提交到 Git,**請勿寫入成績、學號、個資、密碼或 Token**。

## 基本資料

| 項目 | 內容 |
|---|---|
| 課程 | 圖型識別(AIIA50260) |
| 學期 | 2026 秋季(第 1 週起始 2026-09-07) |
| Repo | ndhuccc/pr-2026-fall |
| Repo 可見度 | Public（本次 doctor 實測；未更改可見度） |
| 使用的 agent 工具 | Codex（本次；GitHub 連線） |
| agent 能力等級 | Codex 受管雲端；git、gh 與本機建置可執行，已驗證登入與同步 |

## 建立學期的檢查表(AGENTS.md §3)

- [x] Step 1 老師有 GitHub 帳號
- [x] Step 2 用範本建立學期 Repo(2-A 自動完成:ndhuccc/pr-2026-fall)
- [x] Step 3 agent 取得 Repo 存取(gh clone)
- [x] Step 4 完成訪談,產生 `semester.toml`
- [x] Step 5 套用設定;網站建置與實驗測試驗證通過(starter 27 失敗、solution 27 通過)
- [x] Step 6 提交並推送(commit 945b993)
- [x] Step 7a 啟用 Pages(Source: GitHub Actions),網址 https://ndhuccc.github.io/pr-2026-fall/
- [x] Step 7b 開啟 Discussions
- [x] Step 7c 手動觸發 `deploy-site` 並確認網站可開(run 37861833169 成功,網站回應 200)
- [x] Step 8 初始化內容(週次與放假處理、課綱與評分、第 1 週講義、解答釋出日不適用因無實驗)。HW01 與專題里程碑保留範本內容,待之後改寫。
- [x] Step 9 向老師總結(2026-10-09 完成)

## 待辦事項

- [x] Feature Generation I：KP01–KP09 九份本機講義草稿完成，已整合第 10 週課表並完成本批驗證。
- [x] Feature Generation I 九份講義已提交推送（3c2157755a2dab61a0bdb84af1a3fda73c708be1）；九個 KP 的18份中英文原生簡報依 jbd-maker 2.3.1 完成。
- [x] 教師明確授權本輪將18份簡報提交推送至本課程；原生檔放入 slides/，課表補齊中英文連結。
- [ ] 教師後續教學內容審閱；代理圖像／遷移審查不代表真人學習成效。
- [x] 教師授權同步 2.4.1 重製版 KP01–KP09 中英文18份審閱稿；沿用 `slides/` 正式檔名，保留 KP01、KP02 最新修正。
- [ ] 2.4.1 本批最終 F 教學稽核：304個教學頁項目待執行；獨立圖像／遷移盲審依教師指示暫緩，真人學習驗證未做。

- [ ] 第2週 KP09漫畫版：在可開本機檔案的簡報島／播放器驗證Open、17張漫畫播放、reticle與PDF；目前Chrome擴充功能檔案存取權限阻擋。完整設計稽核差異見漫畫REPORT。

- [ ] 第2週 KP08 漫畫版：原生 Open／12張漫畫播放／PDF 驗收仍待完成；本次兩種檔案選擇操作均逾時。原稿概念差異及設計稽核結果見漫畫 REPORT.md。

- [ ] 第 2 週 KP07 漫畫版：原生簡報島 Open／逐頁播放／PDF 驗收；目前 Chrome 擴充功能未允許檔案存取，匯入未完成。完整設計稽核的既存問題及 W03／W04 版面規則差異見漫畫 REPORT.md。

- [ ] 第3章 KP01：教師在 JianBauDau 實際檢查 Open、1280×720／1920×1080 播放、編輯器 reticle 與 SVG 的 PDF 匯出；近似預覽不能代替。
- [x] 第3章 KP06–KP16：16 個知識點的講義與簡報（含漫畫版）均已建立並提交（一 KP 一份講義、一份簡報；依實際檔案核對，2026-10-17）。
- [ ] 第3章 KP02–KP16：JianBauDau 實際播放、編輯器 reticle 與投影片 PDF 匯出仍待確認（講義與簡報檔案均已建立）。

- [x] 教師同意將第 2 週其餘七份自主學習投影片與講義連結儲存並同步至雲端（2026-10-09）。
- [ ] 尚待確認 PDF 匯出與編輯器 Scene mode 的 reticle 顯示；播放器的雙尺寸逐頁檢查已完成。

## 決策與異動紀錄

- 2026-12-26（Asia/Taipei）— 老師同意同步兩門課網站；本 Repo 僅同步 PR 兩班已確認的期末考範圍及 HW03 個人專題公告（e 學苑 CSIE55000 討論 46587、46589；AIIA50260 討論 46588、46590）。期末日期仍為 12/28、HW02 截止未動；未推定 HW03 截止日期、影片長度、考試時間/用品、現場發表或評分新政策。只更新公告及索引，不改學生 Repo、LabTube 或評分。已從 GitHub 主分支準備，部署結果另行驗證。

- 2026-12-22（Asia/Taipei）— 投影片下載頁改用公開 Releases API 查詢 `ndhuccc/IDL115` 最新正式 Player 版本，同時核對兩個 Windows 資產，必要時可從 GitHub 發行頁手動下載。播放器換版時，課程網站無須重新部署。

- 2026-12-22（Asia/Taipei）— 投影片下載頁及格式說明的 Windows 免安裝版與安裝版連結更新為 JianBauDau Player 1.0.12，資產來自 `ndhuccc/IDL115` 的正式版本 `player-v1.0.12`。

- 2026-12-14（Asia/Taipei）— 依老師要求提交第 10 週 KP01 講義的公式更正（`E_{mathrm{R1}}`、`E_{mathrm{R3}}` 補上反斜線為 `\mathrm`）。

- 2026-12-14（Asia/Taipei）— 依老師要求移除第 11 週 KP08–KP10（相關匹配加速、可變形樣板兩份）：講義 3 份、簡報 6 份（含 `-en`）、圖 6 張刪除；老師再要求把原 KP11（內容檢索與相關性回饋）改編號為 KP08：講義、簡報（含 `-en`）、2 張圖檔名改為 `lec11-kp08-retrieval-feedback*`，講義內文與簡報標籤的 KP11 改 KP08（講義來源網址的 `#kp11` 錨點是外部教材，未改）；`schedule.md` 第 11 週第三列為 KP07–KP08；KP07／KP08 前後單元連結互連。`build_docs.py` + `mkdocs build` 無 WARNING／ERROR，`sync_nav.py --strict` 通過。

- 2026-12-07（Asia/Taipei）— 依老師授權，將 KP26 繁中簡報 `slides/lec05-kp26-imbalance.jbd.json` 換成新版 v2（來源：Google Drive `Works/PR115/w6/PR115-W06-KP26-imbalance-v2.jbd.json`，12,718,012 bytes，sha256 開頭 823E9EF0）。沿用原檔名與網址；其他 KP、英文版均未動。為通過 `check_slides.py`，照前例做最小修正：移除未使用的外層取景框 `frame-u01`（`scene-u01` 改為根場景，步驟不變），48 個 0 毫秒切換時間調為 180 毫秒；其餘內容與來源逐欄比對一致（重新序列化後檔案 12,673,478 bytes，sha256 開頭 181B3ABD）。本機 build_docs + mkdocs build 通過（僅既有的漫畫 REPORT 連結警告）。
- 2026-12-07（Asia/Taipei）— 依老師授權，將第 6 週 KP13–KP26 共 14 份繁中簡報換成 12/07 上 Cardlet 看板 X7K6D9 的最新版（來源：Google Drive `Works/PR115/w6/`，KP26 取 `KP26 附件/` 內 12,508,250 bytes 版）。沿用既有檔名 `slides/lec05-kpNN-*.jbd.json`，網址與連結不變；英文版未動。為通過 `check_slides.py`，照 12/05 先例做最小修正：13 份移除未使用的外層取景框 `frame-u01`（子場景改為根場景，步驟不變；KP25 無此問題）；KP14/15/19/20/22/23/24/25 共 706 個過短切換時間（0 或 110 毫秒）調為 180 毫秒。KP13、KP25 的「疑似學號」警告為內嵌音檔與 base64 的雜湊片段，不是個資。本機 build_docs + mkdocs build 通過。

- 2026-12-05（Asia/Taipei）— 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.11（`ndhuccc/IDL115` 的 `player-v1.0.11`，修正 1.0.10 的 Tab／Shift+Tab 換頁，同一畫面的多個步驟算一頁），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。公開下載已實際下載並核對 SHA-256；本機網站建置及產出的下載連結檢查通過。執行檔來源與測試紀錄見 Release 的 `build-report.json`。

- 2026-12-05（Asia/Taipei）— 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.10（`ndhuccc/IDL115` 的 `player-v1.0.10`，新增 Tab／Shift+Tab 換頁），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。執行檔來源與測試紀錄見 Release 的 `build-report.json`。

- 2026-12-05（Asia/Taipei）— 依教師確認，將看板的 17 份繁中簡報同步至課程網站。涵蓋 KP01–KP07、KP13、KP15、KP16、KP18–KP20、KP23–KP26。維持既有網址，保留 1,424 段旁白與高光設定。為符合播放檔檢查，將過短的切換時間調為 180 毫秒，並移除 KP02、KP03 各一個未使用的外層取景框。

- 2026-11-30（Asia/Taipei）— 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.9（`ndhuccc/IDL115` 的 `player-v1.0.9`），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。公開下載已實際下載並核對 SHA-256；本機網站建置及產出的下載連結檢查通過。執行檔來源與測試紀錄見 Release 的 `build-report.json`。`doctor.py` 仍回報既有的 ❌：`lec05-kp03-polyhedral-codes.jbd.json` 的 Frame `frame-codes` 沒有對應的 step，與本次無關，未處理。

- 2026-11-29 — 更新 `assignment-quiz` 技能，出題時可選每人 3 題簡答（`labtube.quiz.v1`）或每人 10 題單選（`labtube.quiz.v2`）。單選方案提供 Bloom 層次、錯誤選項設計、正解核對與自動評分流程。兩種題檔均已用示例驗證，LabTube 相關測試 124 項通過。

- 2026-11-29（Asia/Taipei）— 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.8（`ndhuccc/IDL115` 的 `player-v1.0.8`），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。兩個公開下載均已實際下載並核對 SHA-256；本機網站建置及產出的下載連結檢查通過。執行檔來源與測試紀錄見 Release 的 `build-report.json`。`doctor.py` 另回報既有的 ❌：`lec05-kp03-polyhedral-codes.jbd.json` 的 Frame `frame-codes` 沒有對應的 step，與本次無關，未處理。

- 2026-11-24 15:24（Asia/Taipei）— 更新第 7 週 KP04〈ROC 曲線與 AUC〉中文簡報（`slides/lec07-kp04-roc-auc.jbd.json`）為 `infographic-maker` + `infographic-highlight-voiceover` 修訂版（v2）：5 頁、50 步（49 步 EdgeTTS 配音、38 個琥珀高光框），依審閱意見補強公式與算例並修正版面與語速。檔名與既有連結不變。

- 2026-11-24 14:17（Asia/Taipei） 更新 KP05〈可分離性分數〉基礎配音簡報，涵蓋 C01–C08，共 10 頁、91 段旁白。學生可從 KP05 講義開啟配音版，或從投影片下載頁取得原生檔。

- 2026-11-24 13:25（Asia/Taipei） 更新 KP04〈ROC 曲線與 AUC〉基礎配音簡報，涵蓋 C01–C08，共 10 頁、93 段旁白。學生可從 KP04 講義開啟網頁版，或從投影片下載頁取得原生檔。

- 2026-11-24（Asia/Taipei）— 更新 KP03〈統計檢定〉中文版原生簡報與離線 HTML，並在講義開頭加入播放連結。新版涵蓋 12 頁圖解與 141 段逐句配音。

- 2026-11-24（Asia/Taipei）— 更新 KP02〈前置處理〉中文版原生簡報與離線 HTML，沿用講義原有的播放連結。新版以 14 頁圖解和 152 段配音逐句標示講解中的圖元。

- 2026-11-24 04:56（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp11-pruning-regularization.jbd.json。來源任務 `kp11-highlight-voiceover`（確認：使用者 2026-11-24 於對話指示「繼續逐一處理KP08-KP10，不必經我確認即可配音」（延續 KP07「完成後取代網站上的 KP07」的做法））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-24 04:50（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp12-weight-sharing.jbd.json。來源任務 `kp12-highlight-voiceover`（確認：使用者 2026-11-24 於對話指示「繼續逐一處理KP08-KP10，不必經我確認即可配音」（延續 KP07「完成後取代網站上的 KP07」的做法））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-24 01:36（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp09-cost-functions.jbd.json。來源任務 `kp09-highlight-voiceover`（確認：使用者 2026-11-24 於對話指示「繼續逐一處理KP08-KP10，不必經我確認即可配音」（延續 KP07「完成後取代網站上的 KP07」的做法））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-24 01:23（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp08-backprop-speedups.jbd.json。來源任務 `kp08-highlight-voiceover`（確認：使用者 2026-11-24 於對話指示「繼續逐一處理KP08-KP10，不必經我確認即可配音」（延續 KP07「完成後取代網站上的 KP07」的做法））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-24 01:22（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp10-network-size.jbd.json。來源任務 `kp10-highlight-voiceover`（確認：使用者 2026-11-24 於對話指示「繼續逐一處理KP08-KP10，不必經我確認即可配音」（延續 KP07「完成後取代網站上的 KP07」的做法））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-24 00:44（Asia/Taipei）— 第五週 KP07〈反向傳播的演算法〉中文簡報換成新製作的資訊圖表高光配音版（jbd-maker week05-v19 infographic-maker 1.6.0 九頁；week05-v20 infographic-highlight-voiceover 1.6.1，231 步、女聲約 19.8 分鐘）；老師 2026-11-23 於對話指示「確認，開始配音，完成後取代網站上的 KP07」。檔名不變；英文版 -en 未更動；投影片下載頁的 KP07 影片仍是舊版簡報錄製。

- 2026-11-23 23:22（Asia/Taipei）— 第五週 KP01–KP02 依高光配音技能 1.6.1 更新琥珀色高光框與 MP4。KP01 調整框距，將網站上的 30 步影片換成與簡報同步的 186 步版。KP02 修正小點及輸入節點 x₁ 的高光圖層，保留原有 127 步配音。

- 2026-11-23 23:10（Asia/Taipei）— 第五週 KP04–KP07 依高光配音技能 1.6.1 更新琥珀色高光框與 MP4。四份簡報使用 25% 琥珀色底。KP06 依現行 264 步有聲版調整框距，並以該版內嵌旁白重製十章影片。

- 2026-11-23 22:03（Asia/Taipei）— 第五週 KP03〈多條線的編碼〉以高光配音技能 1.6.1 更新 92 個高光框，琥珀色底統一為 25%，並調整 6 個小點標記的圖層。原有 94 個旁白步驟沿用，影片同步更新。

- 2026-11-23 21:46（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp02-two-layer-perceptron.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「把 KP02 的取景框拿掉再換上」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:18（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp13-generalized-linear.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:17（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec15-kp01-validity-intro.jbd.json、slides/lec15-kp02-external-indices.jbd.json、slides/lec15-kp03-internal-indices.jbd.json、slides/lec15-kp04-relative-criteria.jbd.json、slides/lec15-kp05-dunn-hubert.jbd.json、slides/lec15-kp06-db-information.jbd.json、slides/lec15-kp07-clustering-tendency.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:17（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 8 份成品配送到本課程：slides/lec14-kp01-kmeans.jbd.json、slides/lec14-kp02-kmedoids.jbd.json、slides/lec14-kp03-hierarchical-gas.jbd.json、slides/lec14-kp04-linkage.jbd.json、slides/lec14-kp05-monotonicity-graph.jbd.json、slides/lec14-kp06-cophenetic-divisive.jbd.json、slides/lec14-kp07-cut-level.jbd.json、slides/lec14-kp08-large-data-hierarchical.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:17（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec13-kp01-hidden-states.jbd.json、slides/lec13-kp02-hmm-definition.jbd.json、slides/lec13-kp03-forward-backward.jbd.json、slides/lec13-kp04-best-path.jbd.json、slides/lec13-kp05-baum-welch.jbd.json、slides/lec13-kp06-viterbi-reestimation.jbd.json、slides/lec13-kp07-continuous-hmm.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:17（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec12-kp01-context.jbd.json、slides/lec12-kp02-sequence-bayes.jbd.json、slides/lec12-kp03-markov-chain.jbd.json、slides/lec12-kp04-viterbi.jbd.json、slides/lec12-kp05-viterbi-example.jbd.json、slides/lec12-kp06-equalization-isi.jbd.json、slides/lec12-kp07-state-fsm.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:17（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 11 份成品配送到本課程：slides/lec11-kp01-motivation.jbd.json、slides/lec11-kp02-grid-path.jbd.json、slides/lec11-kp03-dp-bellman.jbd.json、slides/lec11-kp04-edit-distance.jbd.json、slides/lec11-kp05-dtw-setup.jbd.json、slides/lec11-kp06-dtw-constraints.jbd.json、slides/lec11-kp07-cross-correlation.jbd.json、slides/lec11-kp08-correlation-speedup.jbd.json、slides/lec11-kp09-deformable-energy.jbd.json、slides/lec11-kp10-deformable-formulas.jbd.json、slides/lec11-kp11-retrieval-feedback.jbd.json。來源任務 `zindex-fix`（確認：使用者 2026-11-23 於對話指示「其餘 110 份也批次修好」並換上課程網站）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:16（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp06-backprop-gradient.jbd.json。來源任務 `kp06-highlight-voiceover`（確認：使用者 2026-11-23 於對話指示「都換上課程網站」（v2：zIndex 整數、點上淡色底））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 21:16（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp01-xor.jbd.json。來源任務 `kp01-highlight-voiceover`（確認：使用者 2026-11-23 於對話指示「都換上課程網站」（v2：zIndex 整數、點上淡色底））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 20:58（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp01-xor.jbd.json。來源任務 `kp01-highlight-voiceover`（確認：使用者 2026-11-23 於對話要求「把 KP01 換進課程網站」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23 13:25（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp06-backprop-gradient.jbd.json。來源任務 `kp06-highlight-voiceover`（確認：使用者 2026-11-23 於對話要求以此版取代課程網站 KP06 簡報）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-23（Asia/Taipei）— 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.7（`ndhuccc/IDL115` 的 `player-v1.0.7`），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。兩個公開下載均已實際下載並核對 SHA-256；本機網站建置及產出的下載連結檢查通過。執行檔來源與測試紀錄見 Release 的 `build-report.json`。

- 2026-11-22 21:27（Asia/Taipei）— 依第五週講義逐一重製 KP01–KP12 中文原生簡報與配音，取代原有 12 份 JBD。課程網站第五週「影片」欄提供各 KP 的 Cloudflare MP4 播放與下載連結。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec15-kp01-validity-intro.jbd.json、slides/lec15-kp02-external-indices.jbd.json、slides/lec15-kp03-internal-indices.jbd.json、slides/lec15-kp04-relative-criteria.jbd.json、slides/lec15-kp05-dunn-hubert.jbd.json、slides/lec15-kp06-db-information.jbd.json、slides/lec15-kp07-clustering-tendency.jbd.json。來源任務 `amber-recolor`（確認：老師 2026-11-22 於對話指示「舊的也都改琥珀色」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 8 份成品配送到本課程：slides/lec14-kp01-kmeans.jbd.json、slides/lec14-kp02-kmedoids.jbd.json、slides/lec14-kp03-hierarchical-gas.jbd.json、slides/lec14-kp04-linkage.jbd.json、slides/lec14-kp05-monotonicity-graph.jbd.json、slides/lec14-kp06-cophenetic-divisive.jbd.json、slides/lec14-kp07-cut-level.jbd.json、slides/lec14-kp08-large-data-hierarchical.jbd.json。來源任務 `amber-recolor`（確認：老師 2026-11-22 於對話指示「舊的也都改琥珀色」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec13-kp01-hidden-states.jbd.json、slides/lec13-kp02-hmm-definition.jbd.json、slides/lec13-kp03-forward-backward.jbd.json、slides/lec13-kp04-best-path.jbd.json、slides/lec13-kp05-baum-welch.jbd.json、slides/lec13-kp06-viterbi-reestimation.jbd.json、slides/lec13-kp07-continuous-hmm.jbd.json。來源任務 `amber-recolor`（確認：老師 2026-11-22 於對話指示「舊的也都改琥珀色」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec12-kp01-context.jbd.json、slides/lec12-kp02-sequence-bayes.jbd.json、slides/lec12-kp03-markov-chain.jbd.json、slides/lec12-kp04-viterbi.jbd.json、slides/lec12-kp05-viterbi-example.jbd.json、slides/lec12-kp06-equalization-isi.jbd.json、slides/lec12-kp07-state-fsm.jbd.json。來源任務 `amber-recolor`（確認：老師 2026-11-22 於對話指示「舊的也都改琥珀色」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 11 份成品配送到本課程：slides/lec11-kp01-motivation.jbd.json、slides/lec11-kp02-grid-path.jbd.json、slides/lec11-kp03-dp-bellman.jbd.json、slides/lec11-kp04-edit-distance.jbd.json、slides/lec11-kp05-dtw-setup.jbd.json、slides/lec11-kp06-dtw-constraints.jbd.json、slides/lec11-kp07-cross-correlation.jbd.json、slides/lec11-kp08-correlation-speedup.jbd.json、slides/lec11-kp09-deformable-energy.jbd.json、slides/lec11-kp10-deformable-formulas.jbd.json、slides/lec11-kp11-retrieval-feedback.jbd.json。來源任務 `amber-recolor`（確認：老師 2026-11-22 於對話指示「舊的也都改琥珀色」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-22 14:12（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp13-generalized-linear.jbd.json。來源任務 `kp13-voiceover`（確認：老師 2026-11-22 於對話指示「取代網站上的 KP13」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-20（Asia/Taipei）— 老師指定以「星與棒」2 頁圖解取代 slides/lec05-kp15-polynomial.jbd.json 的第 4 頁「項數公式」(原頁備份在 git 歷史)。新頁由 text-to-jbd-infographic-deck 技能製作(非 jbd-maker 配送);audit 新頁 0 缺失(全檔另有既有的 14 項項目 3 警示,非本次造成);英文版 -en 簡報已同步更換(新頁稽核 0 缺失)。
- 2026-11-18（Asia/Taipei）— 老師要求在投影片下載頁提供影片下載（原本想用 iframe 嵌進簡報，JBD 的 embed 節點未被網頁版轉換器支援、播放器支援度未確認，改採下載欄）。新增 `slides/videos.toml`（21 支第 2 週影片，deck→slug→片名）；修改 `scripts/build_docs.py`：`write_slides_index` 在有影片的週多一欄「影片」（▶ 片名＝新分頁播放，「下載」＝網址加 `?dl=1`，由影片 Worker 回 Content-Disposition: attachment），`videos.toml` 不發佈、不列入「其他檔案」。影片本體不在本 repo：Cloudflare R2 bucket `pr-2026-fall-videos` + Worker `videos`，原始碼與上架技能在 ndhuccc/motion-explainer。驗證：本機 build_docs + mkdocs build，第 2 週表格 4 欄、9 列、42 個連結，第 3 週仍 3 欄。
- 2026-11-17（Asia/Taipei）— 老師同意讓網頁版簡報能播影片：修改 `.agents/skills/slides-to-html`（`scripts/jbd_to_html.mjs` 支援 `video` 節點、`SKILL.md` 更新說明）。以本機轉換 222 份簡報驗證：全部成功；KP14 網頁版第 1 頁影片可點播放、點影片不換頁、換頁自動暫停。上一筆 KP14 配送已提交並推送（bee4cb6），網站已提供新版。

- 2026-11-17 05:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp14-hard-margin.jbd.json。來源任務 `kp14-svm-video`（確認：使用者 2026-11-16 於 Claude Code 對話看過新第 1 頁原生播放器截圖後指示「配送到課程網站，取代現行版」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-16 13:57（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 2 份成品配送到本課程：slides/lec03-kp15-soft-margin.jbd.json、slides/lec03-kp16-multiclass-ecoc.jbd.json。來源任務 `en-decks`（確認：使用者 2026-11-16 於對話回覆「好,KP16也一樣」：KP15、KP16 中文簡報以 HyperFrames 轉 JBD 輕量版取代）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-16 08:16（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec05-kp07-backprop-algorithm.jbd.json。來源任務 `kp07-review-revision`（確認：使用者 2026-11-16 於對話說「上架」，並選擇取代同名舊版）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-16 08:16（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 6 份成品配送到本課程：slides/lec05-kp01-xor.jbd.json、slides/lec05-kp02-two-layer-perceptron.jbd.json、slides/lec05-kp03-polyhedral-codes.jbd.json、slides/lec05-kp04-three-layer-perceptron.jbd.json、slides/lec05-kp05-constructive-methods.jbd.json、slides/lec05-kp06-backprop-gradient.jbd.json。來源任務 `plate-width`（確認：使用者 2026-11-16 於對話說「上架」，並選擇取代同名舊版）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-16（Asia/Taipei）— 依老師指示將第 5 週 KP08–KP12 列為自主學習：補標 KP09（schedule.md 中英連結與備註）；`CHANGELOG.md` 已記錄。
- 2026-11-16（Asia/Taipei）— 依老師指示移除第 3 週 KP14 硬間隔 SVM 基礎版簡報（中、英兩份），`schedule.md` 移除對應連結與備註；`CHANGELOG.md` 已記錄。
- 2026-11-16 04:05（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp13-logistic.jbd.json。來源任務 `kp13-review-revision`（確認：使用者 2026-11-16 於 Claude Code 對話上傳修正後的 KP13 簡報並要求「將簡報推送到課程」；同名檔經詢問選擇「取代既有檔」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-15 14:16（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 2 份成品配送到本課程：slides/lec03-kp13-logistic.jbd.json、slides/lec03-kp14-hard-margin.jbd.json。來源任務 `hyperframes-to-jbd`（確認：使用者 2026-11-15 於對話指示「把這二份JBD推送到課程網站」（v3），並選擇取代現行同名簡報；講者備註為旁白逐字稿，可公開）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-15 00:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 12 份成品配送到本課程：slides/lec03-kp01-pilot-en.jbd.json、slides/lec03-kp02-batch-perceptron-en.jbd.json、slides/lec03-kp03-convergence-en.jbd.json、slides/lec03-kp07-mse-projection-en.jbd.json、slides/lec03-kp08-lms-en.jbd.json、slides/lec03-kp09-least-squares-en.jbd.json、slides/lec03-kp11-mse-posterior-en.jbd.json、slides/lec03-kp12-bias-variance-en.jbd.json、slides/lec03-kp13-logistic-en.jbd.json、slides/lec03-kp14-hard-margin-en.jbd.json、slides/lec03-kp15-soft-margin-en.jbd.json、slides/lec03-kp16-multiclass-ecoc-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec15-kp01-validity-intro-en.jbd.json、slides/lec15-kp02-external-indices-en.jbd.json、slides/lec15-kp03-internal-indices-en.jbd.json、slides/lec15-kp04-relative-criteria-en.jbd.json、slides/lec15-kp05-dunn-hubert-en.jbd.json、slides/lec15-kp06-db-information-en.jbd.json、slides/lec15-kp07-clustering-tendency-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 8 份成品配送到本課程：slides/lec14-kp01-kmeans-en.jbd.json、slides/lec14-kp02-kmedoids-en.jbd.json、slides/lec14-kp03-hierarchical-gas-en.jbd.json、slides/lec14-kp04-linkage-en.jbd.json、slides/lec14-kp05-monotonicity-graph-en.jbd.json、slides/lec14-kp06-cophenetic-divisive-en.jbd.json、slides/lec14-kp07-cut-level-en.jbd.json、slides/lec14-kp08-large-data-hierarchical-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec13-kp01-hidden-states-en.jbd.json、slides/lec13-kp02-hmm-definition-en.jbd.json、slides/lec13-kp03-forward-backward-en.jbd.json、slides/lec13-kp04-best-path-en.jbd.json、slides/lec13-kp05-baum-welch-en.jbd.json、slides/lec13-kp06-viterbi-reestimation-en.jbd.json、slides/lec13-kp07-continuous-hmm-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec12-kp01-context-en.jbd.json、slides/lec12-kp02-sequence-bayes-en.jbd.json、slides/lec12-kp03-markov-chain-en.jbd.json、slides/lec12-kp04-viterbi-en.jbd.json、slides/lec12-kp05-viterbi-example-en.jbd.json、slides/lec12-kp06-equalization-isi-en.jbd.json、slides/lec12-kp07-state-fsm-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 11 份成品配送到本課程：slides/lec11-kp01-motivation-en.jbd.json、slides/lec11-kp02-grid-path-en.jbd.json、slides/lec11-kp03-dp-bellman-en.jbd.json、slides/lec11-kp04-edit-distance-en.jbd.json、slides/lec11-kp05-dtw-setup-en.jbd.json、slides/lec11-kp06-dtw-constraints-en.jbd.json、slides/lec11-kp07-cross-correlation-en.jbd.json、slides/lec11-kp08-correlation-speedup-en.jbd.json、slides/lec11-kp09-deformable-energy-en.jbd.json、slides/lec11-kp10-deformable-formulas-en.jbd.json、slides/lec11-kp11-retrieval-feedback-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 2 份成品配送到本課程：slides/lec03-kp12-bias-variance-basic-en.jbd.json、slides/lec03-kp14-hard-margin-basic-en.jbd.json。來源任務 `en-slides`（確認：使用者 2026-11-14 在對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 08:40（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：lectures/lec15-kp07-clustering-tendency.md。來源任務 `lecture`（確認：使用者 2026-11-14 於對話中回覆「講義要順便改，然後推送講義和簡報」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 08:40（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec15-kp01-validity-intro.jbd.json、slides/lec15-kp02-external-indices.jbd.json、slides/lec15-kp03-internal-indices.jbd.json、slides/lec15-kp04-relative-criteria.jbd.json、slides/lec15-kp05-dunn-hubert.jbd.json、slides/lec15-kp06-db-information.jbd.json、slides/lec15-kp07-clustering-tendency.jbd.json。來源任務 `voiceover`（確認：使用者 2026-11-14 於對話中回覆「講義要順便改，然後推送講義和簡報」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 07:41（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 28 份成品配送到本課程：lectures/lec15-kp01-validity-intro.md、assets/figures/lec15-kp01-validity-intro-f1-imposed-structure.png、assets/figures/lec15-kp01-validity-intro-f2-three-directions.png、assets/figures/lec15-kp01-validity-intro-f3-monte-carlo.png、lectures/lec15-kp02-external-indices.md、assets/figures/lec15-kp02-external-indices-f1-pair-counts.png、assets/figures/lec15-kp02-external-indices-f2-example-16-2.png、assets/figures/lec15-kp02-external-indices-f3-partition-vs-proximity.png、lectures/lec15-kp03-internal-indices.md、assets/figures/lec15-kp03-internal-indices-f1-concordance.png、assets/figures/lec15-kp03-internal-indices-f2-cpcc.png、assets/figures/lec15-kp03-internal-indices-f3-single-clustering.png、lectures/lec15-kp04-relative-criteria.md、assets/figures/lec15-kp04-relative-criteria-f1-flat-range.png、assets/figures/lec15-kp04-relative-criteria-f2-knee.png、assets/figures/lec15-kp04-relative-criteria-f3-knee-grid.png、lectures/lec15-kp05-dunn-hubert.md、assets/figures/lec15-kp05-dunn-hubert-f1-dunn-parts.png、assets/figures/lec15-kp05-dunn-hubert-f2-indices-vs-m.png、assets/figures/lec15-kp05-dunn-hubert-f3-noise.png、lectures/lec15-kp06-db-information.md、assets/figures/lec15-kp06-db-information-f1-db-hand.png、assets/figures/lec15-kp06-db-information-f2-db-vs-m.png、assets/figures/lec15-kp06-db-information-f3-information.png、lectures/lec15-kp07-clustering-tendency.md、assets/figures/lec15-kp07-clustering-tendency-f1-three-patterns.png、assets/figures/lec15-kp07-clustering-tendency-f2-boundary-effect.png、assets/figures/lec15-kp07-clustering-tendency-f3-tests.png。來源任務 `lecture`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 05:19（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 8 份成品配送到本課程：slides/lec14-kp01-kmeans.jbd.json、slides/lec14-kp02-kmedoids.jbd.json、slides/lec14-kp03-hierarchical-gas.jbd.json、slides/lec14-kp04-linkage.jbd.json、slides/lec14-kp05-monotonicity-graph.jbd.json、slides/lec14-kp06-cophenetic-divisive.jbd.json、slides/lec14-kp07-cut-level.jbd.json、slides/lec14-kp08-large-data-hierarchical.jbd.json。來源任務 `voiceover`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall，授權推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-14 03:57（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 30 份成品配送到本課程：lectures/lec14-kp01-kmeans.md、assets/figures/lec14-kp01-kmeans-f1-iterations.png、assets/figures/lec14-kp01-kmeans-f2-local-minimum.png、assets/figures/lec14-kp01-kmeans-f3-imbalanced.png、lectures/lec14-kp02-kmedoids.md、assets/figures/lec14-kp02-kmedoids-f1-medoid-vs-mean.png、assets/figures/lec14-kp02-kmedoids-f2-pam-swaps.png、assets/figures/lec14-kp02-kmedoids-f3-cost.png、lectures/lec14-kp03-hierarchical-gas.md、assets/figures/lec14-kp03-hierarchical-gas-f1-nested-merges.png、assets/figures/lec14-kp03-hierarchical-gas-f2-dendrograms.png、lectures/lec14-kp04-linkage.md、assets/figures/lec14-kp04-linkage-f1-chaining.png、assets/figures/lec14-kp04-linkage-f2-seven-methods.png、lectures/lec14-kp05-monotonicity-graph.md、assets/figures/lec14-kp05-monotonicity-graph-f1-crossover.png、assets/figures/lec14-kp05-monotonicity-graph-f2-threshold-graphs.png、assets/figures/lec14-kp05-monotonicity-graph-f3-mst.png、lectures/lec14-kp06-cophenetic-divisive.md、assets/figures/lec14-kp06-cophenetic-divisive-f1-ties.png、assets/figures/lec14-kp06-cophenetic-divisive-f2-cophenetic.png、assets/figures/lec14-kp06-cophenetic-divisive-f3-divisive.png、lectures/lec14-kp07-cut-level.md、assets/figures/lec14-kp07-cut-level-f1-lifetime.png、assets/figures/lec14-kp07-cut-level-f2-method1.png、assets/figures/lec14-kp07-cut-level-f3-three-groups.png、lectures/lec14-kp08-large-data-hierarchical.md、assets/figures/lec14-kp08-large-data-hierarchical-f1-cure.png、assets/figures/lec14-kp08-large-data-hierarchical-f2-rock.png、assets/figures/lec14-kp08-large-data-hierarchical-f3-chameleon.png。來源任務 `lecture`（確認：使用者 2026-11-13 於對話中回覆「KP08 自主學習，確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 20:06（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec13-kp01-hidden-states.jbd.json、slides/lec13-kp02-hmm-definition.jbd.json、slides/lec13-kp03-forward-backward.jbd.json、slides/lec13-kp04-best-path.jbd.json、slides/lec13-kp05-baum-welch.jbd.json、slides/lec13-kp06-viterbi-reestimation.jbd.json、slides/lec13-kp07-continuous-hmm.jbd.json。來源任務 `voiceover`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 17:59（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 21 份成品配送到本課程：lectures/lec13-kp01-hidden-states.md、assets/figures/lec13-kp01-hidden-states-f1-curtain.png、assets/figures/lec13-kp01-hidden-states-f2-path-probabilities.png、lectures/lec13-kp02-hmm-definition.md、assets/figures/lec13-kp02-hmm-definition-f1-left-to-right.png、assets/figures/lec13-kp02-hmm-definition-f2-transition-matrices.png、lectures/lec13-kp03-forward-backward.md、assets/figures/lec13-kp03-forward-backward-f1-alpha-beta-trellis.png、assets/figures/lec13-kp03-forward-backward-f2-gamma.png、lectures/lec13-kp04-best-path.md、assets/figures/lec13-kp04-best-path-f1-viterbi-trellis.png、assets/figures/lec13-kp04-best-path-f2-sum-vs-max.png、lectures/lec13-kp05-baum-welch.md、assets/figures/lec13-kp05-baum-welch-f1-likelihood-curve.png、assets/figures/lec13-kp05-baum-welch-f2-parameters.png、lectures/lec13-kp06-viterbi-reestimation.md、assets/figures/lec13-kp06-viterbi-reestimation-f1-segmentation.png、assets/figures/lec13-kp06-viterbi-reestimation-f2-cost-curve.png、lectures/lec13-kp07-continuous-hmm.md、assets/figures/lec13-kp07-continuous-hmm-f1-gaussian-mixture.png、assets/figures/lec13-kp07-continuous-hmm-f2-soft-vs-hard.png。來源任務 `lecture`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 13:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec12-kp01-context.jbd.json、slides/lec12-kp02-sequence-bayes.jbd.json、slides/lec12-kp03-markov-chain.jbd.json、slides/lec12-kp04-viterbi.jbd.json、slides/lec12-kp05-viterbi-example.jbd.json、slides/lec12-kp06-equalization-isi.jbd.json、slides/lec12-kp07-state-fsm.jbd.json。來源任務 `voiceover`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 09:55（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 20 份成品配送到本課程：lectures/lec12-kp01-context.md、assets/figures/lec12-kp01-context-f1-pointwise-vs-sequence.png、assets/figures/lec12-kp01-context-f2-three-influences.png、lectures/lec12-kp02-sequence-bayes.md、assets/figures/lec12-kp02-sequence-bayes-f1-explosion.png、assets/figures/lec12-kp02-sequence-bayes-f2-eight-scores.png、lectures/lec12-kp03-markov-chain.md、assets/figures/lec12-kp03-markov-chain-f1-transition-and-chain.png、assets/figures/lec12-kp03-markov-chain-f2-stationary.png、lectures/lec12-kp04-viterbi.md、assets/figures/lec12-kp04-viterbi-f1-trellis.png、lectures/lec12-kp05-viterbi-example.md、assets/figures/lec12-kp05-viterbi-example-f1-candidates.png、assets/figures/lec12-kp05-viterbi-example-f2-trellis.png、lectures/lec12-kp06-equalization-isi.md、assets/figures/lec12-kp06-equalization-isi-f1-eight-clusters.png、assets/figures/lec12-kp06-equalization-isi-f2-legal-transitions.png、lectures/lec12-kp07-state-fsm.md、assets/figures/lec12-kp07-state-fsm-f1-four-states.png、assets/figures/lec12-kp07-state-fsm-f2-scalar-trellis.png。來源任務 `lecture`（確認：使用者 2026-11-13 於對話中回覆「確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 08:32（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 11 份成品配送到本課程：slides/lec11-kp01-motivation.jbd.json、slides/lec11-kp02-grid-path.jbd.json、slides/lec11-kp03-dp-bellman.jbd.json、slides/lec11-kp04-edit-distance.jbd.json、slides/lec11-kp05-dtw-setup.jbd.json、slides/lec11-kp06-dtw-constraints.jbd.json、slides/lec11-kp07-cross-correlation.jbd.json、slides/lec11-kp08-correlation-speedup.jbd.json、slides/lec11-kp09-deformable-energy.jbd.json、slides/lec11-kp10-deformable-formulas.jbd.json、slides/lec11-kp11-retrieval-feedback.jbd.json。來源任務 `kp-split`（確認：使用者 2026-11-13 於對話中回覆「配送 11 份 KP 簡報並刪除舊總覽簡報」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 01:58（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec11-template-matching.jbd.json。來源任務 `voiceover`（確認：使用者 2026-11-12 於對話中回覆「配送配音版到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-13 00:52（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 34 份成品配送到本課程：lectures/lec11-kp01-motivation.md、assets/figures/lec11-kp01-motivation-f1-shift-scale.png、assets/figures/lec11-kp01-motivation-f2-distance-curve.png、assets/figures/lec11-kp01-motivation-f3-route-map.png、lectures/lec11-kp02-grid-path.md、assets/figures/lec11-kp02-grid-path-f1-grid.png、assets/figures/lec11-kp02-grid-path-f2-alignment.png、lectures/lec11-kp03-dp-bellman.md、assets/figures/lec11-kp03-dp-bellman-f1-example81.png、assets/figures/lec11-kp03-dp-bellman-f2-dp-table.png、lectures/lec11-kp04-edit-distance.md、assets/figures/lec11-kp04-edit-distance-f1-table.png、assets/figures/lec11-kp04-edit-distance-f2-candidates.png、lectures/lec11-kp05-dtw-setup.md、assets/figures/lec11-kp05-dtw-setup-f1-frames.png、assets/figures/lec11-kp05-dtw-setup-f2-linear-vs-dtw.png、lectures/lec11-kp06-dtw-constraints.md、assets/figures/lec11-kp06-dtw-constraints-f1-itakura.png、assets/figures/lec11-kp06-dtw-constraints-f2-love-vs-kiss.png、lectures/lec11-kp07-cross-correlation.md、assets/figures/lec11-kp07-cross-correlation-f1-heatmaps.png、assets/figures/lec11-kp07-cross-correlation-f2-hand-example.png、lectures/lec11-kp08-correlation-speedup.md、assets/figures/lec11-kp08-correlation-speedup-f1-log-search.png、assets/figures/lec11-kp08-correlation-speedup-f2-operations.png、lectures/lec11-kp09-deformable-energy.md、assets/figures/lec11-kp09-deformable-energy-f1-fits.png、assets/figures/lec11-kp09-deformable-energy-f2-tradeoff.png、lectures/lec11-kp10-deformable-formulas.md、assets/figures/lec11-kp10-deformable-formulas-f1-displacement.png、assets/figures/lec11-kp10-deformable-formulas-f2-external-energy.png、lectures/lec11-kp11-retrieval-feedback.md、assets/figures/lec11-kp11-retrieval-feedback-f1-gain.png、assets/figures/lec11-kp11-retrieval-feedback-f2-selection.png。來源任務 `lecture`（確認：使用者 2026-11-12 於對話中回覆「確認無誤，配送到 pr-2026-fall」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-12 — 依老師要求，投影片下載頁更新為 JianBauDau Player 1.0.6（`ndhuccc/IDL115` 的 `player-v1.0.6`），同時提供免安裝版與安裝版；同步 `scripts/build_docs.py`、`slides/FORMATS.md` 與異動紀錄。兩個公開下載均已實際下載並核對 SHA-256；本機網站建置及產出的下載連結檢查通過。執行檔來源與測試紀錄見 Release 的 `build-report.json`。

- 2026-11-11 08:33（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp12-bias-variance-basic.jbd.json。來源任務 `learning-first-skill-pilot-v01`（確認：使用者 2026-11-11 於對話回覆「好，配送並推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-10 18:42（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 2 份成品配送到本課程：slides/lec03-kp12-bias-variance-basic.jbd.json、slides/lec03-kp14-hard-margin-basic.jbd.json。來源任務 `learning-first-skill-pilot-v01`（確認：使用者 2026-11-10 於對話回覆「好，配送並推送」（確認以 KP12 配音版 v6、KP14 基礎版配音版 v5 取代課程 repo 同名的基礎版簡報））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-10 11:49（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 2 份成品配送到本課程：slides/lec03-kp12-bias-variance-basic.jbd.json、slides/lec03-kp14-hard-margin-basic.jbd.json。來源任務 `learning-first-skill-pilot-v01`（確認：使用者 2026-11-10 於對話要求「以新技能製作的圖型識別第三章的簡報配送到github課程網站」，選擇並存另取檔名、先改 LaTeX 並重新配音，並回答「好，配送並推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-09（Asia/Taipei）— 依 §5.12 更新 `schedule.md` 第 3 週三列的備註，反映已配送的新版簡報（推導頁與配音）；講義與簡報連結未變且皆指向現存檔案；英文版簡報尚未含新增推導頁，已在英文版說明註記。教師指示：「同步進度表」。

- 2026-11-09 10:08（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 12 份成品配送到本課程：slides/lec03-kp01-pilot.jbd.json、slides/lec03-kp02-batch-perceptron.jbd.json、slides/lec03-kp03-convergence.jbd.json、slides/lec03-kp07-mse-projection.jbd.json、slides/lec03-kp08-lms.jbd.json、slides/lec03-kp09-least-squares.jbd.json、slides/lec03-kp11-mse-posterior.jbd.json、slides/lec03-kp12-bias-variance.jbd.json、slides/lec03-kp13-logistic.jbd.json、slides/lec03-kp14-hard-margin.jbd.json、slides/lec03-kp15-soft-margin.jbd.json、slides/lec03-kp16-multiclass-ecoc.jbd.json。來源任務 `voiced-delivery-holdcap`（確認：使用者 2026-11-09 於對話要求「改正過得簡報送到課程repo」，並回答配送方式「解除30秒限制」（改以 holdMs 封頂 30000 ms 配送含配音版））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-09 10:08（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 12 份成品配送到本課程：slides/lec03-kp01-pilot.jbd.json、slides/lec03-kp02-batch-perceptron.jbd.json、slides/lec03-kp03-convergence.jbd.json、slides/lec03-kp07-mse-projection.jbd.json、slides/lec03-kp08-lms.jbd.json、slides/lec03-kp09-least-squares.jbd.json、slides/lec03-kp11-mse-posterior.jbd.json、slides/lec03-kp12-bias-variance.jbd.json、slides/lec03-kp13-logistic.jbd.json、slides/lec03-kp14-hard-margin.jbd.json、slides/lec03-kp15-soft-margin.jbd.json、slides/lec03-kp16-multiclass-ecoc.jbd.json。來源任務 `voiced-delivery-holdcap`（確認：使用者 2026-11-09 於對話要求「改正過得簡報送到課程repo」，並回答配送方式「解除30秒限制」（改以 holdMs 封頂 30000 ms 配送含配音版））；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 14:02（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 9 份成品配送到本課程：slides/lec10-kp01-feature-generation-motivation.jbd.json、slides/lec10-kp02-basis-projection.jbd.json、slides/lec10-kp03-pca-klt.jbd.json、slides/lec10-kp04-svd.jbd.json、slides/lec10-kp05-nmf.jbd.json、slides/lec10-kp06-manifold.jbd.json、slides/lec10-kp07-kernel-pca.jbd.json、slides/lec10-kp08-laplacian-eigenmaps.jbd.json、slides/lec10-kp09-lle-isomap.jbd.json。來源任務 `expert-first`（確認：Professor 2026-11-08: push and publish; replace nine Chinese decks, retain English）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-09 — 第 3 週 KP01–KP16 英文簡報（jbd-maker week03-v14／v15／v16／v17，expert-first）經教師指示配送並取代 `slides/` 同名 `-en` 檔；舊版備份於 `archive/slides-v1/`。KP09、KP11、KP13 的 check_slides WARN 為小數（非學號）。譯文未經英文母語者審稿。

- 2026-11-08 12:51（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：lectures/en/lec07-kp00-overview.md、lectures/en/lec07-kp02-preprocessing.md、lectures/en/lec07-kp03-hypothesis-tests.md、lectures/en/lec07-kp04-roc-auc.md、lectures/en/lec07-kp05-separability-fdr.md、lectures/en/lec07-kp06-subset-selection.md、lectures/en/lec07-kp07-search.md。來源任務 `en-lectures`（確認：使用者 2026-11-08 於對話指示「推送並且配送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:51（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 7 份成品配送到本課程：slides/lec07-kp00-overview-en.jbd.json、slides/lec07-kp02-preprocessing-en.jbd.json、slides/lec07-kp03-hypothesis-tests-en.jbd.json、slides/lec07-kp04-roc-auc-en.jbd.json、slides/lec07-kp05-separability-fdr-en.jbd.json、slides/lec07-kp06-subset-selection-en.jbd.json、slides/lec07-kp07-search-en.jbd.json。來源任務 `en-decks`（確認：使用者 2026-11-08 於對話指示「推送並且配送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 — 第 3 週 KP01–KP13 中文簡報（jbd-maker week03-v11／v12／v13，expert-first）經教師指示配送並取代 `slides/` 同名中文檔；舊版備份於 `archive/slides-v1/`。英文版仍是舊版，待重製。KP09、KP11、KP13 的 check_slides WARN 為小數（非學號），已確認。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp13-logistic.jbd.json。來源任務 `kp09-kp13-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp12-bias-variance.jbd.json。來源任務 `kp09-kp13-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp11-mse-posterior.jbd.json。來源任務 `kp09-kp13-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp10-conditional-mean.jbd.json。來源任務 `kp09-kp13-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp09-least-squares.jbd.json。來源任務 `kp09-kp13-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp08-lms.jbd.json。來源任務 `kp05-kp08-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp07-mse-projection.jbd.json。來源任務 `kp05-kp08-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:29（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp06-kesler.jbd.json。來源任務 `kp05-kp08-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:28（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp05-neuron-pocket.jbd.json。來源任務 `kp05-kp08-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:28（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp04-online-perceptron.jbd.json。來源任務 `kp01-kp04-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:28（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp03-convergence.jbd.json。來源任務 `kp01-kp04-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:28（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp02-batch-perceptron.jbd.json。來源任務 `kp01-kp04-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 12:28（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec03-kp01-pilot.jbd.json。來源任務 `kp01-kp04-expert-first`（確認：使用者 2026-11-08 說「推送到課程網站正確目錄」並選『取代舊中文版、舊版另存備份』『KP01–KP13 全部』）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08（Asia/Taipei）— 新增「自主學習 KP 以紫色字標示」機制：`mkdocs.yml` 開啟 `attr_list`、加入 `stylesheets/self-study.css`；`scripts/build_docs.py` 新增 `write_self_study_css()`（掃 `schedule.md` 的 `{ .self-study }` 產生樣式，含左側選單）。已標第 5、6 週 8 個 KP（講義、簡報、英文清單），其餘週待教師指定後由 agent 依 AGENTS.md §5.12 第 7 點標示。本機建置與畫面確認通過。已推送（e3b5d7b）後，教師發現「投影片下載」頁表格未變色；`write_slides_index()` 改為依 `self_study_stems()` 標紫並加圖例，本機畫面確認通過，待推送。

- 2026-11-08 10:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec07-kp01-why-select-en.jbd.json。來源任務 `kp01-deck`（確認：使用者 2026-11-08 於對話看過英文版預覽後說「無誤」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 10:22（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 1 份成品配送到本課程：slides/lec07-kp01-why-select.jbd.json。來源任務 `kp01-deck`（確認：使用者 2026-11-08 於對話看過預覽後說「推送」）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 09:34（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 10 份成品配送到本課程：lectures/lec07-kp01-why-select.md、lectures/en/lec07-kp01-why-select.md、assets/figures/lec07-kp01-why-select-f1-cost.png、assets/figures/lec07-kp01-why-select-f1-cost-en.png、assets/figures/lec07-kp01-why-select-f2-redundant.png、assets/figures/lec07-kp01-why-select-f2-redundant-en.png、assets/figures/lec07-kp01-why-select-f3-ratio.png、assets/figures/lec07-kp01-why-select-f3-ratio-en.png、assets/figures/lec07-kp01-why-select-f4-noise.png、assets/figures/lec07-kp01-why-select-f4-noise-en.png。來源任務 `lecture`（確認：使用者 2026-11-08 看過中文講義後指示：也要製作英文版，然後配送到 pr-2026-fall）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 09:11（Asia/Taipei）— 依「jbd-maker 中央工廠＋配送」流程，將 3 份成品配送到本課程：slides/lec03-kp14-hard-margin-expert.jbd.json、slides/lec03-kp15-soft-margin-expert.jbd.json、slides/lec03-kp16-multiclass-ecoc-expert.jbd.json。來源任務 `kp14-kp16-expert-first`（確認：使用者 2026-11-08 指示:先做測試配送,先不要替換舊版(測試用,不是『確認無誤』)）；本機複製完成，尚未提交／推送時請以 `deliver_to_course.py verify` 查實際狀態。

- 2026-11-08 09:10（Asia/Taipei）— 老師決定:`textbook-lecture-notes`、`diagram-design`、`page-to-teaching-diagram`、`slides-to-four-panel-comics` 轉入 jbd-maker 中央工廠(jbd-maker 原本沒有同名技能,未覆蓋任何既有技能;兩個課程 repo 的這四個技能內容相同)。本 repo 內這四個技能已停用(加 `DISABLED.md`,未刪檔);`AGENTS.md` §5.1 改為講義由 jbd-maker 的 SOP-10 製作、確認後配送。`.github/workflows/v3-portability.yml` 維持現狀。

- 2026-11-08 08:55（Asia/Taipei）— 依老師指示下架「漫畫版」簡報:將 `slides/` 頂層 19 份 `*-with-comics.jbd.json` 以 `git mv` 移到不發佈的 `slides/comics/`(檔案與歷史保留,可搬回);移除 `schedule.md` 與 `lectures/` 中指向它們的連結(四格漫畫圖集頁與報告仍保留,連結改指向 `slides/comics/`)。IDL 課程沒有標為漫畫版的已發布簡報,未動。`schedule.md` 內 `slides/lec07-kp01-why-select.jbd.json` 連結的檔案不存在,為本次之前就有的問題,未處理。

- 2026-11-08 08:47（Asia/Taipei）— 更正:`README.md` 是網站首頁(學生看得到),老師決定中央工廠＋配送的說明只放在 `AGENTS.md` §5.11,已從 `README.md` 移除該段。

- 2026-11-08 08:31（Asia/Taipei）— 老師決定:講義與簡報改由 jbd-maker 中央工廠製作,確認無誤後再配送到本課程。本 repo 製作類技能已停用(`image-to-jbd-page`、`prompt-to-jbd-page`、`self-study-teaching-deck`、`view-from-text`、`-v2`、`-v3`:加 `DISABLED.md` 並在 `SKILL.md` 的 `description` 標示,未刪檔);`AGENTS.md` §5.11 與 `README.md` 改寫為新流程;檢查腳本(`check_slides.py`、`slides-to-html`、`build_docs.py`)照舊使用。`.github/workflows/v3-portability.yml` 仍引用 `view-from-text-v3`,本次未改,是否移除待老師決定。`textbook-lecture-notes`、`diagram-design`、`page-to-teaching-diagram`、`slides-to-four-panel-comics` 本次未動。

- 2026-11-07 15:56（Asia/Taipei）— 依教師「把這些簡報推送到 pr-2026-fall github repo 內正確的目錄下」明確授權，更新 `slides/lec10-kp01-*.jbd.json` 至 `lec10-kp09-*.jbd.json` 的中英文共18份原生檔（reasoning-led-teaching-deck 2.4.1；324頁、1504停點）。KP01 使用 week10-v06/native v5，含「資料外洩」定義與 LaTeX 修正；KP02 使用 week10-v07/native v4，含 Step 32 等 LaTeX 修正；KP03–KP09 使用 week10-v04/native v3。18份課程副本與各自最新已檢查來源 SHA-256 完全相同，對應原生播放器報告共3026次前進／返回／循環觀察通過；未修改來源教學內容或轉場。課程格式 FAIL 0；6則 WARN 已逐項核對：KP05 中英的 `H@H.T`／`X@H.T`、KP09 中英的 `A@A.T` 是 NumPy 矩陣乘法，KP05 中英的 `212217858` 是損失值 `0.212217858` 的小數尾碼，均非電子郵件或學號。既有課表18條連結沿用，另明示本批為審閱稿。**最終 F 教學稽核仍有304個教學頁項目未執行**；教師暫不啟動獨立圖像／遷移盲審子代理，真人學習驗證未做，故本次授權同步不代表教學驗收通過。本機來源與雜湊明細：`/workspace/jbd-maker/outputs/pr-2026-fall/week10-v08/github-sync/source-manifest.json`。本輪課程 HTML 轉換18份成功，瀏覽器逐節點核對7426個文字節點及3026個前進／返回／循環揭示狀態全部通過（0公式錯誤、0圖片失敗、0外部請求、0自動縮字）；KP01 Step 61、KP02 Step 32 中英文另存截圖，中文截圖已檢視。網站18份HTML／JBD的課表與下載連結、JBD雜湊全數通過。`build_docs.py` 與一般 `mkdocs build` 成功；`mkdocs build --strict` 因遠端基線既有第7週KP01的3則失效連結警告未通過（導覽、講義連結、簡報連結），本次保留原有檔案與連結。doctor 前後同為第2週舊漫畫版的20個既有FAIL，新增FAIL 0。依教師明確授權提交推送main；遠端提交與自動部署結果以同步後實際回讀為準。


- 2026-11-06 19:52 — 第10週本輪發佈副本驗證完成：18份實際JBD雜湊均通過原生播放器前進／返回／循環，共1434次觀察；18份HTML的1736個字型節點及1416個前進／返回揭示狀態通過（0公式錯誤、0外部請求、0自動縮字）。18份HTML/JBD下載及課表連結皆存在；完整網站建置成功。課程格式FAIL 0，兩則NMF小數誤判已核對。依本輪明確授權提交推送，部署結果以同步後的Actions及網站實際回讀為準。


- 2026-11-06 19:43 — 依教師「一樣先把簡報提交推送」明確指示，發佈第10週 Feature Generation I 的KP01–KP09中英文原生簡報共18份，檔名與講義一致（`slides/lec10-kpNN-*.jbd.json`，英文加`-en`）。來源為 jbd-maker reasoning-led-teaching-deck 2.3.1（d45b75a）；190頁、708停點；發佈副本僅將轉場durationMs由120改成180毫秒以符合課程格式，所有nodes與教學內容逐項不變。前輪製作已有原生18份／1434次觀察、63項數值、1161段公式及獨立圖像／遷移審查；本輪對調整後的實際雜湊重新驗證原生播放、課程格式、HTML轉換與網站建置。新稿格式FAIL 0，KP05中英兩則疑似學號警告已核對為損失值0.000657273的小數尾碼，沒有學生資料。課表三列補每份中文簡報連結，新增第10週英文簡報清單；日期與截止備註不變。本次 doctor 的20個既存FAIL均屬第2週舊漫畫版，不是本批18份；保留既有檔案，未擴大修改。發布的實際提交與網站結果見交付回報。


- 2026-11-06 17:49 — 教師明確要求先將九份講義提交推送至本課程，再以 jbd-maker 新版技能製作各 KP 原生簡報。講義位於 `lectures/lec10-kp01-*.md` 至 `lec10-kp09-*.md`，20 圖及 3 支重建腳本位於 `assets/figures/`；課表中文短標題與生成的第 10 週導覽已對齊。同步前完整 `build_docs.py` 及 MkDocs 建置成功，未見 WARNING／ERROR；既有 INFO 提示保留。講義原有稽核 WARN 及試讀限制不因提交授權而視為解決。原生簡報將使用 jbd-maker 遠端最新 reasoning-led-teaching-deck 2.3.0，製作及驗收另行記錄。

- 2026-12-15 — 依教師要求將 `assignments/hw01/README.md` 與 `assignments/hw02/README.md` 改為中英雙語(中文段落後接斜體英文;標題、對應單元、發佈/截止日與表格欄位名稱不變,以免 LabTube 單元重複或檢查腳本失效)。重新產生 `assignments/labtube-import/assignments_hw01.json`、`assignments_hw02.json` 與合併檔 `assignments_hw01-hw02.json`(`course: PR115`);`check_assignments.py` FAIL 0/WARN 0。LabTube 已有這兩個代號,匯入須勾選「更新已存在的作業」,由教師操作。另:公開網頁與 README 不放 Kaggle 邀請連結(改寫「請見 LabTube 作業說明或課堂／e 學苑公告」);`assignments_hw02.json` 刻意在 LabTube 版本內保留邀請連結,因此 `check_assignments.py` 會報「匯入檔的 details 和 README 不同步」的 FAIL,屬預期,LabTube 驗證器通過。
- 2026-12-15 — 依教師要求,HW01、HW02 README 內中文與英文改為分開的段落(不再串在同一段):清單項目以空行分段、表格儲存格以 `<br>` 換行;續行縮排改為 4 格以相容 mkdocs 的 Python-Markdown 清單渲染。匯入檔已重產並重新加回 hw02 的 Kaggle 邀請連結(僅 LabTube 版)。其後再修正排版:巢狀清單英文段落縮排改 8 格、英文斜體內不留粗體標記,HW01 與 HW02 一致,並重產匯入檔。尚未提交、推送。
- 2026-12-14 — 新增 `assignments/hw02/README.md`(手勢影像辨識:SVM 與 MLP 比較;沿用 IDL115 的 Kaggle 手勢競賽資料,CNN 改為 SVM;Rubric 40/35/25,重現性兩項)與 `assignments/labtube-import/assignments_hw02.json`(`course: PR115`),`sync_nav.py` 更新側邊欄,`schedule.md` 第 15 週加「HW02 發佈」、第 17 週加「HW02 截止」。發佈 2026-12-14、截止 2026-12-31 23:59、對應單元「Nonlinear Classifiers (2) – Kernel Methods」、沿用 IDL115 Kaggle 競賽,教師 2026-12-14 已確認截止日 12/31、單元名稱與沿用 IDL115 Kaggle 競賽(發佈日 12/14 為建議值,未提出異議)。`check_assignments.py` FAIL 0/WARN 0。尚未提交、推送,也尚未匯入 LabTube。
- 2026-11-06 17:38 — 教師要求「繼續完成其他KP的講義」，依已核准範圍完成 KP03–KP09（A03、A04、A06–A10）：七份繁中英講義、14 張原創科學圖、共同重建腳本、22 題練習與解答；KP01、KP02 原稿與 80 份既有講義均以雜湊核對未改。七份新 PDF 共 60 頁，全九單元合併 PDF 共 95 頁，附章節書籤、內部連結、閱讀站與 150 分鐘教師指引。190 項數值／程式／資產／原檔保留核對（含 80 份既有講義雜湊）及 200 組雙語正文配對通過；七份文字稽核各 FAIL 0／WARN 3（語言與術語標題識別誤報，見報告）。隔離閱讀站嚴格建置、桌面／手機／列印檢查完成；全課程網站未部署，既有稽核基線仍有 13 份含 FAIL，未宣稱已修復。第 10 週課表按實際九份講義分三列，保留 11/09 日期與 HW01 截止備註。所有算例標示補充；未執行獨立代理冷讀或真人試讀。仍是本機待審稿，未提交、推送、發布。交付包：`/workspace/scratch/pr-feature-generation-remaining/delivery/PR-Feature-Generation-I-KP01-KP09-review.zip`；合併 PDF 與驗證報告同在 `/workspace/scratch/pr-feature-generation-remaining/`。

- 2026-11-06 16:17 — 教師接續指定「Kp01」，完成 `lectures/lec10-kp01-feature-generation-motivation.md`、3 張圖及可重建腳本；以四筆構造資料說明平均與差值保留的資訊、可逆表示、重建與分類目標差異、訓練資料限定的驗證流程，附 4 題解答與 KP02 入口。43 項數值／內容核對、53 組中英正文配對通過，講義 FAIL 0／WARN 3（語言與術語識別誤報已核對）；試閱站桌面、手機與 17 頁 PDF 已檢視。KP02 與其餘既有教材未修改，未把接續製作視為 KP02 已驗收。未執行獨立冷讀或真人試讀；尚未提交、推送、發布，待審閱後整合課表。雲端交付位置：`/workspace/scratch/pr-feature-generation-kp01/`。

- 2026-11-06 15:04 — Feature Generation I 講義規劃已由教師確認：來源 A01、A02、A03、A04、A06、A07、A08、A09、A10，研究生程度、中英對照、一週約 150 分鐘；先試做 KP02「基底、投影與重建」。本機新增 `lectures/lec10-kp02-basis-projection.md`、3 張圖及重建腳本，47 項獨立精確數值檢查與 65 組中英段落核對通過，講義稽核 FAIL 0／WARN 3（雙語句長與術語表識別誤報，已另行核對）。試閱頁桌面、手機與 PDF 已檢查；未做獨立代理冷讀或真人試讀。待教師確認試做稿後接續其餘 8 個單元、整合課表與正式網站。本次僅本機草稿，未提交、推送或部署；KP02 單獨試做尚未列入 schedule，正式整合須在同一次提交補齊第 10 週的 KP 順序。雲端試閱與報告暫存於 `/workspace/scratch/pr-feature-generation-kp02/`。

- 2026-10-31 — 依老師要求,JianBauDau 播放器下載連結改為 1.0.5(`ndhuccc/IDL115` 的 `player-v1.0.5`,已確認兩個安裝檔可下載):`scripts/build_docs.py` 的 `PLAYER_URL`、投影片下載頁顯示版本與 `slides/FORMATS.md` 同步更新。
- 2026-10-31 — 依老師要求,JianBauDau 播放器下載連結改為 1.0.4(`ndhuccc/IDL115` 的 `player-v1.0.4`,已確認兩個安裝檔可下載):`scripts/build_docs.py` 的 `PLAYER_URL`、投影片下載頁顯示版本與 `slides/FORMATS.md` 同步更新。
- 2026-10-31 — HW 01 重現性加入提交紀錄(新 PR、不合併,等老師確認後才合併;合併會重新部署課程網站):兩項各 0–1(環境與追溯、提交紀錄:優 1／差一點 0.5／不足 0)。重現性 = 四捨五入( (兩項之和) ÷ 2 × 25 )。例:(1 + 0.5) ÷ 2 × 25 = 18.75 → 19;(1 + 0) ÷ 2 × 25 = 12.5 → 13。對齊作業總說明 §4.2、§4.3 與課綱的多次小量提交;AI commit 四欄仍須填寫但不另計分。`check_assignments.py` 放行寫明此算法(÷ 2 × 25)的重現性,其他面向仍須為標準三級點數。LabTube 匯入檔重新產生(`course: PR115`)。尚未在 LabTube 勾選「更新已存在的作業」。

- 2026-10-30 17:55 — 老師決定:製作簡報預設用 `page-to-teaching-diagram`,指定時才用 `view-from-text-v3`,且要求做簡報時先說明差別並問是否採用預設。已寫入 `AGENTS.md` §5.11。
- 2026-10-27 16:45 — v3 課程路徑修正最終驗證完成：本課 12 項回歸測試與 Shell 語法檢查全部通過（https://github.com/ndhuccc/pr-2026-fall/actions/runs/40475501465）；IDL 同版 12 項亦通過（https://github.com/ndhuccc/idl-2026-fall/actions/runs/40475460437）。涵蓋課程／章節切換、含空格路徑、搬移覆寫、中英同檔／分檔與保留配圖、dry-run 無檔案與 Git 寫入。實際教材發布與瀏覽器驗收未執行；網站自動建置仍由既有流程處理。本次紀錄只補驗證證據，程式版本未改。

- 2026-10-27 16:42 — 完成 view-from-text-v3 課程路徑整合：預設跟隨本課工具位置，支援 --repo／COURSE_REPO、明確章節與本課課名；保留 LEC／SKILLS_DIR 舊腳本相容性。發布自動判別中英同檔／分檔；中英同檔保留核准配圖，無須建立 lectures/en/。跨課同步與日誌須明確指定，dry-run 只讀。新增 12 項路徑、講義結構與預覽測試；PR 初版 10 項與 Shell 語法已通過（https://github.com/ndhuccc/pr-2026-fall/actions/runs/40474873911），本次最終版本待 Actions 查核。IDL 同時新增的第6週 KP04 教材及紀錄保留，僅修正其範例的機器固定路徑。Codex 雲端執行環境無法啟動，未在此執行 Python、瀏覽器或教材發布。

- 2026-10-27 16:38 — 依教師要求修正 view-from-text-v3 的跨課程可攜性：工具預設依本課位置解析路徑，支援 --repo／COURSE_REPO；新單元明確指定章節並讀取本課名稱；修正產生器、範例及相依 deckcommon 的 PR 絕對路徑；發布預設僅寫本課，跨課同步與日誌改為明確參數；dry-run 只列計畫。新增 10 項標準函式庫回歸測試與只讀 v3-portability 工作流程。當前 Codex 雲端執行環境無法啟動，本機 Python／瀏覽器與教材發布未執行；測試執行結果待 GitHub Actions 查核。

- 2026-10-26:講義先行流程與新稽核(audit_lecture.py L12–L22)上線;用它掃 lec05 全部 27 個 KP,已修 KP06、19、20、22、23、24(重寫)與 KP01–03(補練習解答)。尚存問題:英文 KP12 與簡報重疊 51%(舊版);其餘 KP 仍有句長、符號表、圖說功能標記、教學文字不足等警告,待依新規範逐一重寫;簡報應改由講義抽出。
- 2026-10-27:新增技能 view-from-text-v3(規劃 → HTML/CSS/SVG + KaTeX 自由設計圖 → html2nfig 自動轉原生節點 → 稽核 → 教授確認 → 發佈),含 htmlkit、new_unit、run_unit、gen_figs、insert_figs 與 KP18 範例;之後的單元(KP17 起)可用 v3 的路線 A。
- 2026-10-27:KP20 第 5 頁「手算追蹤」以 v3 重做並重新發佈(中英文),講義圖同步。
- 2026-10-27:KP17 簡報以 view-from-text-v3 重做並上網(10 內容頁,中英文版),講義換圖並更正 §2 的奇偶階說法;下一步 KP16(其後 KP15…KP13、KP00–KP09 仍為舊版)。
- 2026-10-27:KP16 簡報以 view-from-text-v3 重做並上網(9 內容頁,中英文版),講義換圖;下一步 KP15(其後 KP14…KP13、KP00–KP09 仍為舊版)。另待決:KP20 第 5 頁是否依 Claude in Chrome 的版本拆頁(追蹤表獨立一頁、分區圖填色)。
- 2026-10-27:JianBauDau 取消 Frame 標題區並新增填色透明度、漸層、陰影、多邊形;技能已支援(kit 預設 headroom 0、NFig.poly 與 fx、HTML 轉換、預覽),規格與範例放 view-from-text-v3/docs;之後新做的頁面可用整頁與多邊形,舊簡報不受影響。
- 2026-10-27:KP20「手算追蹤」依 Claude in Chrome 版本重做並拆成兩頁重新發佈(中英文),講義圖同步;KP15 起其餘單元可用整頁與多邊形;下一步 KP15。
- 2026-10-27:KP18 簡報第 3 頁改為 v3 的 HTML 設計版並重新發佈(中英文),html2nfig 修正含 \left 公式的垂直位置;下一步 KP17。
- 2026-10-27:KP18 簡報以 view-from-text-v2 重做並上網(9 內容頁,中英文版),講義加圖;下一步 KP17(其後 KP16…KP13、KP00–KP09 仍為 v1)。
- 2026-10-27:KP19 簡報以 view-from-text-v2 重做並上網(11 內容頁,中英文版),講義加圖;下一步 KP18(其後 KP17…KP13、KP00–KP09 仍為 v1)。
- 2026-10-26:KP20 簡報以 view-from-text-v2 重做並上網(10 內容頁,中英文版),第 3 頁依教授附圖改畫,講義加圖;下一步 KP19(其後 KP18…KP13、KP00–KP09 仍為 v1)。
- 2026-10-26:KP21 簡報以 view-from-text-v2 重做並上網(11 內容頁,中英文版),講義加圖並把 §3 捨入誤差改寫為「約 10⁻¹⁴」;下一步 KP20(其後 KP19…KP13、KP00–KP09 仍為 v1)。
- 2026-10-26:KP22 簡報以 view-from-text-v2 重做並上網(11 內容頁,中英文版),講義加圖;下一步 KP21(其後 KP20…KP13、KP00–KP09 仍為 v1)。
- 2026-10-26:KP26 依新增規範 C19(效能數字須附計算演示與具體參數)重做並上網:講義與簡報補實驗設定、計數算式與每張表的 TP/FP;冷讀者 3.5/5,缺口已補(見 lec05/materials/lec05-kp26-imbalance-review.zip)。其他 KP 尚未用 C19 檢查,有效能數字者(例如 KP25 AdaBoost、KP19–KP24 的實驗)可再逐一檢視。
- 2026-10-26:網頁標示自主學習單元 KP08、KP10–12、KP14、KP17、KP21–22(進度表備註與各講義開頭註記,中英文皆是);KP23–KP26 為核心／應用,不是自主學習。
- 2026-10-26:教師已在 JianBauDau 與 PDF 驗收 lec05 新版;第 5、6 週 KP00–KP26 英文版講義(`lectures/en/`)與簡報(`slides/lec05-kpNN-*-en.jbd.json`)已上網;英文講義不進左側導覽(避免與中文標題編號重複),由中文講義的 English version 連結與 `schedule.md` 的「英文版教材」清單進入。

- 2026-10-26:第 5、6 週 lec05 的 KP00–KP26 中文版講義(`lectures/lec05-kpNN-*.md`)與簡報(`slides/lec05-kpNN-*.jbd.json`)已上網目錄;圖放 `assets/figures/lec05-*.png`;`schedule.md` 第 5 週拆 3 列(KP00–KP12)、第 6 週拆 3 列(KP13–KP26);網站建置無警告、`sync_nav.py --strict` 通過。英文版與下載包留在 `lec05/materials/`,未上網;簡報在 JianBauDau 的原生播放與 PDF 驗收仍待教師確認。

(最新的在最上面。格式:`YYYY-MM-DD — 決定或異動內容`)

- 2026-10-27 — 依老師要求,JianBauDau 播放器下載連結由 1.0.2 改為 1.0.3(新增填色透明度、漸層、陰影、多邊形與曲線、折線;進入 Frame 後頁面填滿整個畫面;連接線畫在物件上方且端點貼合形狀輪廓):`scripts/build_docs.py`、`slides/FORMATS.md`。Release `player-v1.0.3` 已發佈於 ndhuccc/IDL115。

- 2026-10-24 07:49 — 依老師指示,網站的簡報下載只提供 HTML:`scripts/build_docs.py` 不再把 `.jbd.json` 發佈到網站(來源檔仍在 Repo)、下載頁移除 JSON 欄與 JianBauDau 播放器連結,進度表與講義指向 `slides/…jbd.json` 的連結改指向同名 HTML;僅在某份簡報沒有網頁版(轉換失敗或缺少 Node.js)時才退回提供 JSON 與播放器連結。網站體積隨之縮小(idl 約 713→361 MB、pr 約 637→390 MB)。三個課程 Repo 相同。
- 2026-10-24 — 投影片下載頁改為以 HTML 網頁版為主:新增專案技能 `.agents/skills/slides-to-html/`(JianBauDau JSON 轉單檔離線 HTML,公式用 KaTeX 預先排版、圖片音檔內嵌),`scripts/build_docs.py` 在建置時自動轉換 `slides/` 第一層的 `.jbd.json` 並把 HTML 列在下載頁(JSON 與播放器連結保留為選用);`deploy-site.yml` 新增 Node 20 與 `npm ci` 步驟、`.gitignore` 排除 `node_modules/`。HTML 不提交進 Git,只存在網站。三個課程 Repo 相同。
- 2026-10-22 — 依老師要求,JianBauDau 播放器下載連結由 1.0.1 改為 1.0.2(新增逐頁教學語音:Voice 按鈕與逐字稿):`scripts/build_docs.py`、`slides/FORMATS.md`。Release `player-v1.0.2` 已發佈於 ndhuccc/IDL115。

- 2026-10-22 — 依老師要求,JianBauDau 播放器下載連結由 1.0.1 改為 1.0.2(新增逐頁教學語音:Voice 按鈕與逐字稿):`scripts/build_docs.py`、`slides/FORMATS.md`。Release `player-v1.0.2` 已發佈於 ndhuccc/IDL115。

- 2026-10-19 — 依老師「提交後推送 pr-2026-fall」指示，整理 `slides/lec02-bayesian-network-inference-with-comics.jbd.json` 的既有編輯：新增「杯子倒了，貓咪來過嗎？」邊際化教學圖片並調整播放順序。基本結構檢查無FAIL；17則既有講者備註未變更，已核對皆為教學說明。以隔離暫存目錄完成網站嚴格建置，成品簡報與來源位元組一致。原生簡報島播放與PDF未重新驗證；雲端同步結果見本次交付摘要。

- 2026-10-18 — 依老師指定 `lec02-bayesian-network-inference.jbd.json` 製作17張繁中2×2四格漫畫，另存 `slides/lec02-bayesian-network-inference-with-comics.jbd.json`（52 steps、255 nodes、12,428,817 bytes）。原35步驟與238節點保留；所有新圖使用Q90/4:4:4 JPEG，實測圖資減少73.41%。17次緊接插頁、MIME及新鏡頭零碰撞通過；17張壓縮圖1280×720逐張檢視，07/09/11/14/16另檢1920×1080。16個聯合狀態完整列舉核對0.46、0.631與後驗0.5748/0.3274/0.4034；漫畫使用分母0.3711。圖資、分鏡、離線圖集與REPORT位於 `assets/figures/lec02-bayesian-network-inference-comics/`。完整設計稽核原稿36 FAIL、漫畫版87 FAIL，未宣稱全過。原生Open的fileChooser.setFiles被擴充功能要求Allow access to file URLs阻擋；未改權限或上傳伺服器，播放／reticle／PDF待驗。已同步本機講義與進度表下載連結，未提交、推送或部署。

- 2026-10-18 — 為老師指定 `lec02-bayesian-networks.jbd.json` 製作12張繁中四格漫畫，以W04原插頁器另存 `slides/lec02-bayesian-networks-with-comics.jbd.json`（41 steps、約8.5MB）；227個原節點與29個原step內容保留。新增圖資、分鏡提示詞、離線圖集及REPORT位於 `assets/figures/lec02-bayesian-networks-comics/`。漫畫12區分完全獨立與給定類別後獨立的Naive Bayes；漫畫06實算0.077112≈0.0771，未更改原正文。基本結構、12次緊接插頁、MIME與新鏡頭零碰撞檢查通過；12張壓縮圖1280×720逐張檢視，05／07／10／12另檢1920×1080。完整設計稽核原稿27 FAIL、漫畫版62 FAIL，含固定橫向頁樣板與圖片內嵌資料量規則，未宣稱全過。原生匯入檔案選擇器兩次逾時；未上傳伺服器或同步雲端。另更正上一份漫畫REPORT對G13的描述，G13實為image.src長度門檻，非版面預算。

- 2026-10-18 — 依老師「為此份簡報繪製四格漫畫」指示，為 `lec02-naive-bayes-and-nn.jbd.json` 的 14 個實質概念生成繁中 2×2 四格漫畫，以 W04 原插頁器另存 `slides/lec02-naive-bayes-and-nn-with-comics.jbd.json`（52 steps）；保留原檔及全部原節點。原圖、JPEG、分鏡提示詞、離線圖集與報告放 `assets/figures/lec02-naive-bayes-and-nn-comics/`。基本結構、圖片 MIME、原 step 內容、緊接插頁與新鏡頭零碰撞已核實；全部 14 張壓縮圖以 1280×720 檢視，公式密集 02／05／07 另以 1920×1080 檢視。完整設計稽核原稿 38 FAIL、漫畫版 80 FAIL（含固定頁樣板與 W04 下方安全配置差異），未宣稱整份通過。原生匯入被 Chrome 檔案存取權限擋住；未啟用設定、未上傳伺服器。網站建置及最後檢查見 REPORT.md；未同步雲端。

- 2026-10-18 — 依老師指示修正 `lectures/lec02-nonparametric-density.md` §6「常見迷思」(中英對照各一處):高斯核密度估計滿足 $\hat p(x)\le 0.40/b$,$b=1.0$ 時不會超過 0.40,只有 $b<1$ 才可能超過。數值檢查:$b=1.0, 0.5, 0.1$ 的最大值依序為 0.399、0.798、3.976。對應簡報 `slides/lec02-nonparametric-density.jbd.json` 沒有這句話,未動。稽核 L1–L11 皆通過,網站建置無 ERROR 與 WARNING。
- 2026-10-18 — 以 `bloom-exam-designer` 為第 2 週(KP01–KP09)產生測驗草稿:10 題多選、25 分鐘、Bloom 分布 1/1/3/3/1/1、中英對照,狀態「DRAFT,待老師審閱」。產出存放於 Repo 以外的私人目錄 `C:\Users\ccchiang\Private\ndhuccc\PR115\`(命題藍圖與品質報告、教師版、學生版共三個檔案,不在 Repo 內)。未匯入任何線上系統,未產生 OnlineQuiz JSON。命題時發現講義 `lec02-nonparametric-density.md` §6「常見迷思」宣稱多顆核疊加可超過 0.40,但 b≥1 時 p̂≤0.399/b,該句不成立,待老師決定是否修正。期中考範圍仍待老師公告。
- 2026-10-18 — 新增專案技能 `.agents/skills/bloom-exam-designer/`(來源:`professor-assistent` 的同名技能,References 兩份原文不變):SKILL.md 開頭改為本課程版,移除 OnlineQuiz 專屬工作流程的相依,新增 `references/course-exam-workflow.md`(範圍須由老師確認、試題與答案不進 Repo 而存私人目錄、選項會被打亂的命題規則、難度鑑別度僅為預估、交付物與 OnlineQuiz JSON 格式摘要、不含匯入驗證腳本)。`AGENTS.md` §5.8 補一行指向,並說明與 `assignment-quiz` 的分工。同步至 `course-template` 與 `idl-2026-fall`(含 L11 公式區塊稽核與 `AGENTS.md` 該行);三個倉庫的新增檔案相同。尚未實際命題;期中考範圍仍待老師公告。
- 2026-10-18 — 修正網頁公式顯示多餘 `$$$$` 的錯誤:原因是講義中前一個 `$$ ... $$` 區塊結尾與下一個區塊開頭緊接、中間沒有空行。掃描全部 `lectures/*.md`、`assignments/`、根目錄 `.md`,共 6 處,皆在 `lec03-kp14-hard-margin.md`(3)、`lec03-kp15-soft-margin.md`(2)、`lec03-kp16-multiclass-ecoc.md`(1);已於區塊間補空行,其他講義無此問題。網站建置無 ERROR 與 WARNING,三頁 HTML 不再含 `$$`。技能稽核:`.agents/skills/textbook-lecture-notes/scripts/audit_lecture.py` 新增 L11(相鄰 `$$` 或 `$$` 行數為奇數,屬 FAIL),SKILL.md 新增 §4.7a 並在品質稽核步驟註明;以舊版 KP14 驗證可偵出 3 處,現行全部講義 0 處。簡報(JSON)不受影響。
- 2026-10-18 — 依老師指示移除第 3 週 KP17(ν-SVM)與 KP18(凸包幾何):刪除 `lectures/lec03-kp17-*.md`、`lec03-kp18-*.md`、對應的兩份 `slides/*-with-comics.jbd.json`,以及 3 組示意圖(`assets/figures/lec03-kp17-*`、`lec03-kp18-*` 的 png 與 svg)。`schedule.md` 第 3 週 SVM 列改為 KP14–KP16(第 3 週共 16 個知識點),`mkdocs.yml` 選單由建置自動更新。網站建置無 ERROR 與 WARNING。圖檔腳本 `assets/figures/src/lec03-kp14-kp18-figures.py` 仍保留 KP17、KP18 的繪圖函式,尚未清理。Git 歷史可取回被刪檔案。
- 2026-10-17 — 首頁(`README.md`)與課綱(`syllabus.md`)的學習目標改寫為可觀察的學習動詞,並標註對應評量方式:貝氏分類器對應 HW01 與期中考,其餘單元對應期中考／期末考／期末專題。課綱改為「學習目標 × 評量方式」表格。內容與既有 HW01(手寫數字辨識:貝氏分類器與朴素貝氏分類器比較)一致;本次僅文件文字變更,未動教材、作業或程式。

- 2026-10-17 — 統一 lec03 簡報檔名:`slides/lec03-kp13-logistic-comics.jbd.json` 以 `git mv` 改名為 `slides/lec03-kp13-logistic-with-comics.jbd.json`(其餘 KP01–KP18 皆為 `-with-comics`),並同步更新 `schedule.md` 第 3 週 KP13 的簡報連結與 `lectures/lec03-kp13-logistic.md` 的簡報連結。僅檔名與連結變更,簡報內容未動;改名後仍符合 `build_docs.py` 的簡報命名規則,無斷鏈。另依 W01 唯讀盤點結果更正「待辦事項」:第3章 KP06–KP18 的講義與簡報（含漫畫）實際均已建立並提交,原「尚未完成」記載已過時;KP02–KP18 的 JianBauDau 實際播放、reticle 與 PDF 匯出仍待教師確認。

- 2026-10-17 — 依老師指示以新作業取代 HW01:題目改為「手寫數字辨識:貝氏分類器與朴素貝氏分類器的比較」(`sklearn.datasets.load_digits`,8×8=64 維、10 類、內建免下載),比較 LDA(共用共變異數→線性邊界)、QDA(各類共變異數→一般二次)與高斯朴素貝氏(對角共變異數→軸對齊二次);4 題(題1 推導各類不同 $\Sigma_i$ 的判別函式並以 Markdown 作答、題2 只用 NumPy 手寫高斯朴素貝氏、題3 含 `reg_param` 掃描與任選兩個特徵的 2 維決策區域、題4 討論含 784 維 MNIST 定性題),不使用 PCA。對應單元沿用「貝氏決策理論與判別函數」;發佈 2026-10-17、截止 2026-11-09 23:59。更新 `assignments/hw01/README.md` 並重生 `assignments/labtube-import/assignments_hw01.json`(`course: PR115`、`rubric_url` 指課程網站)。`check_assignments.py` FAIL 0/WARN 0;已同步 `schedule.md` 備註(第 6 週「HW01 發佈」、第 10 週「HW01 截止」)。舊 HW01 內容由 Git 歷史保留(取代前版本可 `git show HEAD:assignments/hw01/README.md` 取回)。尚未匯入 LabTube;因 LabTube 已有 `hw01` 代號,匯入時須勾選「更新已存在的作業」,由老師確認。

- 2026-10-16 — 依老師提供的 `slides-to-four-panel-comics-v1.1-jpeg.zip` 更新技能 `.agents/skills/slides-to-four-panel-comics/`:新增 §2A「準備精簡的內嵌圖片」(新插入的漫畫預設存成 JPEG,品質 90、寬度上限 1920、4:4:4、不放大不裁切;需保真或透明時改用 PNG 或原始位元組,每張可個別指定),`scripts/insert_jbd_comics.py` 新增 `--image-format`、`--jpeg-quality`、`--max-width` 與每項 `image_format`、`jpeg_quality`、`max_width`,並回報原始與內嵌位元組數;只壓縮新插入的漫畫,不動既有圖片與原簡報。我用 idl-2026-fall 的簡報與合成圖做過冒煙測試(可執行、結構驗證通過);實際漫畫的可讀性仍須目視確認。三個倉庫相同。
- 2026-10-16 — 老師決定:考試範圍在考試前再另行公告(第 2 週講義不再區分正課與自主學習,進度表不標示考試範圍)。公告時依 §5.4 記入 CHANGELOG,並可在 `exams/` 新增範圍說明(§5.8)。
- 2026-10-19 — 統一講義標題與投影片下載頁名稱:第 3 週 KP06–KP16 進度表標題改為簡短名詞;`build_docs.py` 的投影片下載頁改從 `schedule.md` 取「KPNN 標題」(漫畫版加註),依 KP 順序排列;AGENTS.md §5.12 第 6 項補上標題長度規則。
- 2026-10-16 — 講義標題格式再統一:所有講義(含導論與整份課堂講義)一律「KPNN 標題」,每週編號從 KP01 起依進度表順序遞增;`scripts/sync_nav.py` 的 `check_titles` 同步擴大為檢查所有講義與週內編號。pr-2026-fall:第 1 週導論改為 KP01;第 2 週不再區分「正課」與「自主學習」,九份講義編為 KP01–KP09 並依內容拆成三列(貝氏決策與線性分類器 KP01–KP02、機率密度估計 KP03–KP06、單純貝氏最近鄰居與貝氏網路 KP07–KP09),各列附講義與簡報連結;原「選讀,不列入考試範圍」的備註隨之移除(考試範圍需另行確認)。course-template 的 lec01 連結文字改為「KP01 課程介紹與環境設定」。AGENTS.md §5.12 第 1、6 項更新,三個倉庫相同。
- 2026-10-16 — 建置腳本自動檢查講義標題格式:`scripts/sync_nav.py` 新增 `check_titles`,每次建置(`build_docs.py` 會呼叫它)檢查選單用的講義標題——知識點講義須為「KPNN 標題」且編號與檔名一致、不得有「(試做)」等標註、不得附英文括號、須列入 schedule.md(否則落到「其他」);有問題只顯示「[警告] 講義標題格式」,加 `--strict` 才以非 0 結束。AGENTS.md §5.12 第 6 項補上說明。course-template 的 `lectures/lec01.md` 尚未列入進度表,會出現一則警告(範本狀態,課程設定後消失)。三個倉庫相同。
- 2026-10-16 — 統一各課程左側選單的講義標題格式:知識點講義一律 `KPNN 標題`(KP 加兩位數編號、一個半形空格、中文短標題,不用冒號、不加「(試做)」等標註、不附英文);規則寫入三個倉庫 `AGENTS.md` §5.12 第 6 項。pr-2026-fall 的 `schedule.md` 第 3 週 KP01–KP18 連結文字依此改寫(原本混用「KP01：」與「KP02 」),idl-2026-fall 原本即符合。
- 2026-10-16 — 依老師要求把「週次進度表跟著實際製作的講義內容更新配置」寫進標準工作規範:`AGENTS.md` 新增 §5.12(依實際講義拆列並概括主題、每列列出存在的講義與簡報連結、備註寫知識點範圍、未列入進度表的講義會落到選單「其他」、不自行改週次日期、驗證與記錄),§5.1、§5.11 的同步步驟指向 §5.12,§9 檢查清單新增一項。pr-2026-fall、course-template、idl-2026-fall 三個倉庫的 `AGENTS.md` 相同。
- 2026-10-16 — 依實際製作的講義更新週次進度表:第 3 週(09/21,合併原計畫第 4、5 週)由一列改為三列——感知器 KP01–KP05、線性判別函數 KP06–KP13、支持向量機 KP14–KP18,每列列出對應講義與簡報(簡報為 with-comics 版);其餘週次不動。
- 2026-10-16 — 新增技能 `.agents/skills/slides-to-four-panel-comics/`(讀簡報、擷取每個核心概念、為每個概念產生一張 16:9 的 2×2 四格漫畫並插入簡報;含 `SKILL.md`、`references/jbd-format.md`、`scripts/insert_jbd_comics.py` 等);三個倉庫(idl-2026-fall、pr-2026-fall、course-template)內容相同。
- 2026-10-16 — 教師明確指定「講義和簡報都必須一個KP一個檔案」，並於15:11要求推送。依此同步KP02–KP05：4份雙語Markdown講義、4份JianBauDau簡報、5張白底PNG及其深色SVG與可重畫程式。檔名依序為`lec03-kp02-batch-perceptron`、`lec03-kp03-convergence`、`lec03-kp04-online-perceptron`、`lec03-kp05-neuron-pocket`；講義存`lectures/`，簡報存`slides/`。每份簡報只有1個KP、1個單元Frame、4個內容頁及1個入口，共5個播放步驟。原KP01教師修訂檔保留；未發佈合併KP02–KP05的舊草稿。課表與講義內加入各KP簡報連結，講義／簡報命名說明記錄一KP一檔決定。4份講義稽核FAIL 0/WARN 0；4份check_slides皆無FAIL（公開講者備註提醒）；4份audit_deck皆FAIL 0，N6公式／數字對照WARN依序10、9、2、6，共27項，包含等價寫法、留於講義的完整推導及文獻DOI，未宣稱完整字串覆蓋。所有附圖連結存在且5/5圖在對應簡報中；拆分保留原正文與算例，數值沿用已獨立重算結果。實際JianBauDau播放、編輯器reticle、SVG PDF匯出仍未驗證；先前瀏覽器預覽程序無法完成。此環境只有教材及檢查所需的部分副本，未冒充完整Repo執行doctor或本機全站建置；推送後由既有deploy-site建置，實際結果另查核回報。本次內容查核：2026-10-16T15:14:15+08:00。


- 2026-10-16 — 教師提供修改後的`lec03-kp01-pilot.jbd.json`附件，明確要求替換後連同講義再次推送；本次原樣採用附件，未改寫教師內容、圖像、播放鏡頭或步驟。新版為2個Scene、45個節點、8個播放步驟（原4個內容頁、3個新增圖像聚焦、1個單元入口），檔案3,306,213 bytes，SHA-256為`5145c340366ad40013b8d688a25a45cc6abf0341bed2071147de3b413ecb817d`。正式講義格式依教師更正為Markdown：`lectures/lec03-kp01-pilot.md`；其內容與前次已推送版本一致，課表主要講義入口仍指向此檔。check_slides無FAIL、僅公開講者備註提醒；audit_lecture為FAIL 0/WARN 0；doctor無FAIL；網站建置成功。作者版設計稽核為FAIL 18/WARN 34，未宣稱全數通過：新增圖像獨立聚焦不符合固定720高頁面及標準鏡頭公式（9項）、3張PNG被套用SVG內嵌大小門檻（3項）、圖像描述過短（3項）、新增步驟無講者備註（3項）；其餘WARN包含前次講義公式對照與本次時長估算。已逐張檢視新增圖像並計算實際鏡頭邊界，3/3張均完整落在各自聚焦視窗內。依教師指定原檔同步，不擅改這些設計。近似預覽因本環境缺少瀏覽器執行檔未完成；JianBauDau實際播放與匯出仍未由本次環境驗證。

- 2026-10-16 — 教師本輪明確要求把已交付的KP01講義與投影片推送到GitHub，因此將本批同步至本課程main。新增`lectures/lec03-kp01-pilot.md`、12頁PDF與`slides/lec03-kp01-pilot.jbd.json`（1個單元入口、4個內容頁），附4張白底PNG、4張深色SVG及可重畫程式；更新第3週課表、由既有工具產生的網站導覽及CHANGELOG。來源為`https://ndhuccc.github.io/CCC-LNS/PR_115/Ch03-linear-classifiers/index.html`的§3.2、KP01及教授祕笈（讀取2026-10-16）；程度grad、中英對照。保留原例`w=(1,1), b=-0.5, A=(1,1), B=(0.4,0.05)`，數值與公式檢查沿用本批已通過紀錄。本次重新執行check_slides（無FAIL、僅5個公開講者備註提醒）、audit_lecture（FAIL 0/WARN 0）、audit_deck（FAIL 0/WARN 32）、doctor（FAIL 0）與網站建置（無新增WARNING或ERROR）。稽核WARN為3項已有逐步計算的小數結果識別提醒，以及29項精簡投影片未逐字重印的講義公式／數字對照；已依試做交付的來源覆蓋表逐項核對，完整推導保留於講義§3–7，4/4張圖皆有對應，沒有以「WARN 0」宣稱全覆蓋。PDF為講義排版輸出；JianBauDau實際播放、編輯器reticle與投影片PDF匯出仍待教師驗收。只完成全章18個KP中的KP01，後續依序分批。

- 2026-10-14 — 依老師要求改版網站的投影片下載頁:`scripts/build_docs.py` 的 `write_slides_index` 改為一週一個頁籤、一個頁籤一張表(教材、格式、下載),教材欄顯示對應講義的標題;`mkdocs.yml` 新增 `pymdownx.tabbed`(`alternate_style: true`);`slides/FORMATS.md` 補一句說明。idl-2026-fall、course-template、pr-2026-fall 三個倉庫使用相同設計。
- 2026-10-14 — 依老師要求自 idl-2026-fall 同步通用改進(技能新功能):新增 `.agents/skills/NARRATIVE.md`(備課五步、單元敘事弧、銜接條、禁止填充)、`INVENTORY_FORMAT.md`(開工前盤點報告的固定八部分格式、分批與子代理規則);`LEVELS.md` 新增簡報時長與每 KP 頁數上限;`view-from-text` 更新 SKILL、AUDIT_CHECKLIST(新增 R、S、T 等節)、VISUAL_AND_LAYOUT_GUIDE,`tools/audit_deck.py` 新增 S1–S4、V1、P2、T1/T2、U1、O2、R1/R3、--narrative、--outline、--minutes、--kps、--max-pages-per-kp、--source;新增 `tools/deckkit/`(kit、flow、fit、add_fig、範例與說明,供大量 KP 產生簡報);`textbook-lecture-notes` 更新 SKILL 並新增 `scripts/audit_lecture.py`(L1–L10)。`pr-2026-fall` 的 `assignment-design/build_labtube_import.py` 因課程代號範例不同而未覆蓋。
- 2026-10-13 — 依老師要求自 idl-2026-fall 同步通用改進:新增 `diagram-design` 技能(`.agents/skills/diagram-design/`,樣式指南為深色投影片色票)、教材程度選項(`.agents/skills/LEVELS.md`;`textbook-lecture-notes` 與 `view-from-text` 開始前先問程度;`audit_deck.py --level`;`AUDIT_CHECKLIST.md` Q 節;`AGENTS.md` §5.1、§5.11 提示)、`view-from-text` 規定產生簡報前先列知識單元表並等老師確認。

- 2026-10-13 — 依老師要求,依 course-template 的更新(`4aaa431`)把課程網站的 JianBauDau 播放器下載連結由 1.0.0 改為 1.0.1:`scripts/build_docs.py` 的 `PLAYER_URL` 與下載頁文字、`slides/FORMATS.md`。連結(ndhuccc/IDL115 的 player-v1.0.1)已確認可下載。

- 2026-10-13 — 課程大綱補上「生成式 AI 使用政策」(採 idl-2026-fall 的規則,老師同意),`CHANGELOG.md` 記一筆〔公告〕,AI agent 提示詞頁改為把四欄位 commit 格式視為課程規定;`student-template/` 新增 `AGENTS.md`(給學生的 AI agent 作業助理規範,內容同 `assignments/ai-agent-prompt.md` 並改成 Repo 內使用的版本)、`CLAUDE.md`,README 加一行說明。尚未同步到學生作業範本 Repo。

- 2026-10-13 — 新增給學生的 AI agent 提示詞 `assignments/ai-agent-prompt.md`(自 idl-2026-fall 同步,已改成本課程的名稱;沒有期末專題段落,AI 使用紀錄格式標為建議,遲交處理依課綱),並在作業說明頁、LabTube 導覽與側邊導覽(`scripts/sync_nav.py`)加入連結。

- 2026-10-13 — 老師提供 LabTube 網址 http://134.208.2.44:5005;`assignments/README.md`(作業繳交說明頁)加入 LabTube 網址、學生手冊與 PDF 連結,並在繳交流程加上「到 LabTube 登記 Repo 與上傳執行結果」一步。

- 2026-10-13 — 小修 `scripts/sync_nav.py`:側邊導覽的固定項目若沒有對應資料夾(例如課程刪除 `labs/`)就不列入,避免 mkdocs 警告;自 idl-2026-fall 同步通用改進。

- 2026-10-12 — 老師決定以時間最新的版本為準:`slides/lec02-mixture-models-em.jbd.json` 採用 09:08 的新版(依新技能規則重製,56 頁、6 張講義圖重畫、每頁講者備註),已於 commit `23fbc50` 推送。注意該 commit 訊息「單元 9 第 1 頁調整」是錯的,實際內容是整份新版;08:35 在編輯器對舊版的小修改因此未保留。新版尚待老師在 JianBauDau 實際檢視;講者備註會隨檔案公開。

- 2026-10-12 — 依老師指示改善 `view-from-text` 技能:新增 §3A 自讀完整性(內容預算只觸發拆頁、不得刪內容,正文上限 120 字)、§3B 計算完整性(符號式→代入→中間結果→結果、數字可追溯、講義略過的推導由 agent 補上並驗算)、§3C 符號定義、§3D 練習附提示、§4F 講義附圖(每張講義圖都要用同資料重畫,image 名稱 fig:<id>)、§4G 講者備註(預設每頁都寫,備註公開);英文改為完整句子(L3)。`audit_deck.py` 新增 N3 結果無推導、P1 講者備註、O1 講義附圖覆蓋率、N6 講義公式與數字覆蓋率(--lecture)。附圖遺漏原因:技能只依圖型對照表重畫、從不盤點講義既有的圖,子代理拿不到圖與繪圖程式,用「解析責任度場」頂替。試做 `lec02-mixture-models-em` 新版 56 頁(含 6 張講義圖重畫、每頁講者備註),放在 `pr-2026-fall-drafts/lec02-mixture-models-em/`,尚未取代 `slides/` 內的版本(該版有老師在編輯器的修改)。發現講義兩處數字問題待老師決定:M 步表格 N_1 第一項 1.731 應為 0.731;混合密度第二座峰高 0.266 實為 0.269(0.266 是元件 2 單獨的峰高)。尚未同步至 course-template。

- 2026-10-12 — 依老師要求補強 `slides/lec02-bayesian-network-inference.jbd.json` 的數值計算:單元 2 第 5、7、8、9 頁改為逐步算式(全機率加總、互補、邊際機率、貝氏定理的分子分母);新增兩頁「上傳到 y」「上傳到 x」,補上原本只給結果的 0.327 與 0.403 的推導(換向後再加總);單元 1 第 5 頁寫出 P(w|x) 的四項加總。所有數字已用暴力聯合分布獨立驗證(P(y=1|w=1)=0.327405、P(x=0|w=1)=0.403395)。新增頁沿用本份簡報原有版式(無英文副標),尚未在 JianBauDau 實際檢視。

- 2026-10-12 — 新增 LabTube 導覽:`assignments/labtube.md`(老師導覽)、`assignments/labtube-student-manual/`(學生手冊網頁版與 PDF,放在課程網站)、`student-template/LABTUBE.md`(學生一頁版,已同步到 pr-2026-hw-template)。學生手冊的放置位置因此決定:課程網站。

- 2026-10-11 — 網站側邊欄「作業」改為展開式清單(比照「講義」):第一項「作業繳交說明 Submission Guide」(原 `assignments/README.md`),其後依編號列出每份 `assignments/hwNN/README.md`(標題取自該檔第一個標題,含半形冒號時自動加引號)。實作:`scripts/sync_nav.py` 新增 `assignment_order()` 與 `yq()`(經老師要求修改共用腳本)。驗證:`sync_nav.py` 更新 `mkdocs.yml`;在暫存虛擬環境 `mkdocs build` 成功,首頁側邊欄含兩個連結,HW01 頁面的數學式(67 處)、表格與講義連結皆正常。
- 2026-10-11 — 用 `assignment-design` 技能試設計 HW01「貝氏分類器:線性邊界與二次邊界」(共用 Σ 的線性高斯貝氏 vs 各類 Σ 的二次版;人工資料 A/B 學習曲線與決策邊界、Wine 資料集 5 折 CV、reg 選擇與討論)。老師決定:編號 hw01(取代原梯度下降範本,範本原文可由 git 還原)、2026-10-12 發佈、2026-10-25 23:59 截止。產出 `assignments/hw01/README.md` 與 `assignments/labtube-import/assignments_hw01.json`。驗證:檢查腳本 0 FAIL(WARN:無 course 欄位;「沒有標準答案」字樣誤判為解答);LabTube 驗證器無錯誤;另以暫存的參考解答跑過全部實驗確認可行(設定 B 參數經調整,使 Q 明顯優於 L;L 與 sklearn LDA 預測一致)。參考解答不在 Repo。尚待老師審閱,未提交、未匯入 LabTube。
- 2026-10-11 — 新增作業設計技能 `.agents/skills/assignment-design/`(SKILL.md + `check_assignments.py`),AGENTS.md §5.3 加一行指向。用途:老師提出單元與作業題目後,agent 以實作作業設計專家身分寫出 `assignments/hwNN/README.md`(作業說明、輸入/輸出、操作指引、Rubric)並產生 LabTube 匯入檔 `labtube.assignments.v1`(存 `assignments/labtube-import/`,build_docs 不會公開 .json)。規則:Rubric 沿用標準配分 40/35/25、描述須可靜態判斷、參考解答不進公開檔案、日期不得編造。LabTube-dev 同步新增匯入功能(課程選單「📥 匯入作業」,講師限定,預覽後確認、整批驗證、只新增)。驗證:檢查腳本以暫存樣本測試(通過、日期/單元不一致被擋),與 LabTube 的 `validate_assignments` 對同兩份檔結果一致;尚未用真實作業實測,也未同步至 `ndhuccc/course-template`(需先經老師同意)。hw01 範本尚無「學習目標」「操作指引」「對應單元」欄位,首次使用本技能時須一併補上。尚未提交。
- 2026-10-11 — 依老師指示,重做並取代 `slides/lec02-bayesian-inference.jbd.json`(貝氏推論與最大熵估計):8 個單元、34 頁(含 6 張 matplotlib 重畫的內嵌 SVG 圖)、中英對照(標題下英文副標、內文逐區塊英文斜體)、練習與術語表依老師決定不放、`[補充]` 標明、無講者備註。Frame 樣式與前一版相同。稽核:格式與版面可自動檢查項目 FAIL 0,`check_slides.py` OK;JianBauDau 內的排版、SVG 圖顯示、播放器與 PDF 匯出由老師確認。舊版可用 `git show e9a2626:slides/lec02-bayesian-inference.jbd.json` 取回。講義 `lectures/lec02-bayesian-inference.md` 的預測峰值 0.3283(正文與圖說)與表格 0.3284 不一致,精確值 0.328351,簡報用 0.3284;講義尚未修改,待老師決定。
- 2026-10-11 — 依老師同意,再將五項通用改進同步至 `ndhuccc/course-template` 的 main:`scripts/doctor.py`(接受 `lecNN-<代號>` 命名並納入講義檢查)、`slides/FORMATS.md`(同週多份教材命名)、`lectures/README.md`(多份講義與圖檔代碼規則)、`.agents/skills/textbook-lecture-notes/SKILL.md`(§5.0 示意圖目標與判準、視覺需求與圖的功能必填)、`AGENTS.md` 的 scripts 列(`sync_nav.py` 說明)。範本的 `{{佔位符}}` 與範例 labs 未動;逐檔比對後,兩個 Repo 其餘差異皆為課程專屬內容或已套用的學期設定。
- 2026-10-11 — 依老師同意,將 Rubric 統一配分同步至 `ndhuccc/course-template` 的 main:`assignments/README.md` 新增 §6.0;`assignments/hw01/README.md` 題目去除分數並在 Rubric 表加上點數(範本的 `{{佔位符}}` 未動);`.agents/skills/assignment-grading/SKILL.md` 改為只能給標準配分表中的點數(不可給中間值,作業另訂配分須明文)並更新 `labtube.rubric.v1` 範例;`assignment-quiz/SKILL.md` 一併同步為 LabTube 的 `labtube.quiz.v1` / `answers.v1` / `grades.v1` 格式(先前「待老師同意」的項目)。
- 2026-10-11 — 老師決定所有作業的 Rubric 統一使用 40 / 35 / 25 配分(推導正確性 40、實驗與圖表 35、重現性 25;等級「優/可/待加強」各面向固定得 40/28/10、35/25/10、25/18/5)。`assignments/README.md` 新增 §6.0「標準配分」;`assignments/hw01/README.md` 的 Rubric 表加上點數,並移除題目旁原本的 30/50/20 分(避免與 Rubric 衝突,改為依面向給分)。LabTube 手冊(`docs/manual/`)新增計分公式數值示例、Rubric 分數意義與 AI 評分流程,以及 `labtube.rubric.v1` 格式。**尚未同步至 `ndhuccc/course-template`,待老師同意**。
- 2026-10-11 — 依老師指示「全力將系統建立起來」,LabTube(`ndhuccc/LabTube`,本機 `E:\Users\ccchiang\Projects\LabTube`)完成作業與限時線上口試的實作(本機提交,**依老師指示尚未推送**)。內容:修課名單匯入、每課程權限(instructor/ta)、作業(截止時間同步到任務)、口試場次(每 60 秒輪替的加入碼、120 秒開始時限、裝置綁定與老師允許換裝置、IP 記錄、自動儲存、逾時與寬限、延長與補測)、題目匯入/作答匯出/評分匯入(`labtube.quiz|answers|grades|rubric|repocheck.v1`,整批驗證、禁止答案與選項欄位)、複核(旗標→待確認→邊界→抽樣)、定案/解鎖、成績公式 Rubric×((1−c)+c×得分率)、Repo 查核(老師本機 `gh` 工具,伺服器不保存 GitHub 憑證)、備份與封存/清除指令、緊急關閉開關。測試:pytest 全數通過;80 人負載測試(加入時間分散 20 秒)自動儲存 P95 約 95 ms,無錯誤無遺失。本次同步更新 `.agents/skills/assignment-quiz/SKILL.md`(題目檔改為合併的 `labtube.quiz.v1`、評分檔改為 `labtube.grades.v1`)與 `assignment-grading/SKILL.md`(選用的 `labtube.rubric.v1` 分數檔);**尚未同步至 `ndhuccc/course-template`,待老師同意**。尚待:T3.7 試跑、T4.0/T4.8 真實 GitHub 驗證、手機真機測試(iOS Safari、Android Chrome、LINE)、Linux 部署。

- 2026-10-10 — 依老師同意,建立學生作業 Repo 範本 `ndhuccc/pr-2026-hw-template`(Public,已設為 Template repository,內容為 `student-template/` 的目前版本,只含骨架與檢查工具,沒有解答與成績)。推送後 GitHub Actions 的 `check-structure` 在實際 Repo 執行成功(10 秒)。網址已寫入 `assignments/README.md`;尚待老師在課堂或課程網站公告。之後修改 `student-template/` 時,需手動同步到該範本 Repo,學生已建立的 Repo 不會自動更新。

- 2026-10-10 — 確認「每位學生一個 Repo、所有作業分資料夾」的結構可行,並加上規範與範本。新增 `student-template/`(學生作業 Repo 範本內容):根目錄 `README.md`、`.gitignore`(排除大型檔案與私密設定)、`hw01/` 骨架(`report.md` 含 AI 使用聲明區塊、`code/README.md`、`code/requirements.txt`)、`tools/check_structure.py`(只讀;檢查資料夾命名需為小寫兩位數 hwNN、report.md 與 AI 使用聲明、code/ 非空、圖片需存在且為相對路徑、requirements 與執行說明、大型檔案、疑似金鑰;忽略程式碼區塊內的範例語法)、`tools/new_hw.py`(建立新作業骨架)與每次推送自動檢查的 workflow。已在隔離複本測試:標準骨架通過,錯誤命名、缺檔、絕對路徑圖片、疑似 Token、缺 AI 聲明、大檔案均被偵測。`assignments/README.md` 新增規則:資料夾命名固定、每個作業資料夾自給自足(各自 requirements 與執行說明)、不放大型檔案(建議 ≤ 5 MB,≥ 25 MB 不合格)、圖片用相對路徑、繳交前執行結構檢查、截止後移動或重打標籤以截止當下記錄為準且可能視為違反學術誠信。`SETUP.md` 步驟 4 與 `AGENTS.md` 地圖補上範本說明。**尚未建立 GitHub 上的範本 Repo**(需要老師同意並建立 `<課程簡稱>-hw-template`,勾選 Template repository),也尚未公告網址。檢查工具僅在 Windows 實測,GitHub Actions workflow 尚未在實際 Repo 執行。

- 2026-10-10 — 再次改訂作業理解測驗(取代前一筆的「5 題、單選加短答」):老師要求避免選擇題以免學生投機猜題,測驗定位為「即時線上口試」。新規格:**3 題、全部簡答、每題答案 ≤ 50 字、限時約 6–8 分鐘**,時間短是為防止學生連網用 AI 回答。三題固定為解釋、修改影響(須同時答方向與原因,避免 50% 猜中)、理由;不得出選擇、是非、二選一題;讀碼禁止多步手算。每題 0–2 分(完整 2、部分 1、錯誤 0),得分率 = 三題合計 ÷ 6,代入作業分數公式 作業 Rubric 分數 × (0.5 + 0.5 × 得分率);全部由 AI 依關鍵點初評(不再有程式自動比對),老師複核旗標、待確認、邊界得分率及至少 10% 隨機抽樣;表單需設 50 字上限。已更新 `.agents/skills/assignment-quiz/SKILL.md` 與 `assignments/README.md` §6.1、§6.2,並同步至 `ndhuccc/course-template`。仍待老師決定:線上表單平台與巡視方式、係數 0.5、補測安排、遲交規則、生成式 AI 使用政策。

- 2026-10-10 — 依老師指示改訂作業理解測驗規範(取代前一筆的「電腦作答、四題、每題 25 分」):測驗改為**課堂上用手機上線作答**,限時約 10–12 分鐘,以簡答為主,避免複雜手算與繁複答案。新格式:5 題、每題 20 分;3 題單選(4 選項)加 2 題填空/短答(一個詞、數字或短語,≤ 15 字);讀碼題最多一步運算、個位數整數,禁止多步手算與長迴圈追蹤;每題程式片段 ≤ 8 行、每行 ≤ 48 字元,題幹 ≤ 40 字,選項 ≤ 20 字;禁止寫程式、推導、長答案等題型。單選由程式逐字比對,短答由 AI 依可接受清單初評,待確認項與至少 10% 隨機抽樣由老師複核;出題輸出新增供匯入線上表單的 `quiz.json`。已更新 `.agents/skills/assignment-quiz/SKILL.md` 與 `assignments/README.md` §6.2,並同步至 `ndhuccc/course-template`。風險:學生用手機作答,手機本身可開啟 AI,無法技術性禁止;靠題目短時限緊、每人題目不同、題目需理解自己的程式、課堂巡視來降低,線上表單平台與巡視方式待老師決定。

- 2026-10-10 — 新增「作業理解測驗」:作業截止後的課堂上,取每位學生標籤 `hwNN-submit` 版本的程式,由 AI 依固定四題型(解釋、靜態追蹤、修改影響、理由,每題 25 分)出個人化題目與參考答案,學生在教師安排的受控環境以電腦作答,AI 依評分要點初評、老師抽查(旗標、待確認、邊界與至少 10% 隨機抽樣)定案。老師決定:題目只問靜態可判斷的內容(不執行學生程式);採電腦版作答以便 AI 判讀。新增 `.agents/skills/assignment-quiz/SKILL.md`(含提示注入防護、輸出只存 git 之外的本機目錄、不寫入任何 Repo);`assignments/README.md` 新增 §6.1(作業最終分數 = Rubric 分數 × (0.5 + 0.5 × 理解測驗得分率))與 §6.2;`syllabus.md`「作業繳交規範」加入指向與說明。設計原因:修課 80 人,全員口試不可行,且為降低學生完全由 AI 代做作業而失去練習的風險。待老師決定:(1) 係數 0.5 目前為預設值,尚未經老師確認;(2) 受控環境(電腦教室、校內系統或其他)尚未指定,AI 無法替代環境控管;(3) 補測安排與遲交扣分規則;(4) syllabus「生成式 AI 使用政策」仍空白,未代老師決定。

- 2026-10-10 — 修正 `scripts/doctor.py` 在繁體中文 Windows 的兩個編碼問題:(1) `run()` 以預設 cp950 解碼 `gh auth status` 的 UTF-8 輸出失敗,使 `stdout` 變 `None` 而丟 `NoneType.strip` 錯誤,改為 `encoding="utf-8", errors="replace"` 並容忍 `None`;(2) 主控台 cp950 印不出 emoji 而丟 `UnicodeEncodeError`,改為 `sys.stdout.reconfigure(errors="replace")`。已同步至 `ndhuccc/course-template`。驗證:本機 `doctor.py` 可跑完不再崩潰;範本僅做語法編譯。

- 2026-10-10 — 作業繳交改為單一流程「學生自建作業 Repo」:每位學生建立**一個**私人 Repo `pr-2026-hw-<學號>` 存放整學期作業(`hwNN/report.md`、`hwNN/code/`),並把 `ndhuccc` 加為協作者;截止前打標籤 `hwNN-submit` 即完成繳交,不需另寄網址(Repo 為私人且教師為協作者,故無須公開)。改寫 `assignments/README.md`(流程、命名、協作者設定、習作與繳交規範、評分方式、FAQ);新增 AI 評分指引 `.agents/skills/assignment-grading/SKILL.md`(只依 Rubric、不寫成績進任何 Repo、對學生 Repo 唯讀且不執行程式、Repo 內對評分者的指令性文字須回報、逾時與誠信疑慮只回報由老師決定);同步修改 `assignments/hw01/README.md`、`AGENTS.md` §5.3、`SETUP.md` 步驟 4(移除 GitHub Classroom 與 Fork + PR 說明)。已知限制:學生個人帳號 Repo 邀請協作者時 GitHub 會給寫入權限,教師僅讀取;標籤時間以 GitHub Events 的推送時間為準,Events 只保留近期紀錄,評分宜在截止後盡快進行;遲交扣分規則 `syllabus.md`「作業繳交規範」仍空白,待老師訂定。`scripts/doctor.py` 在本機 Windows 有編碼造成的 `NoneType` 錯誤,與本次修改無關,尚未處理。

- 2026-10-10 — 依老師同意與明確指示,將網站導覽與雙語介面設計同步至 GitHub `ndhuccc/course-template` 的 main(commit `6e05b6f`):新增 `scripts/sync_nav.py`;更新 `scripts/build_docs.py`(呼叫導覽同步,並支援每週多份教材的下載頁);新增 `overrides/partials/languages/custom.html`(中英雙語介面字串);`mkdocs.yml` 只改主題設定(`language: custom`、`custom_dir: overrides`、移除 `navigation.sections`),範本的 `{{佔位符}}` 與導覽區塊未帶入;AGENTS.md 的 scripts 列補上 `sync_nav.py`。驗證:兩支腳本通過語法編譯;範本處於未設定狀態,未做完整網站建置,首次套用學期設定後再由 `build_docs.py` 產生導覽。

- 2026-10-10 — 課程網站介面調整(commit `d87edd6`、`cdbf21a`、`2aea54f`,皆已推送):(1) 側邊導覽的講義前兩項由 `lec01`、`lec02` 改為主題標題(「導論：什麼是樣式識別」、「貝氏決策理論與判別函數」)——標題取自 `schedule.md` 的連結文字,改標題請改該處;(2) 移除 `mkdocs.yml` 的 `navigation.sections`,讓選單可收合;(3) 介面字串改中英雙語:新增 `overrides/partials/languages/custom.html`(以 Material 的 zh-TW 為底加英文,`mkdocs.yml` 設 `language: custom`、`custom_dir: overrides`),`scripts/sync_nav.py` 的固定項目標題加英文(如「首頁 Home」);(4) 講義選單依週次分組(「第 N 週 Week N」),`sync_nav.py` 自動依 `schedule.md` 產生,未列入進度表的講義歸入「其他 Others」。驗證:`build_docs.py` 與 `mkdocs build` 無 ERROR,建置後頁面含 Back to top、Type to start searching;尚未在瀏覽器逐項點選實測,也未確認線上部署結果。未處理:講義標題本身仍是純中文,尚未加英文,待老師決定。因 `sync_nav.py` 是共用基礎設施,若同步回 `ndhuccc/course-template` 需另行徵得同意。

- 2026-10-09 — 七份自主學習投影片及七份講義連結已同步至 `ndhuccc/pr-2026-fall` 的 main（commit `e9a2626`），共 16 個檔案；課程網站部署成功（run `37940654423`）。正式網站投影片下載頁已列出全部教材，七份 JSON 下載與七份講義頁皆回應 HTTP 200；下載 JSON 內容與本機完全一致，14 個中英文講義下載連結正常。發佈前投影片格式檢查全數 OK、網站本機建置成功。既有線性分類器投影片未改動，PDF 匯出與編輯器 reticle 的未驗證事項仍保留。
- 2026-10-09 — 教師明確要求「同步」，核准將第 2 週其餘七份投影片、講義下載連結、CHANGELOG 與課程紀錄儲存並同步至雲端；移除講義下載連結的草稿／待教師確認字樣。此次同意同步不代表 PDF 匯出或編輯器 reticle 已經實測，相關待辦保留。同步及網站部署結果另記於後續紀錄。
- 2026-10-09 — 七份投影片草稿收尾驗證：`check_slides.py` 全部 9 份投影片皆 OK，0 FAIL／0 WARN；`build_docs.py` 與 MkDocs 建置成功，只有既有 Material 版本公告與三份未列入 nav 的文件提示；`doctor.py` 無錯誤，本機 16 個待同步檔案符合草稿狀態。七份講義產出的中英文下載連結共 14 個均指向存在的檔案，下載 JSON 與原草稿內容一致。網站僅在本機建置，未更新公開網站。
- 2026-10-09 — 依老師要求完成第 2 週其餘七份自主學習投影片本機草稿：parameter-estimation（3 單元／23 頁／7 圖）、bayesian-inference（8／31／16）、mixture-models-em（9／36／20）、nonparametric-density（9／34／26）、naive-bayes-and-nn（7／31／16）、bayesian-networks（6／24／9）、bayesian-network-inference（5／28／8）。檔名皆為 `slides/lec02-<代號>.jbd.json`；合計 47 個 Frame、207 內容頁、102 張內嵌 SVG、156 條 Connector。因中英對照、公式與術語表拆頁，頁數高於初步估算，未刪減內容。七份講義已加草稿連結，既有線性分類器投影片維持不變。以實際 JianBauDau Player 在 1280×720、1920×1080 各逐頁播放並截圖；修正 12 處公式／文字裁切，最終 414 個頁面畫面皆無文字溢出、缺圖或 KaTeX 錯誤；縮放及平移後確認 40 條根場景箭頭均可見。另修正網路推論比較頁的結構箭頭被訊息箭頭反轉的錯誤，並保留證據機率 0.3711 的完整精度。獨立重算七主題的代表性例子，確認 ML 變異數 0.06／不偏 0.075、EM 均值 0.84596／變異數 0.14294、Parzen 密度 0.19614、郵件後驗 0.98765、六節點參數 14 與鏈狀後驗 0.57478／0.40340。來源的 3-NN「10.3%」與所列上界公式（36.018%）不一致，已在草稿明示，不當成已證實結果。PDF 匯出及編輯器 reticle 尚未實測，留待教師檢視。未提交、未推送、未發佈；暫存建構工具與播放截圖不放入課程資料夾。

- 2026-10-09 — 依老師同意,將本次 view-from-text 技能更新同步至 GitHub `ndhuccc/course-template` 的 main(commit `817d509`):只修改 SKILL.md、AUDIT_CHECKLIST.md、AI_AGENT_FILE_FORMAT_SPEC.md、VISUAL_AND_LAYOUT_GUIDE.md、jbd_figure.py 五檔;包含 SVG 250 KB 預算、原生節點版型與 Connector 可見性規則,未帶入課程內容。驗證:GitHub 範本五檔與課程版本內容一致(忽略 CRLF);範本 SVG 檢查接受 200000/250000 bytes、拒絕 250001 bytes,實際 matplotlib 圖可成功產生 SVG data URI。課程投影片 commit `4e0ae66` 已部署成功(run `37929321431`),網站下載回應 200 且 JSON 內容一致,講義下載連結正常。
- 2026-10-09 — 老師已在 JianBauDau 確認線性分類器投影片的連線修正成功,批准提交與推送。發佈 `slides/lec02-linear-classifiers.jbd.json`(4 個 Frame、14 頁、9 張圖、11 條可見 Connector),講義加入下載連結;一併同步 SVG 250 KB 上限、原生節點版型規則及 Connector 可見性稽核。查核 GitHub `ndhuccc/course-template` 的五份技能檔案,尚未包含這次更新;範本同步待老師另行同意。
- 2026-10-09 — 修正 `slides/lec02-linear-classifiers.jbd.json` 的 Connector 不可見問題:暫存建構工具 `deckbuild.py` 的 STYLE_CONN 繼承 STYLE_TEXT 的 transparent stroke,導致 11 條線及箭頭透明。改為 stroke #6a9fd6、borderWidth 3,重新產生草稿。實際使用本機 JianBauDau standalone Player 載入並目視確認:縮小根場景可見 3 條,正常播放符號關係頁 4 條、白化頁 2 條、分數/距離關係頁 2 條;check_slides 通過。技能格式說明、§4A 與 AUDIT B8/F11 補上線色與實際可見性檢查。更正先前「節點存在即顯示成功」的錯誤交付說法。草稿仍未提交/發佈,待老師檢視;SVG 上限 250 KB 與前次版型規則修改維持。
- 2026-10-09 — 修正課程網站側邊導覽的講義順序:先前 MkDocs 未設定 `nav`,會按檔名排序(導致 `lec02-bayesian-*` 排在 `lec02.md` 之前)。新增 `scripts/sync_nav.py`,依 `schedule.md` 的週次與輸入順序產生 `mkdocs.yml` 的 `nav:` 區塊,並由 `build_docs.py` 自動呼叫;AGENTS.md 的腳本清單一併更新。驗證:YAML 可解析、建置成功、側邊導覽順序為 lec01 → lec02 → 八份補充教材(依 schedule 排列)。
- 2026-10-09 — 老師採用講義技能的示意圖判準,並指定圖的三個主要功能:(1) 一目了然,以視覺取代較長的文字闡述;(2) 補強文字語意描述的精準度;(3) 把抽象的空間幾何描述轉化為具象的精準圖解。圖內不用中文標籤(所有工具皆同),中文說明放在圖說與正文。修改 `.agents/skills/textbook-lecture-notes/SKILL.md`:§3 的「視覺需求」與「圖的功能」改為必填;§4.6 的圖欄改為必填;§5 改為 §5.0 判準(三層:依知識點類型、讀者測試、去除無關圖;密度下限:每個非純定義知識點至少一張圖)與工具對照;§5.4 圖說加入讀圖指引與功能標記;§7 新增第 10–12 項(圖覆蓋率、圖內無中文、圖的功能檢查);§8 摘要改為圖覆蓋率與功能分布。`view-from-text` 的 §4A 尚未依此判準調整,待老師決定。
- 2026-10-09 — 依老師指示把課程網頁第 2 章 2.4 後半至 2.7 列為第 2 週的自主學習教材,並支援「每週多份講義與投影片」。來源:`https://ndhuccc.github.io/CCC-LNS/PR_115/Ch02-bayes-classifiers/index.html`(讀取日期 2026-10-09;該頁共 19 個知識點,KP01–KP06 已由 `lec02.md` 涵蓋)。新增 8 份講義、38 張圖:`lec02-linear-classifiers`(KP07–08)、`lec02-parameter-estimation`(KP09–10)、`lec02-bayesian-inference`(KP11–12)、`lec02-mixture-models-em`(KP13)、`lec02-nonparametric-density`(KP14–15)、`lec02-naive-bayes-and-nn`(KP16–17)、`lec02-bayesian-networks`(KP18)、`lec02-bayesian-network-inference`(KP19)。結構支援:`build_docs.py` 的下載頁改為每週可多份並標出代號;`doctor.py` 接受 `lecNN-<代號>` 命名;`lectures/README.md` 與 `slides/FORMATS.md` 新增命名規則;`schedule.md` 第 2 週列出必讀與選讀;`README.md` 導覽補充說明。驗證:網站建置成功;圖內無中文(38 支腳本掃描 0 處);中文超長句 0(英文僅剩純公式行);原創性最長相同中文字串 11–12 字(低於技能的 12 字上限);每份講義的圖說與 Caption 成對、圖片檔案都存在。三個需要老師確認的疑點:(1) `lec02-mixture-models-em` 的 EM 疊代表數字來自來源的 100 點資料,但來源未附該資料,子代理以同一實驗設計與固定種子重做並在文中註明,數字不會與網頁 demo 完全相同;(2) 來源的貝氏網路參數數量寫 13,實算為 14,已在講義標註;(3) 來源一處「1% 誤差時 3NN 約 1.03%」與其自身公式不符,子代理未採用並標註。
- 2026-10-09 — 老師指出 u08 預告圖(b)應畫成曲線,才看得出一次(線性)與二次(非線性)的區隔。原因:對角 Σ 會讓 x2 的二次項相消,邊界是平行直線,無法呈現彎曲;需要非對角項(相關)才會彎。改為 Σ2=[[4,0.5],[0.5,1]](對角 4 與 1 沿用 §5.3,相關 0.5 為示意值),邊界成為雙曲線,在水平軸交於 -2.67 與 1.22;左圖仍為單一直線 x1=1。同時修正填色方式(改用與白色預混的不透明淺色,避免 alpha 造成整片深色與左右顏色相反),並把說明文字移入面板內避免壓到標題。講義圖與投影片 u08 圖都已更新,圖說說明非對角項為示意值。驗證:腳本輸出與獨立重算一致(交點 -2.673、1.218,與 x2 無關的情形已改為彎曲);壓線檢查 0 處;目視確認;投影片 check_slides 與自製稽核 0 問題。`slides/lec02.jbd.json` 仍未提交,等老師檢查。
- 2026-10-09 — 以現行 view-from-text 規則(§4B/§4A)重製 lec02 投影片:頁距 1400→1440、每個 Frame 一個 step(zoom 1280/480)、每頁一個 scene-point(zoom 0.878、referenceViewport 1280×720、預留 100 單位標題列)、標籤去掉序號、根層不另加總覽 step。新增 4 張圖:u03 門檻取捨、u04 後驗與條件風險比較、u05 單調變換 √p 曲線、u08 共同共變異數(共用 Σ 一條直線 / Σ 不同兩條平行直線)。圖數 6→10,每頁至多一張。驗證:check_slides 通過;自製稽核 0 問題(結構、§4B 幾何、頁面邊界、壓線、字數預算、字級、每頁圖數、SVG 大小);u08 的數字獨立重算(-2.571、1.238 且與 x2 無關)。同時修正講義的正確性錯誤:先前誤述「邊界彎曲」,實為兩條平行直線(commit 8bf7793)。尚未提交 `slides/lec02.jbd.json`,等老師在 JianBauDau 檢查。
- 2026-10-09 — 老師選定 `lec02-gaussian-contours` 維持原值(Σ=I 對稱非對角 1.2 的示意矩陣),並要求 `lec02-shared-covariance` 改用講義數字(選項 C):μ1=(0,0)、μ2=(2,0),左圖兩類皆 Σ=I(邊界為直線 x1=1),右圖第二類 Σ=diag(4,1)(邊界彎曲,在水平軸交於 x1=-2.571 與 1.238,與 §5.3 相同)。圖說改為說明數字出自 §5.3,不再標示為示意。驗證:腳本輸出與獨立重算一致(左圖 g1-g2 在 x1=1 為 0;右圖二次方程根為 -2.571、1.238);壓線檢查 0 處;目視確認;圖說句子長度符合規範。
- 2026-10-09 — 以 lec02 試點新的講義示意圖判準(§5.0)。知識點 10 個,依類型判定必圖 10 張;既有 3 張(bayes-numbers、error-regions、qda-regions,腳本未改)之外新增 7 張:threshold-tradeoff(門檻取捨)、risk-flip(條件風險)、monotone-transform(單調變換)、gaussian-1d(高斯 μ 與 σ)、gaussian-contours(Σ 的等機率線)、discriminant-difference(g=g1-g2 的兩個零點)、shared-covariance(共同共變異數預告)。每張圖的圖說加入讀圖指引與〔功能〕標記,既有 3 張的圖說也補上。驗證:7 張新腳本執行成功;以獨立腳本(僅標準函式庫)重算講義與圖說中的全部數字,17 項全數吻合;圖內文字無中文(腳本掃描 + 目視);以自製檢查器檢查文字方塊與線條重疊,7 張新圖 0 處(修正前有 6 處壓線);7 張全部目視確認;可讀性:圖說無超過 40 中文字或 25 英文單字的句子;網站建置成功。gaussian-contours 與 shared-covariance 為示意圖,數值為舉例,已在圖說標明。§7 小結與 §8 練習為純條列與純數字例,依 §5.0 不需要圖。尚未提交,等老師看圖。
- 2026-10-09 — 老師決定保留已公開的 `slides/lec02.jbd.json`(commit `2a3108e` 等;deploy-site 於 15:23 部署成功,網站可下載)。注意:此檔在老師於 JianBauDau 中目視檢查之前已先提交並部署,違反 SKILL.md §7 的順序。尚待辦:(1) 老師在 JianBauDau 中逐頁檢查排版、截斷、Step 與 reticle 一對一、播放構圖;(2) 若檢查發現問題,修正後重新提交。u03 門檻變化圖仍未決定。`check_slides.py` 的修正已在 HEAD。
- 2026-10-09 — lec02 投影片補齊必圖:u05 第 2 頁加判別差 g(x) 與決策邊界圖(R6,數字沿用 u07 的一維例子,零點 x≈-2.571、1.238);u06 第 1 頁加一維高斯曲線(R1),第 3 頁加等機率橢圓(R2,示意)。版面:收窄對應頁的文字欄重排,並修正 u06 第 2 頁既有的標籤與公式框重疊 3 px。`FIGURE_RECIPES.md` 新增 R6(已實際執行)。`slides/lec02.jbd.json` 已重新產生:合併後 check_slides 通過;結構檢查 0 問題;每頁至多一張圖。仍未提交 deck 與 check_slides.py 的修正,等老師在 JianBauDau 檢查。尚未處理:u03 門檻變化圖(待決定)。技能同步至 ndhuccc/course-template。
- 2026-10-09 — 示意圖偏少的原因與修正。原因:(1) 盤點時以「既有 PNG 是否存在」決定畫圖,未依 VISUAL §4.1 的內容類型判斷;(2) 派工時我在 manifest 與子代理任務中把 u03、u04–u06、u08–u09 設為「無圖」,其中 u05(判別函數)與 u06(高斯曲線、等機率橢圓)屬必圖;(3) 技能指引把圖的判準寫成「能承載資訊的圖才用」,沒有規定哪些內容必須有圖,AUDIT G1 只問理由是否成立;(4) 稽核時只檢查圖的大小與 alt,未檢查圖覆蓋率。修正:新增 `FIGURE_RECIPES.md`(R1 一維高斯、R2 等機率橢圓、R3 判別函數與決策邊界、R4 誤判陰影、R5 統計圖;已實際執行,皆產生 SVG 並通過裁切檢查);SKILL.md 新增 §4A 圖型對照表(函數、分布、幾何、決策邊界、門檻與面積、統計圖為必圖)、盤點與派工須列圖需求、§1A 稽核加圖覆蓋率;AUDIT G1 改寫,新增 G16–G18 與 K12。尚未處理:lec02 草稿仍缺 u05、u06 的必圖(以及 u03 的門檻變化圖,待決定),未提交。
- 2026-10-09 — `view-from-text` 新增長文本流程(SKILL.md §1A,稽核 K 節):篇幅超過約 3,000 字或預估超過 6 個單元時,(1) 先列知識單元表與待決事項給老師,確認後才處理;(2) 每批 3–4 單元;(3) 有子代理時平行處理,同時最多 6 個,子代理只輸出 fragment 檔,不改根場景、不跑 check_slides;(4) 主代理逐批稽核 D–H 節與契約後才合併,合併為唯一整合負責人。驗證:用兩個暫存單元合併,`check_slides.py` 通過;故意錯配 parentFrameId 的 fragment 被擋下。門檻數字與批次大小為預設值,可依老師需求調整。
- 2026-10-09 — `.agents/skills/view-from-text/` 補齊可攜版的所有指引與稽核項目。新增 `AUDIT_CHECKLIST.md`(A 格式硬規則 1–15、B 不報錯但出錯、C 生成流程 1–8、D 拆頁與內容預算、E 色彩、F 版型與單調、G 示意圖與嵌入預算、H 簡報結構與構圖、I 老師需確認項目、J 課程專用規則)。SKILL.md 補上 4:3 尺寸、節點必填欄位、構圖與瞄準框、常見狀況處理,以及附錄 A「Import Scene」單頁/多頁格式與老師操作步驟(不進 `slides/`);新增 `example-page-spec.json`。驗證:可攜版 18 個勾選項與版面 §2.1 經機械比對;16 項逐字比對失敗係改寫用語所致,已逐項人工對照確認語意覆蓋。未納入:可攜版 README(描述可攜包本身)與規格引用但不存在的 `examples/`。
- 2026-10-09 — 新增課程版投影片技能 `.agents/skills/view-from-text/`(來源:`~/.claude/skills/view-from-text-portable`)。目的:從 `lectures/lecNN.md` 產生完整的 JianBauDau 簡報 `slides/lecNN.jbd.json`,由 `scripts/check_slides.py` 驗證。改動:保留規格與版面指南、`jbd_figure.py`;SKILL.md 改寫為課程流程(完整文件、隱私與公開規則、必做驗證、不做 Import Scene 單頁流程);AGENTS.md §5.11 加一行指向。驗證:暫存樣本(Frame/子場景/Connector/Step/reveal/SVG 示意圖)通過 `check_slides.py`(exit 0);故意破壞 Frame↔子場景對應被擋(exit 1)。注意:驗證器未涵蓋 Connector 掛點與 transform 數值,SKILL.md 要求人工核對;排版須由老師在 JianBauDau 中目視確認。規格引用的 `examples/` 範例檔不在可攜版中。更正:先前「`render_formula.py` 不存在」的判斷有誤,該檔位於 `.agents/skills/textbook-lecture-notes/scripts/`。
- 2026-10-09 — 依老師指示(選項 2)與 `ndhuccc/course-template` 同步播放器下載連結:`scripts/build_docs.py` 改為範本版本(`PLAYER_URL` 與下載頁區段),`slides/FORMATS.md` 補上「播放器下載」一節(以 LF 插入,範本為 CRLF,內容相同)。範本既有 commit `34f13ff` 已含相同功能,未覆寫範本。驗證:兩檔與範本內容一致(忽略 CR);`build_docs.py` 與 `mkdocs build` 成功;推送後 `deploy-site`(run 37873707204)成功;線上 `slides/` 頁面含連結(回應 200)。
- 2026-10-09 — 投影片下載頁(`slides/`)加入 JianBauDau 播放器(Windows, 1.0.0)下載連結,來源為 `ndhuccc/IDL115` 的 GitHub Release(`player-v1.0.0/JianBauDau-Player-1.0.0.exe`)。實作:`scripts/build_docs.py` 新增 `PLAYER_URL` 常數,由 `write_slides_index` 產生於下載頁。驗證:連結回應 200;`mkdocs build` 成功;推送後 `deploy-site`(run 37873286728)成功,線上 `slides/` 頁面已含連結。注意:連結指向他人專案的 Release,若 IDL115 刪除或改版,需更新 `PLAYER_URL`。
- 2026-10-09 — 配合 JianBauDau 投影片(JSON)調整 repo 設計:`slides/` 接受 `lecNN.jbd.json`、`lecNN.pptx`、`lecNN.pdf`、`lecNN.html`;新增 `scripts/check_slides.py`(JianBauDau 完整文件的結構與隱私檢查,範例檔通過、page spec 與壞檔被擋)、`slides/FORMATS.md`(老師用格式說明,不上網站)。`build_docs.py` 讓 slides/ 的 .json/.pptx 可下載,並自動產生網站下載頁;`doctor.py` 新增投影片檢查;AGENTS.md 新增 §5.11 與地圖列;README 更新列。發現:課程網站為公開網址,投影片與講者備註會公開。
- 2026-10-09 — 修正 `lec02-error-regions` 左圖:陰影用加權值 $0.5\,p(x\mid\omega)$ 計算,但圖上畫的是未加權密度,陰影上緣對不上曲線。改為畫加權密度 $P(\omega_i)p(x\mid\omega_i)$,陰影直接落在曲線之下,每塊面積 0.0793(合計 0.1587)。圖說與替代文字同步更新;講義技能 §7 第 9 項新增「陰影或面積圖」稽核。
- 2026-10-09 — 依課程網頁 Chapter 2(以貝氏決策理論為基礎的分類器)撰寫第 2 週講義 `lectures/lec02.md`。範圍為教科書 2.1–2.4 的前半(貝氏決策、誤判機率與風險、判別函數、高斯貝氏分類器/QDA);2.4 後半的 LDA 超平面與 2.5 以後(參數估計、MAP、EM、無母數、kNN、Naive Bayes、貝氏網路)留待後續週次。圖:`lec02-bayes-numbers`、`lec02-error-regions`、`lec02-qda-regions`(Matplotlib,數字已驗算,已目視檢查)。原創性檢查通過(唯一重複為章名引用)。
- 2026-10-09 — 修正 `lec01-design-loop`:圖上只剩一條回饋路徑,但圖說與正文寫「任何較早的階段」。原因:為避免虛線穿過方塊,刪除了回到「特徵生成」的細虛線,卻沒有重新對照圖說。已重畫兩條回饋路徑(粗虛線回特徵選擇、細虛線繞過上方回特徵生成),圖說同步更新。講義技能新增「圖說先行」、「排版衝突時改佈局、不刪元素」與第 7 節第 9 項「圖說與圖形一致性稽核」。稽核結果:圖說三項主張(四階段順序、兩條回饋路徑、細虛線不穿過方塊)皆與圖檔相符。
- 2026-10-09 — 圖片改用文字代碼編號(不用數字序號,增刪圖片時不必重新編號):`lec01-feature-plane`、`lec01-learning-settings`、`lec01-design-loop`,檔名、腳本與圖說使用同一代碼。每張圖加上中英圖說。講義技能 §5.4 已更新此規則。
- 2026-10-09 — 老師指示:之後課程 Repo 的變更直接 push 到 `main`,不需逐次確認。範本(`ndhuccc/course-template`)的變更仍需先確認。
- 2026-10-09 — 修正網站公式:課程網站的 MathJax 不支援 `\boldsymbol`,會顯示紅色的 `\boldsymbol` 文字。`lectures/lec01.md` 的 4 處改為 `\mathbf`;講義技能 §4.4 新增此規則。
- 2026-10-09 — 依課程網頁 Chapter 1(Introduction)用新版講義技能改寫 `lectures/lec01.md`(繁中英對照、高中可讀、補充素材標 [補充]/[Added])。新增 `assets/figures/lec01_fig1.py`(模擬特徵平面)、`lec01_fig2.py`(三種學習方式)、`lec01_fig3.py`(設計迴圈),已目視檢查。網頁中的教科書圖與 AI 生圖提示未直接使用。原創性檢查通過(剩餘重複為專有名詞與章名)。
- 2026-10-09 — `lectures/lec01.md` 改寫為繁體中文與英文對照,加入決策規則的數字例(已用 Python 驗算)與示意圖 `assets/figures/lec01_fig1.png`(Matplotlib 腳本 `assets/figures/src/lec01_fig1.py`,已目視檢查)與術語表。
- 2026-10-09 — 新增講義製作技能,放在 Repo 內 `.agents/skills/textbook-lecture-notes/`(教科書 PDF → 高中可讀的碩士講義)。新增 `scripts/render_formula.py`(KaTeX + Playwright 公式圖,已測試)與 `requirements-lecture.txt`;AGENTS.md §5.1 加入指引。
- 2026-10-09 — 老師決定:TA、Office Hour、AI 使用政策、HW01 發佈與截止日、分組人數、作業繳交規範先留空(相關檔案的佔位符已清空)。lectures/lec01.md 依第 1 週主題「課程介紹與圖形識別概論」改寫,舊內容(線性模型與梯度下降)已移除。
- 2026-10-09 — 依教學計畫表(115/1,科目代碼 AIIA50260)更新課程內容:課號改為 AIIA50260;學分 3 學分/3 小時;教科書與課程描述;評分改為平時 20% / 期中 25% / 期末 35% / 作業 20%(取代範本的實驗與專題比例);schedule.md 改為 17 週官方進度(期中 11/02、期末 12/28)。
- 2026-10-09 — 老師決定:第 4 週(9/28)與第 8 週(10/26)放假,採「壓縮合併單元」。期中前 8 個單元壓縮為 6 次課:Bayes(1)+(2) 合併、Linear(1)+(2) 合併;期中後 7 個單元不變;期中 11/02、期末 12/28 不變。學校期末評量 12/28–31,之後為寒假,無額外週次。
- 2026-10-09 — 移除範例實驗 labs/lab01–03(老師決定本學期尚無實驗,之後陸續加入;舊內容保留在 git commit 945b993)。autograde 的兩個 pytest 步驟改為無測試檔時略過;release_schedule.toml 清空 [solutions];README 與 lec01 移除實驗連結。
- 2026-10-09 — 啟用 Pages(workflow 來源)與 Discussions;手動觸發 deploy-site 成功,網站可開。
- 2026-10-09 — 建立 ndhuccc/pr-2026-fall(Private,由 course-template 產生);套用學期設定。第 1 週起始 2026-09-07(依 sys.ndhu.edu.tw 行事曆「全校開始上課」)。
- 2026-10-09 — 行事曆標示週一放假:第 4 週 9/28(孔子誕辰／教師節)、第 8 週 10/26(光復節補假),排程時需跳過。
- 2026-10-09 — 上課時間記為週一 14:10–17:00;上課地點未填(待補)。
- 未填選填欄位(老師決定先留空):AI_POLICY、OFFICE_HOUR、TA、TEAM_SIZE、HW01_DUE、HW01_RELEASE。
- 待辦:(1) 待老師提供後再補:TA、Office Hour、AI 使用政策、HW01 發佈與截止日、分組人數、作業繳交規範。(2) HW01 與期末專題里程碑為範本內容,保留中,待依課程改寫。(3) 之後每週:新增講義、公告異動、處理 Issue、補充欄位;實驗加入時依 AGENTS §5.2,舊範例可用 `git checkout 945b993 -- labs/lab01` 還原。

- 2026-10-11 — 修正 `view-from-text` 技能:新增中英對照硬規則(§4C)、Frame 標準樣式(§4D,禁止自訂標題色)、標題不放行內數學、圖例不壓曲線;新增 `tools/audit_deck.py`(自動稽核)與 `tools/preview_deck.py`(近似預覽);稽核表新增 B9、D14、G19、L、M。同步重新發佈 `slides/lec02-bayesian-inference.jbd.json`(標題改純文字、補英文行)。尚未同步到 course-template。

- 2026-10-16 — 依老師指示更新 `slides-to-four-panel-comics`：新增預設 JPEG 品質 90、最寬 1920 px、不放大、4:4:4、透明背景補白；可逐張選 PNG 或保留原圖，依實際資料標記 MIME，保留原始圖片與既有投影片節點，回報壓縮前後位元組與成品大小。新增壓縮後中文字、公式與細線清晰度檢查；修正 Windows UTF-8/BOM JSON 讀寫。9 項程式測試通過（含 JPEG/PNG/原圖、透明度、尺寸、MIME、播放順序、碰撞與覆寫防護）；未進行實際播放器匯入或真實漫畫的目視驗證。本次更新 PR 課程副本與可攜 ZIP，未確認個人雲端技能庫更新。

- 2026-10-26 — lec05(第 5、6 週)講義 KP00–KP26 中英文全部手改完成並通過 audit_lecture.py(FAIL 0):補先備與符號表、逐步推導、實驗設定與種子、具體圖說;並移除講義中的文字卡圖檔(內容改寫進正文表格與步驟),技能新增 C20 與稽核 L23。尚未做:(1) 簡報(`slides/lec05-kp*.jbd.json`)未依新講義重做,文字卡圖檔仍在簡報;(2) 無真實學生閱讀測試,L15/L22 等警告部分為誤報;(3) 簡報與講義的圖檔 id 仍共用,講義未引用的約 92 張圖僅供簡報。

- 2026-10-26 — lec05 簡報依新講義重做:KP06–KP09、KP13–KP26 中英文(文字卡圖檔頁改為原生卡片與表格,頁數不變,audit_deck 與 check_slides 皆 FAIL 0)已推送。未做:(1) KP10–KP12 簡報為舊版(他處提交,原始碼與圖檔產生腳本不在本環境),KP11 簡報仍含兩張文字卡圖檔(rho-practice、saliency-practice);(2) 簡報未新增「先備與符號」頁(符號併入術語卡);(3) KP00–KP05 未動;(4) 簡報冷讀者檢查未重做。

- 2026-10-26 — 簡報品質稽核:KP23「為什麼要加權」一頁被指程度不佳讀者看不懂;確認違反 CLARITY C1/C3/C6/C12/C13/C16,全部 23 份簡報 250 頁中有 46 張卡寫「本講義設計」、42 頁用一串百分比卡。已新增 C21(每頁自足)與稽核 X1–X5,KP23 簡報重做為 17 頁樣本並推送。待辦:(1) 依 C21 重做其餘簡報(KP00–KP22、KP24–KP26),(2) KP10–KP12 簡報重建(KP10 草稿已做,中英稽核 FAIL 0,尚未發佈;KP11、KP12 未做),(3) 冷讀者檢查。
- 2026-10-26 13:11 — KP23 高變異與 Bagging 改為圖解(三張新圖 var、bagsample、bagres),簡報增為 19 頁,講義中英文同步;下一步:KP24、KP25 依 C21/C22 重做,再處理其餘簡報與 KP10–12。
- 2026-10-26 13:40 — 技能新增 C23 與稽核 X9–X11;KP23 驗證完成(不純度兩頁改為圖解,其餘表格頁已寫理由)。教授建議圖盡量用 JianBauDau 原生節點繪製(省檔案空間),不行再用 svg 或 matplotlib;待做:建立「圖規格→原生節點/PNG」共用繪圖層,先試做 KP23。
- 2026-10-26 14:20 — 原生節點繪圖層 `nativefig.py` 完成並在 KP23 驗證(8 張圖;簡報 1.21→0.91 MB);其餘 SVG 圖(熵曲線、深度、剪枝、高變異散點、斜向散點)保留。下一步:其他 KP 的示意圖改用 nativefig;KP24、KP25 依 C21/C22/C23 重做。
- 2026-10-26 15:05 — 教授確認「一頁一圖」資訊圖是 view-from-text 的目標輸出;KP23 不純度算例頁已改;範例與規則已進技能。下一步:KP23 其餘長文字頁、再 KP24/25 起依此版型重做。
- 2026-10-26 16:10 — 建立 view-from-text-v2(依教授指示:規劃時就把可合併的頁併成一張圖,版型庫可擴充);KP23 驗收樣本完成(16 頁);下一步:第二個樣本(尚未做過的 KP)。
- 2026-10-26 17:20 — KP12 新版簡報發佈(8 頁);view-from-text-v2 版型庫 12 組;已同步三個 repo。下一步:依 v2 重做其餘 KP(建議先 KP10、KP11,再依序 KP24、KP25…),每個 KP 先交頁面規劃給教授確認。
- 2026-10-26 18:10 — KP23 簡報已無嵌入圖(14 內容頁);仍是舊技能(v1)產生的簡報:KP00–KP11、KP13–KP22、KP24–KP26(共 25 個,KP10 另有未發佈草稿)。下一步:依 v2 逐個重做,每個先交頁面規劃。
- 2026-10-26 19:00 — KP23 全頁改為原生示意圖解(14 內容頁,無卡片頁、無嵌入圖);待決定:高變異/Bagging/Bagging 結果是否再合併。
- 2026-10-26 19:40 — KP10 頁面規劃(9 頁,`view-from-text-v2/examples/kp10_plan.json`)已寫好,待教授確認三項決定(頁 5 是否拆開、延伸三頁是否合併、圖 1 資料)後才畫圖。
- 2026-10-26 17:12 — KP10 新版簡報發佈(9 內容頁,中英文);講義圖已換成 v2 規格圖。下一步:KP11,再 KP24、KP25…;待教授決定 KP23「高變異/Bagging/Bagging 的結果」三頁是否合併。
- 2026-10-26 18:20 — KP11 新版簡報發佈(13 內容頁,中英文);講義圖已換成 v2 規格圖。已用 v2 重做:KP10、KP11、KP12、KP23。下一步:KP24、KP25,再依序其餘;待教授決定 KP23「高變異/Bagging/Bagging 的結果」三頁是否合併。
- 2026-10-26 19:05 — KP23 三頁合併發佈(12 內容頁)。KP24 頁面規劃已寫(11 頁),教授已決定延伸三頁分開、第 2/3 頁分開;下一步畫圖並請教授確認後發佈。
- 2026-10-26 19:50 — KP24 新版簡報發佈(11 內容頁,中英文);講義圖與 §5 表格已更正。已用 v2 重做:KP10、KP11、KP12、KP23、KP24。下一步:KP25,再依序其餘 KP(KP00–KP09、KP13–KP22、KP26)。
- 2026-10-26 21:10 — KP25 新版簡報發佈(10 內容頁,中英文);講義圖與 §8 表格已更正。已用 v2 重做:KP10、KP11、KP12、KP23、KP24、KP25。下一步:KP26,再依序其餘 KP(KP00–KP09、KP13–KP22)。
- 2026-10-26 22:30 — KP26 新版簡報發佈(11 內容頁,中英文)。已用 v2 重做:KP10、KP11、KP12、KP23、KP24、KP25、KP26(第四章 KP10 以後已全部完成)。尚未重做(仍為 v1):KP00–KP09、KP13–KP22。下一步:等教授決定是否接著重做。
- 2026-10-27 10:10 — KP15 簡報以 view-from-text-v3 重做並發佈(內容頁 8 頁,中英文版),講義換圖;v3 已重做:KP15–KP18、KP20、KP22;下一步 KP14、KP13,再 KP00–KP09(仍為 v1)。
- 2026-10-27 10:21 — 更新 SOP:AGENTS.md §5.11 改指向 view-from-text-v3,v3 SKILL.md 規則段改為現況(支援漸層、陰影、透明度、多邊形);course-template、idl-2026-fall 同步 AGENTS.md(含 §5.12 第 6 項標題長度規則)。
- 2026-10-27 11:10 — KP14 簡報以 view-from-text-v3 重做並發佈(內容頁 9 頁,中英文版),講義換圖;v3 已重做:KP14–KP18、KP20、KP22;下一步 KP13,再 KP00–KP09(仍為 v1)。
- 2026-10-27 12:12 — KP13 簡報以 view-from-text-v3 重做並發佈(內容頁 9 頁,中英文版),講義換圖;v3 已重做:KP13–KP18、KP20、KP22;下一步 KP00–KP09(仍為 v1),等教授決定順序。
- 2026-10-27 12:16 — 補齊 v3 技能交接資料:SKILL.md 加環境準備、發佈細節與互動節奏;DESIGN.md 加稽核常見錯誤;新增 tools/sheet.py、tools/make_specs.py 與 KP13–KP15 的 caps、map 範本;textbook-lecture-notes 補圖的來源說明;my-jarvis 新增 todo 交接文件。
- 2026-10-27 12:42 — KP05 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;數字經程式重算,與講義一致。
- 2026-10-27 14:34 — KP09 簡報以 view-from-text-v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;其餘 KP 由四個子代理平行處理,KP12 由主 agent 處理。
- 2026-10-27 14:43 — KP02 簡報以 v3 重做並發佈(內容頁 11 頁,中英文版),講義換圖;數字經程式重算與講義一致
- 2026-10-27 14:46 — KP08 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;下一步 KP07、KP06
- 2026-10-27 14:48 — KP11 簡報以 v3 重做並發佈(內容頁 11 頁,中英文版),講義換圖。
- 2026-10-27 14:50 — KP04 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;數字經程式重算,與講義一致。
- 2026-10-27 14:52 — KP01 簡報以 v3 重做並發佈(內容頁 11 頁,中英文版),講義換圖;數字經程式重算與講義一致
- 2026-10-27 14:54 — KP00 簡報以 v3 重做並發佈(導覽單元 8 頁,中英文版),講義路線圖換圖;KP01、KP02 已同為 v3
- 2026-10-27 14:56 — KP12 簡報以 view-from-text-v3 重做並發佈(內容頁 9 頁,中英文版),講義換圖;KP00–KP02、KP05、KP09、KP13–KP18、KP20、KP22 已是 v3。
- 2026-10-27 15:06 — KP03 簡報以 v3 重做並發佈(內容頁 11 頁,中英文版),講義換圖;數字經程式重算,與講義一致。
- 2026-10-27 15:13 — KP10 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖。
- 2026-10-27 15:14 — KP07 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;下一步 KP06
- 2026-10-27 15:36 — KP06 簡報以 v3 重做並發佈(內容頁 10 頁,中英文版),講義換圖;agentA 負責的 KP08、KP07、KP06 已全部完成
- 2026-10-27 15:38 — 第 5 章 KP00–KP18、KP20、KP22 簡報均已用 view-from-text-v3 重做並發佈(KP00–KP09、KP10–KP12 由四個子代理與主 agent 平行完成);仍為 v2:KP19、KP21、KP23–KP26(教授未要求重做)。publish_unit 的標題取代改為不受空格影響。

### 2026-11-08 Week10 expert-first Chinese replacement
- Replaced only nine Chinese KP01-KP09 native decks, 98 pages / 109 teaching stops. English decks unchanged.
- User authorized push/publication and explicitly chose replacement. Previous versions remain in Git history.
- Author self-review: 209 native forward/back observations, 122 numerical assertions; plan/contract/hash checks passed. This is NOT independent blind review or real learner validation. Native wrap/jump unsupported; voice/PDF/video not validated.
- Production evidence remains in jbd-maker outputs/pr-2026-fall/week10-v09/expert-first; not published as course materials.
