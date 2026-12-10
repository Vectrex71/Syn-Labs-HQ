import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background / Soft Bottom Drop Shadow -->
    <filter id="bottomShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#0a2a5e" flood-opacity="0.32" />
    </filter>
    
    <filter id="cardShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#08234d" flood-opacity="0.25" />
    </filter>

    <filter id="pageShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="-4" dy="6" stdDeviation="8" flood-color="#071d40" flood-opacity="0.3" />
    </filter>

    <!-- Gradients -->
    <linearGradient id="handleGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4aa4fc" />
      <stop offset="100%" stop-color="#1e73e6" />
    </linearGradient>

    <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3495fa" />
      <stop offset="100%" stop-color="#1867de" />
    </linearGradient>

    <linearGradient id="spineGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2d8ff8" />
      <stop offset="70%" stop-color="#3ea0fc" />
      <stop offset="100%" stop-color="#1a6ee2" />
    </linearGradient>

    <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3da0fc" />
      <stop offset="50%" stop-color="#2685f6" />
      <stop offset="100%" stop-color="#1360d8" />
    </linearGradient>

    <linearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#eef3f9" />
    </linearGradient>

    <linearGradient id="camGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6ba0c6" />
      <stop offset="100%" stop-color="#41779f" />
    </linearGradient>

    <linearGradient id="penGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fed668" />
      <stop offset="100%" stop-color="#f8a72b" />
    </linearGradient>

    <linearGradient id="monGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#71cebe" />
      <stop offset="100%" stop-color="#3fa699" />
    </linearGradient>
  </defs>

  <!-- Outer Canvas Base & Handle Shadow -->
  <g filter="url(#bottomShadow)">
    
    <!-- TOP HANDLE -->
    <!-- Handle Outer -->
    <path d="M 196 98 C 196 46, 316 46, 316 98 Z" fill="none" />
    <path d="M 194 100 C 194 40, 318 40, 318 100 L 292 100 C 292 62, 220 62, 220 100 Z" 
          fill="url(#handleGrad)" 
          stroke="#104ca8" 
          stroke-width="7" 
          stroke-linejoin="round" />
    <!-- Handle inner glow line -->
    <path d="M 206 96 C 208 52, 304 52, 306 96" 
          fill="none" 
          stroke="#7ec2fd" 
          stroke-width="3" 
          stroke-linecap="round" />

    <!-- MAIN BRIEFCASE / BINDER REAR BODY -->
    <rect x="52" y="88" width="408" height="392" rx="46" ry="46"
          fill="url(#bodyGrad)" 
          stroke="#104ea8" 
          stroke-width="8" />

    <!-- INNER PAGES (Revealed on Right Side) -->
    <!-- Page 3 (Underneath edge) -->
    <path d="M 240 188 L 442 188 C 452 188, 456 200, 456 215 L 456 448 C 456 462, 446 468, 432 468 L 240 468 Z" 
          fill="#c8d6e5" />
    
    <!-- Page 2 (Middle sheet) -->
    <path d="M 235 186 L 436 186 C 446 186, 451 196, 451 210 L 451 444 C 451 458, 442 464, 428 464 L 235 464 Z" 
          fill="#dce5ef" />

    <!-- Page 1 (Top Front Paper Sheet) -->
    <g filter="url(#cardShadow)">
      <path d="M 226 182 L 424 182 C 438 182, 446 190, 446 206 L 446 438 C 446 452, 438 460, 422 460 L 226 460 Z" 
            fill="url(#paperGrad)" 
            stroke="#b8cbdf" 
            stroke-width="4" />
      
      <!-- Content on Paper -->
      <!-- Title: "MY WORK" -->
      <text x="264" y="222" 
            font-family="system-ui, -apple-system, sans-serif" 
            font-weight="800" 
            font-size="19" 
            fill="#324b67" 
            letter-spacing="0.5">MY WORK</text>

      <!-- 3 Small Icon Cards -->
      <!-- 1. Blue Camera Icon -->
      <g transform="translate(264, 238)">
        <rect width="40" height="40" rx="9" fill="url(#camGrad)" />
        <!-- Camera glyph -->
        <circle cx="20" cy="21" r="7" fill="none" stroke="#ffffff" stroke-width="2.5" />
        <circle cx="20" cy="21" r="3.5" fill="#ffffff" />
        <rect x="13" y="11" width="6" height="3" rx="1.5" fill="#ffffff" />
      </g>

      <!-- 2. Orange Pencil Icon -->
      <g transform="translate(314, 238)">
        <rect width="40" height="40" rx="9" fill="url(#penGrad)" />
        <!-- Pencil glyph rotated 45 deg -->
        <g transform="translate(20,20) rotate(-45) translate(-10,-10)">
          <rect x="6" y="2" width="8" height="14" rx="2" fill="#ffffff" />
          <polygon points="6,16 14,16 10,21" fill="#ffffff" />
          <rect x="6" y="2" width="8" height="4" fill="#f472b6" />
        </g>
      </g>

      <!-- 3. Teal Monitor Icon -->
      <g transform="translate(364, 238)">
        <rect width="40" height="40" rx="9" fill="url(#monGrad)" />
        <!-- Monitor glyph -->
        <rect x="9" y="10" width="22" height="15" rx="2.5" fill="#ffffff" />
        <rect x="11" y="12" width="18" height="11" rx="1.5" fill="#2d5268" />
        <line x1="20" y1="25" x2="20" y2="29" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
        <line x1="16" y1="29" x2="24" y2="29" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="14" cy="15" r="1" fill="#f87171" />
        <circle cx="17" cy="15" r="1" fill="#facc15" />
      </g>

      <!-- Lower Section: Analytics Chart Widget -->
      <g transform="translate(264, 296)">
        <!-- Chart Box -->
        <rect width="50" height="64" rx="9" fill="#e8f0f8" stroke="#cbdbeb" stroke-width="2" />
        <!-- Upward line graph with arrow -->
        <polyline points="10,48 20,38 30,44 40,24" 
                  fill="none" 
                  stroke="#1d74e0" 
                  stroke-width="3.5" 
                  stroke-linecap="round" 
                  stroke-linejoin="round" />
        <polygon points="40,18 43,26 35,24" fill="#1d74e0" />
      </g>

      <!-- Text Lines next to Chart -->
      <g transform="translate(324, 305)">
        <rect x="0" y="0" width="84" height="5" rx="2.5" fill="#90a7be" />
        <rect x="0" y="12" width="76" height="4.5" rx="2.25" fill="#b0c4d8" />
        <rect x="0" y="24" width="82" height="4.5" rx="2.25" fill="#b0c4d8" />
        <rect x="0" y="36" width="60" height="4.5" rx="2.25" fill="#b0c4d8" />
        <rect x="0" y="48" width="72" height="4" rx="2" fill="#cbd7e5" />
      </g>
    </g>

    <!-- FRONT COVER FLAP WITH CURVED CUTOUT -->
    <g filter="url(#pageShadow)">
      <!-- Main front cover with swooping opening curve -->
      <path d="M 52 134 
               C 52 108, 74 88, 100 88 
               L 218 88 
               C 236 88, 248 94, 252 104 
               C 256 124, 280 200, 396 218
               C 434 224, 456 244, 458 280
               C 458 290, 450 304, 442 308
               C 340 300, 258 260, 248 184
               C 246 172, 236 166, 222 166
               L 100 166
               C 74 166, 52 188, 52 214
               Z" 
            fill="none" />
      
      <!-- Actual Open Front Cover Geometry matching the artwork -->
      <!-- Left solid column and top folded flap -->
      <path d="M 98 88 
               L 220 88 
               C 230 88, 238 92, 246 102 
               C 254 114, 274 204, 394 222
               C 440 228, 460 258, 460 290
               L 460 434
               C 460 460, 438 480, 412 480
               L 98 480
               C 72 480, 52 460, 52 434
               L 52 134
               C 52 108, 72 88, 98 88 Z"
            fill="none" />

      <!-- Flap Overlay: The distinctive semi-open folio flap -->
      <!-- Left side full cover that covers the left half -->
      <path d="M 98 88 
               L 216 88 
               C 236 88, 252 104, 252 124 
               L 252 444 
               C 252 464, 236 480, 216 480 
               L 98 480 
               C 72 480, 52 460, 52 434 
               L 52 134 
               C 52 108, 72 88, 98 88 Z"
            fill="url(#flapGrad)" 
            stroke="#104ea8" 
            stroke-width="7" />

      <!-- Top swoop flap extending over top of document -->
      <path d="M 216 88 
               C 238 88, 254 94, 272 108 
               C 330 152, 420 178, 460 148 
               C 460 154, 460 224, 442 274
               C 400 210, 310 170, 246 122
               C 234 112, 224 108, 212 108
               Z" 
            fill="none" />

      <!-- Elegant Curved Flap on Left Body -->
      <path d="M 210 88
               C 240 88, 260 100, 270 120
               C 320 200, 430 200, 460 140
               L 460 134
               C 460 108, 438 88, 412 88
               Z"
            fill="none" />

      <!-- Accurate replication of the top curved right flap -->
      <path d="M 210 88 
               L 412 88 
               C 438 88, 460 108, 460 134 
               L 460 176
               C 440 220, 360 230, 280 196
               C 254 186, 238 164, 238 136
               L 238 88 Z"
            fill="url(#flapGrad)"
            stroke="#104ea8"
            stroke-width="7" />

      <!-- BINDER SPINE (Left Column with highlight) -->
      <rect x="76" y="94" width="36" height="380" rx="8"
            fill="url(#spineGrad)" 
            stroke="#114ea6" 
            stroke-width="4" />
      
      <!-- Spine glossy highlight line -->
      <line x1="84" y1="102" x2="84" y2="466" stroke="#90caff" stroke-width="3" stroke-linecap="round" opacity="0.85" />
      <line x1="104" y1="102" x2="104" y2="466" stroke="#0e4392" stroke-width="2.5" stroke-linecap="round" opacity="0.6" />

      <!-- Front Left Cover Highlights & Border Accents -->
      <path d="M 124 96 L 208 96 C 220 96, 230 106, 230 118 L 230 450 C 230 462, 220 472, 208 472 L 124 472" 
            fill="none" 
            stroke="#5eb1fc" 
            stroke-width="3.5" 
            stroke-linecap="round" 
            opacity="0.8" />
    </g>

    <!-- Base Floor Reflection Pill -->
    <ellipse cx="256" cy="486" rx="90" ry="8" fill="#589df6" opacity="0.3" filter="blur(3px)" />

  </g>
</svg>`;

async function run() {
  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write master SVG
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg);
  console.log('Saved public/favicon.svg');

  const svgBuffer = Buffer.from(svg);

  // Generate favicon.png (64x64 standard)
  await sharp(svgBuffer).resize(64, 64).png().toFile(path.join(publicDir, 'favicon.png'));
  console.log('Generated favicon.png');

  // Generate favicon-32x32.png
  await sharp(svgBuffer).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
  console.log('Generated favicon-32x32.png');

  // Generate favicon-16x16.png
  await sharp(svgBuffer).resize(16, 16).png().toFile(path.join(publicDir, 'favicon-16x16.png'));
  console.log('Generated favicon-16x16.png');

  // Generate apple-touch-icon.png (180x180)
  await sharp(svgBuffer).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Generated apple-touch-icon.png');

  // Generate pwa-192x192.png (192x192)
  await sharp(svgBuffer).resize(192, 192).png().toFile(path.join(publicDir, 'pwa-192x192.png'));
  console.log('Generated pwa-192x192.png');

  // Generate pwa-512x512.png (512x512)
  await sharp(svgBuffer).resize(512, 512).png().toFile(path.join(publicDir, 'pwa-512x512.png'));
  console.log('Generated pwa-512x512.png');

  // Generate pwa-maskable-512x512.png with safe padding (80% inside, padded on dark/blue canvas)
  const paddedIcon = await sharp(svgBuffer).resize(410, 410).toBuffer();
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 6, g: 9, b: 17, alpha: 1 }
    }
  })
    .composite([{ input: paddedIcon, gravity: 'center' }])
    .png()
    .toFile(path.join(publicDir, 'pwa-maskable-512x512.png'));
  console.log('Generated pwa-maskable-512x512.png');
}

run().catch(console.error);
