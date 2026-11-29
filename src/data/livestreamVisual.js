const root = "/images/work/livestream-visual/";

const headline = (id, zh, en, asset, titleWidth, titleHeight) => ({
  id, title: { zh, en }, titleImage: root + asset + ".webp", titleWidth, titleHeight
});

export const livestreamVisual = [
  headline("warm-watercolor", "暖色水彩", "Warm watercolor", "title-watercolor", 1080, 500),
  headline("color-motion", "高饱和运动感", "High-energy color", "title-motion", 1080, 490),
  headline("rainbow-gradient", "虹彩渐变", "Iridescent gradient", "title-spectrum", 1034, 450),
  headline("lime-glow", "荧光绿 · 光感", "Lime glow", "title-lime", 1080, 405)
];
