# 兔兔學習手帳技術手冊

兔兔學習手帳是個人化學習與錯題追蹤網站。使用者從題庫目錄選擇主題，排讀書任務或直接練習。提交答案後可看解析，答錯的題目可分類、記錄反思及安排複習。

## 執行方式與程式檔

| 檔案 | 用途 |
| --- | --- |
| `Code.gs` | Apps Script 後端。定義工作表欄位、載入頁面、驗證資料、執行查詢與寫回。 |
| `Index.html` | 雲端前端。包含頁面、樣式與 JavaScript，透過 `google.script.run` 呼叫後端。 |
| `Demo.html` | 離線原型。用瀏覽器直接開啟，測試資料存於當前瀏覽器的 `localStorage`。 |

本資料夾附上專案 Google Drive 中的 `Code.gs.txt` 和 `Index.html.txt`，使用 Apps Script 的檔名 `Code.gs` 與 `Index.html`。函式名稱與欄位以這兩份 2026 年 11 月 19 日備份為準。維護正式版前，先比對 Apps Script 編輯器內的程式版本與設定。離線原型 `Demo.html` 位於專案 Drive 的 `StudyTracker_Prototype.zip`。

## 主要程式流程

| 程式區塊 | 工作內容 |
| --- | --- |
| `doGet()` | 使用 `HtmlService` 開啟 `Index`。 |
| `rpc(action, payload)` | 前端用 Promise 包裝 `google.script.run`，把成功結果交給頁面更新，發生例外時顯示訊息。 |
| `runAction(action, input)` | 從 Script Properties 讀取 `SPREADSHEET_ID`，加鎖後讀取各表並檢查表頭。依 `id` 決定新增列或更新既有列，完成後釋放鎖。 |
| `execute_(action, input, db, save, now, uuid)` | 依操作分派題庫、任務、作答、錯題與複習邏輯。接收資料、寫入函式與時間，便於用範例資料核對。 |
| `setup()` | 由綁定的試算表取得 ID，建立空白核心表或補齊舊版支援的欄位。空表會加入原型範例資料。 |

### 以一道錯題追蹤資料寫入

1. **開啟題目。** `question` 依題目 ID 取回英文題幹、選項及題圖資訊。
2. **送出答案。** `attempt` 驗證題目 ID、A–D 選項和作答 ID，在 `Attempts` 保留所選答案。答錯時依 `attempt_id` 補建對應的 `Mistakes`，然後回傳批改與解析。若同次提交中斷，重試應沿用同一作答 ID。
3. **回看與分類。** `mistakeDetail` 從錯題追到作答及題目。`editMistake` 以錯題 ID 更新分類、反思。
4. **設定與完成複習。** `scheduleReview` 依錯題 ID 新增或更新待複習日期。`completeReview` 寫入 `done` 及 `completed_at`。完成後，原作答仍可查回。

### 核心工作表欄位

每張核心表的主鍵為 `id`。各表的欄名與順序需和程式的 `SCHEMA` 一致。

| 工作表 | 程式備份內的欄位，依序排列 |
| --- | --- |
| `Subjects` | `id`、`name`、`created_at` |
| `StudyTasks` | `id`、`subject_id`、`title`、`due_date`、`status`、`topic`、`repeat_rule`、`repeat_days`、`due_time`、`last_completed_on` |
| `Questions` | `id`、`subject_id`、`topic`、`difficulty`、`prompt`、`option_a`–`option_d`、`correct`、`explanation`、`image_url`、`image_alt`、`prompt_zh`、`vocabulary_zh` |
| `StudyTopics` | `id`、`subject_id`、`topic`、`created_at` |
| `Attempts` | `id`、`question_id`、`answer`、`correct`、`created_at` |
| `Mistakes` | `id`、`attempt_id`、`error_type`、`reflection` |
| `Reviews` | `id`、`mistake_id`、`due_date`、`status`、`completed_at` |

`Questions`、`StudyTasks`、`StudyTopics` 以 `subject_id` 指向 `Subjects.id`。查原題的順序為 `Reviews.mistake_id → Mistakes.id`、`Mistakes.attempt_id → Attempts.id`、`Attempts.question_id → Questions.id`。題庫分組用科目與主題。日期存為 `YYYY-MM-DD`，作答及完成時間用 ISO 8601 時間戳。

## 測試環境部署

1. 在 Drive 建立測試用試算表，從試算表開啟 Apps Script。若要保留正式版的題庫結構，先複製試算表再用測試資料替換個人紀錄。
2. 在綁定的專案中放入 `Code.gs`，新增名為 `Index` 的 HTML 檔並貼入前端。用同一份程式版本的前、後端一起測試。
3. 由編輯器執行 `setup()` 並授權。核對七張核心表的表頭，以及測試專案中的 `SPREADSHEET_ID` 指向測試試算表。
4. 建立網頁應用程式部署，依測試帳號設定存取權限。登入授權帳號開啟部署網址，先確認題庫與任務可讀，再提交一筆測試作答。
5. 在正式環境更新前，保留程式版本和資料備份。部署後用正式版允許的帳號重新走一次驗收流程。

## 驗收與問題排查

| 情況 | 核對方式 |
| --- | --- |
| 送出答案後沒有解析 | 先看前端顯示的錯誤。核對題目 ID、選項、部署版本及對應的 `Questions` 資料。 |
| 上方任務仍顯示未安排 | 比對任務 ID。新增另一筆任務只會建立新列，原任務需在自己的卡片儲存日期。 |
| 試算表找不到作答或錯題 | 核對部署所用的 `SPREADSHEET_ID`。先在 `Attempts` 查作答 ID，再用該 ID 查 `Mistakes.attempt_id`。 |
| 改期或標記完成後未更新 | 核對 `Reviews.mistake_id` 是否對應該筆錯題。改期應更新原待複習列，完成後應有 `completed_at` 且待複習數下降。 |
| 看到權限或欄名錯誤 | 先確認目前帳號有部署所需權限，再逐欄比對工作表首列與 `SCHEMA`。 |

2026 年 12 月 12 日更新的專案規畫表記錄了 Q4 作答、錯題分類、複習日期及完成狀態寫回，以及待複習數由 1 降至 0。反思重開後保留、整卷進度寫回與站內原卷預覽仍待複驗。
