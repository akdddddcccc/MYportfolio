# Chen Muyang Portfolio - Vue Version

This branch is the Vue architecture version of the portfolio site for
`muyang23333.top`.

It is a static Vue 3 single page app. It can be hosted directly by GitHub Pages,
Tencent Cloud Page One, or any static hosting service.

## Local Preview

No install step is required for the current static version.

```bash
python3 -m http.server 4174
```

Open:

```text
http://127.0.0.1:4174
```

## Demo API Configuration

### Contact page · local AI double

Run `npm run dev:avatar` (Node 22.13+). Contact is a chat-first local
preview. The default port is 5194; to use the review port, run
`npm run dev:avatar -- --port 5197` and open `http://127.0.0.1:5197/#/zh/contact`.

With no chat credentials it answers from portfolio notes, with no external
requests. Only a small, visitor-safe selection from the career material library
is included; the private repository is not required by the server or browser.

Set `AVATAR_DEEPSEEK_API_KEY` for chat and image intent recognition.
The existing `AVATAR_OPENAI_CHAT_API_KEY` now serves official OpenAI images only.
Keep keys in ignored `.env.development.local`, never in the browser.
Image requests reserve a separate allowance and return JPEGs. The frontend
shows an image placeholder and sends the image request in the background, so
new chat turns may finish before the image. Failed image requests are not replayed.

Live chat is limited to 12 requests per local visitor and 100 globally per
Shanghai day, reserved before dispatch. Limits count requests, not money.
The local API accepts loopback requests only. Run
`node --test scripts/avatar/*.test.mjs` for offline verification.

Production: EdgeOne serves `/api/avatar/{status,chat,image}`. Set
`AVATAR_DEEPSEEK_API_KEY`, `AVATAR_OPENAI_CHAT_API_KEY` (official image key),
`AVATAR_REDIS_REST_URL` and `AVATAR_REDIS_REST_TOKEN` in the production
environment. The last two are for an HTTPS Redis REST endpoint supporting EVAL
(Upstash-compatible). Only enable paid calls when shared quota reservations can
be made; otherwise show the public portfolio guide. No local .env is deployed.

### Existing demo adapters

The livestream sticker demo has two separate server-side image adapters. Set
`STICKER_IMAGE_PROVIDER=ofox` or `STICKER_IMAGE_PROVIDER=openai`, then configure
the matching variables from `.env.example` in the local shell or EdgeOne
environment settings.

- OFOX reads `OFOX_API_KEY`, `OFOX_BASE_URL`, and `OFOX_IMAGE_MODEL`.
- Official OpenAI reads `OPENAI_OFFICIAL_API_KEY`,
  `OPENAI_OFFICIAL_BASE_URL`, and `OPENAI_OFFICIAL_IMAGE_MODEL`.
- Task Map remains independent and reads `DEEPSEEK_TASKMAP_API_KEY` by default.

Never put real keys in `.env.example`, frontend code, Git commits, or browser
storage. EdgeOne injects the configured values into the server-side cloud
function at runtime.

## Main Files

- `src/data/content.js`: homepage text, navigation labels, contact info, filter labels
- `src/data/projects.js`: project cards, project categories, details, images, PDFs, embeds
- `src/views/`: page components
- `src/components/SiteHeader.js`: logo, nav, return button
- `src/styles/main.css`: desktop and mobile layout
- `images/`: image assets
- `pdf/`: project PDF files
- `code/`: project source-code snippets shown on detail pages
- `assets/fonts/`: local fonts

## Change Contact Info

Edit `src/data/content.js`:

```js
contact: {
  image: "/images/概念画像 1.webp",
  items: [
    { label: "WeChat", value: "keyNG_0ne" },
    { label: "ins", value: "justinyang265" },
    { label: "Email", value: "278513492@qq.com" }
  ]
}
```

## Project Categories

Each project in `src/data/projects.js` has a `discipline` field.

Available values:

```js
"visual"   // 视觉设计 / Visual Design
"ui"       // UI 设计 / UI Design
"product"  // 工业产品设计 / Industrial Product
"others"   // 其他 / Others
"unpublished" // 未公开 / Unpublished, blurred and not clickable
"vibe-coding" // vibe coding / web tools
```

Example:

```js
{
  "slug": "flow",
  "sourceFile": "流.html",
  "category": "school",
  "discipline": "ui",
  "image": "/images/study/3.webp",
  ...
}
```

## Edit an Existing Project

In `src/data/projects.js`, find the project by `slug`.

Common fields:

```js
{
  "slug": "flow",
  "discipline": "ui",
  "image": "/images/study/3.webp",
  "title": {
    "en": "FLOW-music composition app",
    "zh": "《流》-音乐创作app"
  },
  "details": {
    "en": {
      "title": "Co-Creative Software Design-flow流",
      "description": "English project description...",
      "hero": "/images/study/flow/Group 217.png",
      "images": [],
      "iframes": [
        "https://embed.figma.com/design/...?...node-id=1667-835&embed-host=share"
      ],
      "pdfs": [
        "/pdf/flow.pdf"
      ],
      "codeBlocks": [
        {
          "title": "Prototype Arduino code",
          "language": "arduino",
          "src": "/code/example.ino"
        }
      ]
    },
    "zh": {
      "title": "共创软件设计-flow流",
      "description": "中文项目描述...",
      "hero": "/images/study/flow/Group 217.png",
      "images": [],
      "iframes": [
        "https://embed.figma.com/design/...?...node-id=1667-835&embed-host=share"
      ],
      "pdfs": [
        "/pdf/flow.pdf"
      ],
      "codeBlocks": [
        {
          "title": "原型 Arduino 代码展示",
          "language": "arduino",
          "src": "/code/example.ino"
        }
      ]
    }
  }
}
```

Notes:

- `image` is the card image in the project grid.
- `details.en.hero` and `details.zh.hero` are the main detail-page images.
- `details.*.images` are extra output images shown below the intro.
- `details.*.iframes` can include Figma, Bilibili, YouTube, Vimeo, etc.
- `details.*.codeBlocks` shows source-code panels. Put the code file in `code/`.
- YouTube and Vimeo embeds automatically show `需 VPN 观看`.
- Figma embeds should use `https://embed.figma.com/design/...` URLs with the correct `node-id`.

## Add a New Project

1. Add images to `images/`.
2. Add PDFs to `pdf/` if needed.
3. Add a new object to the `projects` array in `src/data/projects.js`.

Template:

```js
{
  "slug": "new-project-slug",
  "sourceFile": "",
  "category": "portfolio",
  "discipline": "visual",
  "image": "/images/path/to/card-image.webp",
  "title": {
    "en": "English card title",
    "zh": "中文卡片标题"
  },
  "details": {
    "en": {
      "title": "English detail title",
      "description": "English project description.",
      "hero": "/images/path/to/hero-image.webp",
      "images": [
        "/images/path/to/output-1.webp",
        "/images/path/to/output-2.webp"
      ],
      "iframes": [
        "https://embed.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID&embed-host=share"
      ],
      "pdfs": [
        "/pdf/project.pdf"
      ],
      "codeBlocks": [
        {
          "title": "Code block title",
          "language": "javascript",
          "src": "/code/project-code.js"
        }
      ],
      "sectionLabels": []
    },
    "zh": {
      "title": "中文详情标题",
      "description": "中文项目描述。",
      "hero": "/images/path/to/hero-image.webp",
      "images": [
        "/images/path/to/output-1.webp",
        "/images/path/to/output-2.webp"
      ],
      "iframes": [
        "https://embed.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID&embed-host=share"
      ],
      "pdfs": [
        "/pdf/project.pdf"
      ],
      "codeBlocks": [
        {
          "title": "代码栏标题",
          "language": "javascript",
          "src": "/code/project-code.js"
        }
      ],
      "sectionLabels": []
    }
  },
  "legacy": {}
}
```

4. Save the file and refresh the local preview.
5. Click the category filter to confirm the new project appears in the correct group.
6. Open the project detail page and check all images, PDFs, and embeds.

## Get a Correct Figma Embed URL

1. Open the target Figma project.
2. Select the exact frame/page you want the portfolio to show.
3. Copy the share/embed link.
4. Confirm the URL contains a project-specific `node-id`, for example:

```text
node-id=1667-835
```

5. Paste the URL into `details.en.iframes` and `details.zh.iframes`.

## Deployment

For Tencent Cloud EdgeOne Pages / Page One, this branch includes `edgeone.json`
with these build settings:

```text
Install command: npm install
Build command: npm run build
Output directory: ./dist
Node version: 22.17.1
```

For direct static hosting, upload the branch contents as-is.

Important root files and folders:

```text
index.html
src/
vendor/
images/
assets/
pdf/
favicon.svg
CNAME
```

The current `CNAME` is:

```text
muyang23333.top
```
