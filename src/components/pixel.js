import React from 'react';

/*
 * Original pixel-art sprites, drawn for this site (no third-party assets,
 * so there are no licensing concerns). Each sprite is a grid of characters;
 * every character maps to a colour in PALETTE, "." is transparent.
 */
const PALETTE = {
  K: '#4a1f38', // outline
  W: '#ffffff',
  P: '#ff8fc7', // pink
  p: '#ffc7e1', // light pink
  M: '#f266ad', // magenta
  R: '#ef4f6b', // red
  r: '#b8324d',
  Y: '#ffd84d', // yellow
  y: '#e8a93a',
  G: '#6cc56c', // green
  g: '#3f9a4f',
  B: '#a8664a', // brown
  b: '#e7b07a',
  L: '#c4a8f5', // lilac
  l: '#e6dafd',
  C: '#9fdcff', // sky
  c: '#5a9ee8',
  O: '#ff9a4d', // orange
  D: '#5a4a55', // dark grey
  d: '#8a7a85',
};

const SPRITES = {
  heart: [
    '..KK...KK..',
    '.KPPK.KPPK.',
    'KPWPPKPPPPK',
    'KPWPPPPPPPK',
    'KPPPPPPPPMK',
    '.KPPPPPPMK.',
    '..KPPPPMK..',
    '...KPPMK...',
    '....KMK....',
    '.....K.....',
  ],
  star: [
    '.....K.....',
    '....KYK....',
    '....KYK....',
    'KKKKYYYKKKK',
    'KYYYYWYYYYK',
    '.KYYYYYYYK.',
    '..KYYYYYK..',
    '..KYYyYYK..',
    '.KYYK.KYYK.',
    '.KYK...KYK.',
    '.KK.....KK.',
  ],
  strawberry: [
    '...gGGg...',
    '..GGgGGG..',
    '.KRKgGKRK.',
    'KRRWRRRRRK',
    'KRRRRWRRRK',
    'KRWRRRRWRK',
    'KRRRRWRRrK',
    '.KRWRRRRK.',
    '.KRRRRWrK.',
    '..KRRRrK..',
    '...KRrK...',
    '....KK....',
  ],
  cupcake: [
    '.....KK.....',
    '....KRRK....',
    '...KppppK...',
    '..KpPpPppK..',
    '.KpppPpPppK.',
    'KPpPpppPpPpK',
    'KKKKKKKKKKKK',
    '.KbBbBbBbBK.',
    '.KbBbBbBbBK.',
    '..KbBbBbBK..',
    '..KbBbBbBK..',
    '...KKKKKK...',
  ],
  icecream: [
    '...KKKK...',
    '..KppppK..',
    '.KpWpppPK.',
    '.KppppPPK.',
    '.KpppPPPK.',
    'KKKKKKKKKK',
    '.KbybybyK.',
    '..KybybK..',
    '..KbybyK..',
    '...KybK...',
    '...KbyK...',
    '....KK....',
  ],
  bow: [
    '.KK.......KK.',
    'KPPK.....KPPK',
    'KPWPKK.KKPPPK',
    'KPPPPPKPPPPPK',
    'KPPPPKKKPPPMK',
    'KPPK.KPK.KMMK',
    '.KK.KPPMK.KK.',
    '....KK.KK....',
  ],
  sparkle: [
    '....Y....',
    '....Y....',
    '...YWY...',
    'YYYWWWYYY',
    '...YWY...',
    '....Y....',
    '....Y....',
  ],
  cake: [
    '......R.......',
    '......K.......',
    '...KKKKKKKK...',
    '..KWWWWWWWWK..',
    '..KPpPpPpPpK..',
    '..KppppppppK..',
    '.KKKKKKKKKKKK.',
    '.KWWRWWRWWRWK.',
    '.KbbbbbbbbbbK.',
    '.KppppppppppK.',
    '.KbbbbbbbbbbK.',
    'KKKKKKKKKKKKKK',
  ],
  mushroom: [
    '....KKKK....',
    '..KKOOOOKK..',
    '.KOWWOOOOOK.',
    '.KOWWOOWWOK.',
    'KOOOOOOWWOOK',
    'KOWWOOOOOOOK',
    'KKKKKKKKKKKK',
    '...KWWWWK...',
    '...KWKKWK...',
    '...KWWWWK...',
    '...KpWWpK...',
    '....KKKK....',
  ],
  controller: [
    '..KKKKKKKKKK..',
    '.KLLLLLLLLLLK.',
    'KLLKLLLLLLPLLK',
    'KLKKKLLLLPLPLK',
    'KLLKLLLLLLPLLK',
    'KLLLLLLLLLLLLK',
    'KLLLLKKKKLLLLK',
    '.KLLK....KLLK.',
    '..KK......KK..',
  ],
  envelope: [
    'KKKKKKKKKKKK',
    'KWKWWWWWWKWK',
    'KWWKWWWWKWWK',
    'KWWWKWWKWWWK',
    'KWWWWKKWWWWK',
    'KWWWWPPWWWWK',
    'KWWWWWPWWWWK',
    'KWWWWWWWWWWK',
    'KKKKKKKKKKKK',
  ],
  flower: [
    '....KKK....',
    '...KpppK...',
    '.KKKpppKKK.',
    'KpppKYKpppK',
    'KpppYYYpppK',
    'KpppKYKpppK',
    '.KKKpppKKK.',
    '...KpppK...',
    '....KKK....',
    '.....G.....',
    '....GGG....',
  ],
  candy: [
    '.K..KKKKK..K.',
    'KPK.KPWPK.KPK',
    'KPPKPPPPPKPPK',
    'KPK.KPPMK.KPK',
    '.K..KKKKK..K.',
  ],
  ghost: [
    '...KKKKK...',
    '..KWWWWWK..',
    '.KWWWWWWWK.',
    '.KWKWWWKWK.',
    '.KWKWWWKWK.',
    '.KWWWWWWWK.',
    '.KWpWWWpWK.',
    '.KWWWWWWWK.',
    '.KWKWKWKWK.',
    '.KK.K.K.KK.',
  ],
  bomb: [
    '.......Y..',
    '......YK..',
    '.....K....',
    '...KKKK...',
    '..KDDDDK..',
    '.KDWDDDDK.',
    '.KDWDDDDK.',
    '.KDDDDDdK.',
    '.KDDDDDdK.',
    '..KDDddK..',
    '...KKKK...',
  ],
  cocktail: [
    'KKKKKKKKKK',
    'KCCCCCCCCK',
    '.KCWCCCCK.',
    '..KCCCCK..',
    '...KCCK...',
    '....KK....',
    '....KK....',
    '....KK....',
    '..KKKKKK..',
  ],
  bunny: [
    '.KK....KK.',
    'KWpK..KpWK',
    'KWpK..KpWK',
    'KWWKKKKWWK',
    'KWWWWWWWWK',
    'KWKWWWWKWK',
    'KpWWKKWWpK',
    'KWWWWWWWWK',
    '.KKKKKKKK.',
  ],
  palette: [
    '...KKKKK...',
    '.KKWWWWWKK.',
    'KWRWWWWYWWK',
    'KWWWWWWWWWK',
    'KWcWWKKWWWK',
    'KWWWK..KWGK',
    '.KWWWKKWWK.',
    '..KKWWWKK..',
    '....KKK....',
  ],
  book: [
    'KKKKK.KKKKK',
    'KWWWWKWWWWK',
    'KWDDWKWDDWK',
    'KWWWWKWWWWK',
    'KWDDWKWDDWK',
    'KWWWWKWWWWK',
    'KKKKKKKKKKK',
    '.KRK.......',
  ],
};

/**
 * Renders a sprite as crisp SVG. `size` is the height in px; or pass `px`
 * (screen pixels per art pixel) so a row of sprites all share one pixel thickness.
 */
export function Pixel({ name, size = 20, px, className = '', title }) {
  const rows = SPRITES[name];
  if (!rows) return null;
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const rects = [];
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      const fill = PALETTE[ch];
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />);
    })
  );
  return (
    <svg
      className={`pixel ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      height={px ? h * px : size}
      width={px ? w * px : (size * w) / h}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  );
}

export const isSprite = (name) => typeof name === 'string' && name in SPRITES;
export const SPRITE_NAMES = Object.keys(SPRITES);
