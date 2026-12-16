import sharp from 'sharp';
import fs from 'fs';

const mark = (size = 1024, opts = {}) => {
  const { bg = true, scale = 1 } = opts;
  const s = 1024;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3d3479"/>
      <stop offset="60%" stop-color="#241f52"/>
      <stop offset="100%" stop-color="#171338"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="#e9c483" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#e9c483" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${bg ? `<rect width="${s}" height="${s}" fill="url(#bg)"/><rect width="${s}" height="${s}" fill="url(#glow)"/>` : ''}
  <g transform="translate(${s / 2} ${s / 2}) scale(${scale}) translate(${-s / 2} ${-s / 2})">
    <circle cx="512" cy="508" r="252" fill="#fbf6ec" opacity="0.10"/>
    <circle cx="512" cy="508" r="246" fill="none" stroke="#e9c483" stroke-width="9" opacity="0.5"/>
    <circle cx="512" cy="508" r="216" fill="none" stroke="#e9c483" stroke-width="4" opacity="0.25"/>
    <g stroke="#f3d49a" stroke-width="52" stroke-linecap="round">
      <line x1="512" y1="318" x2="512" y2="712"/>
      <line x1="398" y1="440" x2="626" y2="440"/>
    </g>
    <circle cx="512" cy="440" r="16" fill="#fbf6ec" opacity="0.9"/>
    <g fill="#e9c483" opacity="0.85">
      <circle cx="300" cy="300" r="9"/><circle cx="724" cy="286" r="6"/><circle cx="762" cy="386" r="4.5"/>
      <circle cx="268" cy="404" r="5.5"/>
    </g>
  </g>
</svg>`;
};

const splash = (bg = '#FBF6EC', dark = false) => `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732">
  <rect width="2732" height="2732" fill="${bg}"/>
  <circle cx="1366" cy="1260" r="430" fill="${dark ? '#3d3479' : '#241f52'}"/>
  <circle cx="1366" cy="1260" r="380" fill="none" stroke="#e9c483" stroke-width="10" opacity="0.55"/>
  <g stroke="#f3d49a" stroke-width="70" stroke-linecap="round">
    <line x1="1366" y1="1010" x2="1366" y2="1520"/>
    <line x1="1218" y1="1150" x2="1514" y2="1150"/>
  </g>
  <text x="1366" y="1830" text-anchor="middle" font-family="Georgia, 'DejaVu Serif', serif" font-size="150" fill="${dark ? '#f6efe2' : '#241f52'}" letter-spacing="6">Nuru</text>
  <text x="1366" y="1920" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="46" letter-spacing="16" fill="${dark ? '#c9bfe0' : '#8a7f9a'}">CATHOLIC CATECHISM</text>
</svg>`;

fs.mkdirSync('assets', { recursive: true });
await sharp(Buffer.from(mark())).png().toFile('assets/icon-only.png');
await sharp(Buffer.from(mark(1024, { bg: false, scale: 0.72 }))).png().toFile('assets/icon-foreground.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#241f52' } }).png().toFile('assets/icon-background.png');
await sharp(Buffer.from(splash('#FBF6EC'))).png().toFile('assets/splash.png');
await sharp(Buffer.from(splash('#141129', true))).png().toFile('assets/splash-dark.png');
console.log('assets written');
