// The hall and the view are pulled towards a few related colours, so the king and his people stand out.
// Tones: [shadow, middle, light]. hall and view: how strong the pull is, 0 is the original colours.
const TINT = {
  tones: [[98, 76, 124], [196, 164, 178], [255, 240, 208]], // lilac shadows, golden light
  hall: 0.76,
  view: 0.48,
  outline: 0.95,
};

function blendColors(from, to, share) {
  return from.map((value, i) => value * (1 - share) + to[i] * share);
}

function toneFor(lightness) {
  const [shadow, middle, light] = TINT.tones;
  if (lightness < 0.5) return blendColors(shadow, middle, lightness * 2);
  return blendColors(middle, light, lightness * 2 - 1);
}

function tintLayer(layer, share) {
  const image = layer.context.getImageData(0, 0, layer.width, layer.height);
  const pixels = image.data;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] === 0) continue;
    const color = [pixels[i], pixels[i + 1], pixels[i + 2]];
    const lightness = (color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11) / 255;
    const tone = toneFor(lightness);
    const tinted = blendColors(color, tone, share);
    pixels.set(tinted, i);
  }
  layer.context.putImageData(image, 0, 0);
}

// The dark outline would keep the hall as strong as the people, so it gets the shadow tone.
function tintHall(hall) {
  const softOutline = mixColors(OUTLINE, '#624c7c', TINT.outline);
  swapColors(hall, [[OUTLINE, softOutline]]);
  tintLayer(hall, TINT.hall);
}
