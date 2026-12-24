# SPEC.md — 休闲小游戏公司官网生成规范

> 本文件是**唯一权威规格**。修改第 0 节的 CONFIG，再执行第 1 节的生成流程，即可产出一个内容、风格、合规与部署方式完全一致的新公司官网。
>
> 本仓库当前实例：`CalmNest LLC` · `https://calmnestlife.com`

---

## 0. CONFIG —— 唯一配置源

所有公司相关信息集中在此。生成新站点时**只改本节**，其余章节保持不变。

```yaml
# ---------- 主体 ----------
company_name:        "CalmNest LLC"              # 全称，含 LLC/Inc. 后缀
company_short:       "CalmNest"                  # 品牌短名（Logo 文字、页脚大字）
company_tagline:     "LLC · Casual Games"        # Logo 下方的小字副标题
legal_form:          "limited liability company"  # legal_form 英文小写
incorporation_state: "Colorado"                  # 注册州
founded_year:        "2026"

# ---------- 联系方式 ----------
principal_office:
  street:  "3300 E 42nd Ave #B"
  city:    "Anchorage"
  region:  "AK"
  postcode: "99508"
  country: "United States"
  country_code: "US"

emails:
  support:  "support@calmnestlife.com"    # 玩家支持：所有商店页面必须列出
  help:     "help@calmnestlife.com"       # 玩法/账号帮助
  feedback: "feedback@calmnestlife.com"   # 功能建议与反馈
  privacy:  "privacy@calmnestlife.com"    # 隐私与数据请求、DMCA 代理
  contact:  "contact@calmnestlife.com"    # 商务合作、媒体、正式通知

# ---------- 域名与仓库 ----------
domain:              "calmnestlife.com"
www_cname:           "jollyjakedev.github.io"   # www 的 CNAME 指向
github_user:         "jollyjakedev"
github_repo:         "calmnestlife"
github_pages_root:   "/"                        # Pages 构建源

# ---------- 产品 ----------
featured_product:
  name:               "MiniGames"
  one_liner:          "A compact collection of casual mini-games in a single, light-hearted package."
  store_links:
    taptap:           "https://www.taptap.io/app/34285520"
    app_store_search: "https://apps.apple.com/us/search?term=MiniGames"
    google_play_search: "https://play.google.com/store/search?q=MiniGames&c=apps"
  platform_note:      "TapTap, TikTok, Facebook Mini Games, the Apple App Store and Google Play"

# ---------- 品类（每个品类配一张卡通图标） ----------
genres:
  - id: hyper-casual
    name: "Hyper-casual & arcade"
    icon: icon-01
    bg: sky
  - id: merge-puzzle
    name: "Merge & puzzle"
    icon: icon-02
    bg: mint
  - id: brain-logic
    name: "Brain & logic"
    icon: icon-03
    bg: grape
  - id: rhythm
    name: "Rhythm & music"
    icon: icon-04
    bg: sun
  - id: cozy-sim
    name: "Cozy & simulation"
    icon: icon-05
    bg: coral
  - id: action
    name: "Action & reaction"
    icon: icon-06
    bg: sky

# ---------- 平台覆盖 ----------
platforms:
  - name: "TapTap"
    note: "Android & iOS listings"
  - name: "TikTok"
    note: "Mini-game app"
  - name: "Facebook"
    note: "Instant & mini games"
  - name: "App Store"
    note: "iPhone & iPad"
  - name: "Google Play"
    note: "Android phones & tablets"

# ---------- 商业模式 ----------
monetization:
  model: "IAA + IAP"
  description: "Free to play with advertising, plus optional in-app purchases for cosmetic upgrades and an ad-free experience."

# ---------- 客服 ----------
support:
  days:        ["Monday", "Tuesday", "Wednesday", "Thursday"]
  timezone:    "Pacific Time"
  utc_offset:  "17:00–19:00 and 21:00–23:00 UTC during Pacific Daylight Time"
  windows:     ["10:00–12:00", "14:00–16:00"]
  closed:      "Fridays, weekends and federal holidays"

# ---------- 合规基线（按需调整，不要删除） ----------
compliance:
  min_age:                 13
  directed_to_children:    false
  kids_policy:             "Titles are not directed to children under 13; child-directed ads are disabled on younger-audience titles."
  ads_personalization:     true
  gpc_supported:           true
  limit_ad_tracking:       true
  data_deletion_url:       "{{DOMAIN}}/data-deletion"
  governing_state:         "Colorado"
  arbitration:             "individual arbitration for US residents, 30-day opt-out"
  framework:               "Colorado, United States"

# ---------- 视觉 ----------
theme:
  style:      "cartoon"
  palette:
    cream:  "#FFF7E6"
    ink:    "#3A2A22"
    coral:  "#FF7A66"
    sun:    "#FFC94D"
    mint:   "#4FD1A5"
    sky:    "#56C2F2"
    grape:  "#B48CF5"
  head_font: "Baloo 2"
  body_font: "Nunito"

# ---------- 素材生成 ----------
art:
  mascot_prompt: "Flat cartoon vector logo mark, thick clean outlines, pastel coral and teal and warm yellow palette: a cozy round bird nest with one happy round cartoon bird peeking out holding a tiny game controller. Centered, isolated on a plain flat cream background, simple iconic mascot design, chunky playful shapes, no text, no letters, no words."
  hero_prompt:  "Flat cartoon vector illustration for a casual mobile game publisher. A cozy round woven bird nest cradling a small smartphone, floating in a soft cream sky with fluffy clouds, stars and confetti. Around the nest float playful cartoon game motifs: glossy bubble to pop, merging number blocks, jigsaw puzzle pieces, music notes, a small rocket, a stack of gold coins. Thick clean outlines, bold cheerful pastel palette of coral pink, sky blue, mint green and warm yellow. Modern playful kawaii mobile game branding art, clean simple composition, no text, no letters, no words, no watermark."
  phones_prompt: "Flat cartoon vector illustration of three smartphones floating at slight angles, each screen showing a different colorful casual mini game: a grid of bubble shapes, a stack of merging number blocks, and a grid of matching tiles. Thick clean outlines, plain pastel cream background, cheerful candy palette of coral, sky blue, mint and yellow. Playful kawaii mobile game promo art, clean and simple, no readable text, no letters, no words."
  icon_intent:  "casual mobile game motif icons: a glossy bubble to pop, merging number blocks, a jigsaw puzzle piece, a music note, a cozy coffee cup, a small rocket"
  icon_style:   "cute cartoon flat vector mobile game art, thick clean outlines, bright pastel candy palette, kawaii casual game icon, playful and cheerful"
```

### 0.1 派生规则

| 占位符 | 来源 | 示例 |
|---|---|---|
| `{{COMPANY_NAME}}` | `company_name` | CalmNest LLC |
| `{{COMPANY_SHORT}}` | `company_short` | CalmNest |
| `{{DOMAIN}}` | `domain` | calmnestlife.com |
| `{{CANONICAL}}` | `https://{domain}` | https://calmnestlife.com |
| `{{EMAIL_SUPPORT}}` | `emails.support` | support@calmnestlife.com |
| `{{EMAIL_HELP}}` | `emails.help` | help@calmnestlife.com |
| `{{EMAIL_FEEDBACK}}` | `emails.feedback` | feedback@calmnestlife.com |
| `{{EMAIL_PRIVACY}}` | `emails.privacy` | privacy@calmnestlife.com |
| `{{EMAIL_CONTACT}}` | `emails.contact` | contact@calmnestlife.com |
| `{{ADDRESS_BLOCK}}` | `principal_office` 换行拼接 | `3300 E 42nd Ave #B<br>Anchorage, AK 99508<br>United States` |
| `{{ADDRESS_INLINE}}` | `principal_office` 单行拼接 | `3300 E 42nd Ave #B, Anchorage, AK 99508, United States` |
| `{{PRODUCT_NAME}}` | `featured_product.name` | MiniGames |
| `{{SUPPORT_HOURS_TEXT}}` | `support` 拼装 | 见 §4.5 |

---

## 1. 生成流程

### 1.1 步骤

1. 复制本仓库（或本 SPEC）到新目录
2. **只修改 §0 的 CONFIG**
3. 按 §6 生成三份品牌插画 + N 枚品类图标（gamref MCP + 图像生成接口），落到 `assets/img/`
4. 按 §3 写 `assets/css/style.css`，按 §3.9 写 `assets/js/main.js`
5. 按 §4 生成 10 个页面
6. 按 §5 填法律页（**逐条对照，不可省略**）
7. 按 §7 生成无扩展名链接、canonical、sitemap
8. 按 §8 配 GitHub Pages + DNS + 强制 HTTPS
9. 按 §9 跑 QA 清单

### 1.2 文件清单（必须全部生成）

```
index.html          首页
games.html          产品目录
business.html       业务介绍
about.html          关于我们
contact.html        联系我们
privacy.html        隐私政策
terms.html          服务协议
copyright.html      版权声明
data-deletion.html  数据删除指引
404.html            404 页
robots.txt  sitemap.xml  site.webmanifest  CNAME  .nojekyll  README.md  serve.py
.github/workflows/pages.yml
assets/css/style.css  assets/js/main.js  assets/fonts/  assets/img/
```

### 1.3 硬性约束

- **零第三方请求**：字体必须自托管，站点不得有分析脚本、广告像素、外部 iframe
- **零构建步骤**：纯静态 HTML/CSS/JS，GitHub Pages 直接服务仓库根目录
- **所有对外文案英文**，美式拼写，美国消费者法语境
- **不得上线任何非公开公司信息**：EIN、成员/高管姓名、注册代理、申报表编号一律不出现

---

## 2. 目录与职责

```
assets/
  css/style.css     设计系统（CSS 变量 + 组件 + 响应式），单文件
  js/main.js        导航切换、滚动渐显、目录高亮、联系表单 mailto
  fonts/
    fonts.css       @font-face 声明
    Baloo2-*.woff2  自托管字体（拉丁子集）
    Nunito-*.woff2
  img/
    hero.jpg        首页主视觉（1600w）
    phones.jpg      三机插画（1400w）
    mascot.png      吉祥物（透明底，512px）
    icon-01..06.png 品类图标（透明底，384px）
    favicon-32.png  favicon-512.png  apple-touch-icon.png
serve.py            本地预览服务器（支持无扩展名路径）
```

---

## 3. 设计系统（卡通风格）

### 3.1 基调

奶油底色 + 厚描边 + 硬阴影 + 圆润造型。关键词：friendly、soft、chunky、toy-like。**不要**渐变玻璃拟态、neumorphism、扁平极简风。

### 3.2 色彩令牌

```css
:root{
  --cream:#FFF7E6; --cream-2:#FFEDD1; --paper:#FFFFFF;
  --ink:#3A2A22; --ink-soft:#6E584C;
  --coral:#FF7A66; --coral-dark:#E2553F;
  --sun:#FFC94D; --mint:#4FD1A5; --sky:#56C2F2; --grape:#B48CF5;
  --line:#3A2A22; --line-soft:#E4D8C6;
  --radius:24px; --radius-sm:16px; --radius-lg:34px;
  --border:3px solid var(--line);
  --shadow:0 6px 0 var(--line);
  --shadow-sm:0 4px 0 var(--line);
  --shadow-lg:0 10px 0 var(--line);
  --wrap:1160px;
  --font-head:'Baloo 2','Trebuchet MS','Segoe UI',system-ui,sans-serif;
  --font-body:'Nunito','Segoe UI',system-ui,-apple-system,sans-serif;
}
```

### 3.3 字体

- 标题：`Baloo 2`（700/800）——圆润、活泼
- 正文：`Nunito`（400/600/700）——高可读性
- **自托管**：从 `fonts.googleapis.com/css2` 取 latin 子集 woff2 落到 `assets/fonts/`，改写 `@font-face` 的 `src` 为本地路径
- `<head>` 预加载 `Baloo2-*.woff2` 与 `Nunito-400.woff2`（`crossorigin`）
- 变量字体可只保留一份文件，用 `font-weight: 400 800` 范围声明

### 3.4 形状与阴影

- 卡片/按钮：`--border` 3px 深棕描边 + `--shadow` 6px 硬阴影（不是模糊阴影）
- 按钮点击：`translateY(4px)` + 阴影收缩到 2px
- 大圆角：`--radius-lg` 用于主视觉图
- 装饰色块 `.blob`：绝对定位圆形，`opacity:.5`，**父容器必须加 `.clip{overflow:hidden}`**，否则造成移动端横向溢出

### 3.5 组件

| 类名 | 用途 |
|---|---|
| `.wrap` | 1160px 居中容器，22px 内边距 |
| `.section` / `--tight` / `--paper` / `--cream` / `--peach` / `--minty` | 版块与底色 |
| `.card` / `.card-icon` | 卡片；`--sky --mint --sun --grape --coral` 五种底色 |
| `.btn` / `.btn-primary` / `.btn-sun` / `.btn-mint` / `.btn-ghost` / `.btn-sm` | 按钮 |
| `.pill` / `.eyebrow` / `.tag` | 胶囊标签 |
| `.platform` + `.p-glyph` | 平台卡（内联 SVG 几何图形，**不用真实商标 logo**） |
| `.steps` / `.step` | 流程步骤（`::before` 自动编号圆） |
| `.table-wrap` + `table` | 数据表；容器 `overflow-x:auto` |
| `.toc` | 法律页左侧目录（桌面 `position:sticky`） |
| `.prose` | 法律页正文容器 |
| `.callout` / `--mint` / `--pink` | 提示框 |
| `.contact-card` / `.contact-form` / `.field` | 联系页 |
| `details.qa` | FAQ 折叠 |
| `.footer-grid` / `.badge-soft` | 页脚 |

### 3.6 响应式断点

| 断点 | 变化 |
|---|---|
| ≤980px | hero 上下堆叠；`.grid-4`/`.steps` 转 2 列；`.platforms` 转 3 列；法律页目录转普通块 |
| ≤720px | 汉堡菜单（`.nav-toggle` + `.nav.open`）；所有栅格转 1 列；`.prose` 内边距收窄 |

### 3.7 关键陷阱（踩过的坑）

1. **栅格子项必须 `min-width: 0`**。否则 `grid-template-columns: 1fr` 的列会被 `min-width:560px` 的表格撑开，移动端整页横向滚动。
   ```css
   .legal-layout > * { min-width: 0; }
   ```
2. **装饰色块父容器必须 `overflow:hidden`**，否则 `.blob` 的负偏移撑出页面。
3. **无扩展名链接用相对路径**（`privacy` 而非 `/privacy`），既能在根部署也能在子路径部署下工作；首页用 `./`。
4. 跳转链接 `left:-9999px` 的 skip link 不会产生横向滚动，保留即可。

### 3.8 滚动渐显

JS 给 `.card/.step/.platform/.contact-card/.reveal` 加 `.reveal-ready`（`opacity:0; translate:0 22px`），`IntersectionObserver` 命中后加 `.is-visible`。**必须在观察前先判断元素是否已在视口内**，直接可见的立即显示，避免首屏闪白。无 JS 时内容全部可见（JS 才加类）。

### 3.9 main.js 需要的功能

- 汉堡菜单开合 + Escape 关闭 + 点击链接后自动收起
- 页脚年份占位符 `[data-year]`
- 滚动渐显（见 §3.8）
- 法律页目录滚动高亮（IntersectionObserver + `rootMargin:-110px 0px -70% 0px`）
- 联系表单：**不提交到服务器**，用 `mailto:` 拼装后打开用户本地邮件客户端

---

## 4. 页面规格

### 4.1 index.html（首页）

结构顺序：

1. **Hero** —— 眉标（`{{COMPANY_SHORT}} · Publishing since {{founded_year}}`）、H1（带 `.hl` 高亮 span）、导语、主 CTA ×3、胶囊标签 ×4
2. **Platforms** —— 5 张平台卡 + 引导语
3. **Catalog** —— 6 张品类卡（用 `{{genre.icon}}`）
4. **Process** —— 4 步流程卡
5. **Featured** —— `{{PRODUCT_NAME}}` 精选区块：简介、"What's inside" 列表、"How it is monetized"、下载按钮
6. **Compliance** —— 6 张卡：隐私、青少年、广告说明、数据删除、服务协议、人工客服
7. **CTA** —— 底部行动号召

必含：JSON-LD `Organization`（含 `address`、`contactPoint`）、canonical、OG 标签、`robots index,follow`。

### 4.2 games.html（产品目录）

1. `legal-hero` 标题区
2. **Featured** 区块（`id="minigames"`）—— 精选产品卡片：
   - 简介、"What is inside"（4 条）、"How it is monetized"
   - **"Available on" 一行**列出各平台（门店覆盖披露放在这里）
   - 下载按钮 ×3（TapTap 直链 / App Store 搜索 / Google Play 搜索）
3. **Genres** 区块 —— 6 张品类卡
4. **Fair play** 区块 —— 左文案 + 右 FAQ 折叠（5 条：不做强制广告、购买可选、透明数据、适龄设置、真人工客服）
5. **CTA**

> **不要**单独设「Where to find our games / 门店对照表」板块——覆盖信息直接写在精选卡片里。

### 4.3 business.html（业务介绍）

1. `legal-hero`
2. **双栏**：左「What we do」经营范围列表（6 条：游戏发行、商店运营、变现、买量、发行服务、长期运营）；右「How titles earn」IAA 卡 + IAP 卡 + "Player-friendly by policy" 提示框
3. **Channels** —— 5 行表格：平台 / 是什么 / 我们交付什么 / 我们处理的政策项
4. **Markets** —— 3 张卡：Home market / 一个深耕市场 / Expansion-ready
5. **Studio partners** —— 6 张服务卡
6. **Company facts** —— 表格：Legal name / Entity type / Jurisdiction of organization / Principal office / Year established / Principal business activity / Storefronts / 三类邮箱

### 4.4 about.html（关于我们）

1. `legal-hero`
2. **Story** —— 双栏，左文案右吉祥物图（父容器加 `.clip`）
3. **Mission & values** —— 4 张卡
4. **Registered details** —— 表格：Legal name / Entity type / State of organization / Principal office / Founded / Headquarters / Markets / Industry / Distribution / Contact
5. **Commitments** —— 双栏：For players / For studio partners
6. CTA

### 4.5 contact.html（联系我们）

1. `legal-hero`（"usually within two working days"）
2. **Contact cards** ×6：Player support / Help desk / Feedback / Privacy & data / Business & partnerships / Registered office（显示完整地址）
3. **表单区** —— 双栏，左：表单说明 + "Before you write" 提示框 + **"Support hours" 提示框** + 右：表单（Name / Email / Topic 下拉 / Which game / Message）
4. **FAQ** —— 首条为 "When will you answer me?"（默认展开），其余 5 条

**Support hours 提示框文案模板**：

```
Our support team works {{support.days.join(', ')}} — {{support.days.length}} days a week —
and we are available in {{support.windows.length}} windows each day:
{{support.windows.join(' and ')}} {{support.timezone}} ({{support.utc_offset}}).
We are closed on {{support.closed}}. Requests received outside those hours
are answered on our next working day.
```

（若只有两个时段，如上；若时段数不是 2，相应改写「in N windows each day」与连接词。）

### 4.6 privacy.html（隐私政策）

**19 节固定结构**（逐节标题固定，便于用户比对与法律审阅）：

| # | 标题 | 要点 |
|---|---|---|
| 1 | Scope of this Policy | 适用对象四类 |
| 2 | Who we are | 控制者名称、地址、隐私邮箱；平台是独立控制者 |
| 3 | What we collect | 3.1 用户提供 / 3.2 自动采集（设备标识、设备与应用信息、玩法交互、崩溃诊断、粗略位置、广告数据）/ 3.3 第三方来源 |
| 4 | How we use personal information | 逐条列明 + 说明不做法律效果显著的自动决策 |
| 5 | Advertising and our free-to-play model | 激励视频 / 插屏 / 横幅定义；广告伙伴清单；个性化广告的四种关闭方式（Limit Ad Tracking、GPC、App Store 设置、邮件退订） |
| 6 | In-app purchases | 商户记录人、我们只收到交易确认、虚拟物品无现金价值、退款按商店政策、家长共享提示 |
| 7 | Analytics and crash reporting | **并声明本站无分析/追踪 Cookie** |
| 8 | Children's privacy | 不面向 13 岁以下；青少年额外保护措施 |
| 9 | When we share information | 5 类分享 + 明确「不出售个人信息」 |
| 10 | Do Not Sell or Share | CCPA/CPRA/VCDPA、GPC、退订邮箱 |
| 11 | International transfers | SCC / 充分性认定 / 合同保障 |
| 12 | How long we keep information | 各类数据保留期表 |
| 13 | Security | 加密传输、访问控制、泄露通知 |
| 14 | Your rights | 访问/更正/删除/可携/退出定向广告/限制敏感信息/申诉/拒绝；投诉渠道（含州总检察长）；45 天期限 |
| 15 | Deleting your data | 指向 data-deletion 页 |
| 16 | Platform-specific disclosures | **16.1 Google Play Data Safety 映射表** / 16.2 App Store 隐私标签 / 16.3 Facebook & TikTok / 16.4 TapTap |
| 17 | This website | 无追踪 Cookie、无第三方嵌入、服务器日志、表单不落库 |
| 18 | Changes to this Policy | 生效方式 |
| 19 | Contact us | 隐私团队信息块 |

**§16.1 的 Data Safety 映射表**必须存在（Google Play 要求与隐私政策一致）：

| Data type | Collected | Shared | Purpose |
|---|---|---|---|
| App activity | Yes | Yes — with ad partners | Analytics, advertising, app functionality |
| Device or other IDs | Yes | Yes — with ad partners | Advertising and attribution |
| App info and performance | Yes | No | App functionality and stability |
| Purchase history | Yes | Yes — with the store platform | Delivering purchases and refunds |
| Approximate location | Yes | No | Store content and pricing |
| Email address | Yes | No | Support and responding to you |

### 4.7 terms.html（服务协议）

**18 节**：Acceptance / Eligibility / Your use of our games（许可、账号、虚拟货币）/ Virtual items and in-app purchases / Refunds and chargebacks / Advertising / Feedback, reviews and user content / Acceptable use / Intellectual property / Third-party services and store terms / No warranty / Limitation of liability / Indemnity / Dispute resolution（14.1  informal / 14.2 arbitration / 14.3 formal notice / 14.4 governing law / 14.5 consumer arbitration notice）/ Changes / Termination / General / Contact

必含硬条款：
- 虚拟物品**无现金价值、不可兑换、不可转让**
- 商店为商户记录人，**我们不接触完整卡号**
- 责任上限（示例：`US $50` 或过去 12 个月支付额取高）
- **不得排除依法不可排除的责任**（死亡/人身伤害、欺诈、法定消费者权利）
- 仲裁：AAA 消费者仲裁规则、个人仲裁、**禁止集体诉讼**、30 天退出、小额法庭不受限、费用承担
- 准据法 = 注册州

### 4.8 copyright.html（版权声明）

**8 节**：Content we own / Licensed and third-party content / Trademarks and permitted brand use / Open-source acknowledgements / Reporting infringement (DMCA) / Counter-notice / Misuse of our content / Contact

DMCA 通知必须列全 6 项法定要素（17 U.S.C. § 512(c)(3)）：签名、作品识别、侵权材料定位、联系方式、善意信念声明、伪证声明。反通知对应 § 512(g)(3)。

### 4.9 data-deletion.html（数据删除指引）

**8 节**：The fastest route（一封邮件）/ Step by step（5 步）/ Email template / Platform self-service（5 个平台的删除路径表）/ What gets deleted / How long it takes / Limited exceptions / Contact

### 4.10 404.html

风格一致的错误页 + 3 张快捷入口卡（Our games / Privacy Policy / Contact us）+ 完整页脚。**所有链接使用根相对路径**（`/games`、`/privacy`…），因为 404 页可能从任意深度被访问。

---

## 5. 平台合规要点（公司无关，必须满足）

### 5.1 TapTap

- 开发者名称 + 联系方式邮箱 + 官网 + 隐私政策 URL + 服务协议 URL + 支持页 URL 全部可点达
- 商店文案、分类、年龄分级与实际玩法一致，不得蹭无关标签
- 截图与描述不含误导性承诺

### 5.2 Facebook Mini Games / Instant Games

- 隐私政策 URL、服务协议 URL、**数据删除指引 URL**（三者缺一即拒）
- 数据处理说明：收集什么、用于什么、是否与广告商共享
- **Made for Kids / 面向儿童披露**必须与实际受众一致
- 广告声明；使用 IAP 时需声明支付方式
- 必须提供有效的开发者联系邮箱

### 5.3 TikTok 小游戏

- 隐私政策、服务协议、**数据删除指引**
- 广告声明、IAP 披露、年龄分级
- 开发者后台的联系邮箱与本域名下的邮箱一致

### 5.4 Apple App Store

- 隐私政策 URL（必填）、支持页 URL
- App Store Connect 隐私标签须与隐私政策口径一致
- 有账号体系时须提供**账号删除路径**（本方案由 data-deletion 页覆盖）
- 退款由 Apple 处理，条款中说明配合流程
- 儿童分类需额外年龄分级

### 5.5 Google Play

- 隐私政策 URL（必填）
- **Data safety 申报表必须与隐私政策 §16.1 逐行一致**
- 目标受众与内容、**广告声明**（含是否使用 Play Ads / AdMob）、内容分级问卷
- 有账号时须提供账号删除入口
- 商店页需可点达本域名

### 5.6 通用检查

- 所有法律页顶部标注 **Last updated / Effective** 日期
- 法律页提供**目录（TOC）**便于审阅跳转
- 公司法定名称必须写全（含 LLC/Inc.）
- 注册地址完整
- 不得展示 EIN、成员姓名、注册代理等非公开信息

---

## 6. 素材生成规范

### 6.1 品类图标（gamref MCP）

```json
{
  "tool": "mcp__gamref__generate_ui_assets",
  "arguments": {
    "category": "icon",
    "count": 6,
    "intent": "<icon_intent>",
    "style": "<icon_style>",
    "ratio": "1:1",
    "size": "1.5K"
  }
}
```

- 返回 `parts[].url`（自动切片好的透明 PNG）
- 逐个下载到 `assets/img/icon-01..06.png`
- 第一张作锚点，后续调用带 `style_from_job=<job_id>` 以保证风格统一
- `category=scene` 时不切片；`category=icon/panel/button` 会自动切片

### 6.2 品牌插画（图像生成接口）

```json
{
  "tool": "connector__matrix__generate_image",
  "arguments": {
    "requests": [
      { "prompt": "<hero_prompt>",  "aspect_ratio": "16:9", "area": "2K", "output_format": "png" },
      { "prompt": "<mascot_prompt>", "aspect_ratio": "1:1",  "area": "1K", "output_format": "png" },
      { "prompt": "<phones_prompt>", "aspect_ratio": "3:2",  "area": "2K", "output_format": "png" }
    ]
  }
}
```

用 `get_asset_url <node_id>` 取下载地址后 `curl` 下载。

### 6.3 后处理管线（macOS）

```bash
# 位图转 JPEG + 压缩
sips -s format jpeg -s formatOptions 82 -Z 1600 hero.png --out hero.jpg
sips -s format jpeg -s formatOptions 85 -Z 1400 phones.png --out phones.jpg

# 抠掉纯色背景 + 裁切（吉祥物）
python3 - <<'PY'
from PIL import Image
im = Image.open('mascot.png').convert('RGB')
bg = im.getpixel((2,2)); w,h = im.size
alpha = Image.new('L',(w,h),0); ap = alpha.load(); px = im.load()
for y in range(h):
    for x in range(w):
        c = px[x,y]
        if abs(c[0]-bg[0])>26 or abs(c[1]-bg[1])>26 or abs(c[2]-bg[2])>26:
            ap[x,y]=255
im2 = im.convert('RGBA'); im2.putalpha(alpha); im2 = im2.crop(alpha.getbbox())
im2.resize((512,512), Image.LANCZOS).save('mascot.png')
PY

# 量化压缩（卡通平面色，体积可降 10 倍）
python3 -c "
from PIL import Image
for p in ['icon-01.png','icon-02.png','mascot.png']:
    im = Image.open(p).convert('RGBA')
    im.convert('P', palette=Image.ADAPTIVE, colors=128).save(p, optimize=True)
"
```

### 6.4 视觉一致性要求

- 全部素材同色系（coral / sky / mint / sun / grape + 奶油底）
- 统一厚描边、深棕轮廓
- 素材内**不出现任何文字或字母**（模型会在图上乱写字）
- 图标透明底，插画奶油底

---

## 7. 无扩展名 URL 规范

GitHub Pages 原生把 `/privacy` 映射到 `privacy.html`（`.nojekyll` 下同样有效），因此：

| 项目 | 规则 | 示例 |
|---|---|---|
| 站内链接 | 相对、无扩展名 | `href="privacy"` |
| 首页链接 | `./` | `href="./"` |
| 404 页链接 | 根相对 | `href="/privacy"` |
| canonical | 绝对、无扩展名 | `https://calmnestlife.com/privacy` |
| og:url | 同 canonical | — |
| sitemap.xml | 无扩展名 | `<loc>https://calmnestlife.com/privacy</loc>` |
| 首页 canonical | 根 | `https://calmnestlife.com/` |

链接与锚点改写脚本要点：只对 `href`/`src` 中非 `http`/`mailto`/`tel`/`data`/`#` 的值去掉 `.html`；`index.html` → `./`；`/index.html` → `/`。

---

## 8. 部署规范

### 8.1 仓库与自动发布

`.github/workflows/pages.yml`：

```yaml
name: Deploy static site to GitHub Pages
on:
  push:
    branches: ["main"]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
        with:
          static_site_generator: ""
          enablement: true
      - name: Collect static site files
        run: |
          mkdir -p _site
          rsync -a --exclude '.git' --exclude '.github' --exclude '_site' --exclude '*.py' --exclude '*.md' ./ _site/
          for page in index games business about contact privacy terms copyright data-deletion 404; do
            test -f "_site/$page.html" || { echo "missing _site/$page.html"; exit 1; }
          done
          test -f _site/CNAME
      - uses: actions/upload-pages-artifact@v3
        with:
          path: _site
      - id: deployment
        uses: actions/deploy-pages@v4
```

要点：
- `on: push: branches: ["main"]` = **每次提交自动发布**
- `enablement: true` 保证 Pages 被关闭时自动开启
- 发布前**逐页校验**，缺页即失败不发布
- `exclude '*.md'` 让 SPEC.md / README.md 不进公开产物
- `concurrency.cancel-in-progress: false` 避免中断进行中的部署

### 8.2 DNS

在域名注册商处设置：

| 类型 | 主机 | 值 |
|---|---|---|
| A | `@` | `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153` |
| CNAME | `www` | `<github_user>.github.io` |

**⚠️ 关键坑**：GoDaddy 等注册商的「域名转发」会额外注入停放 A 记录（如 `3.33.130.190`、`15.197.148.33`）。这些记录会让 Let's Encrypt 的 HTTP-01 校验失败，**证书永远签不下来**。

处理顺序：
1. 先关闭「域名转发 / Domain Forwarding」
2. 再把 apex 的 A 记录改成只剩 GitHub 的 4 个 IP
3. 用两个独立解析器确认（Cloudflare DoH + Google DoH），避免只看本地缓存

```bash
curl -s 'https://dns.google/resolve?name=calmnestlife.com&type=A' \
 | python3 -c "import sys,json;print([a['data'] for a in json.load(sys.stdin).get('Answer',[]) if a['type']==1])"
```

### 8.3 绑定域名 + 强制 HTTPS

```bash
T=<github_token>
# 绑定自定义域名
curl -s -X PUT -H "Authorization: Bearer $T" -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  -d '{"cname":"calmnestlife.com"}' \
  https://api.github.com/repos/<user>/<repo>/pages

# 开启强制 HTTPS（必须在证书签发之后，否则报 "The certificate does not exist yet"）
curl -s -X PUT -H "Authorization: Bearer $T" -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  -d '{"https_enforced":true}' \
  https://api.github.com/repos/<user>/<repo>/pages
```

**证书签发是异步的**，DNS 修正后通常 5–30 分钟（最长可达数小时）。轮询直到证书 CN 变成你的域名：

```bash
echo | openssl s_client -connect 185.199.108.153:443 -servername calmnestlife.com 2>/dev/null \
  | openssl x509 -noout -subject -dates
# 期望：subject=CN=calmnestlife.com
```

证书到位后再开 `https_enforced`，并验证 `http://` 已 301 跳到 `https://`。

### 8.4 推送

不要把 token 写进 remote URL（会残留在 `.git/config`）。用 `GIT_ASKPASS`：

```bash
cat > /tmp/ask.sh <<'EOF'
#!/bin/bash
case "$1" in
  *Username*) echo "x-access-token" ;;
  *Password*) echo "$GH_TOKEN" ;;
esac
EOF
chmod 700 /tmp/ask.sh
GH_TOKEN=<token> GIT_ASKPASS=/tmp/ask.sh GIT_TERMINAL_PROMPT=0 git push -u origin main
```

---

## 9. QA 清单

### 9.1 静态检查（脚本）

```bash
# 1) 内部链接与锚点
python3 - <<'PY'
import re, glob, os
files=sorted(glob.glob('*.html'))
ids={f:set(re.findall(r'id="([^"]+)"', open(f,encoding='utf-8').read())) for f in files}
bad=[]
for f in files:
    doc=open(f,encoding='utf-8').read()
    for attr,val in re.findall(r'(href|src)="([^"]+)"', doc):
        if val.startswith(('http','mailto:','tel:','data:')): continue
        path,_,frag=val.partition('#')
        if path:
            p=path.lstrip('/') if path.startswith('/') else path
            if p not in ('./','') and not os.path.exists(p) and not os.path.exists(p+'.html'):
                bad.append((f,'page',val))
        if frag and frag not in ids.get(f,set()): bad.append((f,'anchor',val))
print('issues:', bad if bad else 'none')
PY

# 2) HTML 标签配对
python3 - <<'PY'
import re, glob
for f in sorted(glob.glob('*.html')):
    d=open(f,encoding='utf-8').read()
    for tag in ['section','div','article','main','footer','header','nav','details','table','tbody','thead','tr','td','th','ul','ol','li','p']:
        o=len(re.findall(r'<%s[\s>]'%tag,d)); c=len(re.findall(r'</%s>'%tag,d))
        if o!=c: print(f, tag, o, c)
PY
```

### 9.2 移动端溢出检查

用 iframe harness 把页面压到 390px，再读 `scrollWidth`：

```js
d.documentElement.scrollWidth > d.documentElement.clientWidth + 1   // true 即溢出
```

排除 `.table-wrap` 内部的表格（那是设计上可横向滚动的）。

### 9.3 浏览器验收

- 首屏无闪白（渐显元素初始可见）
- 汉堡菜单可开合、Escape 可关闭
- 导航点击后 URL 为无扩展名
- 法律页目录高亮跟随滚动
- 控制台无 error/warning
- 页面无横向滚动条

### 9.4 上线后

- 所有路由 HTTPS 200
- `http://` → `https://` 301
- `ssl_verify_result=0`
- canonical / sitemap 无 `.html`
- 旧 `.html` 链接仍可访问（不会产生死链）

---

## 10. 文案风格规范

### 10.1 不要刻意强调地域

网站面向全球玩家，**不要**反复声明"我们是美国公司"。像普通美国游戏公司那样自然表达即可。

| 不要写 | 改写成 |
|---|---|
| "a United States publisher of…" | "publishes…" |
| "US Publisher"（页脚徽章） | "Mobile Games" |
| "Publishing since 2026 · United States" | "Publishing since 2026" |
| "for players in the United States and worldwide" | "for players everywhere" |
| "a compliant, US-ready launch" | "a compliant launch" |
| "US Pacific Time" | "Pacific Time" |
| 市场卡片标题 "United States" | "Home market" |

**但法律必需的引用必须保留**：注册地址、注册州、准据法、美国仲裁条款与消费者法权利、DMCA 法条、货币金额（`US $50`）、国际传输条款、"向州总检察长投诉"的权利。判断标准：**这些是法律事实还是营销话术**——法律事实保留，营销话术删除。

### 10.2 语气

- 第二人称 `you`，主动语态
- 短句，每句一个意思
- 不吹嘘、不用"革命性""颠覆"这类词
- 不承诺具体收益
- 诚实说明广告与内购，且明确玩家可以拒绝

### 10.3 合规话术（可复用）

- 广告：**"Rewarded ads are always optional and clearly labelled. Interstitials appear only at natural break points, never mid-round."**
- 内购：**"No gameplay advantage is locked behind a paywall in our free-to-play titles."**
- 儿童：**"Our titles are not directed to children under 13."**
- 数据：**"We do not sell personal information, and we do not share it for money."**
- 支持：**"A monitored inbox that answers in English — not a ticket bot that goes nowhere."**

---

## 11. 常见错误清单

| 症状 | 原因 | 处理 |
|---|---|---|
| 移动端整页横向滚动 | 栅格子项未设 `min-width:0`，被宽表格撑开 | `.legal-layout > *{min-width:0}` |
| 移动端右侧被裁切 | `.blob` 负偏移溢出父容器 | 父容器加 `.clip{overflow:hidden}` |
| `/privacy` 本地 404 | `http.server` 不做无扩展名映射 | 用 `serve.py` 本地预览 |
| 证书永远签不下来 | apex 混入注册商停放 A 记录 | 关闭域名转发并删除多余 A 记录 |
| API 报 "certificate does not exist yet" | 证书未签发就开 `https_enforced` | 先轮询证书，再开开关 |
| 推送后 `git push` 反复要密码 | remote URL 内嵌了 token | 改用 `GIT_ASKPASS` |
| 首个元素加载时闪白 | 渐显类在观察前就把首屏元素隐藏了 | 观察前先判断是否已在视口内 |
| 商店审核被拒 | 缺数据删除页 / 隐私政策与 Data safety 不一致 | 对照 §5 逐项核 |
| 站点加载第三方资源 | 用了 CDN 字体 | 字体自托管 |
| 公开了 EIN / 成员姓名 | 直接照抄附件 | 只取名称、地址、经营范围 |

---

## 12. 本仓库实例速查

| 项 | 值 |
|---|---|
| 线上地址 | https://calmnestlife.com |
| 仓库 | https://github.com/jollyjakedev/calmnestlife |
| 页面 | `/` `/games` `/business` `/about` `/contact` `/privacy` `/terms` `/copyright` `/data-deletion` |
| 提交历史 | 初始上线 → Pages 工作流 → 无扩展名 URL + MiniGames 改名 → 客服时间 → 去地域强调 + 精简游戏页 |
| 本地预览 | `python3 serve.py` → http://localhost:8080/ |
