# HW 02 — 手勢影像辨識:支持向量機 (SVM) 與 MLP 的比較 Hand Gesture Recognition: SVM vs. MLP

| 項目 | 內容 |
|---|---|
| 發佈日 | 2026-12-14 |
| 截止日 | 2026-12-31(23:59,台北時間) |
| 繳交方式 | 依[作業規範](../README.md)的繳交流程,於截止前在繳交的 commit 打上標籤 `hw02-submit` 並推送 |
| 配分 | 100 |
| 對應單元 | Nonlinear Classifiers (2) – Kernel Methods |
| 預計花費 | 約 12–18 小時 |

## 課程競賽 Kaggle
- 課程競賽:Kaggle「IDL115 Hand Gesture Recognition 2026」,24 類手勢、$28\times28$ 灰階影像,以準確率 (accuracy) 評分(需用邀請連結加入)
- **隊名必須是學號**:加入競賽後、第一次提交前,到 Team 分頁 [https://www.kaggle.com/competitions/idl115-hgr-2026/team](https://www.kaggle.com/competitions/idl115-hgr-2026/team) 把 Team Name 改成你的學號(例如 `410xxxxxx`)。Leaderboard 上看不到學號的提交一律不予計分。每人一隊,不可組隊;每天最多提交 5 次。
- Kaggle 連結:
  - 加入競賽(邀請連結):[https://www.kaggle.com/t/50a9fee63ea0498ba0d3e8b4716f480a](https://www.kaggle.com/t/50a9fee63ea0498ba0d3e8b4716f480a)
  - 競賽首頁:[https://www.kaggle.com/competitions/idl115-hgr-2026](https://www.kaggle.com/competitions/idl115-hgr-2026)
  - 資料下載:[https://www.kaggle.com/competitions/idl115-hgr-2026/data](https://www.kaggle.com/competitions/idl115-hgr-2026/data)
  - 排行榜:[https://www.kaggle.com/competitions/idl115-hgr-2026/leaderboard](https://www.kaggle.com/competitions/idl115-hgr-2026/leaderboard)

## 學習目標

完成本作業後,你能:

1. 由最大間隔 (maximum margin) 出發,推導軟間隔 SVM 的原始問題 (primal) 與對偶問題 (dual),說明 KKT 條件、支持向量 (support vector) 的意義,以及核函數 (kernel) 如何讓線性分類器在高維特徵空間中運作。
2. 用 `scikit-learn` 訓練線性與 RBF 核 SVM,只用驗證集調整 $C$ 與 $\gamma$,並解釋這兩個超參數對偏差與變異數的影響。
3. 在相同資料分割與前處理下,公平比較 SVM 與 MLP 的準確率、混淆矩陣、參數量(或支持向量數)、訓練與預測時間及資料量敏感度。
4. 以平移測試檢驗兩種模型對輸入位移的穩健性,並用證據說明兩者的歸納偏置 (inductive bias) 差異。

## 背景與先備知識

手勢辨識是典型的影像分類問題:輸入一張 $28\times28$ 灰階手勢影像,輸出它屬於 24 種手勢的哪一種。本作業比較兩條路線:

- **MLP**:把影像攤平成 784 維向量,以多層全連接網路學習特徵與分類邊界,參數數固定,由架構決定。
- **SVM**:在(核函數誘導的)特徵空間中尋找最大間隔超平面。軟間隔 SVM 的原始問題為

$$
\min_{w,b,\xi}\ \tfrac12\|w\|^2 + C\sum_{i=1}^m \xi_i
\quad \text{s.t.}\quad y_i(w^\top\phi(x_i)+b)\ge 1-\xi_i,\ \xi_i\ge0
$$

  其對偶問題只透過核函數 $k(x,x')=\phi(x)^\top\phi(x')$ 使用資料。RBF 核為 $k(x,x')=\exp(-\gamma\|x-x'\|^2)$。模型的「大小」由支持向量數決定,而不是固定參數數。
- SVM 本質上是二元分類器。多類別需拆成多個二元問題(一對一 one-vs-one 或一對其餘 one-vs-rest)。
- SVM 對特徵尺度敏感,前處理(如把像素除以 255 或標準化)會直接影響結果。

先備知識:最佳化與拉格朗日乘子法、KKT 條件、HW01 的分類器評估方式、mini-batch 訓練、訓練/驗證/測試集的用途。

## 題目

> **不按題目分配個別分數。** 題 1 主要對應「推導正確性」;題 2–5 對應「實驗與圖表」;程式、設定、執行說明與提交紀錄對應「重現性」。統一依下方 Rubric 評分。

### 題 1:推導軟間隔 SVM 的對偶問題(`report.md` §2)

**任務** 從軟間隔 SVM 的原始問題出發,完成以下推導:
1. 寫出拉格朗日函數,對 $w,b,\xi_i$ 取偏導數並令為零,說明各條件的意義,導出對偶問題

$$
\max_{\alpha}\ \sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_j y_i y_j\,k(x_i,x_j)
\quad\text{s.t.}\quad 0\le\alpha_i\le C,\ \sum_i\alpha_i y_i=0
$$

2. 由 KKT 互補鬆弛條件,說明 $\alpha_i=0$、$0<\alpha_i<C$、$\alpha_i=C$ 三種情形分別對應的樣本位置(間隔外、間隔上、間隔內或誤分類),並指出哪些是支持向量。
3. 寫出決策函數 $f(x)=\sum_i\alpha_i y_i k(x_i,x)+b$,說明預測時只需用到支持向量,以及 $b$ 如何由 $0<\alpha_i<C$ 的樣本求得。
4. 說明 $C$ 變大或變小、RBF 的 $\gamma$ 變大或變小,各會讓決策邊界與支持向量數如何改變(偏差與變異數的取捨)。
5. 計算你在題 3 使用的 MLP 的逐層參數數與總參數數,寫出計算式(含 bias),並與程式印出的 `sum(p.numel() ...)` 或等價數字核對。

**作答方式** 以 Markdown 撰寫,數學式使用 `$...$` 與 `$$...$$`,每一步附理由。**不得只寫最終公式。**

**限制** 需自行推導,不得直接抄錄教科書或套件文件。

### 題 2:資料準備與分割(`code/data.py`)

**任務** 下載 Kaggle 競賽資料,撰寫一致的讀取與前處理流程。
- **輸入** `train_data.csv`(每列第 1 個數字是類別編號,後面 784 個是 0–255 的像素值)與 `test_data.csv`(沒有類別編號)。
- 類別編號是 0–24 但**沒有 9**(共 24 類)。請先重新對應到 0–23 再訓練,預測時再對應回原編號,並在報告說明。
- 從有標籤資料以**分層抽樣 (stratified)** 切成 訓練/驗證/自留測試 = 70%/15%/15%,隨機種子固定 42;三組不得共用影像。
- **輸出** 各類別在三組中的筆數表;`hw02/figures/samples.png`(每類至少 4 張樣本,標示類別名稱)。

**限制** MLP 與 SVM 必須使用**完全相同**的分割與前處理(例如都除以 255;若 SVM 另做標準化,需說明並檢查對 MLP 是否也採用)。縮放參數只能由訓練集估計。

### 題 3:訓練 MLP 與 SVM(`code/models.py`、`code/train.py`)

**任務**
1. **MLP**:至少 2 個隱藏層(例如 `784–512–128–24`),ReLU,24 類 softmax 輸出與交叉熵;各用 3 個種子訓練,保存最佳(驗證集)權重與學習曲線。
2. **SVM**:使用 `sklearn.svm.SVC`(或 `LinearSVC`)訓練下列設定,僅以**驗證集**挑選超參數:
   - 線性核,掃描 $C$;
   - RBF 核,掃描 $C$ 與 $\gamma$(至少 $4\times4$ 格);
   - 說明多類別策略(`SVC` 內部為一對一),及其對訓練的二元問題個數的影響(24 類時為幾個?)。
3. 報告各模型在驗證集與自留測試集的準確率(MLP 為 3 個種子的平均與標準差)、訓練時間、預測時間,及硬體資訊。

**輸出** 準確率表、MLP 學習曲線 `loss_curves.png`、SVM 的 $(C,\gamma)$ 驗證準確率熱圖 `svm_grid.png`(標示最佳格)。

**限制** 自留測試集只能在選定超參數後評估一次;不得用它或 Kaggle 分數選 $C$、$\gamma$、架構或 epoch。若因資料量使 SVM 訓練過慢而使用 PCA 或子抽樣,必須對兩個模型採用相同的處理並說明。

### 題 4:公平比較與穩健性(`code/robustness.py`)

**任務**
1. **混淆矩陣**:兩個模型的自留測試混淆矩陣,使用**相同色階**並排顯示 `confusion_matrices.png`。
2. **模型大小對照**:MLP 的總參數數 vs. SVM 的支持向量數(及支持向量佔訓練集的比例),討論兩者「容量」的含義與預測成本。
3. **資料量敏感度**:以訓練集的 10%、25%、50%、100%(分層抽樣,固定種子)重新訓練兩個模型(超參數固定為題 3 選定者),畫出測試準確率對訓練量的曲線 `data_size_curve.png`。
4. **平移測試**:對自留測試影像向上下左右各平移 1、2、3 像素(**補 0,不可換行繞回**),**不重新訓練**,評估兩個模型的準確率,畫出 `shift_robustness.png`。

**限制** 兩個模型使用相同的分割、前處理與訓練預算規則(例如同一份驗證集用於選超參數);比較時需說明哪些因素未控制(如訓練預算、參數量)。

### 題 5:Kaggle 提交、錯誤分析與反思(`report.md` §4)

**任務**
1. 選一個模型(說明理由,依據驗證集而非 Kaggle 分數)產生 `submission.csv`(預測要對應回原類別編號 0–24)並提交 Kaggle,把含學號隊名的排行榜截圖放入 `figures/`。
2. 錯誤分析:列出兩個模型最常混淆的兩組類別,附 `misclassified.png`(至少 8 張誤分類樣本與其預測/真實類別),並從手勢外觀推測原因。
3. 回答(每題 3–5 句,引用你的數據):
   - SVM 與 MLP 何者在自留測試較高?差距是否大於 MLP 三個種子的標準差?
   - RBF 核與線性核的差距說明了這份資料的什麼性質?
   - 兩種模型在平移測試的表現如何?為何?若要改善,你會怎麼做(只需定性說明)?
   - 資料量增加時,兩者的訓練與預測成本如何變化?

## 資料與環境

- **資料來源**:Kaggle 課程競賽 IDL115 Hand Gesture Recognition 2026([資料下載頁](https://www.kaggle.com/competitions/idl115-hgr-2026/data)),含 `train_data.csv`、`test_data.csv`、`SampleSubmission.csv`。需以個人 Kaggle 帳號加入競賽並同意規則;資料只限本課程作業使用。**請勿把原始資料集推送到 GitHub**(在 `.gitignore` 排除 `data/`),`code/README.md` 寫明下載方式與放置路徑。
- **環境**:Python 3.9+、NumPy、Matplotlib、scikit-learn(SVM 與指標);MLP 可用 PyTorch 或 scikit-learn,擇一並註明。`hw02/requirements.txt` 明列實際使用版本。
- **運算資源**:一般筆電 CPU 即可;可使用免費的 Google Colab 或 Kaggle Notebook,不得要求付費服務。報告記錄硬體與各模型訓練時間。
- **隨機性**:資料分割種子固定為 42;MLP 的初始化與打亂使用可重現的種子並註明。

## 操作指引

1. 在個人 Repo 建立 `hw02/`,保留 `report.md`、`code/`、`figures/`。
2. 用邀請連結加入 Kaggle 競賽並同意規則;**立刻把 Team Name 改成學號**;到 Data 分頁下載資料到 `hw02/data/`(不要 commit)。
3. 先完成題 1 的推導,再寫 `data.py` 完成分割並產生 `samples.png`。
4. 以 `train.py` 訓練 MLP(3 個種子)與 SVM(只用驗證集調 $C$、$\gamma$)。
5. 執行 `robustness.py` 完成混淆矩陣、模型大小、資料量與平移實驗。
6. 產生 `submission.csv` 並提交 Kaggle,完成錯誤分析與「生成式 AI 使用聲明」。
7. 執行 `python tools/check_structure.py hw02`,排除 FAIL;以多次有意義的 commit 紀錄進度。
8. 截止前執行 `git tag hw02-submit`、`git push origin hw02-submit`,並依規範到 LabTube 登記作業。

## 繳交內容

- `hw02/report.md`:§1 摘要;§2 推導與參數計算;§3 資料、訓練結果、表格與圖;§4 公平比較、平移測試、Kaggle 結果與錯誤分析;末尾附「生成式 AI 使用聲明」。
- `hw02/code/`:`data.py`、`models.py`、`train.py`、`robustness.py`、`predict.py`(產生 `submission.csv`),及 `code/README.md`(資料下載與放置方式、執行指令、分割、種子、版本、輸出路徑)。
- `hw02/requirements.txt`、`.gitignore`(排除資料與大型權重檔)。
- `hw02/figures/`:`samples.png`、`loss_curves.png`、`svm_grid.png`、`confusion_matrices.png`、`data_size_curve.png`、`shift_robustness.png`、`misclassified.png`,以及 Kaggle 提交截圖(允許多面板圖)。

## 評分標準(Rubric)

> 本作業「推導正確性」指題 1:軟間隔 SVM 對偶問題的推導、KKT 條件與支持向量的說明、$C$ 與 $\gamma$ 的影響,以及 MLP 逐層參數數的計算。

本課程每份作業一律使用固定的三個面向與點數(40/35/25),不得依題目自行改配分。推導正確性與實驗與圖表只能使用下表的三個固定分數。重現性滿分為 25,由兩項 0–1 的平均乘 25 四捨五入成 0–25 的整數。AI 評分與教師複核只閱讀繳交的程式碼、報告、圖表、檔案與 git 提交紀錄(commit log),不執行學生程式。重現性只看標籤 `hw02-submit` 指向的版本,以及該版本之前有改到 `hw02/` 的 commit。環境與追溯的要求同[作業總說明](../README.md) §4.2;提交紀錄的要求同 §4.3(多次、有意義的 commit,不要在最後一刻一次丟入全部內容)。有 AI 協助的 commit 仍須依[課綱的生成式 AI 使用政策](../../syllabus.md)記錄 `AI-Tool`、`AI-Prompt`、`AI-Reason`、`Human-Judgment`;這四欄是課程規定,不另計分。

| 面向(配分) | 優 | 可 | 待加強 |
|---|---|---|---|
| 推導正確性(40) | **40**:題 1 由原始問題完整推導對偶問題,KKT 三種情形與支持向量說明正確,決策函數與 $b$ 的求法正確,$C$、$\gamma$ 的影響說明有理有據;MLP 逐層參數數計算式正確且與程式一致;每一步附理由。 | **28**:推導大致正確但有缺步或符號前後不一致;或缺 KKT/超參數說明、參數數與程式核對。 | **10**:只列最終公式未推導,或推導有明顯錯誤、參數數有多處關鍵錯誤。 |
| 實驗與圖表(35) | **35**:MLP(多種子)與 SVM(線性與 RBF)皆完成;只用驗證集選超參數;混淆矩陣(同色階)、SVM 網格熱圖、模型大小對照、資料量曲線、平移測試、Kaggle 結果與錯誤分析齊全,標示清楚,討論引用具體數據。 | **25**:主要結果與圖存在,但缺一項輔助比較(如資料量曲線、平移測試、多種子)或必要標示,或部分解釋未連結數據。 | **10**:主要實驗或重要圖表顯著缺漏、比較條件不公平(例如用測試集選超參數),或解釋與數據明顯矛盾。 |

### 重現性(25,比例計分)

兩項各給 0 到 1。重現性分數 = 四捨五入( (環境與追溯 + 提交紀錄) ÷ 2 × 25 )。小數部分剛好是 0.5 時進位,結果為 0–25 的整數。

**環境與追溯**(優 = 1,差一點 = 0.5,不足 = 0)

- **優(1)**:`requirements.txt` 列出套件版本、固定種子寫明、`code/README.md` 載明資料取得方式與執行指令,圖表、報告與程式設定一致,可由靜態檢視追溯結果。
- **差一點(0.5)**:缺執行說明、版本、種子或資料取得方式其中一項。
- **不足(0)**:缺少關鍵程式或執行說明,無法判斷實驗如何產生。

**提交紀錄**(優 = 1,差一點 = 0.5,不足 = 0)

- **優(1)**:有改到 `hw02/` 的 commit 為多次、有意義的逐步提交(例如推導、資料、MLP、SVM、穩健性分次提交),沒有在最後一刻一次丟入全部內容。
- **差一點(0.5)**:commit 多於一次,但訊息含糊,或仍有一次 commit 放入絕大部分成品。
- **不足(0)**:實質上只有一次大量 commit,或看不出開發過程。

作業 Rubric 分數 = 三個面向得分的合計(滿分 100);完全沒有繳交該面向的內容則該面向為 0。

## 常見錯誤

- Kaggle 的 Team Name 沒改成學號,該次提交不予計分。
- 忘記 24 類標籤不含 9,未重新對應就訓練或提交。
- SVM 未做縮放,或縮放參數用到驗證/測試資料(資料洩漏)。
- 用自留測試集或 Kaggle 分數挑選 $C$、$\gamma$、架構或 epoch。
- 只掃描一個 $C$ 或一個 $\gamma$ 就下結論;或最佳值落在網格邊界卻沒有擴大範圍。
- 兩個模型使用不同分割或前處理,卻直接比較。
- 只訓練 MLP 一次就下結論,沒有多種子平均與標準差。
- 平移測試讓影像換行繞回而不是補 0,或平移後又重新訓練。
- 兩個混淆矩陣使用不同色階卻並排比較。
- 把 Kaggle 原始資料或大型權重檔 commit 到 Repo;或一次大量 commit 全部 `hw02/`。

## 生成式 AI 使用聲明

請在 `report.md` 末尾寫明:是否使用生成式 AI、工具或來源名稱、使用目的(例如查語法、檢查推導、潤飾文句),以及你如何驗證其輸出是否正確。沒有使用時,請寫「本作業未使用生成式 AI」。有 AI 協助的 commit 需依課綱記錄 `AI-Tool`、`AI-Prompt`、`AI-Reason`、`Human-Judgment` 四欄。參考 Kaggle 公開 Notebook 時,需列出連結並說明你改了什麼。
