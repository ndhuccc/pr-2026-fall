# HW 02 — 手勢影像辨識:支持向量機 (SVM) 與 MLP 的比較 Hand Gesture Recognition: SVM vs. MLP

| 項目 | 內容 |
|---|---|
| 發佈日 | 2026-12-14 |
| 截止日 | 2026-12-31(23:59,台北時間) |
| 繳交方式 | 依[作業規範](../README.md)的繳交流程,於截止前在繳交的 commit 打上標籤 `hw02-submit` 並推送。<br>*Follow the [submission guide](../README.md): before the deadline, tag your submitted commit `hw02-submit` and push it.* |
| 配分 | 100 |
| 對應單元 | Nonlinear Classifiers (2) – Kernel Methods |
| 預計花費 | 約 12–18 小時。<br>*About 12–18 hours.* |

## 課程競賽 Kaggle Class Competition

- 課程競賽:Kaggle「IDL115 Hand Gesture Recognition 2026」,24 類手勢、$28\times28$ 灰階影像,以準確率 (accuracy) 評分(需用邀請連結加入)。

    *Class competition: Kaggle "IDL115 Hand Gesture Recognition 2026", 24 gesture classes, $28\times28$ grayscale images, scored by accuracy (join with the invitation link).*

- **隊名必須是學號 Your Team Name MUST be your student ID**:加入競賽後、第一次提交前,到 Team 分頁 [https://www.kaggle.com/competitions/idl115-hgr-2026/team](https://www.kaggle.com/competitions/idl115-hgr-2026/team) 把 Team Name 改成你的學號(例如 `410xxxxxx`)。Leaderboard 上看不到學號的提交一律不予計分。每人一隊,不可組隊;每天最多提交 5 次。

    *After joining and before your first submission, open the Team page above and change your Team Name to your student ID (e.g. `410xxxxxx`). Submissions whose student ID cannot be seen on the leaderboard are not scored. One team per person, no teaming up; at most 5 submissions per day.*

- Kaggle 連結 Links:
    - 加入競賽 Join:邀請連結不公開,請見 LabTube 作業說明或課堂／e 學苑公告。

        *The invitation link is not published here; see the LabTube assignment page or the class / e-learning announcement.*

    - 競賽首頁 Competition:[https://www.kaggle.com/competitions/idl115-hgr-2026](https://www.kaggle.com/competitions/idl115-hgr-2026)
    - 資料下載 Data:[https://www.kaggle.com/competitions/idl115-hgr-2026/data](https://www.kaggle.com/competitions/idl115-hgr-2026/data)
    - 排行榜 Leaderboard:[https://www.kaggle.com/competitions/idl115-hgr-2026/leaderboard](https://www.kaggle.com/competitions/idl115-hgr-2026/leaderboard)

## 學習目標 Learning Objectives

完成本作業後,你能:

*After this assignment you will be able to:*

1. 由最大間隔 (maximum margin) 出發,推導軟間隔 SVM 的原始問題 (primal) 與對偶問題 (dual),說明 KKT 條件、支持向量 (support vector) 的意義,以及核函數 (kernel) 如何讓線性分類器在高維特徵空間中運作。

    *Starting from the maximum margin, derive the primal and dual problems of the soft-margin SVM; explain the KKT conditions, the meaning of support vectors, and how a kernel lets a linear classifier work in a high-dimensional feature space.*

2. 用 `scikit-learn` 訓練線性與 RBF 核 SVM,只用驗證集調整 $C$ 與 $\gamma$,並解釋這兩個超參數對偏差與變異數的影響。

    *Train linear and RBF-kernel SVMs with `scikit-learn`, tune $C$ and $\gamma$ on the validation set only, and explain how these two hyperparameters affect bias and variance.*

3. 在相同資料分割與前處理下,公平比較 SVM 與 MLP 的準確率、混淆矩陣、參數量(或支持向量數)、訓練與預測時間及資料量敏感度。

    *Under the same split and preprocessing, compare SVM and MLP fairly in accuracy, confusion matrices, parameter count (or number of support vectors), training and prediction time, and sensitivity to training-set size.*

4. 以平移測試檢驗兩種模型對輸入位移的穩健性,並用證據說明兩者的歸納偏置 (inductive bias) 差異。

    *Use shift tests to check how robust the two models are to input displacement, and explain with evidence how their inductive biases differ.*

## 背景與先備知識 Background & Prerequisites

手勢辨識是典型的影像分類問題:輸入一張 $28\times28$ 灰階手勢影像,輸出它屬於 24 種手勢的哪一種。本作業比較兩條路線:

*Gesture recognition is a typical image-classification problem: given a $28\times28$ grayscale gesture image, output which of the 24 gestures it is. This assignment compares two approaches:*

- **MLP**:把影像攤平成 784 維向量,以多層全連接網路學習特徵與分類邊界,參數數固定,由架構決定。

    *Flatten the image into a 784-dimensional vector and learn features and decision boundaries with a multi-layer fully connected network; the parameter count is fixed by the architecture.*

- **SVM**:在(核函數誘導的)特徵空間中尋找最大間隔超平面。軟間隔 SVM 的原始問題為

    *Find the maximum-margin hyperplane in the (kernel-induced) feature space. The primal problem of the soft-margin SVM is*

    $$
    \min_{w,b,\xi}\ \tfrac12\|w\|^2 + C\sum_{i=1}^m \xi_i
    \quad \text{s.t.}\quad y_i(w^\top\phi(x_i)+b)\ge 1-\xi_i,\ \xi_i\ge0
    $$

    其對偶問題只透過核函數 $k(x,x')=\phi(x)^\top\phi(x')$ 使用資料。RBF 核為 $k(x,x')=\exp(-\gamma\|x-x'\|^2)$。模型的「大小」由支持向量數決定,而不是固定參數數。

    *Its dual problem uses the data only through the kernel $k(x,x')=\phi(x)^\top\phi(x')$. The RBF kernel is $k(x,x')=\exp(-\gamma\|x-x'\|^2)$. The "size" of the model is set by the number of support vectors, not a fixed parameter count.*

- SVM 本質上是二元分類器。多類別需拆成多個二元問題(一對一 one-vs-one 或一對其餘 one-vs-rest)。

    *An SVM is inherently a binary classifier. Multi-class problems must be split into several binary problems (one-vs-one or one-vs-rest).*

- SVM 對特徵尺度敏感,前處理(如把像素除以 255 或標準化)會直接影響結果。

    *SVMs are sensitive to feature scale, so preprocessing (dividing pixels by 255 or standardizing) directly affects the result.*

先備知識:最佳化與拉格朗日乘子法、KKT 條件、HW01 的分類器評估方式、mini-batch 訓練、訓練/驗證/測試集的用途。

*Prerequisites: optimization and Lagrange multipliers, KKT conditions, how classifiers were evaluated in HW01, mini-batch training, and the roles of the training/validation/test sets.*

## 題目 Tasks

> **不按題目分配個別分數 (no per-task points)。** 題 1–5 對應「實驗與圖表」(題 1 的推導與參數數計算併入此項);Kaggle 準確率對應「準確率」;程式、設定、執行說明與提交紀錄對應「重現性」。統一依下方 Rubric 評分。
>
> *Tasks 1–5 map to "experiments & figures" (the derivation and parameter counts of Task 1 are part of this criterion); the Kaggle accuracy maps to "accuracy"; code, settings, run instructions and commit history map to "reproducibility". Everything is graded with the rubric below.*

### 題 1:推導軟間隔 SVM 的對偶問題 Task 1: Derive the Dual of the Soft-Margin SVM(`report.md` §2)

**任務 Task** 從軟間隔 SVM 的原始問題出發,完成以下推導:

*Starting from the primal problem of the soft-margin SVM, complete the following derivations:*

1. 寫出拉格朗日函數,對 $w,b,\xi_i$ 取偏導數並令為零,說明各條件的意義,導出對偶問題

    *Write the Lagrangian, take partial derivatives with respect to $w,b,\xi_i$ and set them to zero, explain what each condition means, and derive the dual problem*

    $$
    \max_{\alpha}\ \sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_j y_i y_j\,k(x_i,x_j)
    \quad\text{s.t.}\quad 0\le\alpha_i\le C,\ \sum_i\alpha_i y_i=0
    $$

2. 由 KKT 互補鬆弛條件,說明 $\alpha_i=0$、$0<\alpha_i<C$、$\alpha_i=C$ 三種情形分別對應的樣本位置(間隔外、間隔上、間隔內或誤分類),並指出哪些是支持向量。

    *Using the KKT complementary slackness conditions, explain where a sample lies in each of the cases $\alpha_i=0$, $0<\alpha_i<C$ and $\alpha_i=C$ (outside the margin, on the margin, inside the margin or misclassified), and say which are support vectors.*

3. 寫出決策函數 $f(x)=\sum_i\alpha_i y_i k(x_i,x)+b$,說明預測時只需用到支持向量,以及 $b$ 如何由 $0<\alpha_i<C$ 的樣本求得。

    *Write the decision function $f(x)=\sum_i\alpha_i y_i k(x_i,x)+b$, explain why prediction needs only the support vectors, and how $b$ is obtained from samples with $0<\alpha_i<C$.*

4. 說明 $C$ 變大或變小、RBF 的 $\gamma$ 變大或變小,各會讓決策邊界與支持向量數如何改變(偏差與變異數的取捨)。

    *Explain how the decision boundary and the number of support vectors change when $C$ grows or shrinks and when the RBF $\gamma$ grows or shrinks (the bias–variance trade-off).*

5. 計算你在題 3 使用的 MLP 的逐層參數數與總參數數,寫出計算式(含 bias),並與程式印出的 `sum(p.numel() ...)` 或等價數字核對。

    *Compute the per-layer and total parameter counts of the MLP you use in Task 3, write out the formulas (including biases), and check them against the number your program prints (e.g. `sum(p.numel() ...)`).*

**作答方式 How to answer** 以 Markdown 撰寫,數學式使用 `$...$` 與 `$$...$$`,每一步附理由。**不得只寫最終公式。**

*Write in Markdown, use `$...$` and `$$...$$` for math, and give a reason for every step. Do not give only the final formula.*

**限制 Constraints** 需自行推導,不得直接抄錄教科書或套件文件。

*Derive it yourself; do not copy it from a textbook or library documentation.*

### 題 2:資料準備與分割 Task 2: Data Preparation & Splitting(`code/data.py`)

**任務 Task** 下載 Kaggle 競賽資料,撰寫一致的讀取與前處理流程。

*Download the Kaggle competition data and write a consistent loading and preprocessing pipeline.*

- **輸入 Input** `train_data.csv`(每列第 1 個數字是類別編號,後面 784 個是 0–255 的像素值)與 `test_data.csv`(沒有類別編號)。

    *`train_data.csv` (the first number of each row is the class label, followed by 784 pixel values in 0–255) and `test_data.csv` (no labels).*

- 類別編號是 0–24 但**沒有 9**(共 24 類)。請先重新對應到 0–23 再訓練,預測時再對應回原編號,並在報告說明。

    *Class labels run from 0 to 24 but there is no 9 (24 classes). Remap them to 0–23 before training, map predictions back to the original labels, and explain this in the report.*

- 從有標籤資料以**分層抽樣 (stratified)** 切成 訓練/驗證/自留測試 = 70%/15%/15%,隨機種子固定 42;三組不得共用影像。

    *Split the labeled data by stratified sampling into train/validation/held-out test = 70%/15%/15% with random seed 42; the three sets must not share images.*

- **輸出 Output** 各類別在三組中的筆數表;`hw02/figures/samples.png`(每類至少 4 張樣本,標示類別名稱)。

    *A table of per-class counts in the three sets; `hw02/figures/samples.png` (at least 4 samples per class, with class names).*

**限制 Constraints** MLP 與 SVM 必須使用**完全相同**的分割與前處理(例如都除以 255;若 SVM 另做標準化,需說明並檢查對 MLP 是否也採用)。縮放參數只能由訓練集估計。

*The MLP and the SVM must use exactly the same split and preprocessing (e.g. both divide by 255; if the SVM also standardizes, say so and check whether the MLP uses it too). Scaling parameters may be estimated from the training set only.*

### 題 3:訓練 MLP 與 SVM Task 3: Train the MLP and the SVM(`code/models.py`、`code/train.py`)

**任務 Task**

1. **MLP**:至少 2 個隱藏層(例如 `784–512–128–24`),ReLU,24 類 softmax 輸出與交叉熵;各用 3 個種子訓練,保存最佳(驗證集)權重與學習曲線。

    *At least 2 hidden layers (e.g. `784–512–128–24`), ReLU, a 24-class softmax output with cross-entropy; train with 3 seeds and keep the best (by validation) weights and the learning curves.*

2. **SVM**:使用 `sklearn.svm.SVC`(或 `LinearSVC`)訓練下列設定,僅以**驗證集**挑選超參數:

    *Train the settings below with `sklearn.svm.SVC` (or `LinearSVC`), choosing hyperparameters on the validation set only:*

    - 線性核,掃描 $C$;

        *linear kernel, sweeping $C$;*

    - RBF 核,掃描 $C$ 與 $\gamma$(至少 $4\times4$ 格);

        *RBF kernel, sweeping $C$ and $\gamma$ (at least a $4\times4$ grid);*

    - 說明多類別策略(`SVC` 內部為一對一),及其對訓練的二元問題個數的影響(24 類時為幾個?)。

        *explain the multi-class strategy (`SVC` uses one-vs-one internally) and how many binary problems it trains with 24 classes.*

3. 報告各模型在驗證集與自留測試集的準確率(MLP 為 3 個種子的平均與標準差)、訓練時間、預測時間,及硬體資訊。

    *Report each model's accuracy on the validation and held-out test sets (mean and standard deviation over 3 seeds for the MLP), training time, prediction time, and the hardware used.*

**輸出 Output** 準確率表、MLP 學習曲線 `loss_curves.png`、SVM 的 $(C,\gamma)$ 驗證準確率熱圖 `svm_grid.png`(標示最佳格)。

*An accuracy table, the MLP learning curves `loss_curves.png`, and a heatmap `svm_grid.png` of validation accuracy over $(C,\gamma)$ with the best cell marked.*

**限制 Constraints** 自留測試集只能在選定超參數後評估一次;不得用它或 Kaggle 分數選 $C$、$\gamma$、架構或 epoch。若因資料量使 SVM 訓練過慢而使用 PCA 或子抽樣,必須對兩個模型採用相同的處理並說明。

*Evaluate on the held-out test set only once, after the hyperparameters are chosen; do not use it or the Kaggle score to choose $C$, $\gamma$, the architecture or the epoch. If the SVM is too slow for the data size and you use PCA or subsampling, apply the same treatment to both models and say so.*

### 題 4:公平比較與穩健性 Task 4: Fair Comparison & Robustness(`code/robustness.py`)

**任務 Task**

1. **混淆矩陣 Confusion matrices**:兩個模型的自留測試混淆矩陣,使用**相同色階**並排顯示 `confusion_matrices.png`。

    *Held-out test confusion matrices of both models, shown side by side in `confusion_matrices.png` with the same color scale.*

2. **模型大小對照 Model size**:MLP 的總參數數 vs. SVM 的支持向量數(及支持向量佔訓練集的比例),討論兩者「容量」的含義與預測成本。

    *The MLP's total parameter count vs. the SVM's number of support vectors (and their share of the training set); discuss what "capacity" means for each and the prediction cost.*

3. **資料量敏感度 Training-set size**:以訓練集的 10%、25%、50%、100%(分層抽樣,固定種子)重新訓練兩個模型(超參數固定為題 3 選定者),畫出測試準確率對訓練量的曲線 `data_size_curve.png`。

    *Retrain both models on 10%, 25%, 50% and 100% of the training set (stratified, fixed seed) with the hyperparameters fixed to those chosen in Task 3, and plot test accuracy against training size in `data_size_curve.png`.*

4. **平移測試 Shift test**:對自留測試影像向上下左右各平移 1、2、3 像素(**補 0,不可換行繞回**),**不重新訓練**,評估兩個模型的準確率,畫出 `shift_robustness.png`。

    *Shift the held-out test images up, down, left and right by 1, 2 and 3 pixels (pad with 0; do not wrap around), without retraining, evaluate both models, and plot `shift_robustness.png`.*

**限制 Constraints** 兩個模型使用相同的分割、前處理與訓練預算規則(例如同一份驗證集用於選超參數);比較時需說明哪些因素未控制(如訓練預算、參數量)。

*Both models use the same split, preprocessing and training-budget rules (e.g. the same validation set for choosing hyperparameters); state which factors were not controlled (such as training budget or parameter count).*

### 題 5:Kaggle 提交、錯誤分析與反思 Task 5: Kaggle Submission, Error Analysis & Reflection(`report.md` §4)

**任務 Task**

1. 選一個模型(說明理由,依據驗證集而非 Kaggle 分數)產生 `submission.csv`(預測要對應回原類別編號 0–24)並提交 Kaggle,把含學號隊名的排行榜截圖放入 `figures/`。

    *Pick one model (give your reason, based on the validation set rather than the Kaggle score), produce `submission.csv` (map predictions back to the original labels 0–24), submit it to Kaggle, and put a leaderboard screenshot showing your student-ID team name in `figures/`.*

2. 錯誤分析:列出兩個模型最常混淆的兩組類別,附 `misclassified.png`(至少 8 張誤分類樣本與其預測/真實類別),並從手勢外觀推測原因。

    *Error analysis: list the two pairs of classes each model confuses most, include `misclassified.png` (at least 8 misclassified samples with predicted and true classes), and suggest causes from the gestures' appearance.*

3. 回答(每題 3–5 句,引用你的數據):

    *Answer the following (3–5 sentences each, citing your data):*

    - SVM 與 MLP 何者在自留測試較高?差距是否大於 MLP 三個種子的標準差?

        *Which is higher on the held-out test set, SVM or MLP? Is the gap larger than the MLP's standard deviation over three seeds?*

    - RBF 核與線性核的差距說明了這份資料的什麼性質?

        *What does the gap between the RBF and linear kernels tell you about this data?*

    - 兩種模型在平移測試的表現如何?為何?若要改善,你會怎麼做(只需定性說明)?

        *How do the two models do on the shift test, and why? What would you do to improve them (a qualitative answer is enough)?*

    - 資料量增加時,兩者的訓練與預測成本如何變化?

        *How do the training and prediction costs of the two models change as the amount of data grows?*

## 資料與環境 Data & Environment

- **資料來源 Source**:Kaggle 課程競賽 IDL115 Hand Gesture Recognition 2026([資料下載頁](https://www.kaggle.com/competitions/idl115-hgr-2026/data)),含 `train_data.csv`、`test_data.csv`、`SampleSubmission.csv`。需以個人 Kaggle 帳號加入競賽並同意規則;資料只限本課程作業使用。**請勿把原始資料集推送到 GitHub**(在 `.gitignore` 排除 `data/`),`code/README.md` 寫明下載方式與放置路徑。

    *The Kaggle class competition IDL115 Hand Gesture Recognition 2026 ([data page](https://www.kaggle.com/competitions/idl115-hgr-2026/data)), with `train_data.csv`, `test_data.csv` and `SampleSubmission.csv`. Join with your personal Kaggle account and accept the rules; the data may be used for this course's assignments only. Do not push the raw dataset to GitHub (exclude `data/` in `.gitignore`); `code/README.md` must say how to download it and where to put it.*

- **環境 Environment**:Python 3.9+、NumPy、Matplotlib、scikit-learn(SVM 與指標);MLP 可用 PyTorch 或 scikit-learn,擇一並註明。`hw02/requirements.txt` 明列實際使用版本。

    *Python 3.9+, NumPy, Matplotlib, scikit-learn (SVM and metrics); use PyTorch or scikit-learn for the MLP and say which. `hw02/requirements.txt` lists the exact versions used.*

- **運算資源 Compute**:一般筆電 CPU 即可;可使用免費的 Google Colab 或 Kaggle Notebook,不得要求付費服務。報告記錄硬體與各模型訓練時間。

    *A normal laptop CPU is enough; free Google Colab or Kaggle Notebooks may be used, and paid services must not be required. Record the hardware and each model's training time in the report.*

- **隨機性 Randomness**:資料分割種子固定為 42;MLP 的初始化與打亂使用可重現的種子並註明。

    *The data-split seed is fixed at 42; use reproducible seeds for MLP initialization and shuffling and state them.*

## 操作指引 Workflow

1. 在個人 Repo 建立 `hw02/`,保留 `report.md`、`code/`、`figures/`。

    *Create `hw02/` in your personal repo, keeping `report.md`, `code/` and `figures/`.*

2. 用課程提供的邀請連結(見 LabTube 作業說明或課堂／e 學苑公告)加入 Kaggle 競賽並同意規則;**立刻把 Team Name 改成學號**;到 Data 分頁下載資料到 `hw02/data/`(不要 commit)。

    *Join the Kaggle competition with the invitation link provided by the course (see the LabTube assignment page or the class / e-learning announcement) and accept the rules; change your Team Name to your student ID right away; download the data from the Data page into `hw02/data/` (do not commit it).*

3. 先完成題 1 的推導,再寫 `data.py` 完成分割並產生 `samples.png`。

    *Finish the Task 1 derivation first, then write `data.py` to do the split and produce `samples.png`.*

4. 以 `train.py` 訓練 MLP(3 個種子)與 SVM(只用驗證集調 $C$、$\gamma$)。

    *Train the MLP (3 seeds) and the SVM (tuning $C$ and $\gamma$ on the validation set only) with `train.py`.*

5. 執行 `robustness.py` 完成混淆矩陣、模型大小、資料量與平移實驗。

    *Run `robustness.py` for the confusion matrices, model size, training-size and shift experiments.*

6. 產生 `submission.csv` 並提交 Kaggle,完成錯誤分析與「生成式 AI 使用聲明」。

    *Produce `submission.csv`, submit it to Kaggle, and finish the error analysis and the GenAI disclosure.*

7. 執行 `python tools/check_structure.py hw02`,排除 FAIL;以多次有意義的 commit 紀錄進度。

    *Run `python tools/check_structure.py hw02` and fix any FAIL; record progress in several meaningful commits.*

8. 截止前執行 `git tag hw02-submit`、`git push origin hw02-submit`,並依規範到 LabTube 登記作業。

    *Before the deadline run `git tag hw02-submit` and `git push origin hw02-submit`, and register the assignment in LabTube as the guide requires.*

## 繳交內容 Deliverables

- `hw02/report.md`:§1 摘要;§2 推導與參數計算;§3 資料、訓練結果、表格與圖;§4 公平比較、平移測試、Kaggle 結果與錯誤分析;末尾附「生成式 AI 使用聲明」。

    *§1 summary; §2 derivation and parameter counts; §3 data, training results, tables and figures; §4 fair comparison, shift test, Kaggle result and error analysis; a GenAI disclosure at the end.*

- `hw02/code/`:`data.py`、`models.py`、`train.py`、`robustness.py`、`predict.py`(產生 `submission.csv`),及 `code/README.md`(資料下載與放置方式、執行指令、分割、種子、版本、輸出路徑)。

    *`data.py`, `models.py`, `train.py`, `robustness.py`, `predict.py` (produces `submission.csv`), and `code/README.md` (how to download and place the data, run commands, split, seeds, versions, output paths).*

- `hw02/requirements.txt`、`.gitignore`(排除資料與大型權重檔)。

    *`hw02/requirements.txt` and `.gitignore` (excluding data and large weight files).*

- `hw02/figures/`:`samples.png`、`loss_curves.png`、`svm_grid.png`、`confusion_matrices.png`、`data_size_curve.png`、`shift_robustness.png`、`misclassified.png`,以及 Kaggle 提交截圖(允許多面板圖)。

    *The seven figures named above plus a Kaggle submission screenshot (multi-panel figures are allowed).*

## 評分標準(Rubric)Grading Rubric

> 本作業以「準確率」取代一般作業的「推導正確性」。題 1(軟間隔 SVM 對偶問題的推導、KKT 條件與支持向量的說明、$C$ 與 $\gamma$ 的影響,以及 MLP 逐層參數數的計算)併入「實驗與圖表」一併檢視。
>
> *This assignment uses "accuracy" in place of the usual "correctness of analysis". Task 1 (the derivation of the soft-margin SVM dual, the explanation of the KKT conditions and support vectors, the effects of $C$ and $\gamma$, and the per-layer MLP parameter counts) is reviewed as part of "experiments & figures".*

本作業的三個面向與點數為準確率 40、實驗與圖表 35、重現性 25,不得依題目自行改配分。實驗與圖表只能使用下表的三個固定分數。重現性滿分為 25,由兩項 0–1 的平均乘 25 四捨五入成 0–25 的整數。AI 評分與教師複核只閱讀繳交的程式碼、報告、圖表、檔案與 git 提交紀錄(commit log),不執行學生程式。重現性只看標籤 `hw02-submit` 指向的版本,以及該版本之前有改到 `hw02/` 的 commit。環境與追溯的要求同[作業總說明](../README.md) §4.2;提交紀錄的要求同 §4.3(多次、有意義的 commit,不要在最後一刻一次丟入全部內容)。有 AI 協助的 commit 仍須依[課綱的生成式 AI 使用政策](../../syllabus.md)記錄 `AI-Tool`、`AI-Prompt`、`AI-Reason`、`Human-Judgment`;這四欄是課程規定,不另計分。

*This assignment has three criteria and points: accuracy 40, experiments & figures 35, reproducibility 25; the points may not be changed per task. Experiments & figures may only use the three fixed scores in the table. Reproducibility is out of 25: the average of two 0–1 items times 25, rounded to an integer in 0–25. AI grading and the instructor's review read only the submitted code, report, figures, files and git commit log; they do not run student code. Reproducibility looks only at the version the `hw02-submit` tag points to and the earlier commits that touched `hw02/`. The environment & traceability requirements follow §4.2 of the [submission guide](../README.md); commit history follows §4.3 (several meaningful commits, not everything dumped at the last minute). Commits with AI assistance must still record `AI-Tool`, `AI-Prompt`, `AI-Reason` and `Human-Judgment` per the [syllabus GenAI policy](../../syllabus.md); these four fields are a course rule and are not scored.*

| 面向(配分) | 優 | 可 | 待加強 |
|---|---|---|---|
| 實驗與圖表(35) | **35**:MLP(多種子)與 SVM(線性與 RBF)皆完成;只用驗證集選超參數;混淆矩陣(同色階)、SVM 網格熱圖、模型大小對照、資料量曲線、平移測試、Kaggle 結果與錯誤分析齊全,標示清楚,討論引用具體數據。<br>*Excellent: the MLP (multiple seeds) and the SVM (linear and RBF) are both done; hyperparameters are chosen on the validation set only; the confusion matrices (same color scale), SVM grid heatmap, model-size comparison, training-size curve, shift test, Kaggle result and error analysis are all present, clearly labeled, and the discussion cites specific data.* | **25**:主要結果與圖存在,但缺一項輔助比較(如資料量曲線、平移測試、多種子)或必要標示,或部分解釋未連結數據。<br>*Adequate: the main results and figures exist but one supporting comparison (e.g. the training-size curve, shift test or multiple seeds) or required labeling is missing, or some explanations are not tied to data.* | **10**:主要實驗或重要圖表顯著缺漏、比較條件不公平(例如用測試集選超參數),或解釋與數據明顯矛盾。<br>*Needs work: main experiments or important figures are clearly missing, the comparison is unfair (e.g. hyperparameters chosen on the test set), or the explanation contradicts the data.* |

### 準確率(40,分級計分)(Accuracy: 40 points, banded scoring)

依你在 Kaggle 排行榜上的準確率(百分制)分五級給分:

Your score is determined by your accuracy (in percent) on the Kaggle leaderboard, in five bands:

| 準確率 Accuracy | 得分 Points |
|---|---|
| (90, 100] | **40** |
| (80, 90] | **32** |
| (70, 80] | **24** |
| (60, 70] | **16** |
| [0, 60] | **8** |

- 截止前以 Public score 暫評;Private score 公布後,以 Private score 為準重新核算。

    Before the deadline the Public score is used for provisional grading; once the Private score is published, the score is recalculated with the Private score.

- 隊名須為學號,並在報告與 LabTube 附上提交截圖(要看得到隊名與 score);完全沒有提交 Kaggle 結果,此面向為 0。

    The team name must be your student ID, and the submission screenshot (team name and score visible) must be attached in the report and on LabTube; with no Kaggle submission at all, this criterion scores 0.

### 重現性(25,比例計分)Reproducibility (25, proportional)

兩項各給 0 到 1。重現性分數 = 四捨五入( (環境與追溯 + 提交紀錄) ÷ 2 × 25 )。小數部分剛好是 0.5 時進位,結果為 0–25 的整數。

*Each of the two items gets 0 to 1. Reproducibility score = round( (environment & traceability + commit history) ÷ 2 × 25 ), with an exact .5 rounded up; the result is an integer from 0 to 25.*

**環境與追溯 Environment & traceability**(優 = 1,差一點 = 0.5,不足 = 0)

*Excellent = 1, almost = 0.5, insufficient = 0.*

- **優(1)Excellent (1)**:`requirements.txt` 列出套件版本、固定種子寫明、`code/README.md` 載明資料取得方式與執行指令,圖表、報告與程式設定一致,可由靜態檢視追溯結果。

    *`requirements.txt` lists package versions, the fixed seed is stated, `code/README.md` explains how to get the data and the run commands, and figures, report and code settings agree, so results can be traced by static inspection.*

- **差一點(0.5)Almost (0.5)**:缺執行說明、版本、種子或資料取得方式其中一項。

    *One of the run instructions, versions, seed or data-acquisition steps is missing.*

- **不足(0)Insufficient (0)**:缺少關鍵程式或執行說明,無法判斷實驗如何產生。

    *Key code or run instructions are missing, so it is unclear how the experiments were produced.*

**提交紀錄 Commit history**(優 = 1,差一點 = 0.5,不足 = 0)

*Excellent = 1, almost = 0.5, insufficient = 0.*

- **優(1)Excellent (1)**:有改到 `hw02/` 的 commit 為多次、有意義的逐步提交(例如推導、資料、MLP、SVM、穩健性分次提交),沒有在最後一刻一次丟入全部內容。

    *The commits touching `hw02/` are several meaningful, incremental commits (e.g. derivation, data, MLP, SVM and robustness committed separately), with nothing dumped at the last minute.*

- **差一點(0.5)Almost (0.5)**:commit 多於一次,但訊息含糊,或仍有一次 commit 放入絕大部分成品。

    *More than one commit, but vague messages, or one commit still holds most of the work.*

- **不足(0)Insufficient (0)**:實質上只有一次大量 commit,或看不出開發過程。

    *Essentially one large commit, or the development process cannot be seen.*

作業 Rubric 分數 = 三個面向得分的合計(滿分 100);完全沒有繳交該面向的內容則該面向為 0。

*Assignment rubric score = the sum of the three criteria (100 in total); a criterion with no submitted content gets 0.*

## 常見錯誤 Common Pitfalls

- Kaggle 的 Team Name 沒改成學號,該次提交不予計分。

    *Not changing the Kaggle Team Name to your student ID; that submission is not scored.*

- 忘記 24 類標籤不含 9,未重新對應就訓練或提交。

    *Forgetting that the 24 labels skip 9 and training or submitting without remapping.*

- SVM 未做縮放,或縮放參數用到驗證/測試資料(資料洩漏)。

    *Not scaling features for the SVM, or fitting the scaler on validation/test data (data leakage).*

- 用自留測試集或 Kaggle 分數挑選 $C$、$\gamma$、架構或 epoch。

    *Choosing $C$, $\gamma$, the architecture or the epoch with the held-out test set or the Kaggle score.*

- 只掃描一個 $C$ 或一個 $\gamma$ 就下結論;或最佳值落在網格邊界卻沒有擴大範圍。

    *Concluding from a sweep of only one $C$ or one $\gamma$, or not widening the grid when the best value sits on its edge.*

- 兩個模型使用不同分割或前處理,卻直接比較。

    *Comparing the two models directly although they use different splits or preprocessing.*

- 只訓練 MLP 一次就下結論,沒有多種子平均與標準差。

    *Training the MLP only once and concluding, with no multi-seed mean and standard deviation.*

- 平移測試讓影像換行繞回而不是補 0,或平移後又重新訓練。

    *Wrapping images around instead of padding with 0 in the shift test, or retraining after shifting.*

- 兩個混淆矩陣使用不同色階卻並排比較。

    *Placing two confusion matrices with different color scales side by side.*

- 把 Kaggle 原始資料或大型權重檔 commit 到 Repo;或一次大量 commit 全部 `hw02/`。

    *Committing the raw Kaggle data or large weight files to the repo, or committing all of `hw02/` in one big commit.*

## 生成式 AI 使用聲明 GenAI Disclosure

請在 `report.md` 末尾寫明:是否使用生成式 AI、工具或來源名稱、使用目的(例如查語法、檢查推導、潤飾文句),以及你如何驗證其輸出是否正確。沒有使用時,請寫「本作業未使用生成式 AI」。有 AI 協助的 commit 需依課綱記錄 `AI-Tool`、`AI-Prompt`、`AI-Reason`、`Human-Judgment` 四欄。參考 Kaggle 公開 Notebook 時,需列出連結並說明你改了什麼。

*At the end of `report.md`, state whether you used generative AI, the tool or source name, the purpose (e.g. checking syntax, checking a derivation, polishing text), and how you verified its output. If you used none, write "No generative AI was used for this assignment" (本作業未使用生成式 AI). Commits with AI assistance must record the four fields `AI-Tool`, `AI-Prompt`, `AI-Reason` and `Human-Judgment` per the syllabus. If you consult a public Kaggle notebook, list its link and explain what you changed.*
