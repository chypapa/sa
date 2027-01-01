/* AGENE photo preset. Values are sRGB offsets out of 255 at mid-grey.
   Keep the same correction across responsive sources and repeated shots. */
const shots = {
  // exposure, red, blue, warm-colour reduction
  'hero-genome':         [14,  7,  1, .06],
  'hero-microscope-top': [ 0, 10, -9, .06],
  'hero-pipette':        [ 0, 13, -9, .06],
  'hero-scientist':      [-8,  7, -7, .025],
  'hero-flask':          [-3,  8, -4, .05],
  'support-specialist':  [-3,  8, -5, .02],
  'lab-autosampler':           [ 1,  4, -4, .05],
  'lab-analyzer':        [16,  1,  0, .04],
  'rnimu-building':      [10,  3, -4, .07],
  'svc-robot':           [ 5,  6, -7, .05],
  'svc-equipment':       [ 7, 12,-12, .05],
  'svc-plates':          [ 5, 14,  2, .06],
  'svc-colonies':        [ 3,  3, -3, .04],
  'products-head':       [ 9,  5,  4, .05],
  tray:                  [12,  1,  1, .06],
  // Pack shots already have cool mid-tones. Preserve brand colours.
  pack:                  [ 0,  0,  0, 0],
};

function preset(id, [exposure, red, blue, warm]) {
  const scale = id === 'pack' ? .35 : 1;
  // Lift blue in shadows, taper off in the whites.
  const offsets = [[0,-3,-5,-4,-3,-1,0,1,0],[2,1,0,0,0,0,0,0,0],[9,12,11,8,5,3,1,-1,0]];
  const channels = offsets.map((curve, c) => {
    const values = curve.map((v, i) => {
      const t = i / 8;
      const light = exposure * 4 * t * (1-t);
      const balance = [red, 0, blue][c] * Math.min(1, t*2, (1-t)*5);
      return Math.min(1, Math.max(0, t + (light + balance + v*scale)/255)).toFixed(4);
    });
    return `<feFunc${'RGB'[c]} type="table" tableValues="${values.join(' ')}"/>`;
  });
  const matrix = warm ? `<feColorMatrix values="${1-warm} ${warm} 0 0 0  0 1 0 0 0  ${warm/2} ${warm/2} ${1-warm} 0 0  0 0 0 1 0"/>` : '';
  const tint = id === 'products-head' ? '<feColorMatrix in="base" values=".36 .46 .18 0 -.02  .20 .64 .16 0 0  .15 .46 .39 0 .035  0 0 0 1 0"/>' : '';
  return `<filter id="grade-${id}" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feComponentTransfer>${channels.join('')}</feComponentTransfer>${matrix}${tint ? '<feColorMatrix type="saturate" values="1" result="base"/>' + tint : ''}</filter>`;
}

export function photoGrades(body) {
  const triggers = { pack:'pcard__media', 'lab-analyzer':'id="about"', 'lab-autosampler':'id="process"', 'products-head':'page-head--products' };
  const filters = [], styles = [];
  for (const [id, settings] of Object.entries(shots)) {
    if (!body.includes(triggers[id] || id + '-') && !(id === 'pack' && body.includes('detail__media'))) continue;
    filters.push(preset(id, settings));
    const selector = id === 'pack' ? '.pcard__media img, .detail-page .detail__media img' : `img[src*="/${id}-"]`;
    if (!triggers[id] || id === 'pack') styles.push(`${selector}{--photo-grade:url("#grade-${id}")}`);
  }
  return filters.length ? filters.join('') + `<style>${styles.join('')}</style>` : '';
}
