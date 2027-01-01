# 众桐数智 · 企业官网

> 立足大湾区，服务全中国 —— GPU 算力租赁 · 大模型 Token 销售，一站式 AI 算力服务（设备投入由投资方与租赁方渠道覆盖，作为交付保障）
>
> 主体：深圳众桐溯元数智科技有限公司（品牌简称：**众桐数智**）

[![Desktop Preview](docs/screenshots/desktop-hero.jpg)](docs/screenshots/desktop-full.jpg)

## 项目简介

为众桐数智打造的高端、专业、科技感企业官网。静态单页站点，**零框架、零构建、零外部运行时依赖**，可直接双击 `site/index.html` 本地查看，或一键部署到 GitHub Pages / 任意静态托管。

### 页面结构

| 区块 | 内容 |
| --- | --- |
| 首屏 Hero | 主标题「立足大湾区，服务全中国」，配套宣传语「算力随取随用，智能即刻生长」、品牌定位、双行动引导、核心业务玻璃卡片，右侧为「算力中心」主视觉展示台（HUD 角标 · 扫描光带 · 玻璃信息卡 · 旋转轨道），背景为虚化机房图 + 粒子网络 + 环形图 |
| 关键词走马灯 | 算力租赁 / Token / AI 服务器 / 推理集群等业务关键词 |
| 01 业务矩阵 | 算力租赁、Token 销售两大核心业务 + 设备→算力→Token→智能价值链（设备为资源与交付保障层，不作为独立业务） |
| 02 核心优势 | 六张 Bento 卡片：全链条闭环（**动态价值链图**：算力为核心，设备 / Token / 应用三星环绕）、灵活计费、湾区协同、合规经营、成本可控、全周期交付 |
| 03 应用场景 | 六大场景卡片 + **30 秒选型器**（训练 / Token / 硬件三类需求 → 推荐组合 → 联动表单） |
| 04 合作流程 | 需求诊断 → 方案与报价 → 签约与交付 → 运营与护航 |
| 05 关于我们 | 公司简介、公开工商信息（不含成立时间与注册资本）、深圳总部与佛山办事处地址 |
| 06 合作入口 | 四类合作方向卡片 + 深圳总部 / 佛山办事处联系人电话（读自 `config.js`）+ 商务邮箱 + 双地址 + 表单生成结构化「合作需求单」（支持复制 / 一键邮件发送至 bobbywang@icosiera.com） |
| 页脚 | 品牌、业务导航、深圳总部与佛山办事处地址、版权 |

### 视觉方案

- **配色取自 Logo**：叶绿（`#4ca539` / `#8adc6e`）+ 暖金（`#ecb95f` / `#f3d08a`），背景为深林墨绿多段渐变（`#06140e` → `#0d2619` → `#0a2016`），叠加绿色光晕与少量金色氛围光；与品牌绿金图形标保持同一色系。
- **宣传文字均为纯色**：首页主标题、章节标题、数字序号、徽标、按钮文字等不使用文字渐变；首屏主标题首行高亮为叶绿、次行高亮为暖金，其余 `.grad` 为纯叶绿（浅色区块为深叶绿）。
- **算力中心主视觉**：首屏右侧以经典数据中心机柜通道实拍为核心，叠加 HUD 角标、实时状态胶囊、扫描光带、旋转轨道环与玻璃信息卡「GPU 算力集群」；桌面端轻微 3D 透视、悬停回正，移动端自动收为单栏并内嵌信息卡。业务矩阵的算力租赁配图为服务器节点（`gpu-cluster.jpg`），关于我们配图为机房机柜（`server-racks.jpg`）。
- **品牌标识**：导航与页脚 Logo 52px、「众桐数智」24px（移动端 42px / 20px），标识更醒目。
- **动态价值链图**：主打优势卡内嵌 SVG 动效——「算力」核心呼吸光晕 + 双弧环旋转，设备 / Token / 应用三节点带脉冲扩散光环与自转小卫星，三条连接线有流光虚线 + 能量包沿链路穿行，外圈刻度环、轨道弧与彗星持续旋转；节点悬停放大，`prefers-reduced-motion` 下自动暂停动画。
- **节奏**：深 → 浅 → 深。「应用场景」采用浅米绿 / 宣纸白区块，其中嵌入深绿色选型卡片作为视觉锚点，兼顾层次与阅读舒适度。
- **字体**：标题使用自托管 `Noto Serif SC`（700 / 900 子集，约 14KB / 档），正文使用系统中文字体栈。
- **参考说明**：气质上参考了 `Huaruipage` 的深绿宝石色调、宋体大标题与留白，但结构、配色值、图形与文案均为独立设计，未照搬。

![动态价值链图](docs/screenshots/value-chain.jpg)

![Desktop Full](docs/screenshots/desktop-full.jpg)

移动端预览：

<img src="docs/screenshots/mobile-hero.jpg" width="300" alt="Mobile Hero" /> <img src="docs/screenshots/mobile-full.jpg" width="300" alt="Mobile Full" />

## 在线预览 / 部署

- 仓库地址：<https://github.com/bobbywb/zhongtong-shuzhi-website>
- 本地预览：直接用浏览器打开 `site/index.html`
- 本地静态服务：`cd site && python -m http.server 8080`，访问 <http://localhost:8080>
- GitHub Pages（已开启）：<https://bobbywb.github.io/zhongtong-shuzhi-website/> ，发布来源 `main` 分支 `/site` 目录。

## 目录结构

```
.
├── site/                          # 可直接部署的静态站点
│   ├── index.html
│   └── assets/
│       ├── css/style.css          # 设计系统与全部样式
│       ├── js/config.js           # 联系方式配置（上线前必填）
│       ├── js/main.js             # 交互：选型器、表单、菜单、画布、滚动动效
│       ├── fonts/                 # Noto Serif SC 标题子集字体
│       └── img/                   # Logo 与站内配图
├── docs/
│   ├── 01-群聊记录整理-待补充.md    # 微信群聊结构化整理模板（待聊天记录）
│   ├── 02-官网内容口径与信息来源.md # 逐项文案来源、待确认事项、上线检查清单
│   ├── 03-素材来源与授权.md         # 图片与字体授权
│   └── screenshots/               # 桌面 / 移动端整页预览图
├── .gitignore
└── README.md
```

## 上线前需要完成的事项

1. **联系方式已配置**：`site/assets/js/config.js` 已写入商务邮箱 `bobbywang@icosiera.com`，以及深圳总部（陈柏延 13415385488）与佛山办事处（白国权 13924530334、赵海成 18566596520、王波 13952029736）联系人；**微信号未提供，留空且页面不展示**，后续补充 `contact.wechat` 即可自动出现。
2. **确认业务口径**：见 `docs/02-官网内容口径与信息来源.md` 第 2 节。表单为纯前端方案（生成需求单 → 复制 / 邮件），无后端存储；如需自动入库请接入后端或表单服务。
3. **补充聊天记录（可选但重要）**：目前无法访问微信群，`docs/01-群聊记录整理-待补充.md` 已搭好整理框架（含陈柏延发言专栏），把记录放入 `docs/群聊记录/`（已加入 `.gitignore`）后即可补全并校准官网文案。
4. **Logo 已矢量化**：按原始截图重绘为 `site/assets/img/logo-mark.svg`（导航 / 页脚直接引用，任意尺寸清晰），并超采样导出 `logo-mark@4x.png`（488×328）与 `logo-mark.png`（256×172，favicon）。如设计师提供官方 SVG，同名覆盖即可。
5. **佛山办事处地址已确认**：统一为「广东省佛山市南海区狮山镇力合科技园 11 栋 504 室」，官网 3 处（关于我们 / 合作入口 / 页脚）写法一致。
6. **合规**：中国大陆服务器托管需完成 ICP 备案；如已持有增值电信业务经营许可证，可在页脚补充证书信息。

## 维护指南

### 修改文案

所有文案均在 `site/index.html` 中，按区块注释（`<!-- ================= HERO ================= -->` 等）定位即可。

### 修改主色 / 字体 / 间距

`site/assets/css/style.css` 顶部 `:root` 集中管理颜色变量；浅色区块变量以 `--l-` 开头。

### 更新标题宋体子集（修改标题文字后必做）

标题字体为**按用字裁剪的子集**，只包含当前标题出现的汉字。若改动主标题或任意 `.section-title`，请重新生成（否则新字会回退到系统宋体）：

```bash
python - <<'EOF'
import re, urllib.parse, urllib.request
html = open('site/index.html', encoding='utf-8').read()
texts = re.findall(r'<h1[^>]*>(.*?)</h1>', html, re.S) + re.findall(r'<h2 class="section-title">(.*?)</h2>', html, re.S)
chars = set('，。、·')
for t in texts:
    chars.update(re.sub(r'\s+', '', re.sub(r'<[^>]+>', '', t)))
text = ''.join(sorted(chars))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
for w in (700, 900):
    url = "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@%d&text=%s&display=swap" % (w, urllib.parse.quote(text))
    css = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20).read().decode()
    m = re.search(r'url\((https://[^)]+)\)', css)
    data = urllib.request.urlopen(urllib.request.Request(m.group(1), headers={"User-Agent": UA}), timeout=30).read()
    open('site/assets/fonts/noto-serif-sc-%d.woff2' % w, 'wb').write(data)
    print('updated', w, len(data), 'bytes')
EOF
```

### 交互行为

- 任意带有 `data-prefill="算力租赁 / Token 销售 / 渠道合作"` 的按钮，点击后会自动选中表单的「合作方向」并高亮对应入口卡片；30 秒选型第三项为「长期稳定算力」（长期租赁方案）。
- 选型器数据位于 `site/assets/js/main.js` 的 `MATCHER` 对象。
- 复制需求单优先使用 Clipboard API，失败时自动选中文本并提示 `Ctrl+C`。

## 内容与素材说明

- 页面**不展示成立时间与注册资本**（已按要求移除，并做过整页文本校验）。
- 页面展示**深圳总部**（深圳市宝安区松岗街道潭头社区广深路松岗段 2 号综合楼 B 栋 1411）与**佛山办事处**（深圳众桐溯元数智科技有限公司 佛山办事处 · 广东省佛山市南海区狮山镇力合科技园 11 栋 504 室），共 3 处：关于我们、合作入口、页脚。
- 不使用任何未经验证的客户数量、算力规模、价格、折扣、客户案例或品牌合作背书。
- 公司全称、注册地址、经营范围来自公开工商信息检索（企查猫，2027-01-01），正式场合以营业执照为准。
- 配图来自 Unsplash（Unsplash License，可免费商用），已本地化存储并统一调色；详见 `docs/03-素材来源与授权.md`。
- 标题字体 Noto Serif SC 遵循 SIL Open Font License 1.1。
- 品牌名称、Logo 与业务文案归深圳众桐溯元数智科技有限公司所有；代码结构可复用于本公司其他项目。

## 产品宣传手册（2026）

面向客户的产品宣传手册，**19 页 A4**，版式参照广东中科华瑞 2026 产品手册（`bobbywb/Huaruipage` 的 `docs/` 两份 PDF）的章节结构、页面节奏与图文呈现方式，**仅借鉴格式**，品牌、产品、案例与数据全部来自本站文案。

- **成品**：`output/众桐数智-算力服务产品手册2026.docx`（可编辑）、`output/众桐数智-算力服务产品手册2026.pdf`（Word 导出）
- **页面结构**：封面 → 目录 → 01 认识众桐（关于 · 定位与边界 · 产品体系与矩阵）→ 章节页 01 → P-01 算力租赁 ×2 → P-02 Token 销售 ×2 → 章节页 02 → 六大优势 · 客户价值 · 六大应用场景 → 章节页 03 → 四步协同 · 服务保障与 FAQ · 合作方式与联系方式 → 封底
- **业务口径（2027-01 调整）**：算力租赁为核心主业，Token 销售为轻量交付入口；**「算力设备贸易」不再作为独立业务**——设备投入由投资方与租赁方渠道覆盖，手册中仅以「资源与交付保障」口径出现；原 P-03 两页已删除（21 页 → 19 页）
- **构建**：`output/manual-work/` 下 `src/gen_dark.py`（封面/章节页/封底）、`src/gen_diagrams.py`（示意图）、`src/gen_sides.py`（目录/关于页竖栏合成）→ `build_manual.py`（各页 HTML 片段）→ `assemble.py`（每页独立分节 + `data-page-restart` 固定页码）→ `convert_doc.py` → Word 导出 PDF 校验页数 = 19
- **待补充清单**（交付时随手册一并给客户方确认）：可租卡型/节点配置/集群规模/可用区域、7×24 运维 SLA 与响应时效；可供模型范围与厂商、接入方式、用量可视工具、额度有效期与结转；各环节服务时效、咨询响应、资质与认证、团队规模、客户案例与实测数据
