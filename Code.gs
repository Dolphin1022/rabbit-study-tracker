const SCHEMA = {
  Subjects: ['id','name','created_at'],
  StudyTasks: ['id','subject_id','title','due_date','status','topic','repeat_rule','repeat_days','due_time','last_completed_on'],
  Questions: ['id','subject_id','topic','difficulty','prompt','option_a','option_b','option_c','option_d','correct','explanation','image_url','image_alt','prompt_zh','vocabulary_zh'],
  StudyTopics: ['id','subject_id','topic','created_at'],
  Attempts: ['id','question_id','answer','correct','created_at'],
  Mistakes: ['id','attempt_id','error_type','reflection'],
  Reviews: ['id','mistake_id','due_date','status','completed_at']
};

function seed_() {
  return {
    Subjects: [
      ['DS','資料結構',''], ['CO','計算機組織',''], ['PY','Python',''], ['NET','網路概論','']
    ],
    StudyTasks: [
      ['T1','DS','練習 Tree Traversal 與 BST','','pending','','','','',''],
      ['T2','CO','複習 Cache 位址拆解','','pending','','','','','']
    ],
    Questions: [
      ["Q1","DS","Tree Traversal","基礎","Node A has B as its left child and C as its right child. What is the postorder traversal of this tree?","A → B → C","B → C → A","B → A → C","C → B → A","B","後序走訪依序處理左子樹、右子樹、根節點，所以是 B → C → A。","builtin:binary-tree-abc","A is the root, with B as its left child and C as its right child.","A 的左子節點為 B，右子節點為 C。Postorder（後序走訪）的順序為何？","postorder traversal — 後序走訪（左子樹 → 右子樹 → 根節點）\nleft child — 左子節點\nright child — 右子節點\nroot — 根節點"],
      ["Q2","DS","BST","基礎","Insert 8, 3, 10, and 6 into an empty binary search tree (BST) in that order. Where is 6 placed?","As the left child of 8","As the left child of 3","As the right child of 3","As the left child of 10","C","6 小於 8，往左找到 3。6 大於 3，插到 3 的右側。","builtin:bst-8-3-10","BST before inserting 6: root 8, left child 3, and right child 10.","在 BST 中依序插入 8、3、10、6。6 會是誰的哪一個子節點？","binary search tree (BST) — 二元搜尋樹\ninsert — 插入\nin that order — 依照上述順序\nchild — 子節點"],
      ["Q3","CO","Cache","進階","With byte addressing and a cache block size of 32 bytes, how many bits are needed for the block offset?","3","4","5","6","C","一個 block 有 32 個位元組，32 = 2⁵，需要 5 個 bits。","","","若採 byte addressing，且 Cache block 大小為 32 bytes，block offset 需要幾個 bits？","byte addressing — 以位元組為單位定址\ncache block — 快取區塊\nblock offset — 區塊內偏移量\nbit — 位元（1 byte = 8 bits）"],
      ["Q4","PY","遞迴","基礎","Let f(0) = 1. For n > 0, f(n) = n × f(n − 1). What is the value of f(3)?","1","3","6","9","C","f(3) = 3 × 2 × 1 × 1 = 6。","","","f(0) = 1，若 n > 0，f(n) = n × f(n − 1)。f(3) 等於多少？","let — 設定、令\nrecursion — 遞迴\nbase case — 基底情況（不再遞迴的條件）\nvalue — 數值"],
      ["Q5","CO","RISC-V","基礎","In RISC-V, which register holds the return address that a non-leaf function typically needs to save before executing a call?","a0","t0","sp","ra","D","call 會改寫 ra。非葉函式需要保留自身返回呼叫者所用的原 ra。","","","執行 call 前，非葉函式通常要保留哪個含返回位址的暫存器？","register — 暫存器\nreturn address — 返回位址\nnon-leaf function — 非葉函式（會呼叫其他函式）\ncall — 呼叫函式"],
      ["Q6","NET","TCP / UDP","基礎","Which transport-layer protocol provides a reliable, in-order byte stream?","UDP","TCP","IP","ARP","B","TCP 提供可靠且按序的位元組串流。","","","哪一個傳輸層協定提供可靠、按序的位元組串流？","transport layer — 傳輸層\nprotocol — 協定\nreliable — 可靠的\nin-order byte stream — 依序傳送的位元組串流"],
      ["Q7","DS","Tree Traversal","基礎","In a binary tree, what is the order of preorder traversal?","Left subtree, root, right subtree","Root, left subtree, right subtree","Left subtree, right subtree, root","Right subtree, root, left subtree","B","前序走訪會先拜訪根節點，再依序處理左、右子樹。","","","二元樹的前序走訪順序是什麼？","preorder traversal — 前序走訪\nleft subtree — 左子樹\nroot — 根節點"],
      ["Q8","DS","Tree Traversal","進階","Root A has left child B and right child C. B has only a right child D. What is the inorder sequence?","B → D → A → C","D → B → A → C","A → B → D → C","B → A → D → C","A","中序規則為左、根、右。B 沒有左子樹，先拜訪 B，再走到右子節點 D，之後回到 A，最後到 C。","","","根節點 A 的左子節點是 B，右子節點是 C。B 只有一個右子節點 D。中序走訪順序是什麼？","inorder — 中序\nsequence — 順序\nright child — 右子節點"],
      ["Q9","DS","BST","基礎","Which traversal lists the keys of a BST in ascending order when all keys are distinct?","Preorder","Postorder","Inorder","Level order","C","BST 的左子樹鍵值較小、右子樹較大，中序走訪依左、根、右，因此得到遞增鍵值。","","","BST 的鍵值皆不相同時，哪種走訪會按遞增順序列出鍵值？","key — 鍵值\nascending order — 遞增順序\ndistinct — 互不相同"],
      ["Q10","DS","BST","進階","A BST has root 8, left child 3, and right child 10. Node 10 has only a right child 14. What is the inorder successor of 8?","3","14","8","10","D","8 有右子樹，中序後繼是右子樹中的最小鍵值。右子樹的根 10 沒有左子節點，所以答案是 10。","","","某 BST 的根為 8，左右子節點為 3 和 10。10 只有右子節點 14。8 的中序後繼是哪個鍵值？","inorder successor — 中序後繼\nright subtree — 右子樹\nminimum — 最小值"],
      ["Q11","CO","Cache","基礎","A direct-mapped cache has 64 cache lines. How many index bits are needed?","4","6","8","64","B","64 = 2⁶，因此 6 個 index bits 可以選擇 64 個不同的 cache lines。","","","直接映射快取有 64 個快取列，需要幾個索引位元？","direct-mapped cache — 直接映射快取\ncache line — 快取列\nindex bits — 索引位元"],
      ["Q12","CO","Cache","進階","A byte-addressed 32-bit system has a direct-mapped cache with 64 lines and 16 bytes per block. How many tag bits are there?","16","20","22","26","C","Offset 需要 log₂16 = 4 bits，index 需要 log₂64 = 6 bits，所以 tag = 32 − 4 − 6 = 22 bits。","","","32 位元系統採位元組定址，直接映射快取有 64 列，每區塊 16 bytes。標籤有幾個位元？","tag bits — 標籤位元\nbyte-addressed — 以位元組定址\nper block — 每個區塊"],
      ["Q13","PY","遞迴","基礎","What is the purpose of a base case in a recursive function?","To terminate recursion","To increase the input indefinitely","To repeat the same call forever","To sort the inputs","A","基底情況直接回傳結果，不再發出遞迴呼叫。遞迴步驟也要逐步靠近基底情況。","","","遞迴函式設置基底情況的目的為何？","base case — 基底情況\nterminate — 結束\nindefinitely — 無限期地"],
      ["Q14","PY","遞迴","進階","Let g(0) = 0 and g(n) = n + g(n - 1) for n > 0. What does g(4) return?","4","6","8","10","D","展開得到 4 + 3 + 2 + 1 + 0 = 10。","","","令 g(0) = 0，且 n > 0 時 g(n) = n + g(n − 1)。g(4) 回傳什麼？","return — 回傳\nvalue — 數值\nrecursive call — 遞迴呼叫"],
      ["Q15","CO","RISC-V","基礎","Which RISC-V register is conventionally used as the stack pointer?","ra","sp","a0","t0","B","sp 是 stack pointer，對應 x2。ra 保存返回位址，a0 常用於第一個參數或回傳值。","","","依 RISC-V 慣例，哪個暫存器作為堆疊指標？","conventionally — 依慣例\nstack pointer — 堆疊指標\nregister — 暫存器"],
      ["Q16","CO","RISC-V","進階","After allocating a stack frame with addi sp, sp, -16, which instruction restores the original sp before returning?","addi sp, sp, -16","addi sp, sp, 0","addi sp, sp, 16","addi a0, sp, 16","C","進入函式時把 sp 減少 16，離開前要對 sp 加回 16，還原呼叫前的堆疊指標。","","","以 addi sp, sp, -16 配置堆疊框架後，返回前應用哪個指令還原 sp？","allocate — 配置\nstack frame — 堆疊框架\nrestore — 還原"],
      ["Q17","NET","TCP / UDP","基礎","Which protocol sends datagrams without establishing a connection?","UDP","TCP","HTTP","TLS","A","UDP 是非連線導向的傳輸層協定，以資料報為傳輸單位。","","","哪個協定傳送資料報前無須建立連線？","datagram — 資料報\nestablish a connection — 建立連線\nconnectionless — 非連線導向"],
      ["Q18","NET","TCP / UDP","進階","Which sequence correctly describes TCP's three-way handshake?","ACK → SYN → SYN-ACK","SYN-ACK → SYN → ACK","SYN → ACK → FIN","SYN → SYN-ACK → ACK","D","用戶端先送 SYN，伺服器回 SYN-ACK，用戶端再送 ACK，完成連線建立。","","","TCP 三向交握的正確順序是什麼？","three-way handshake — 三向交握\nacknowledgment — 確認回覆\nsequence — 順序"],
      ["Q19","PY","Python Basics","基礎","What does len([2, 4, 6]) return in Python?","2","3","6","12","B","len 回傳串列的元素個數。這個串列有 3 個元素。","","","Python 的 len([2, 4, 6]) 回傳什麼？","length — 長度\nlist — 串列\nelement — 元素"],
      ["Q20","PY","Python Basics","基礎","Which values are produced by range(2, 5) when iterated over?","2, 3, 4, 5","1, 2, 3, 4","2, 3, 4","3, 4, 5","C","range(start, stop) 包含起點 2，到終點 5 前停止。","","","逐一走訪 range(2, 5) 時會得到哪些值？","iterate — 逐一走訪\nstart — 起點\nstop — 終止界線"],
      ["Q21","PY","Python Basics","進階","After running a = [1, 2]; b = a; b.append(3), what is the value of a?","[1, 2, 3]","[1, 2]","[3]","None","A","b = a 讓兩個名稱指向同一個串列，append 會修改這個串列，因此透過 a 也看得到 3。","","","執行 a = [1, 2]、b = a、b.append(3) 後，a 的值是什麼？","append — 加到尾端\nreference — 參照\nmutable — 可變的"],
      ["Q22","CO","CPU Performance","基礎","Which equation gives CPU time?","Clock rate × CPI × instruction count","Instruction count ÷ CPI × clock rate","Clock rate ÷ (instruction count × CPI)","(Instruction count × CPI) ÷ clock rate","D","指令數乘上平均 CPI 得到時脈週期總數，再除以每秒週期數（clock rate）得到秒數。","","","哪個公式可算出 CPU 執行時間？","instruction count — 指令數\nCPI — 每指令平均週期數\nclock rate — 時脈頻率"],
      ["Q23","CO","CPU Performance","基礎","If the average CPI is 2, what is the average IPC?","0.5","1","2","4","A","同一段執行的 IPC 是指令數除以週期數，CPI 則是週期數除以指令數，因此 IPC = 1 ÷ 2 = 0.5。","","","平均 CPI 為 2 時，平均 IPC 是多少？","IPC — 每週期平均指令數\naverage — 平均\nreciprocal — 倒數"],
      ["Q24","CO","CPU Performance","進階","A program executes 6 billion instructions at an average CPI of 1.5 on a 3 GHz CPU. What is its CPU time?","2 seconds","3 seconds","4.5 seconds","9 seconds","B","總週期數 = 6 × 10⁹ × 1.5 = 9 × 10⁹。除以 3 × 10⁹ cycles/s，可得 3 秒。","","","程式執行 60 億條指令，平均 CPI 為 1.5，CPU 時脈為 3 GHz。CPU 執行時間是幾秒？","execute — 執行\nbillion — 十億\nclock cycle — 時脈週期"]
    ],
    StudyTopics: [], Attempts: [], Mistakes: [], Reviews: []
  };
}

function snapshot_(db) {
  return {
    subjects: db.Subjects, tasks: db.StudyTasks, studyTopics: db.StudyTopics,
    questions: db.Questions.map(({id,subject_id,topic,difficulty}) => ({id,subject_id,topic,difficulty})),
    attempts: db.Attempts.map(({id,question_id,correct,created_at}) => ({id,question_id,correct,created_at})),
    mistakes: db.Mistakes, reviews: db.Reviews
  };
}

function row_(db, table, id) {
  const record = db[table].find(record => record.id === id);
  if (!record) throw new Error('找不到這筆資料，請重新整理。');
  return record;
}

function date_(value) {
  const parsed = new Date(value + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || isNaN(parsed) || parsed.toISOString().slice(0,10) !== value) {
    throw new Error('請輸入有效日期。');
  }
  return value;
}

function text_(value, limit) {
  const cleaned = String(value ?? '').trim();
  if (cleaned.length > limit) throw new Error('文字超過長度上限。');
  return cleaned;
}

function analysisFields_(question) {
  return {explanation:question.explanation || '', prompt_zh:question.prompt_zh || '', vocabulary_zh:question.vocabulary_zh || ''};
}

function taskSchedule_(input) {
  const rule = input.repeat_rule || 'once';
  if (!['once','daily','weekly'].includes(rule)) throw new Error('請選擇有效的重複方式。');
  const time = input.due_time || '';
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error('請輸入有效時間。');
  const start = date_(input.due_date);
  const days = rule === 'weekly' ? input.repeat_days : [];
  if (!Array.isArray(days) || (rule === 'weekly' && !days.length) || days.some(day => !/^[0-6]$/.test(String(day)))) {
    throw new Error('每週任務請至少選擇一個星期。');
  }
  const repeatDays = [...new Set(days.map(String))].sort();
  return {repeat_rule:rule, repeat_days:repeatDays.join(','), due_time:time,
    due_date:scheduledDate_(start, repeatDays), last_completed_on:''};
}

function scheduledDate_(start, weekdays, offset = 0) {
  const date = new Date(date_(start) + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  for (let i = 0; i < 7; i++) {
    if (!weekdays.length || weekdays.includes(String(date.getUTCDay()))) return date.toISOString().slice(0,10);
    date.setUTCDate(date.getUTCDate() + 1);
  }
  throw new Error('請檢查每週任務的星期設定。');
}

function execute_(action, input, db, save, now, uuid) {
  if (action === 'snapshot') return snapshot_(db);
  if (action === 'question') {
    const q = row_(db, 'Questions', input.id);
    return {id:q.id, prompt:q.prompt, options:[q.option_a,q.option_b,q.option_c,q.option_d],
      image_url:q.image_url || '', image_alt:q.image_alt || ''};
  }
  if (action === 'mistakeDetail') {
    const mistake = row_(db, 'Mistakes', input.id);
    const attempt = row_(db, 'Attempts', mistake.attempt_id);
    const q = row_(db, 'Questions', attempt.question_id);
    return {prompt:q.prompt, image_url:q.image_url || '', image_alt:q.image_alt || '', selected:attempt.answer, selectedText:q['option_' + attempt.answer.toLowerCase()],
      answer:q.correct, answerText:q['option_' + q.correct.toLowerCase()], ...analysisFields_(q)};
  }
  if (action === 'joinBank') {
    const subjectId = input.subject_id;
    const topic = input.topic;
    const matches = row => row.subject_id === subjectId && row.topic === topic;
    if (!db.Questions.some(matches)) throw new Error('找不到這組題庫。');
    if (!db.StudyTopics.some(matches)) {
      save('StudyTopics', {id:uuid(), subject_id:subjectId, topic, created_at:now});
    }
  } else if (action === 'addSubject') {
    const name = text_(input.name, 80);
    if (!name || db.Subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) {
      throw new Error('請輸入尚未使用的科目名稱。');
    }
    save('Subjects', {id:uuid(), name, created_at:now});
  } else if (action === 'addTask') {
    row_(db, 'Subjects', input.subject_id);
    const matches = row => row.subject_id === input.subject_id && row.topic === input.task_topic;
    if (!input.task_topic || !db.StudyTopics.some(matches) || !db.Questions.some(matches)) {
      throw new Error('請選擇已加入我的學習的題庫。');
    }
    const title = text_(input.title, 160);
    if (!title) throw new Error('請輸入任務名稱。');
    save('StudyTasks', {id:uuid(), subject_id:input.subject_id, topic:input.task_topic,
      title, status:'pending', ...taskSchedule_(input)});
  } else if (action === 'taskStatus') {
    const task = row_(db, 'StudyTasks', input.id);
    if (!['pending','done'].includes(input.status)) throw new Error('任務狀態無效。');
    if (['daily','weekly'].includes(task.repeat_rule)) {
      if (task.due_date !== input.due || input.status !== 'done') return {saved:false};
      const localDate = new Date(new Date(now).getTime() + 8 * 3600000).toISOString().slice(0,10);
      const after = task.due_date > localDate ? task.due_date : localDate;
      const weekdays = task.repeat_rule === 'weekly' ? task.repeat_days.split(',') : [];
      const nextDate = scheduledDate_(after, weekdays, 1);
      save('StudyTasks', {...task, status:'pending', due_date:nextDate, last_completed_on:localDate});
      return {saved:true, nextDate};
    }
    save('StudyTasks', {...task, status:input.status});
  } else if (action === 'attempt') {
    const q = row_(db, 'Questions', input.question_id);
    if (!['A','B','C','D'].includes(input.answer) || !/^[a-zA-Z0-9-]{16,80}$/.test(input.id)) {
      throw new Error('請選擇答案。');
    }
    const old = db.Attempts.find(a => a.id === input.id);
    if (old && (old.question_id !== q.id || old.answer !== input.answer)) throw new Error('作答識別碼已使用。');
    const attempt = old || {id:input.id, question_id:q.id, answer:input.answer, correct:input.answer === q.correct ? 'yes':'no', created_at:now};
    if (!old) save('Attempts', attempt);
    if (attempt.correct === 'no' && !db.Mistakes.some(m => m.attempt_id === attempt.id)) {
      save('Mistakes', {id:'M-' + attempt.id, attempt_id:attempt.id, error_type:'待分類', reflection:''});
    }
    return {correct:attempt.correct === 'yes', answer:q.correct, answerText:q['option_' + q.correct.toLowerCase()], ...analysisFields_(q)};
  } else if (action === 'editMistake') {
    const mistake = row_(db, 'Mistakes', input.id);
    if (!['待分類','觀念不熟','看錯題意','計算錯誤','粗心','其他'].includes(input.error_type)) throw new Error('錯誤類型無效。');
    save('Mistakes', {...mistake, error_type:input.error_type, reflection:text_(input.reflection, 600)});
  } else if (action === 'scheduleReview') {
    const mistake = row_(db, 'Mistakes', input.id);
    const reviewId = 'R-' + mistake.id;
    const review = db.Reviews.find(r => r.id === reviewId);
    if (review?.status === 'done') throw new Error('這筆複習已完成。');
    save('Reviews', {id:reviewId, mistake_id:mistake.id, due_date:date_(input.due_date), status:'pending', completed_at:''});
  } else if (action === 'completeReview') {
    const review = row_(db, 'Reviews', input.id);
    if (review.status !== 'done') save('Reviews', {...review, status:'done', completed_at:now});
  } else {
    throw new Error('不支援這個操作。');
  }
  return {saved:true};
}

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('請從 Google Sheets 的「擴充功能 → Apps Script」開啟這個專案。');
  const seed = seed_();
  for (const [table, headers] of Object.entries(SCHEMA)) {
    const sheet = book.getSheetByName(table) || book.insertSheet(table);
    if (sheet.getLastRow() === 0) {
      const rows = [headers, ...seed[table]];
      sheet.getRange(1,1,rows.length,headers.length).setNumberFormat('@').setValues(rows);
      sheet.getRange(1,1,1,headers.length).setFontWeight('bold').setBackground('#eef0f3');
      sheet.setFrozenRows(1);
      sheet.autoResizeColumns(1,headers.length);
    } else {
      const existing = readHeaders_(sheet, headers, table);
      if (existing.length < headers.length) {
        const columns = headers.slice(existing.length);
        const target = sheet.getRange(1,existing.length+1,sheet.getLastRow(),columns.length);
        if (!target.isBlank()) throw new Error(table + ' 預計新增欄位的位置已有資料，請先確認欄位用途。');
        sheet.getRange(1,existing.length+1,1,columns.length)
          .setValues([columns]).setFontWeight('bold').setBackground('#eef0f3');
      }
    }
  }
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', book.getId());
}

function readHeaders_(sheet, headers, table) {
  if (!sheet) throw new Error('資料表不存在，請檢查試算表。');
  const actual = sheet.getRange(1,1,1,headers.length).getDisplayValues()[0];
  if (headers.every((key,i) => actual[i] === key)) return headers;
  const earlierWidths = table === 'Questions' ? [13, 11] : table === 'StudyTasks' ? [6, 5] : [];
  for (const width of earlierWidths) {
    const legacyHeaders = headers.slice(0,width);
    if (actual.slice(width).every(value => value === '') &&
        legacyHeaders.every((key,i) => actual[i] === key)) return legacyHeaders;
  }
  throw new Error('資料表欄名不符，請檢查試算表。');
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('兔兔學習手帳')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function runAction(action, input) {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('請先在 Apps Script 執行 setup。');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.openById(id);
    const sheets = {};
    const savedFields = {};
    const db = {};
    for (const [table, headers] of Object.entries(SCHEMA)) {
      const sheet = book.getSheetByName(table);
      const fields = readHeaders_(sheet, headers, table);
      if (table === 'StudyTasks' && action === 'addTask' && fields.length < headers.length) {
        throw new Error('請先執行 setup，更新 StudyTasks 的排程欄位。');
      }
      sheets[table] = sheet;
      savedFields[table] = fields;
      const count = sheet.getLastRow() - 1;
      const rows = count ? sheet.getRange(2,1,count,fields.length).getDisplayValues() : [];
      db[table] = rows.map(row => Object.fromEntries(fields.map((key,i) => [key,row[i]])));
    }
    const save = (table, record) => {
      const index = db[table].findIndex(r => r.id === record.id);
      const sheet = sheets[table];
      const row = index < 0 ? sheet.getLastRow() + 1 : index + 2;
      const values = savedFields[table].map(key => {
        const value = String(record[key] ?? '');
        return /^[=+\-@']/.test(value) ? "'" + value : value;
      });
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);
      sheet.getRange(row,1,1,values.length).setNumberFormat('@').setValues([values]);
      if (index < 0) db[table].push(record);
      else db[table][index] = record;
    };
    return execute_(action, input || {}, db, save, new Date().toISOString(), () => Utilities.getUuid());
  } finally {
    try { SpreadsheetApp.flush(); } finally { lock.releaseLock(); }
  }
}
