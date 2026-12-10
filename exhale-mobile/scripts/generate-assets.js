// Generates icon.png and splash-icon.png for the Exhale mobile app.
// Run from the repo root: node exhale-mobile/scripts/generate-assets.js

const sharp = require("../../node_modules/sharp");
const path = require("path");
const fs = require("fs");

const ROOT = path.join(__dirname, "..");
const ASSETS = path.join(ROOT, "assets");
const SRC_IMAGE = path.join(__dirname, "../../assets/Desert glamping at sunset.png");

async function run() {
  fs.mkdirSync(ASSETS, { recursive: true });

  // ── 1. APP ICON (1024×1024) ──────────────────────────────────────────────
  // The source image is 1536×1024. Centre-crop to 1024×1024 so the fire pit
  // stays prominent, then add a very subtle warm vignette overlay.
  const iconSize = 1024;

  // SVG overlay: soft outer vignette + faint EXHALE lettering at the bottom
  const iconOverlaySVG = `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}">
  <defs>
    <radialGradient id="v" cx="50%" cy="50%" r="70%">
      <stop offset="0%"   stop-color="transparent"/>
      <stop offset="100%" stop-color="rgba(30,18,8,0.38)"/>
    </radialGradient>
  </defs>
  <rect width="${iconSize}" height="${iconSize}" fill="url(#v)"/>
  <text x="${iconSize / 2}" y="${iconSize - 72}"
    font-family="Georgia,serif" font-size="68" font-weight="300"
    fill="rgba(253,250,246,0.82)" text-anchor="middle" letter-spacing="22">EXHALE</text>
</svg>`;

  await sharp(SRC_IMAGE)
    .resize(iconSize, iconSize, { fit: "cover", position: "centre" })
    .composite([{ input: Buffer.from(iconOverlaySVG), blend: "over" }])
    .png()
    .toFile(path.join(ASSETS, "icon.png"));

  console.log("✓ icon.png");

  // ── 2. SPLASH SCREEN (full 1284×2778 for iPhone, sand background + wordmark) ─
  // Expo shows this while the JS bundle loads.
  const splashW = 1284;
  const splashH = 2778;

  const splashSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="${splashW}" height="${splashH}">
  <!-- Sand background -->
  <rect width="${splashW}" height="${splashH}" fill="#F5EDE3"/>
  <!-- Subtle warm gradient overlay -->
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EDE0CE" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#F5EDE3" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${splashW}" height="${splashH}" fill="url(#g)"/>
  <!-- EXHALE wordmark, vertically centred slightly above middle -->
  <text x="${splashW / 2}" y="${splashH / 2 - 60}"
    font-family="Georgia,serif" font-size="148" font-weight="300"
    fill="#3D2E22" text-anchor="middle" letter-spacing="32">EXHALE</text>
  <!-- Thin rule -->
  <line x1="${splashW / 2 - 80}" y1="${splashH / 2 + 14}" x2="${splashW / 2 + 80}" y2="${splashH / 2 + 14}"
    stroke="#B49080" stroke-width="1.2"/>
  <!-- Tagline -->
  <text x="${splashW / 2}" y="${splashH / 2 + 72}"
    font-family="Arial,sans-serif" font-size="24" font-weight="300"
    fill="#9B8F84" text-anchor="middle" letter-spacing="10">WOMEN'S DESERT RETREAT</text>
</svg>`;

  await sharp(Buffer.from(splashSVG))
    .png()
    .toFile(path.join(ASSETS, "splash.png"));

  // Also a compact version for the splash-icon field
  const splashIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="300">
  <rect width="800" height="300" fill="#F5EDE3"/>
  <text x="400" y="175"
    font-family="Georgia,serif" font-size="130" font-weight="300"
    fill="#3D2E22" text-anchor="middle" letter-spacing="28">EXHALE</text>
</svg>`;

  await sharp(Buffer.from(splashIconSVG))
    .png()
    .toFile(path.join(ASSETS, "splash-icon.png"));

  console.log("✓ splash.png + splash-icon.png");

  // ── 3. ANDROID ADAPTIVE ICON LAYERS ──────────────────────────────────────
  // background: desert crop at 108dp (432px @ 4×)
  await sharp(SRC_IMAGE)
    .resize(432, 432, { fit: "cover", position: "centre" })
    .png()
    .toFile(path.join(ASSETS, "android-icon-background.png"));

  // foreground: transparent with EXHALE text centred in safe zone
  const fgSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="432" height="432">
  <text x="216" y="236"
    font-family="Georgia,serif" font-size="52" font-weight="300"
    fill="rgba(253,250,246,0.92)" text-anchor="middle" letter-spacing="10">EXHALE</text>
</svg>`;

  await sharp(Buffer.from(fgSVG))
    .png()
    .toFile(path.join(ASSETS, "android-icon-foreground.png"));

  console.log("✓ android-icon-background.png + android-icon-foreground.png");
  console.log("\nAll assets generated.");
}

run().catch((err) => { console.error(err); process.exit(1); });
