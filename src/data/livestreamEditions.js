// Original studies from the NOBOOK livestream page in test_function (1769:53).
// All public images are flattened, reviewed exports. Private sources are not served.
const base = "/images/work/livestream-visual/editions/";
const full = (family,id,zh,en,desc,copy,palette) =>
  ({family,id,kind:"layout",width:1080,height:1920,title:{zh,en},caption:{zh:desc,en:copy},palette,image:base+id+".webp"});
const title = (family,id,height,zh,en,desc,copy,palette) =>
  ({family,id,kind:"headline",width:1080,height,title:{zh,en},caption:{zh:desc,en:copy},palette,image:base+id+".webp"});

export const livestreamEditions = [
  full("graphic","ink-ribbon","套色波纹","Offset ribbons","黑色波带沿边缘起伏，青、品红和黄从轮廓旁错开。","Black bands ripple at the edges, offset by cyan, magenta and yellow.",["#121214","#04b6e5","#ff0084","#fff201"]),
  full("nature","forest-paper","林间拼贴","Forest collage","深浅不一的林景被切成长方块，在标题和底栏之间呼应。","Rectangular fragments of forest echo across the header and footer.",["#213e31","#74805d","#d8d1a8"]),
  full("light","cobalt-script","钴蓝光束","Cobalt light","冷白色的手写字从深蓝底上浮出，细光线把画面向外延伸。","White brush lettering floats on cobalt, with fine streaks leading out of frame.",["#0315a9","#1649ed","#e3eeff"]),
  full("graphic","ribbon-candy","流体软糖","Candy twists","柔软的彩带围住圆厚字形，粉、黄、薄荷绿在画面两端相接。","Soft twists curl around rounded lettering, linking pink, yellow and mint across the frame.",["#ff9eaa","#ffe140","#a4edc3","#9953ae"]),
  full("light","sand-contour","暖砂等高线","Sand contours","层叠的沙色曲线围出上下边界；标题收细，融入家居场景。","Layered sand contours frame the room, paired with a restrained, fine-weight headline.",["#784022","#bd7746","#eaca9a"]),
  full("graphic","pink-pop","玫红切面","Magenta facets","几块斜切的大色面把视线推向主标题，边角用点阵收尾。","Diagonal fields direct the eye to the headline, with halftone dots at the corners.",["#fb005f","#f9cb23","#2ae9b1"]),
  full("nature","paint-current","笔触浪涌","Paint current","短促的彩色笔触从两侧翻卷，白字压在绿色笔触上。","Short multicoloured strokes sweep in from both sides beneath white lettering.",["#187956","#85bb64","#acdace","#ef805b"]),
  full("graphic","grid-signal","黑白标尺","Registration grid","细线和红色定位标记组成四角边框，标题只挑两个字上红。","Fine rules and red registration marks frame the corners; red accents punctuate the title.",["#161616","#ed2331","#f0eeea"]),
  title("nature","amber-bamboo",425,"琥珀竹影","Amber bamboo","竹叶剪影和纸纹衬出褐色宋体字。","Bamboo silhouettes and paper grain surround the dark serif title.",["#d9740a","#f6bc51","#54311f"]),
  title("graphic","prism-pixels",458,"像素光谱","Pixel spectrum","方块从紫蓝过渡到橙黄，描边字保留了下方的亮色。","Blocks of violet and orange shine through the outlined lettering.",["#6333a0","#f2434a","#ffb823"]),
  title("nature","green-rhythm",490,"青绿圆阵","Green rhythm","长短不一的圆点与竖线，围住居中的绿色笔刷字。","Dot-and-stem shapes of varied lengths encircle a green brush title.",["#126533","#5e9b48","#e8eccb"]),
  title("nature","spring-blossom",425,"粉枝花影","Blossom canopy","花枝从两侧伸入，淡粉渐层留出标题的空白。","Flowering branches reach inward, leaving space in the pale pink wash.",["#ed88a6","#eec3c8","#56735c"])
];
