import { posters } from './posters.js';

const projectArchive = [
  {
    slug: "livestream-visual",
    sourceFile: "",
    category: "work",
    discipline: "visual",
    image: "/images/work/livestream-visual/cover.webp",
    gridCover: "/images/work/livestream-visual/cover-keyvisual.webp",
    title: { zh: "直播间视觉设计", en: "Livestream Visual Design" },
    details: {
      zh: { title: "直播间视觉设计", description: "以色调、字体和图形语言区分教育直播贴片的多个视觉方案。" },
      en: { title: "Livestream Visual Design", description: "Educational livestream graphics explored through distinct palettes, lettering and graphic styles." }
    },
    legacy: {}
  },
  {
    slug: "poster-collection",
    coverTiles: posters.slice(0, 4).map(poster => poster.preview),
    sourceFile: "",
    category: "school",
    discipline: "visual",
    image: "/images/visual/posters/where-we-meet.webp",
    title: { zh: "海报设计合集", en: "Poster Collection" },
    details: {
      zh: { title: "海报设计合集", description: "文字、色彩与图像，在一张纸上相遇。" },
      en: { title: "Poster Collection", description: "Type, colour and images meet on a single sheet." }
    },
    legacy: {}
  },
  {
    slug: "water-court",
    hidden: true,
    sourceFile: "",
    category: "school",
    discipline: "others",
    image: "/images/study/water-court/day-cover.webp",
    title: { zh: "水院球场 · 氛围艺术舞台篮球场", en: "Water Court Basketball" },
    tags: [
      { key: "spatial", zh: "空间设计", en: "Spatial design" },
      { key: "in-progress", zh: "进行中", en: "Work in progress" }
    ],
    details: {
      zh: { description: "从氛围艺术舞台篮球场到水院：一个轻对抗、重娱乐的半场设计。" },
      en: { description: "A sculptural half court for informal play, reimagined in a water garden." }
    },
    legacy: {}
  },
  {
    slug: "yuanbai",
    tags: [
      { key: "ui", zh: "UI 设计", en: "UI Design" },
      { key: "ai", zh: "AI 设计", en: "AI Design" },
      { key: "game", zh: "游戏设计", en: "Game Design" }
    ],
    sourceFile: "",
    category: "school",
    discipline: "ui",
    image: "/images/study/yuanbai-photo.webp",
    title: { zh: "感知元白 · 游戏与对话 Agent", en: "Sensing Yuanbai · Game & Conversational Agent" },
    details: {
      zh: {
        title: "感知元白 — 在探索与对话中重新认识建筑",
        description: "围绕北京师范大学珠海校区未来设计学院元白楼的团队感知地图项目。通过探索游戏与建筑人格对话 Agent，把建筑的空间体验、感知与校园记忆转化为可参与的网页交互。",
        hero: "/images/study/yuanbai-photo.webp",
        images: [], iframes: [], pdfs: [],
        demo: { type: "yuanbai", productUrl: "https://apps-demo.muyang23333.top/yuanbai/" }
      },
      en: {
        title: "Sensing Yuanbai — Discovering Architecture through Play and Conversation",
        description: "A collaborative perception-map project around Yuanbai Building at the School of Future Design, Beijing Normal University at Zhuhai. An exploration game and a conversational building persona turn spatial perception and campus memories into participatory web experiences.",
        hero: "/images/study/yuanbai-photo.webp",
        images: [], iframes: [], pdfs: [],
        demo: { type: "yuanbai", productUrl: "https://apps-demo.muyang23333.top/yuanbai/" }
      }
    },
    legacy: {}
  },
  {
    "slug": "guandan-poker",
    "sourceFile": "惯蛋扑克.html",
    "category": "school",
    "discipline": "visual",
    "image": "/images/work/guandan-story/cover-studio-v2.webp",
    "title": {
      "en": "Special product design for Chinese hot poke game",
      "zh": "惯蛋专用产品设计"
    },
    "details": {
      "en": {
        "title": "Special product design for Guandan",
        "description": "A series of related product designs targeting the popular Guandan craze within the system, from a visual perspective, using a service design approach to address pain points in the game rules and processes.",
        "hero": "/images/work/guandan-story/cover-studio-v2.webp",
        "images": [],
        "demo": { "type": "guandan-table" },
        "iframes": [
          "https://embed.figma.com/design/vAxS5vrwBhfRnQiT7VIE3M/%E5%8C%97%E5%B8%88%E5%A4%A7%EF%BC%88%E8%80%83%E7%A0%94%E4%BD%9C%E5%93%81%E9%9B%86%EF%BC%89?node-id=19-9&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "惯蛋专用产品设计",
        "description": "针对体制内流行的掼蛋热，从视觉层面，运用服务设计视角，进行的一系列切中游戏规则已经流程痛点的相关产品设计",
        "hero": "/images/work/guandan-story/cover-studio-v2.webp",
        "images": [],
        "demo": { "type": "guandan-table" },
        "iframes": [
          "https://embed.figma.com/design/vAxS5vrwBhfRnQiT7VIE3M/%E5%8C%97%E5%B8%88%E5%A4%A7%EF%BC%88%E8%80%83%E7%A0%94%E4%BD%9C%E5%93%81%E9%9B%86%EF%BC%89?node-id=19-9&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E6%83%AF%E8%9B%8B%E6%89%91%E5%85%8B.html",
      "zh": "/chin-page/%E6%83%AF%E8%9B%8B%E6%89%91%E5%85%8B.html"
    }
  },
  {
    "slug": "shaker",
    "sourceFile": "shaker.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/shaker/story/cover-soft-v3.webp",
    "title": {
      "en": "SHAKER—Intelligent Product Design",
      "zh": "《SHAKER》—智能产品设计"
    },
    "details": {
      "en": {
        "title": "SHAKER Interactive Luminaire Fixtures",
        "description": "Reduce the sense of social barrier between people and bring them closer together. Visualising the atmosphere of a conversation can also create a one-on-one social space where the atmosphere of two people talking can be known to the outside world, while the light can be used as a psychological cue to influence the content and mood of the communicator's conversation to a certain extent.",
        "hero": "/images/study/shaker/story/cover-soft-v3.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1648-22&embed-host=share",
          "//player.bilibili.com/player.html?isOutside=true&aid=116164973892090&bvid=BV1i3PFzSEFN&cid=36424384856&p=1"
        ],
        "pdfs": [
          "/pdf/shaker.pdf"
        ],
        "codeBlocks": [
          {
            "title": "Prototype Arduino code",
            "language": "arduino",
            "src": "/code/shaker-arduino.ino"
          }
        ],
        "sectionLabels": [
          "project pdf download",
          "原型Arduino代码展示",
          "原型 Arduino 代码展示"
        ]
      },
      "zh": {
        "title": "SHAKER交互灯具装置",
        "description": "减少人与人的社交障碍感，拉近心理距离。将谈话氛围可视化，同时可以营造单对单的社交空间，两个人谈话的氛围可以为外界所知，同时灯光也可以作为心理暗示，对交流者的交谈内容和情绪进行一定程度影响。",
        "hero": "/images/study/shaker/story/cover-soft-v3.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1648-22&embed-host=share",
          "//player.bilibili.com/player.html?isOutside=true&aid=116164973892090&bvid=BV1i3PFzSEFN&cid=36424384856&p=1"
        ],
        "pdfs": [
          "/pdf/shaker.pdf"
        ],
        "codeBlocks": [
          {
            "title": "原型 Arduino 代码展示",
            "language": "arduino",
            "src": "/code/shaker-arduino.ino"
          }
        ],
        "sectionLabels": [
          "项目pdf下载",
          "原型Arduino代码展示",
          "原型 Arduino 代码展示"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/shaker.html",
      "zh": "/chin-page/shaker.html"
    }
  },
  {
    "slug": "drivers-handle",
    "sourceFile": "驾驶游戏手柄.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/1.webp",
    "title": {
      "en": "Driver's Handle-Product Design",
      "zh": "驾驶手柄—产品设计"
    },
    "details": {
      "en": {
        "title": "Future Driving Behaviour Gamification Peripherals",
        "description": "A home driving-game controller concept combining a fixed HUD console and a detachable handheld controller. The project explores form, storage and multi-channel feedback through sketches, simulations and product renders.",
        "hero": "/images/study/驾驶产品/产品结合场景延申.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1667-554&embed-host=share"
        ],
        "pdfs": [
          "/pdf/驾驶.pdf"
        ],
        "sectionLabels": [
          "project pdf download"
        ]
      },
      "zh": {
        "title": "未来驾驶行为游戏化外设",
        "description": "面向家庭娱乐场景的驾驶游戏外设概念，将固定 HUD 交互台与可拆卸手柄组合，通过草图、模拟与产品渲染，探索驾驶操作、日常收纳、家居融合和多通道反馈之间的关系。",
        "hero": "/images/study/驾驶产品/产品结合场景延申.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1667-554&embed-host=share"
        ],
        "pdfs": [
          "/pdf/驾驶.pdf"
        ],
        "sectionLabels": [
          "项目pdf下载"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E9%A9%BE%E9%A9%B6%E6%B8%B8%E6%88%8F%E6%89%8B%E6%9F%84.html",
      "zh": "/chin-page/%E9%A9%BE%E9%A9%B6%E6%B8%B8%E6%88%8F%E6%89%8B%E6%9F%84.html"
    }
  },
  {
    "slug": "music-side-table",
    "sourceFile": "边几.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/2.webp",
    "title": {
      "en": "Music side table-Furniture product design",
      "zh": "《乐几》—家具产品设计"
    },
    "details": {
      "en": {
        "title": "乐·几",
        "description": "The shape of the rigorous mathematical curves and the beauty of the form, in the Scandinavian minimalist decoration is very harmonious, drawing on the curve of the body of the Walkman, to extract the curves of the sense of rhythm, and the music and the traditional home of the organic integration of the",
        "hero": "/images/study/边几/1.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1667-827&embed-host=share"
        ],
        "pdfs": [
          "/pdf/边几.pdf"
        ],
        "sectionLabels": [
          "Project pdf download"
        ]
      },
      "zh": {
        "title": "乐·几",
        "description": "造型上采用严谨的数学曲线和形态美，在北欧简约风装修里十分融洽，借鉴随身听机身曲线，提取曲线律动感，并对音乐和传统家居进行了有机的融合",
        "hero": "/images/study/边几/1.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1667-827&embed-host=share"
        ],
        "pdfs": [
          "/pdf/边几.pdf"
        ],
        "sectionLabels": [
          "项目pdf下载"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E8%BE%B9%E5%87%A0.html",
      "zh": "/chin-page/%E8%BE%B9%E5%87%A0.html"
    }
  },
  {
    "slug": "flow",
    "sourceFile": "流.html",
    "category": "school",
    "discipline": "ui",
    "image": "/images/study/3.webp",
    "title": {
      "en": "FLOW—music composition app",
      "zh": "《流》—音乐创作app"
    },
    "details": {
      "en": {
        "title": "Co-Creative Software Design——flow流",
        "description": "Software logic derived from code hosting sitesGitHubIt relies on the process of individual creation of source project and multi-person creation of branch renewal to provide a new model concept for cloud music art creation. Dedicated to reducing the professional threshold of music production, reducing the technical monopoly of the music market, and increasing the general public's participation and appreciation of music.",
        "hero": "/images/study/flow/Group 217.png",
        "images": [],
        "iframes": [
          "https://apps-demo.muyang23333.top/flow/?embed=portfolio",
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1397-12&embed-host=share",
          "https://www.youtube.com/embed/3Z3pq_Rg00E?si=-CWsmOmNlEIHRwa4"
        ],
        "pdfs": [
          "/pdf/flow.pdf"
        ],
        "sectionLabels": [
          "project pdf download",
          "Prototype live feature demo"
        ]
      },
      "zh": {
        "title": "共创软件设计——flow流",
        "description": "软件逻辑源于代码托管网站GitHub，依托个体开创源工程，多人创立分支续流的流程，为云音乐艺术创作提供新的模式概念。致力于降低音乐制作专业门槛，减少音乐市场技术垄断，增加普罗大众对音乐的参与度和鉴赏性",
        "hero": "/images/study/flow/Group 217.png",
        "images": [],
        "iframes": [
          "https://apps-demo.muyang23333.top/flow/?embed=portfolio",
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1397-12&embed-host=share",
          "https://www.youtube.com/embed/3Z3pq_Rg00E?si=-CWsmOmNlEIHRwa4"
        ],
        "pdfs": [
          "/pdf/flow.pdf"
        ],
        "sectionLabels": [
          "项目pdf下载",
          "原型实机功能演示（需vpn）"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E6%B5%81.html",
      "zh": "/chin-page/%E6%B5%81.html"
    }
  },
  {
    "slug": "yuanbai-ai",
    "sourceFile": "元白长者AI.html",
    "category": "school",
    "discipline": "ui",
    "image": "/images/study/yuanbai-ai-cover.png",
    "title": {
      "en": "Yuanbai Elder—Voice Architecture AI",
      "zh": "元白长者—语音建筑 AI"
    },
    "details": {
      "en": {
        "title": "Yuanbai Elder—A Building That Responds",
        "description": "An AI personality prototype for Yuanbai Building. Hold to speak, then cloud speech recognition, DeepSeek dialogue and a custom CosyVoice voice turn the building into a conversational character. Speech rhythm drives the internal light, angular brick masses and pauses, while the waiting state dissolves into a rotating white particle cloud.",
        "hero": "/images/study/yuanbai-ai-cover.png",
        "images": [],
        "iframes": [
          "https://apps-demo.muyang23333.top/yuanbai/?embed=portfolio"
        ],
        "pdfs": [],
        "sectionLabels": [
          "Interactive voice prototype"
        ]
      },
      "zh": {
        "title": "元白长者—一座会回应你的楼",
        "description": "一个面向元白楼的建筑人格 AI 原型。长按说话后，云端语音识别、DeepSeek 对话与专属 CosyVoice 音色共同生成回答；语调、重音和停顿会驱动楼体内部灯光与红砖体块，等待阶段则溶解为缓慢旋转的白色粒子云。",
        "hero": "/images/study/yuanbai-ai-cover.png",
        "images": [],
        "iframes": [
          "https://apps-demo.muyang23333.top/yuanbai/?embed=portfolio"
        ],
        "pdfs": [],
        "sectionLabels": [
          "语音交互原型"
        ]
      }
    }
  },
  {
    "slug": "sundial-clock",
    "sourceFile": "日晷钟.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/rigui.webp",
    "title": {
      "en": "Sundial Clock- Intelligent Product Design",
      "zh": "日晷钟 —智能产品设计"
    },
    "details": {
      "en": {
        "title": "sundial clock",
        "description": "Extracting the semantics and principles of ancient sundial shapes and giving modern clocks and watches a sense of life.",
        "hero": "/images/study/日晷/压缩版.gif",
        "images": [
          "/images/study/日晷/sundial-relief-capped-v2.png",
          "/images/approved-renders-20261022/space08.png"
        ],
        "imageReferences": {
          "/images/approved-renders-20261022/space08.png": {
            "source": "/images/study/日晷/日晷渲染带环境.37.webp",
            "note": "AI-assisted environment study. Refer to the original artwork for exact dial lettering.",
            "label": "View original artwork"
          }
        },
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "日晷钟",
        "description": "提取古代日晷造型语义和原理，赋予现代钟表以生活意趣",
        "hero": "/images/study/日晷/压缩版.gif",
        "images": [
          "/images/study/日晷/sundial-relief-capped-v2.png",
          "/images/approved-renders-20261022/space08.png"
        ],
        "imageReferences": {
          "/images/approved-renders-20261022/space08.png": {
            "source": "/images/study/日晷/日晷渲染带环境.37.webp",
            "note": "AI 辅助环境效果展示，字盘文字与细节以原始设计为准。",
            "label": "查看原始设计"
          }
        },
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E6%97%A5%E6%99%B7%E9%92%9F.html",
      "zh": "/chin-page/%E6%97%A5%E6%99%B7%E9%92%9F.html"
    }
  },
  {
    "slug": "sense-of-time",
    "sourceFile": "时感.html",
    "category": "school",
    "discipline": "others",
    "image": "/images/study/10.png",
    "title": {
      "en": "Sense of Time - Scenario Design",
      "zh": "《时感》—情景设计"
    },
    "details": {
      "en": {
        "title": "time feeling new media interaction",
        "description": "Time perception is something we all experience, whether it is just a subjective concept or not is a matter of opinion. By constructing an experiential space with different interactive atmospheres in the internal nomal and depressed zones to activate different lengths of subjective durations, it triggers the experience user's thinking about subjective time perception.",
        "hero": "/images/study/时感/1.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1660-25&embed-host=share",
          "https://player.vimeo.com/video/753490419?badge=0&autopause=0&player_id=0&app_id=58479"
        ],
        "pdfs": [
          "/pdf/时感.pdf"
        ],
        "sectionLabels": [
          "project pdf download",
          "Showcase video"
        ]
      },
      "zh": {
        "title": "time feeling 新媒体交互",
        "description": "时间感知我们每个人都有所体会，时间是否只是一个主观概念见仁见智，通过构建一个体验空间，内部的nomal和depressed区域的不同交互氛围来激活不同长度的主观持续时间，引发体验者对主观时间感知的思考。",
        "hero": "/images/study/时感/1.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1660-25&embed-host=share",
          "https://player.vimeo.com/video/753490419?badge=0&autopause=0&player_id=0&app_id=58479"
        ],
        "pdfs": [
          "/pdf/时感.pdf"
        ],
        "sectionLabels": [
          "项目pdf下载",
          "展示视频（需vpn）"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E6%97%B6%E6%84%9F.html",
      "zh": "/chin-page/%E6%97%B6%E6%84%9F.html"
    }
  },
  {
    "slug": "musica-leisure",
    "sourceFile": "乐憩空间.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/leisure-story/renders-v2/exterior.webp",
    "title": {
      "en": "Musica Leisure-Environmental Facilities",
      "zh": "《乐憩》—环境设施"
    },
    "details": {
      "en": {
        "title": "乐·憩",
        "description": "Street Music Facility, a spatial installation that hosts music events within the campus and realises the interaction between the internal and external atmosphere, with the transparency of the external glass and the light level organically adjusting and transforming in response to the heat of the crowd and the music atmosphere.",
        "hero": "/images/study/leisure-story/renders-v2/exterior.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1780-1341&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "乐·憩",
        "description": "街头音乐设施，在校院内承接音乐活动，实现内外氛围互动的空间装置，外部玻璃透明度和光阶随人群热度和音乐氛围进行有机的调整转变。",
        "hero": "/images/study/leisure-story/renders-v2/exterior.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1780-1341&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E4%B9%90%E6%86%A9%E7%A9%BA%E9%97%B4.html",
      "zh": "/chin-page/%E4%B9%90%E6%86%A9%E7%A9%BA%E9%97%B4.html"
    }
  },
  {
    "slug": "ambient-lighting",
    "sourceFile": "小清新灯具.html",
    "category": "school",
    "discipline": "product",
    "image": "/images/study/5.webp",
    "title": {
      "en": "Ambient Lighting - Emotional Product Design",
      "zh": "氛围灯—情感产品设计"
    },
    "details": {
      "en": {
        "title": "chill lamps",
        "description": "Combining several anime images, the hand-pulled lamp is animated to give people a warm feeling, with smooth and sleek curves, catering for female consumers, and the light effect adopts dispersion to improve emotional interactivity. Simple Design Exercise",
        "hero": "/images/approved-renders-20261022/product06.png",
        "images": [
          "/images/study/小清新灯具/2.png",
          "/images/study/小清新灯具/3.png",
          "/images/approved-renders-20261022/product08.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "sketch",
          "rendering"
        ]
      },
      "zh": {
        "title": "小清新灯具",
        "description": "结合多个动漫形象，将手拉灯动漫化，给人以温馨的感受，用流畅顺滑的曲线，迎合女性消费者，灯效采用色散提高情感交互性。简单的设计小练习",
        "hero": "/images/approved-renders-20261022/product06.png",
        "images": [
          "/images/study/小清新灯具/2.png",
          "/images/study/小清新灯具/3.png",
          "/images/approved-renders-20261022/product08.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "草图sketch",
          "渲染效果"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E5%B0%8F%E6%B8%85%E6%96%B0%E7%81%AF%E5%85%B7.html",
      "zh": "/chin-page/%E5%B0%8F%E6%B8%85%E6%96%B0%E7%81%AF%E5%85%B7.html"
    }
  },
  {
    "slug": "beauty-information-visualisation",
    "sourceFile": "信息可视化.html",
    "category": "school",
    "discipline": "others",
    "image": "/images/study/6.webp",
    "title": {
      "en": "Information visualisation on the beauty industry",
      "zh": "关于美容行业的信息可视化"
    },
    "details": {
      "en": {
        "title": "Beauty industry - information visualisation",
        "description": "Information source from the Internet, the use of r language writing, adobe illustrate post-production to beautify the production of",
        "hero": "/images/study/信息可视化/1.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "codeBlocks": [
          {
            "title": "Corresponding environment source code",
            "language": "r",
            "src": "/code/beauty-information-visualisation.R"
          }
        ],
        "sectionLabels": [
          "Corresponding environment source code"
        ]
      },
      "zh": {
        "title": "美容行业——信息可视化",
        "description": "信息源来源于网络，运用r语言编写，adobe illustrate后期美化制作而成",
        "hero": "/images/study/信息可视化/1.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "codeBlocks": [
          {
            "title": "对应环境源码",
            "language": "r",
            "src": "/code/beauty-information-visualisation.R"
          }
        ],
        "sectionLabels": [
          "对应环境源码"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E4%BF%A1%E6%81%AF%E5%8F%AF%E8%A7%86%E5%8C%96.html",
      "zh": "/chin-page/%E4%BF%A1%E6%81%AF%E5%8F%AF%E8%A7%86%E5%8C%96.html"
    }
  },
  {
    "slug": "flower-stand",
    "sourceFile": "花架子.html",
    "category": "school",
    "discipline": "others",
    "image": "/images/study/7.webp",
    "title": {
      "en": "花架子——parametric design",
      "zh": "《花架子》——参数化设计"
    },
    "details": {
      "en": {
        "title": "Flower Stand — Parametric Design & the Sun Motif",
        "description": "Inspired by Suzhou garden windows, begonia outlines and intersecting lines meet a parametric sun motif. Wooden and 3D-printed stand prototypes explore the form, now envisioned as an ornamental object for the home.",
        "hero": "/images/study/flower-story/home-oak-v2.webp",
        "images": [
          "/images/study/花架子/2.png",
          "/images/study/花架子/4.png",
          "/images/study/花架子/3.png"
        ],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1777-934&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": [
          "sketch",
          "GH Parameterised paths",
          "rendering"
        ]
      },
      "zh": {
        "title": "花架子——参数化与拟日纹",
        "description": "从苏州园林花窗中提取海棠轮廓、交错直线与中心对称关系，将拟日纹与 Grasshopper 参数化方法结合。通过木质模型与 3D 打印验证支架造型，进一步探索它作为家居摆件的陈设表达。",
        "hero": "/images/study/flower-story/home-oak-v2.webp",
        "images": [
          "/images/study/花架子/2.png",
          "/images/study/花架子/4.png",
          "/images/study/花架子/3.png"
        ],
        "iframes": [
          "https://embed.figma.com/design/LjTsDNKfAmwMH1LyGM8IDW/look-for-job?node-id=1777-934&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": [
          "草图sketch",
          "GH参数化路径",
          "渲染效果"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E8%8A%B1%E6%9E%B6%E5%AD%90.html",
      "zh": "/chin-page/%E8%8A%B1%E6%9E%B6%E5%AD%90.html"
    }
  },
  {
    "slug": "ruyi",
    "sourceFile": "如一.html",
    "category": "school",
    "discipline": "others",
    "image": "/images/study/9.webp",
    "title": {
      "en": "如一——Modelling Semantic Design",
      "zh": "《如一》——造型语义设计"
    },
    "details": {
      "en": {
        "title": "如一———Exploring Product Semantics",
        "description": "Under the premise of paying attention to the proportional relationship between man and machine, the traditional Chinese calligraphy strokes, and the characteristics of static and dynamic, vertical and horizontal, strong and agile, are integrated into the grip semantics of the handles, and through the foaming handcraft processing to produce the grass mould.",
        "hero": "/images/study/如一/1.png",
        "images": [
          "/images/study/如一/2.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "如一———产品语义探索",
        "description": "在注意人机比例关系的前提下，把中国传统书法笔画，和以静寓动，纵横有象，遒劲灵逸的特点融入把手的抓握语义中，并通过发泡手作加工制作草模。",
        "hero": "/images/study/如一/1.png",
        "images": [
          "/images/study/如一/2.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E5%A6%82%E4%B8%80.html",
      "zh": "/chin-page/%E5%A6%82%E4%B8%80.html"
    }
  },
  {
    "slug": "parametric-attempt",
    "sourceFile": "参数化小试.html",
    "category": "school",
    "discipline": "others",
    "image": "/images/study/8.webp",
    "title": {
      "en": "Parametric design attempt",
      "zh": "参数化设计尝试"
    },
    "details": {
      "en": {
        "title": "parameterisation——层峦",
        "description": "",
        "hero": "/images/study/参数化/1.webp",
        "images": [
          "/images/study/参数化/2.webp"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "参数化——层峦",
        "description": "",
        "hero": "/images/study/参数化/1.webp",
        "images": [
          "/images/study/参数化/2.webp"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E5%8F%82%E6%95%B0%E5%8C%96%E5%B0%8F%E8%AF%95.html",
      "zh": "/chin-page/%E5%8F%82%E6%95%B0%E5%8C%96%E5%B0%8F%E8%AF%95.html"
    }
  },
  {
    "slug": "web-upgrade",
    "sourceFile": "页面优化.html",
    "category": "work",
    "discipline": "ui",
    "image": "/images/work/page-optimization-cover.png",
    "title": {
      "en": "页面优化",
      "zh": "页面优化"
    },
    "details": {
      "en": {
        "title": "Temporary optimisation of the interface of the company's hardware products",
        "description": "Upgrade the ui without changing the page layout and internal logic of the system, and increase the resolution of the interactive page, provided that the front-end kernel is not changed.",
        "hero": "/images/work/page-optimization-cover.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/72nWkl42XoSs7HZVlOHJyM/%E5%B7%A5%E4%BD%9C%E7%94%A8?node-id=369-900&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "公司硬件产品界面临时优化",
        "description": "页面布局与系统内部逻辑不改动的情况下升级ui，提高交互页面分辨率，前提是前端内核不发生改动",
        "hero": "/images/work/page-optimization-cover.png",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/72nWkl42XoSs7HZVlOHJyM/%E5%B7%A5%E4%BD%9C%E7%94%A8?node-id=369-900&embed-host=share"
        ],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E9%A1%B5%E9%9D%A2%E4%BC%98%E5%8C%96.html",
      "zh": "/chin-page/%E9%A1%B5%E9%9D%A2%E4%BC%98%E5%8C%96.html"
    }
  },
  {
    "slug": "road-machine",
    "sourceFile": "道路机.html",
    "category": "work",
    "discipline": "product",
    "image": "/images/work/道路机.webp",
    "title": {
      "en": "Improved design of road machines",
      "zh": "道路机改良设计"
    },
    "details": {
      "en": {
        "title": "Road card transceiver",
        "description": "The original design was optimised, firstly by improving the brand image, continuing the decorative features of the product extracted from traditional utensils, and also solving the problem of a strong sense of fragmentation in the sending and receiving interface.",
        "hero": "/images/work/道路机/道路机1.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/72nWkl42XoSs7HZVlOHJyM/%E5%B7%A5%E4%BD%9C%E7%94%A8?node-id=369-9&embed-host=share"
        ],
        "pdfs": [
          "/pdf/工作.pdf"
        ],
        "sectionLabels": [
          "project pdf download"
        ]
      },
      "zh": {
        "title": "道路收发卡机",
        "description": "对原有设计进行优化尝试，首先对品牌形象进行针对性改良，延续产品从传统器皿提取出的装饰特征，此外还解决了收发界面割裂感强的问题。",
        "hero": "/images/work/道路机/道路机1.webp",
        "images": [],
        "iframes": [
          "https://embed.figma.com/design/72nWkl42XoSs7HZVlOHJyM/%E5%B7%A5%E4%BD%9C%E7%94%A8?node-id=369-9&embed-host=share"
        ],
        "pdfs": [
          "/pdf/工作.pdf"
        ],
        "sectionLabels": [
          "项目pdf下载"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E9%81%93%E8%B7%AF%E6%9C%BA.html",
      "zh": "/chin-page/%E9%81%93%E8%B7%AF%E6%9C%BA.html"
    }
  },
  {
    "slug": "pencil-sharpener",
    "sourceFile": "削笔刀.html",
    "category": "work",
    "discipline": "product",
    "image": "/images/work/2.webp",
    "title": {
      "en": "pencil sharpener (blade)",
      "zh": "削笔刀"
    },
    "details": {
      "en": {
        "title": "pencil sharpener (blade)",
        "description": "Small Object Exercise",
        "hero": "/images/approved-renders-20261022/product09.png",
        "images": [
          "/images/approved-renders-20261022/product10.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "rendering"
        ]
      },
      "zh": {
        "title": "削笔刀",
        "description": "小物件练习",
        "hero": "/images/approved-renders-20261022/product09.png",
        "images": [
          "/images/approved-renders-20261022/product10.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "渲染效果"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E5%89%8A%E7%AC%94%E5%88%80.html",
      "zh": "/chin-page/%E5%89%8A%E7%AC%94%E5%88%80.html"
    }
  },
  {
    "slug": "cup-holder",
    "sourceFile": "杯托.html",
    "category": "work",
    "discipline": "product",
    "image": "/images/work/3.webp",
    "title": {
      "en": "Cup Holder",
      "zh": "杯托"
    },
    "details": {
      "en": {
        "title": "Marine Cup Holder",
        "description": "The design was created based on the need for a fixed holder for cups on a bumpy boat, as suggested by Party A.",
        "hero": "/images/work/杯托/1.webp",
        "images": [
          "/images/work/杯托/4.webp",
          "/images/work/杯托/2.webp",
          "/images/work/杯托/3.webp",
          "/images/work/杯托/5.webp"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "Option 1",
          "Final programme"
        ]
      },
      "zh": {
        "title": "船用杯托",
        "description": "根据需求，甲方提出，在颠簸的船上，杯子有固定的托架需求，以此进行设计创作",
        "hero": "/images/work/杯托/1.webp",
        "images": [
          "/images/work/杯托/4.webp",
          "/images/work/杯托/2.webp",
          "/images/work/杯托/3.webp",
          "/images/work/杯托/5.webp"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": [
          "方案1",
          "最终方案"
        ]
      }
    },
    "legacy": {
      "en": "/eng-page/%E6%9D%AF%E6%89%98.html",
      "zh": "/chin-page/%E6%9D%AF%E6%89%98.html"
    }
  },
  {
    "slug": "logo-upgrade",
    "sourceFile": "logo升级.html",
    "category": "work",
    "discipline": "visual",
    "image": "/images/work/4.webp",
    "title": {
      "en": "logo upgrade",
      "zh": "logo升级"
    },
    "details": {
      "en": {
        "title": "Cooperative enterprises logo remix",
        "description": "The original visual identity is shown on the upper left, and two series of proposals were made, namely the figurative extension and the complete abstraction, and the red proposal circled on the lower right was finally endorsed and passed. The figurative scheme still follows the concrete image of the ship, while the abstract scheme is designed from the letter \"Y\" and the Chinese character \"洋\".",
        "hero": "/images/work/洋艺logo升级/1.svg",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "合作企业logo remix",
        "description": "左上为原视觉标识，出了两个系列方案，分别为具象延申和完全抽象化，最终右下圈红方案获得认可通过。具象化方案仍沿用船具体的意象，抽象化方案分别从字母“Y”和汉字“洋”出发进行了设计。",
        "hero": "/images/work/洋艺logo升级/1.svg",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/logo%E5%8D%87%E7%BA%A7.html",
      "zh": "/chin-page/logo%E5%8D%87%E7%BA%A7.html"
    }
  },
  {
    "slug": "takeaway-logo",
    "sourceFile": "外卖logo.html",
    "category": "work",
    "discipline": "visual",
    "image": "/images/work/5.webp",
    "title": {
      "en": "On-campus and off-campus selling platforms icon",
      "zh": "校园内外卖平台icon"
    },
    "details": {
      "en": {
        "title": "啥都友———Campus Takeaway Service Platform",
        "description": "",
        "hero": "/images/work/外卖/1.svg",
        "images": [
          "/images/work/外卖/4.png",
          "/images/work/外卖/5.png",
          "/images/work/外卖/3.png",
          "/images/work/外卖/2.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      },
      "zh": {
        "title": "啥都友———校园外卖服务平台",
        "description": "",
        "hero": "/images/work/外卖/1.svg",
        "images": [
          "/images/work/外卖/4.png",
          "/images/work/外卖/5.png",
          "/images/work/外卖/3.png",
          "/images/work/外卖/2.png"
        ],
        "iframes": [],
        "pdfs": [],
        "sectionLabels": []
      }
    },
    "legacy": {
      "en": "/eng-page/%E5%A4%96%E5%8D%96logo.html",
      "zh": "/chin-page/%E5%A4%96%E5%8D%96logo.html"
    }
  },
  {
    "slug": "focus-filter",
    "sourceFile": "",
    "category": "vibe-coding",
    "discipline": "vibe-coding",
    "image": "/apps/focus-filter/cover-photo.webp",
    gridCover: "/images/work/grid-icons/focus.svg",
    "title": {
      "zh": "聚焦效果 · 离线照片滤镜",
      "en": "Focus · Offline Photo Filter"
    },
    "details": {
      "zh": {
        "description": "从两张书画街样片中选一张，或打开自己的照片。点选焦点，用三个滑块调整清晰范围、边缘虚焦和边缘去色。对比原图后，可按原尺寸导出 PNG。",
        "demo": { "type": "focus-filter", "productUrl": "/apps/focus-filter/index.html" }
      },
      "en": {
        "description": "Choose one of two Shuhua Street photos or open your own. Click to set a focal point, then adjust the focus area, edge blur and edge desaturation with three sliders. Compare with the original and export a full-resolution PNG.",
        "demo": { "type": "focus-filter", "productUrl": "/apps/focus-filter/index.html" }
      }
    },
    "legacy": {}
  },
  {
    "slug": "task-map-prototype",
    "sourceFile": "task-map-prototype-understanding.md",
    "category": "vibe-coding",
    "discipline": "vibe-coding",
    "image": "/images/work/task-map-prototype-cover.png",
    gridCover: "/images/work/grid-icons/gantt.svg",
    "title": {
      "en": "AI Task Gantt Studio",
      "zh": "AI 任务甘特图工作台"
    },
    "details": {
      "en": {
        "title": "AI Task Gantt Studio",
        "description": "A structure-first planning workbench: start from one root goal, decompose tasks in a mind map, refine schedules in a Gantt view, then export the result as a readable PDF or interactive HTML.",
        "hero": "/images/work/task-map-prototype-cover.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": {
          "type": "task-map",
          "productUrl": "http://muyang-tool.noteach.com.cn/task-map/"
        },
        "sectionLabels": [
          "one root goal",
          "structure to timeline",
          "export and delivery"
        ]
      },
      "zh": {
        "title": "AI 任务甘特图工作台",
        "description": "一个结构优先的任务规划工作台：从单一总目标出发，先在思维导图里拆解任务关系，再进入甘特图精排时间，最后导出为可阅读 PDF 或可交互 HTML。",
        "hero": "/images/work/task-map-prototype-cover.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": {
          "type": "task-map",
          "productUrl": "https://www.cmuyang23333.top/task-map/"
        },
        "sectionLabels": [
          "一个总目标",
          "先结构后时间",
          "导出与交付"
        ]
      }
    },
    "legacy": {}
  },
  {
    "slug": "ai-mcp-workflow",
    "sourceFile": "AI 工作流.pdf",
    "category": "vibe-coding",
    "discipline": "vibe-coding",
    "image": "/images/work/ai-mcp-workflow-cover-square.png",
    "title": {
      "en": "AI MCP Workflow - Reference-to-layer Prototype",
      "zh": "AI 直播间视觉工作台"
    },
    "details": {
      "en": {
        "title": "AI Live Sticker Studio - Reference-to-layer Prototype",
        "description": "A vibe coding prototype that turns a manual reference-image workflow into an API-ready web flow: extract text layers, generate top/side/bottom sticker backgrounds, draw blend paths, recolor text, and export layered assets for Figma or Photoshop.",
        "hero": "/images/work/ai-mcp-workflow-cover-square.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": {
          "type": "ai-workflow",
          "productUrl": "https://www.cmuyang23333.top/live-sticker/"
        },
        "sectionLabels": [
          "interactive demo",
          "blend path",
          "api plan"
        ]
      },
      "zh": {
        "title": "AI 直播间视觉工作台",
        "description": "一个 vibe coding 交互原型，把参考图、文字图层、上贴/侧贴/下贴背景、手绘路径融合、透明图层导出整理成可接入真实 API 的网页流程。",
        "hero": "/images/work/ai-mcp-workflow-cover-square.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": {
          "type": "ai-workflow",
          "productUrl": "http://muyang-tool.noteach.com.cn/live-sticker/"
        },
        "sectionLabels": [
          "交互 demo",
          "路径融合",
          "API 接入"
        ]
      }
    },
    "legacy": {}
  },
  {
    "slug": "cloud-form",
    "sourceFile": "Cloud Form point cloud renderer",
    "category": "vibe-coding",
    "discipline": "vibe-coding",
    "image": "/images/work/cloud-form-cover.png",
    "title": {
      "en": "Cloud Form — Interactive Point Cloud Renderer",
      "zh": "Cloud Form — 交互式点云形体渲染器"
    },
    "details": {
      "en": {
        "title": "Cloud Form — Interactive Point Cloud Renderer",
        "description": "A local-first industrial-form study. Import an OBJ, FBX, Rhino 3DM or 3DS file and explore a layered particle interpretation of its surfaces, edges and nodes.",
        "hero": "/images/work/cloud-form-cover.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": { "type": "cloud-form" },
        "sectionLabels": ["point cloud", "industrial form", "local processing"]
      },
      "zh": {
        "title": "Cloud Form — 交互式点云形体渲染器",
        "description": "一个本地优先的工业形体研究工具：导入 OBJ、FBX、Rhino 3DM 或 3DS，观察由面、边与节点构成的分层颗粒形体。",
        "hero": "/images/work/cloud-form-cover.png",
        "images": [],
        "iframes": [],
        "pdfs": [],
        "demo": { "type": "cloud-form" },
        "sectionLabels": ["点云", "工业形体", "本地处理"]
      }
    },
    "legacy": {}
  },
  {
    "slug": "touchdesigner-mix",
    "sourceFile": "",
    "category": "school",
    "discipline": "unpublished",
    "closed": true,
    "image": "/images/study/11.webp",
    "title": {
      "en": "TouchDesigner mix (unpublished)",
      "zh": "touchdesigner杂糅（待整理）"
    },
    "details": {
      "en": {},
      "zh": {}
    },
    "legacy": {}
  },
  {
    "slug": "ashtray-bin",
    "sourceFile": "",
    "category": "work",
    "discipline": "unpublished",
    "closed": true,
    "image": "/images/work/1.png",
    "title": {
      "en": "Ashtrays (unpublished)",
      "zh": "烟灰桶（非公开）"
    },
    "details": {
      "en": {},
      "zh": {}
    },
    "legacy": {}
  },
  {
    "slug": "auditorium-chair-bid",
    "sourceFile": "",
    "category": "work",
    "discipline": "unpublished",
    "closed": true,
    "image": "/images/work/0.png",
    "title": {
      "en": "Bid for auditorium chairs (unpublished)",
      "zh": "竞标礼堂椅（非公开）"
    },
    "details": {
      "en": {},
      "zh": {}
    },
    "legacy": {}
  },
  {
    "slug": "college-rap-poster",
    "sourceFile": "",
    "category": "work",
    "discipline": "unpublished",
    "closed": true,
    "image": "/images/work/6.png",
    "title": {
      "en": "Poster for College Rap Contest (unpublished)",
      "zh": "大学生说唱大赛海报（非公开）"
    },
    "details": {
      "en": {},
      "zh": {}
    },
    "legacy": {}
  }
];

export const projects = projectArchive.filter(project => !project.hidden);

export function projectsByCategory(category) {
  return projects.filter((project) => project.category === category);
}

export function findProject(slug) {
  return projects.find((project) => project.slug === slug);
}
