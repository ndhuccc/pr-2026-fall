# HW 01 — 手寫數字辨識:貝氏分類器與朴素貝氏分類器的比較 Handwritten Digit Recognition: Bayes vs. Naive Bayes Classifiers

| 項目 | 內容 |
|---|---|
| 發佈日 | 2026-10-17 |
| 截止日 | 2026-11-09(23:59,台北時間) |
| 繳交方式 | 依[作業規範](../README.md)的繳交流程,於截止前在繳交的 commit 打上標籤 `hw01-submit` 並推送。<br>*Follow the [submission guide](../README.md): before the deadline, tag your submitted commit `hw01-submit` and push it.* |
| 配分 | 100 |
| 對應單元 | 貝氏決策理論與判別函數 |
| 預計花費 | 約 12–20 小時。<br>*About 12–20 hours.* |

## 學習目標 Learning Objectives

完成本作業後,你能:

*After this assignment you will be able to:*

1. 在「每個類別各有不同共變異數矩陣 $\Sigma_i$」的設定下,由貝氏定理與多元高斯密度推導貝氏判別函式,並說明它為何是二次函式、二次項如何由 $\Sigma_i$ 決定,以及當 $\Sigma_i$ 為共用或對角時判別函式退化為何種形狀。

    *Derive the Bayes discriminant function from Bayes' theorem and the multivariate Gaussian density when each class has its own covariance matrix $\Sigma_i$; explain why it is quadratic, how the quadratic term is determined by $\Sigma_i$, and what shape it reduces to when $\Sigma_i$ is shared or diagonal.*

2. 用 `numpy` 從零實作高斯朴素貝氏分類器(含對數空間計算與變異數平滑),並與 `scikit-learn` 的結果互相驗證。

    *Implement a Gaussian naive Bayes classifier from scratch with `numpy` (with log-space computation and variance smoothing), and cross-check it against `scikit-learn`.*

3. 設計實驗比較三種分類器的準確率、混淆矩陣與決策邊界,並解釋觀察到的差異。

    *Design experiments comparing the accuracy, confusion matrices and decision boundaries of three classifiers, and explain the differences you observe.*

4. 說明「特徵條件獨立」假設對高維、相關性強的手寫影像的影響,以及偏差與變異數的取捨。

    *Explain how the conditional-independence assumption affects high-dimensional, strongly correlated handwritten images, and discuss the bias–variance trade-off.*

## 背景與先備知識 Background & Prerequisites

- 貝氏分類器:給定特徵 $x$ 與類別 $\omega_i$,預測 $\hat{y}=\arg\max_i P(\omega_i)\,p(x\mid\omega_i)$。

    *Bayes classifier: given a feature vector $x$ and classes $\omega_i$, predict $\hat{y}=\arg\max_i P(\omega_i)\,p(x\mid\omega_i)$.*

- 本作業比較三種對「類別條件密度」的假設:

    *This assignment compares three assumptions on the class-conditional density:*

    - **LDA**:所有類別共用同一個共變異數矩陣 $\Sigma$。判別邊界為**線性**。

      *All classes share one covariance matrix $\Sigma$; the decision boundary is **linear**.*

    - **QDA**:每個類別各有共變異數矩陣 $\Sigma_i$。判別邊界為**一般二次**。

      *Each class has its own covariance matrix $\Sigma_i$; the decision boundary is **general quadratic**.*

    - **高斯朴素貝氏(NB)**:假設 64 個像素彼此條件獨立,故 $\Sigma_i$ 是對角矩陣。判別邊界為**軸對齊二次**。

      *Gaussian naive Bayes (NB): the 64 pixels are assumed conditionally independent, so $\Sigma_i$ is diagonal; the decision boundary is **axis-aligned quadratic**.*

- 手寫數字的像素在空間上高度相關,正好用來檢驗「獨立假設」的實際影響。

    *Pixels of handwritten digits are strongly correlated in space, which makes them a good test of the independence assumption.*

- 先備:多元高斯密度公式、對數運算、最大似然估計。

    *Prerequisites: the multivariate Gaussian density, logarithms, maximum likelihood estimation.*

## 題目 Tasks

### 題 1:推導貝氏判別函式(各類別有不同的 $\Sigma_i$)Task 1: Derive the Bayes Discriminant Function (a Different $\Sigma_i$ per Class)

**設定** 類別 $\omega_i$ 的先驗為 $P(\omega_i)$、均值為 $\mu_i$,且**每個類別各有自己的共變異數矩陣 $\Sigma_i$**(不同類別的 $\Sigma_i$ 互不相同)。

*Setting. Class $\omega_i$ has prior $P(\omega_i)$ and mean $\mu_i$, and **every class has its own covariance matrix $\Sigma_i$** (the $\Sigma_i$ differ across classes).*

**任務 Task**

1. 由 $p(\omega_i\mid x)\propto P(\omega_i)\,p(x\mid\omega_i)$ 與多元高斯密度出發,推導判別函式 $\delta_i(x)$,並整理成以 $P(\omega_i)$、$\mu_i$、$\Sigma_i$ 表示的形式;說明你如何消去與類別 $i$ 無關的常數項。

    *Starting from $p(\omega_i\mid x)\propto P(\omega_i)\,p(x\mid\omega_i)$ and the multivariate Gaussian density, derive the discriminant function $\delta_i(x)$ in terms of $P(\omega_i)$, $\mu_i$ and $\Sigma_i$; explain how you drop the constants that do not depend on class $i$.*

2. 證明 $\delta_i(x)$ 對 $x$ 是**二次**函式,並指出該二次項如何由 $\Sigma_i$ 決定、為何不同類別各有 $\Sigma_i$ 會使判別邊界成為一般二次曲面。

    *Show that $\delta_i(x)$ is **quadratic** in $x$, identify how the quadratic term is determined by $\Sigma_i$, and explain why class-specific $\Sigma_i$ make the decision boundary a general quadratic surface.*

3. 分別令 $\Sigma_i=\Sigma$(所有類別共用同一個共變異數矩陣)與 $\Sigma_i$ 為**對角矩陣**時,判別函式會退化為哪一種形狀的函式?請各寫出退化後的判別函式,或說明哪些項會消失及其原因。

    *Set $\Sigma_i=\Sigma$ (one shared covariance matrix) and, separately, let $\Sigma_i$ be **diagonal**. What shape does the discriminant reduce to in each case? Write the reduced discriminant, or explain which terms vanish and why.*

**作答方式** 本題**以 Markdown 撰寫推導**即可,不需撰寫程式;數學式使用 `$...$`(行內)與 `$$...$$`(區塊),每一步附上理由(用了哪些假設、為何能消去常數)。請寫在 `hw01/report.md`。

*How to answer. Write the derivation in **Markdown**; no code is needed. Use `$...$` (inline) and `$$...$$` (display) for math, and give a reason for every step (which assumption you used, why a constant can be dropped). Put it in `hw01/report.md`.*

**輸出(報告) Output (report)** 完整的 Markdown 推導(設定、步驟、結論);不得只寫最終公式而略去中間步驟。

*A complete Markdown derivation (setting, steps, conclusion); do not give only the final formula and skip the intermediate steps.*

**限制 Constraints** 需自行推導,不得直接抄錄教科書或套件文件。

*Derive it yourself; do not copy it from a textbook or library documentation.*

### 題 2:從零實作高斯朴素貝氏 Task 2: Gaussian Naive Bayes from Scratch

**任務 Task** 以 `numpy` 實作高斯朴素貝氏,不得使用 `sklearn.naive_bayes`。介面如下:

*Implement Gaussian naive Bayes with `numpy`; do not use `sklearn.naive_bayes`. The interface is:*

```python
class GaussianNBScratch:
    def __init__(self, var_smoothing: float = 1e-9): ...
    def fit(self, X, y): ...             # X: (n, 64) float；y: (n,) int（0–9）
    def predict_log_proba(self, X): ...  # 回傳 (m, 10) 的對數後驗
    def predict(self, X): ...            # 回傳 (m,) 預測類別
```

**輸入 Input** `sklearn.datasets.load_digits` 的 `data`(1797×64)與 `target`。

*The `data` (1797×64) and `target` of `sklearn.datasets.load_digits`.*

**輸出 Output** 上述類別之實作;報告需附核心程式碼片段,並用一段話說明:如何避免機率連乘造成下溢,以及 `var_smoothing` 在此扮演的角色。

*The class above. The report must include the core code snippet and a short paragraph explaining how you avoid underflow from multiplying probabilities, and what role `var_smoothing` plays here.*

**限制 Constraints** 只使用 `numpy` 與標準函式庫;參數估計與預測需自行完成。

*Use only `numpy` and the standard library; do the parameter estimation and prediction yourself.*

### 題 3:實驗比較 LDA / QDA / 高斯 NB Task 3: Compare LDA / QDA / Gaussian NB

**任務 Task**

1. 以固定隨機種子切分訓練/測試集(建議 70/30 並 `stratify`)。

    *Split into training and test sets with a fixed random seed (70/30 with `stratify` is recommended).*

2. 訓練三個分類器:你的 `GaussianNBScratch`、`sklearn.discriminant_analysis.LinearDiscriminantAnalysis`(LDA)、`sklearn.discriminant_analysis.QuadraticDiscriminantAnalysis`(QDA,可調 `reg_param`)。

    *Train three classifiers: your `GaussianNBScratch`, `sklearn.discriminant_analysis.LinearDiscriminantAnalysis` (LDA), and `sklearn.discriminant_analysis.QuadraticDiscriminantAnalysis` (QDA, with a tunable `reg_param`).*

3. 產生下列產出:

    *Produce the following:*

    - 三者的測試準確率與**混淆矩陣**;

      *test accuracy and the **confusion matrix** of each of the three;*

    - QDA 的 `reg_param` 掃描(例如 $[0,10^{-6},10^{-4},\dots,1]$),畫出測試準確率對正則強度的關係;

      *a `reg_param` sweep for QDA (e.g. $[0,10^{-6},10^{-4},\dots,1]$), plotting test accuracy against regularization strength;*

    - 任選兩個特徵(例如兩個固定座標的像素值)組成 2 維資料,在此 2 維平面上重新訓練三個分類器,畫出它們的決策區域(三張圖或一張三格圖)。

      *pick any two features (e.g. two fixed pixel coordinates) to form 2-D data, retrain the three classifiers in that plane, and plot their decision regions (three figures or one three-panel figure).*

4. 在相同設定下,將你的 `GaussianNBScratch` 與 `sklearn.naive_bayes.GaussianNB` 互相比對。

    *Under the same settings, compare your `GaussianNBScratch` with `sklearn.naive_bayes.GaussianNB`.*

**輸出(報告) Output (report)** 準確率表、三張混淆矩陣、`reg_param` 掃描圖、2 維特徵平面上的決策區域圖,以及每張圖 2–3 句的觀察。

*An accuracy table, three confusion matrices, the `reg_param` sweep plot, the decision-region plots in the 2-D feature plane, and 2–3 sentences of observation for each figure.*

**限制 Constraints** 固定隨機種子;所有圖需有標題與軸標示;報告中的數字須可由程式碼設定重現。

*Fix the random seed; every figure needs a title and axis labels; the numbers in the report must be reproducible from the code settings.*

### 題 4:討論(需自行判斷)Task 4: Discussion (Use Your Own Judgment)

**任務 Task** 回答以下問題(每題 3–5 句,並引用你題 3 的數據或圖):

*Answer the following questions (3–5 sentences each, citing your data or figures from Task 3):*

1. 三個模型何者測試準確率最高?請用「共變異數假設」與「每類參數量」解釋原因,不要只報數字。

    *Which of the three models has the highest test accuracy? Explain with the covariance assumption and the number of parameters per class, not just the numbers.*

2. QDA 在 64 維下容易遇到什麼數值問題?`reg_param` 對結果有什麼影響?

    *What numerical problem does QDA easily run into in 64 dimensions? How does `reg_param` affect the result?*

3. 朴素貝氏假設 64 個像素彼此獨立,這在此資料上明顯不成立,為什麼它仍可能表現不錯?什麼情況下它反而可能勝過 QDA?

    *Naive Bayes assumes the 64 pixels are independent, which clearly fails on this data. Why can it still perform well? When might it even beat QDA?*

4. 若把資料換成 MNIST(28×28=784 維),三個模型各會遇到什麼新的挑戰?只需定性說明,不需實作。

    *If the data were MNIST (28×28=784 dimensions), what new challenges would each of the three models face? A qualitative answer is enough; no implementation is needed.*

**限制 Constraints** 需引用自己的實驗結果,不接受與本資料無關的泛論。

*Cite your own experimental results; generic statements unrelated to this data are not accepted.*

## 資料與環境 Data & Environment

- **資料 Data**:`sklearn.datasets.load_digits`(scikit-learn 內建,**無須下載**)。

    *`sklearn.datasets.load_digits` (built into scikit-learn; **no download needed**).*

    - 1797 筆、每筆 8×8=64 維灰階、共 10 類(數字 0–9)。

      *1797 samples, each an 8×8 = 64-dimensional grayscale image, 10 classes (digits 0–9).*

    - 來源:UCI「Optical Recognition of Handwritten Digits」資料集,由 scikit-learn 以 BSD-3-Clause 授權內附。

      *Source: the UCI "Optical Recognition of Handwritten Digits" dataset, bundled with scikit-learn under the BSD-3-Clause license.*

- **環境 Environment**:Python 3.9+;`numpy`、`matplotlib`、`scikit-learn`;CPU 即可,不需 GPU。

    *Python 3.9+; `numpy`, `matplotlib`, `scikit-learn`; a CPU is enough, no GPU needed.*

- **隨機性 Randomness**:所有切分與實驗固定隨機種子(建議 `random_state=0`),並在報告寫明。

    *Fix the random seed for every split and experiment (`random_state=0` is recommended) and state it in the report.*

- 題 4 談到 MNIST 時只做定性討論,**不需下載**任何額外資料集。

    *Task 4 mentions MNIST for qualitative discussion only; **do not download** any extra dataset.*

## 操作指引 Workflow

1. 在 Repo 內以 `tools/new_hw.py` 建立 `hw01/` 骨架(或手動建立 `hw01/report.md` 與 `hw01/code/`)。

    *Create the `hw01/` skeleton in your repo with `tools/new_hw.py` (or create `hw01/report.md` and `hw01/code/` by hand).*

2. 在 `hw01/requirements.txt` 列出套件與版本。

    *List packages and versions in `hw01/requirements.txt`.*

3. 依題 1 → 題 2 → 題 3 → 題 4 的順序完成;把每題的核心邏輯寫在**短而清楚的函式**內。

    *Work through Task 1 → 2 → 3 → 4 in order; put the core logic of each task in **short, clear functions**.*

4. 執行 `python tools/check_structure.py`,確認沒有 FAIL(WARN 請自行判斷);若你的 Repo 沒有此工具,依[作業規範](../README.md)的檔案清單自我檢查。

    *Run `python tools/check_structure.py` and make sure there is no FAIL (judge any WARN yourself); if your repo lacks this tool, self-check against the file list in the [submission guide](../README.md).*

5. 於截止前打標籤 `hw01-submit` 並推送。

    *Before the deadline, tag `hw01-submit` and push.*

## 繳交內容 Deliverables

- `hw01/report.md`:含公式、圖表、討論,末尾附「生成式 AI 使用聲明」。

    *Formulas, figures and discussion, with a "GenAI Disclosure" at the end.*

- `hw01/code/`:可重現的程式。

    *Reproducible code.*

- `hw01/requirements.txt`:套件與版本。

    *Packages and versions.*

- `hw01/code/README.md`:執行說明(如何重現報告中的圖與數字)。

    *Run instructions (how to reproduce the figures and numbers in the report).*

- 圖檔放 `hw01/figures/`,以相對路徑引用。

    *Put figures in `hw01/figures/` and reference them with relative paths.*

## 評分標準(Rubric)Grading Rubric

> 本作業「推導正確性」指題 1 在「各類別不同 $\Sigma_i$」設定下的貝氏判別函式推導,以及對該函式為二次、二次項如何由 $\Sigma_i$ 決定,與共用／對角 $\Sigma$ 時退化形狀的正確說明。
>
> *In this assignment, "correctness of analysis" means the Task 1 derivation of the Bayes discriminant with a different $\Sigma_i$ per class, plus the correct explanation that it is quadratic, how the quadratic term follows from $\Sigma_i$, and what shapes it reduces to for shared or diagonal $\Sigma$.*

本課程每份作業一律使用固定的三個面向與點數(40／35／25),不得依題目自行改配分。推導正確性與實驗與圖表只能使用下表的三個固定分數。重現性滿分仍是 25,改為兩項 0–1 的平均再乘 25,四捨五入成 0–25 的整數;這份作業不再使用[作業總說明](../README.md) §6.0 的 25／18／5。AI 評分與教師複核只閱讀繳交的程式碼、報告、圖表、檔案與 git 提交紀錄(commit log),不執行學生程式。重現性只看標籤 `hw01-submit` 指向的版本,以及該版本之前有改到 `hw01/` 的 commit;用範本建立 Repo 時帶來、尚未改到 `hw01/` 的初始 commit 不算作業過程。環境與追溯的要求同[作業總說明](../README.md) §4.2;提交紀錄的要求同[作業總說明](../README.md) §4.3(多次、有意義的 commit,訊息簡短說明這次改了什麼,不要在最後一刻一次丟入全部內容),並同[課綱的生成式 AI 使用政策](../../syllabus.md)的「請多次小量提交,不要在截止前一次大量 commit」。有 AI 協助的 commit 仍須依該政策記錄 `AI-Tool`、`AI-Prompt`、`AI-Reason`、`Human-Judgment`;這四欄是課程規定,不另計成重現性的第三項分數。

*Every assignment in this course uses the same three criteria and points (40/35/25); the points may not be changed per assignment. Correctness of analysis and Experiments & figures may only use the three fixed scores in the table below. Reproducibility is still out of 25, now the average of two 0–1 items multiplied by 25 and rounded to an integer in 0–25; this assignment no longer uses the 25/18/5 of §6.0 of the [submission guide](../README.md). AI grading and the instructor's review read only the submitted code, report, figures, files and git commit log; they do not run student code. Reproducibility looks only at the version the `hw01-submit` tag points to and the commits before it that touched `hw01/`; initial commits that came with the template and did not touch `hw01/` do not count as work history. The environment & traceability requirements follow §4.2 of the [submission guide](../README.md); the commit-history requirements follow §4.3 (several meaningful commits with short messages saying what changed, not everything dumped at the last minute) and the "make several small commits, not one big commit before the deadline" rule of the [syllabus GenAI policy](../../syllabus.md). Commits with AI assistance must still record `AI-Tool`, `AI-Prompt`, `AI-Reason` and `Human-Judgment` as that policy requires; these four fields are a course rule and are not scored as a third reproducibility item.*

| 面向(配分) | 優 | 可 | 待加強 |
|---|---|---|---|
| 推導正確性(40) | **40**:題 1 完整推導各類別不同 $\Sigma_i$ 下的判別函式,正確消去常數項,證明其對 $x$ 為二次、二次項由 $\Sigma_i$ 決定,並正確說明共用 $\Sigma$ 與對角 $\Sigma$ 時的退化形狀;每一步附理由。<br>*Excellent: Task 1 fully derives the discriminant with a different $\Sigma_i$ per class, correctly drops the constants, shows it is quadratic with the quadratic term set by $\Sigma_i$, and correctly explains the reduced shapes for shared and diagonal $\Sigma$; every step has a reason.* | **28**:推導大致正確但有缺步或符號前後不一致;或退化形狀說明不完整。<br>*Adequate: the derivation is mostly right but has gaps or inconsistent notation, or the reduced shapes are explained incompletely.* | **10**:僅列出最終公式未推導,或推導中有明顯錯誤。<br>*Needs work: only the final formula without derivation, or clear errors in the derivation.* |
| 實驗與圖表(35) | **35**:三個模型皆完成;準確率表、三張混淆矩陣、`reg_param` 掃描、2 維特徵平面的決策區域圖齊全,軸與標題完整;觀察具體且引用數據。<br>*Excellent: all three models are done; the accuracy table, three confusion matrices, `reg_param` sweep and 2-D decision-region plots are complete with axes and titles; observations are specific and cite data.* | **25**:實驗完整但缺 1–2 張圖,或觀察流於敘述、未引用數據。<br>*Adequate: the experiments are complete but 1–2 figures are missing, or observations are descriptive and cite no data.* | **10**:模型未齊或圖表嚴重不足。<br>*Needs work: models are incomplete or figures are seriously lacking.* |

### 重現性(25,比例計分)Reproducibility (25, proportional)

兩項各給 0 到 1。重現性分數 = 四捨五入( (環境與追溯 + 提交紀錄) ÷ 2 × 25 )。四捨五入到最接近的整數;小數部分剛好是 0.5 時進位。結果是 0–25 的整數。

*Each of the two items gets 0 to 1. Reproducibility score = round( (environment & traceability + commit history) ÷ 2 × 25 ), rounded to the nearest integer, with an exact .5 rounded up. The result is an integer from 0 to 25.*

**環境與追溯 Environment & traceability**(優 = 1,差一點 = 0.5,不足 = 0)

*Excellent = 1, almost = 0.5, insufficient = 0.*

- **優(1)Excellent (1)**:`requirements.txt` 列出套件版本、固定種子寫明、`code/README.md` 載明執行指令,報告中的數字可由程式碼設定推得。

    *`requirements.txt` lists package versions, the fixed seed is stated, `code/README.md` gives the run commands, and the numbers in the report can be derived from the code settings.*

- **差一點(0.5)Almost (0.5)**:缺執行說明或版本,或部分設定未寫明。

    *A run instruction or the versions are missing, or some settings are not stated.*

- **不足(0)Insufficient (0)**:無法依說明重現報告內容。

    *The report cannot be reproduced from the instructions.*

**提交紀錄 Commit history**(優 = 1,差一點 = 0.5,不足 = 0)

*Excellent = 1, almost = 0.5, insufficient = 0.*

- **優(1)Excellent (1)**:有改到 `hw01/` 的 commit 為多次、有意義的逐步提交,能看出逐步開發,各次訊息清楚、看得出改了什麼(例如推導、實作、實驗分次提交),沒有在最後一刻一次丟入全部內容。此項對齊[作業總說明](../README.md) §4.3。

    *The commits touching `hw01/` are several meaningful, incremental commits that show step-by-step development, each with a clear message (e.g. derivation, implementation and experiments committed separately), with nothing dumped at the last minute. This follows §4.3 of the [submission guide](../README.md).*

- **差一點(0.5)Almost (0.5)**:commit 次數少,或大部分成品集中在一兩次 commit(其餘只是骨架、微調或補檔),或訊息含糊、看不出各次改了什麼。

    *Few commits, or most of the work is in one or two commits (the rest being skeletons, tweaks or added files), or messages are vague.*

- **不足(0)Insufficient (0)**:只有一次上傳,或幾乎沒有紀錄,實質上看不出開發過程。

    *A single upload, or almost no history, so the development process cannot be seen.*

**例 Example**:環境與追溯為優(1),提交紀錄為差一點(0.5)。(1 + 0.5) ÷ 2 × 25 = 18.75,四捨五入為 19。兩項都是優時為 (1 + 1) ÷ 2 × 25 = 25。環境與追溯為優、提交紀錄為不足時為 (1 + 0) ÷ 2 × 25 = 12.5,四捨五入為 13。

*Environment & traceability excellent (1), commit history almost (0.5): (1 + 0.5) ÷ 2 × 25 = 18.75, rounded to 19. Both excellent: (1 + 1) ÷ 2 × 25 = 25. Environment excellent, commit history insufficient: (1 + 0) ÷ 2 × 25 = 12.5, rounded to 13.*

> **2026-10-31 更新。** 重現性(25 分)自即日起把 git 提交紀錄算進分數:環境與追溯、提交紀錄兩項各為優 1／差一點 0.5／不足 0,平均後乘 25,四捨五入成 0–25 的整數。程式、設定與執行說明的原有要求仍然有效。提交紀錄對齊作業總說明 §4.3 與課綱的多次小量提交。有 AI 協助的 commit 四欄仍依課綱填寫,但不另計分。推導正確性與實驗與圖表仍用固定分數,三面向合計仍是 100。
>
> *Update, 2026-10-31. From now on, reproducibility (25 points) includes the git commit history: environment & traceability and commit history are each excellent 1 / almost 0.5 / insufficient 0, averaged and multiplied by 25, rounded to an integer in 0–25. The existing requirements for code, settings and run instructions still apply. Commit history follows §4.3 of the submission guide and the syllabus rule of several small commits. The four AI-commit fields are still filled in per the syllabus but are not scored. Correctness of analysis and Experiments & figures keep their fixed scores, and the three criteria still total 100.*

作業 Rubric 分數 = 三個面向得分的合計(滿分 100);完全沒有繳交該面向的內容則該面向為 0。推導正確性與實驗與圖表只能使用表內對應點數。重現性是 0–25 的整數,依上方比例計算。

*Assignment rubric score = the sum of the three criteria (100 in total); a criterion with no submitted content gets 0. Correctness of analysis and Experiments & figures may only use the points in the table. Reproducibility is an integer in 0–25, computed proportionally as above.*

## 常見錯誤 Common Pitfalls

- 直接在機率空間連乘導致下溢(應在對數空間相加)。

    *Multiplying probabilities directly causes underflow (add in log space instead).*

- QDA 的 $\Sigma_i$ 接近奇異卻未正則化,使判別值爆掉。

    *Leaving a near-singular QDA $\Sigma_i$ unregularized, so the discriminant values blow up.*

- 用測試集估計參數造成資料洩漏。

    *Estimating parameters on the test set, which leaks data.*

- 忘記類別先驗 $P(\omega_i)$,只使用似然。

    *Forgetting the class prior $P(\omega_i)$ and using only the likelihood.*

- 忘記固定隨機種子,導致每次實驗結果不同。

    *Forgetting to fix the random seed, so results differ from run to run.*

- 混淆矩陣與決策區域圖缺少軸標示或類別標籤。

    *Confusion matrices and decision-region plots lacking axis labels or class labels.*

## 生成式 AI 使用聲明 GenAI Disclosure

請在 `report.md` 末尾寫明:是否使用生成式 AI、工具或來源名稱、使用目的(例如查語法、檢查推導、潤飾文句),以及你如何驗證其輸出是否正確。沒有使用時,請寫「本作業未使用生成式 AI」。

*At the end of `report.md`, state whether you used generative AI, the tool or source name, the purpose (e.g. checking syntax, checking a derivation, polishing text), and how you verified its output. If you used none, write "No generative AI was used for this assignment" (本作業未使用生成式 AI).*
