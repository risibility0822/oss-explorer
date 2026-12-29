export default {
sop: `# 採購與付款作業說明

適用對象：全公司。本文件由採購組維護，每年檢討一次。

## 1. 申請流程

單筆金額 **5 萬元以上** 要多一關財務審核。

\`\`\`mermaid
flowchart LR
  A[填寫請購單] --> B{金額超過 5 萬？}
  B -->|是| C[財務審核]
  B -->|否| D[主管簽核]
  C --> D
  D --> E{核准？}
  E -->|否| A
  E -->|是| F[採購下單]
  F --> G[驗收]
  G --> H[付款]
\`\`\`

## 2. 誰負責什麼

| 步驟 | 負責人 | 期限 |
|---|---|---|
| 請購 | 需求單位 | 當天 |
| 審核 | 財務組 | 2 個工作天 |
| 驗收 | 需求單位、倉管 | 到貨 3 天內 |

## 3. 組織圖

\`\`\`mermaid
graph TD
  CEO[總經理] --> A[採購部]
  CEO --> B[財務部]
  CEO --> C[倉儲部]
  CEO --> D[資訊部]
  A --> A1[國內採購]
  A --> A2[國外採購]
  A --> A3[供應商管理]
  B --> B1[應付帳款]
  B --> B2[成本會計]
  B --> B3[稅務]
  C --> C1[收貨]
  C --> C2[庫存管理]
  C --> C3[出貨]
  D --> D1[系統維運]
  D --> D2[資訊安全]
  D --> D3[使用者支援]
\`\`\`

## 4. 導入時程

\`\`\`mermaid
gantt
  title 2027 年第一季
  dateFormat YYYY-MM-DD
  axisFormat %m/%d
  section 準備
  流程盤點 :done, a1, 2027-01-04, 10d
  表單改版 :active, a2, after a1, 14d
  section 上線
  教育訓練 :b1, after a2, 7d
  正式啟用 :milestone, b2, after b1, 0d
\`\`\`
`,
spec: `# 會員登入改版設計

## 登入時發生什麼事

\`\`\`mermaid
sequenceDiagram
  participant U as 使用者
  participant W as 網站
  participant A as 驗證服務
  participant D as 資料庫
  U->>W: 輸入信箱
  W->>A: 要一次性密碼
  A->>D: 查會員
  D-->>A: 找到了
  A-->>U: 寄出 6 位數密碼
  U->>W: 輸入密碼
  W->>A: 驗證
  A-->>W: 通過，給通行證
\`\`\`

## 資料表

\`\`\`mermaid
erDiagram
  MEMBER ||--o{ LOGIN : has
  MEMBER ||--o{ ORDER : places
  ORDER ||--|{ ITEM : contains
  MEMBER {
    int id PK
    string email
    date joined
  }
  ORDER {
    int id PK
    date paid_at
  }
\`\`\`

## 密碼的狀態

\`\`\`mermaid
stateDiagram-v2
  [*] --> 已寄出
  已寄出 --> 已使用: 輸入正確
  已寄出 --> 已失效: 超過 10 分鐘
  已使用 --> [*]
  已失效 --> [*]
\`\`\`

設定檔：

\`\`\`json
{ "code_length": 6, "expires_minutes": 10 }
\`\`\`
`,
oops: `# 客服退款流程（AI 初稿）

## 退款判斷

\`\`\`mermaid
flowchart TD
  A[收到申請 (信箱或電話)] --> B{7 天內？}
  B -->|是| C[全額退款]
  B -->|否 (超過)| D[主管判斷]
\`\`\`

## 案件來源

\`\`\`mermaid
pie title 11 月退款原因
  "尺寸不合" : 42
  "商品瑕疵" : 23
  "改變心意" : 35
\`\`\`

## 通知順序

\`\`\`mermaid
sequenceDiagram
  客服->>倉庫: 確認退貨到了沒
  倉庫->客服 已收到
\`\`\`
`};
