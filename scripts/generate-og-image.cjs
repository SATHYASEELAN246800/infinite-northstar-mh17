const sharp = require('sharp');
const fs = require('fs');

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bgGlow1" cx="20%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.30"/>
      <stop offset="60%" stop-color="#8B5CF6" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#08080B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgGlow2" cx="80%" cy="60%" r="60%">
      <stop offset="0%" stop-color="#D6B46A" stop-opacity="0.32"/>
      <stop offset="60%" stop-color="#D6B46A" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#08080B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="30%" stop-color="#FDE096"/>
      <stop offset="70%" stop-color="#D6B46A"/>
      <stop offset="100%" stop-color="#997732"/>
    </linearGradient>
    <linearGradient id="violetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0E7FF"/>
      <stop offset="50%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#5B21B6"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="#08080B"/>
  <rect width="1200" height="630" fill="url(#bgGlow1)"/>
  <rect width="1200" height="630" fill="url(#bgGlow2)"/>

  <!-- Subtle Border Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="24" fill="none" stroke="#D6B46A" stroke-opacity="0.25" stroke-width="2"/>
  <rect x="28" y="28" width="1144" height="574" rx="20" fill="none" stroke="#8B5CF6" stroke-opacity="0.15" stroke-width="1"/>

  <!-- Left: Big Geometric North Star Symbol (Center at x=230, y=315) -->
  <g transform="translate(230, 315)">
    <!-- Astrolabe Circles -->
    <circle r="140" fill="none" stroke="#D6B46A" stroke-opacity="0.25" stroke-dasharray="6 6" stroke-width="1.5"/>
    <circle r="110" fill="none" stroke="#8B5CF6" stroke-opacity="0.35" stroke-width="1.5"/>
    <circle r="85" fill="#12121A" stroke="#38BDF8" stroke-opacity="0.25" stroke-width="1"/>

    <!-- Diagonal Arms (Violet) rotated 45 deg -->
    <g transform="rotate(45) scale(2.8)">
      <polygon points="0,-30 4,-5 25,0 4,5 0,30 -4,5 -25,0 -4,-5" fill="url(#violetGrad)" opacity="0.9"/>
    </g>

    <!-- Cardinal Faceted Arms (Gold) scale 2.8 -->
    <g transform="scale(2.8)">
      <!-- North -->
      <polygon points="0,-35 4,-6 0,0" fill="url(#goldGrad)"/>
      <polygon points="0,-35 -4,-6 0,0" fill="#997732"/>
      <!-- South -->
      <polygon points="0,35 4,6 0,0" fill="#997732"/>
      <polygon points="0,35 -4,6 0,0" fill="url(#goldGrad)"/>
      <!-- East -->
      <polygon points="35,0 6,-4 0,0" fill="url(#goldGrad)"/>
      <polygon points="35,0 6,4 0,0" fill="#997732"/>
      <!-- West -->
      <polygon points="-35,0 -6,-4 0,0" fill="#997732"/>
      <polygon points="-35,0 -6,4 0,0" fill="url(#goldGrad)"/>
      <!-- Center core -->
      <circle r="4" fill="#FFFFFF"/>
      <circle r="2" fill="#D6B46A"/>
    </g>
  </g>

  <!-- Right: Typography & Brand Information (Left aligned at x=440) -->
  <g transform="translate(440, 140)">
    <!-- Pill Badge -->
    <rect x="0" y="0" width="490" height="36" rx="18" fill="#14141E" stroke="#D6B46A" stroke-opacity="0.4"/>
    <circle cx="20" cy="18" r="5" fill="#10B981"/>
    <text x="35" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#FDE096" letter-spacing="1.5">
      AI • SOFTWARE • AUTOMATION • IT SOLUTIONS
    </text>

    <!-- Company Name -->
    <text x="0" y="105" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="900" fill="#FFFFFF" letter-spacing="1">
      INFINITE NORTHSTAR
    </text>
    <!-- MH17 Tag -->
    <rect x="635" y="62" width="105" height="48" rx="12" fill="#D6B46A" fill-opacity="0.2" stroke="#D6B46A" stroke-width="1.5"/>
    <text x="653" y="97" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="900" fill="#FDE096">
      MH17
    </text>

    <!-- Tagline -->
    <text x="0" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="url(#goldGrad)">
      Navigate the Future. Build Beyond Limits.
    </text>

    <!-- Value Statement -->
    <text x="0" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="400" fill="#D1D5DB">
      Multidisciplinary AI, software engineering, and intelligent automation systems
    </text>
    <text x="0" y="243" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="400" fill="#D1D5DB">
      customized for forward-thinking businesses and entrepreneurs.
    </text>

    <!-- Founder & CEO Authority Signoff -->
    <line x1="0" y1="285" x2="680" y2="285" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1"/>
    
    <text x="0" y="325" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#FFFFFF">
      Founder &amp; CEO:
    </text>
    <text x="165" y="325" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#FDE096">
      Sathiyaseelan
    </text>

    <text x="365" y="325" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#A78BFA">
      • Global Remote &amp; Custom Delivery
    </text>
  </g>
</svg>
`;

async function main() {
  await sharp(Buffer.from(svg))
    .png({ quality: 95 })
    .toFile('./public/og-image.png');
  console.log('Successfully generated public/og-image.png (1200x630)');
}

main().catch(console.error);
