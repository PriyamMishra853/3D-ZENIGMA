# User Flow, Workflow, Architecture & Wireframes
## Sanchar Saathi — “One Phone, One Day”

### 1. User Flow (Every Task Reachable From Frame 1)
![User Flow Diagram](diagrams/user-flow-original.png)

```mermaid
flowchart TD
    A["Visitor Lands on Home (7 AM Hero)"] --> B["Scrolls 'One Phone, One Day' Story"]
    A --> C["Taps Sticky Quick Task Dock"]
    B --> D["Picks a Service / Problem"]
    C --> D
    D --> E{"Money Already Lost?"}
    E -->|Yes| F["Call 1930 Immediately (Red Emergency Branch)"]
    E -->|No| G["Guided Form: 1. Details"]
    G --> H["2. Verify Mobile OTP"]
    H --> I["3. Review & Confirm"]
    I --> J["Confirmation + Request ID + Next Step"]
```

### 2. Site Architecture (4 Citizen Needs Replace 10 Siloed Menus)
![Site Architecture Diagram](diagrams/site-architecture-original.png)

```mermaid
flowchart TD
    Home["Home with Sticky Quick Task Dock"]
    Home --> Report["Report (Fraud · Spam UCC · Intl Call · AI Helper)"]
    Home --> Protect["Protect (Block/Unblock · My Connections · Status)"]
    Home --> Check["Check (IMEI Genuineness · Trusted Contacts · Wireline ISP)"]
    Home --> Learn["Learn (16+ Awareness · 9 FAQs & Videos · Stats · About)"]
    Always["Always Available: Search · EN/HI · 9 A11y Tools · Simple Mode · Footer"]
```

### 3. Frontend Technical Architecture
```mermaid
flowchart LR
    UI["React 18 + TypeScript + Tailwind v4"] --> Scroll["IntersectionObserver Scroll Director"]
    Scroll --> Three["React Three Fiber Sticky 3D Phone Stage"]
    UI --> Modals["Guided Form · 1930 Fork · Search · A11y · AI Helper"]
    UI --> Data["Typed Sanchar Data + Official Assets (public/images/official)"]
    Three --> Fallback["ErrorBoundary + Simple Mode Static 3D Renders"]
```

### 4. Wireframes (Desktop 1440×1024 & Mobile 390×844)

```text
DESKTOP SERVICE SCENE (1440 x 1024)
+------------------------------------------+
| Header: Emblem, Logo, Search, EN/HI, A11y|
+--------------------+---------------------+
| Scene Tag & Time   |                     |
| Story Quote        |  Sticky 3D Phone    |
| Problem Title      |  (Camera Zoom &     |
| 3 Short Steps      |   Per-Scene Props)  |
| Proof Number       |                     |
| [Action] [Video]   |                     |
+--------------------+---------------------+
| Dock: Fraud · Block · Numbers · IMEI     |
+------------------------------------------+

MOBILE SERVICE SCENE (390 x 844)
+------------------+
| Logo   Q   Menu  |
+------------------+
| 3D Phone / Visual|
| Problem Title    |
| 3 Short Steps    |
| Proof Number     |
| [    Action    ] |
+------------------+
| Quick Task Dock  |
+------------------+

GUIDED FORM WORKFLOW
[Safety Fork: Lost Money? -> 1930]
        | (No)
[1 Details] -> [2 Verify OTP] -> [3 Review] -> [Done + Request ID]
```
