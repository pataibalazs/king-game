// The still picture behind the people. It is drawn once; only the people move.
function drawBanner(colorName) {
  const banner = new PixelLayer(15, 30);
  const ramp = PALETTE[colorName];
  const crown = ['g.g.g', 'ggggg', 'ggrgg'];
  banner.outlined((layer) => {
    layer.shape([[4, 3], [11, 3], [11, 27], [4, 27]], ramp, 0.02);
    layer.map(crown, { g: PALETTE.gold[3], r: PALETTE.red[3] }, 5, 11);
  });
  // Swallow tail: cut a notch out of the lower end.
  for (let i = 0; i < 4; i += 1) {
    banner.context.clearRect(7 - Math.floor((3 - i) / 2), 27 - i, 1 + Math.floor((3 - i) / 2) * 2, 1);
  }
  return banner;
}

function hangBanner(layer, banner) {
  const sprite = drawBanner(banner.color);
  const left = banner.x - 7;
  layer.stamp(sprite, left, 14);
  layer.rect(left + 1, 15, 13, 2, OUTLINE);
  layer.rect(left + 2, 15, 11, 1, PALETTE.gold[3]);
}
