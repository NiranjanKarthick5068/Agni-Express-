import * as THREE from 'three';
import { COLORS } from '../design/tokens';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeColorTex(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeat?: [number, number],
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

function finalizeLinearTex(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeat?: [number, number],
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawAgniEmblem(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, size * 0.22);
  ctx.fillStyle = '#14181E';
  ctx.fill();
  ctx.strokeStyle = COLORS.flame;
  ctx.lineWidth = Math.max(1.5, size * 0.06);
  ctx.stroke();

  // Geometric Agni chevron flame
  const pad = size * 0.22;
  ctx.fillStyle = COLORS.flame;
  ctx.beginPath();
  ctx.moveTo(x + pad, y + size - pad);
  ctx.lineTo(x + size * 0.52, y + pad);
  ctx.lineTo(x + size - pad, y + pad);
  ctx.lineTo(x + size * 0.62, y + size - pad);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFB020';
  ctx.beginPath();
  ctx.moveTo(x + size * 0.56, y + size - pad);
  ctx.lineTo(x + size * 0.78, y + size * 0.45);
  ctx.lineTo(x + size - pad, y + size - pad);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * High-resolution live Operations Web Dashboard texture for the S17 3D Laptop screen.
 */
export function createLaptopScreenTexture(anisotropy = 4): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 640);

  // Obsidian UI backdrop
  ctx.fillStyle = '#0B0D10';
  ctx.fillRect(0, 0, 1024, 640);

  // Top app header bar
  ctx.fillStyle = '#12161D';
  ctx.fillRect(0, 0, 1024, 68);
  ctx.fillStyle = 'rgba(255,90,31,0.75)';
  ctx.fillRect(0, 66, 1024, 2);

  drawAgniEmblem(ctx, 26, 14, 40);
  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillText('AGNI', 78, 41);
  ctx.fillStyle = COLORS.flame;
  ctx.fillText('EXPRESS', 142, 41);

  ctx.fillStyle = '#8F9AA8';
  ctx.font = '600 14px monospace';
  ctx.fillText('OPERATIONS CONTROL · TIRUCHENGODE HQ', 278, 40);

  // Live status indicator pill (static)
  drawRoundedRect(ctx, 840, 18, 156, 32, 8);
  ctx.fillStyle = 'rgba(47,191,113,0.16)';
  ctx.fill();
  ctx.strokeStyle = '#2FBF71';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#2FBF71';
  ctx.font = '700 13px monospace';
  ctx.fillText('4 HUBS ONLINE', 862, 39);

  // 4 KPI Cards row
  const kpis = [
    { label: 'ACTIVE SHIPMENTS', val: '26', sub: '10 in transit', accent: COLORS.flame },
    { label: 'HUB SCAN RATE', val: '99.2%', sub: 'Chennai · CBE · TGD', accent: '#2FBF71' },
    { label: 'COD LEDGER', val: '₹1,24,800', sub: 'Daily reconciliation', accent: '#FFB020' },
    { label: 'FLEET ON DUTY', val: '5 / 6', sub: 'Riders & line-haul', accent: '#3B82F6' },
  ];
  kpis.forEach((k, i) => {
    const x = 28 + i * 246;
    const y = 92;
    drawRoundedRect(ctx, x, y, 230, 106, 12);
    ctx.fillStyle = '#141922';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = k.accent;
    ctx.fillRect(x + 16, y + 16, 4, 24);
    ctx.fillStyle = '#8F9AA8';
    ctx.font = '600 12px monospace';
    ctx.fillText(k.label, x + 28, y + 32);

    ctx.fillStyle = '#F4F1EA';
    ctx.font = '700 32px system-ui, sans-serif';
    ctx.fillText(k.val, x + 18, y + 74);
    ctx.fillStyle = '#7A8594';
    ctx.font = '500 13px system-ui, sans-serif';
    ctx.fillText(k.sub, x + 18, y + 94);
  });

  // Left Corridor Map Panel
  drawRoundedRect(ctx, 28, 222, 540, 390, 14);
  ctx.fillStyle = '#11161E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.stroke();

  // Subtle map grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let gx = 68; gx < 560; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 270);
    ctx.lineTo(gx, 590);
    ctx.stroke();
  }
  for (let gy = 276; gy < 590; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(44, gy);
    ctx.lineTo(552, gy);
    ctx.stroke();
  }

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText('Live Tamil Nadu Corridor', 48, 254);
  ctx.fillStyle = '#FF5A1F';
  ctx.font = '600 13px monospace';
  ctx.fillText('AGX-DEMO-240117', 404, 254);

  // Glowing corridor route curve
  ctx.save();
  ctx.strokeStyle = 'rgba(255,90,31,0.32)';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(478, 326);
  ctx.bezierCurveTo(390, 390, 290, 440, 128, 514);
  ctx.stroke();

  ctx.strokeStyle = COLORS.flame;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(478, 326);
  ctx.bezierCurveTo(390, 390, 290, 440, 128, 514);
  ctx.stroke();
  ctx.restore();

  const cities = [
    { name: 'CHENNAI HUB', x: 478, y: 326, color: COLORS.flame },
    { name: 'SALEM', x: 326, y: 416, color: '#FFB020' },
    { name: 'TIRUCHENGODE HQ', x: 244, y: 462, color: '#FF5A1F' },
    { name: 'COIMBATORE', x: 128, y: 514, color: '#2FBF71' },
  ];
  cities.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0B0D10';
    ctx.beginPath();
    ctx.arc(c.x, c.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E5E9F0';
    ctx.font = '700 13px monospace';
    ctx.fillText(c.name, c.x - 42, c.y - 16);
  });

  // Right Live Shipments Table
  drawRoundedRect(ctx, 590, 222, 406, 390, 14);
  ctx.fillStyle = '#141922';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.stroke();

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText('Live Dispatch Feed', 612, 254);

  const rows = [
    { id: 'AGX-DEMO-240117', route: 'CHN → CBE', status: 'OUT FOR DELIVERY', color: '#FF5A1F' },
    { id: 'AGX-DEMO-240121', route: 'TGD → SLM', status: 'DELIVERED', color: '#2FBF71' },
    { id: 'AGX-DEMO-240129', route: 'CHN → TGD', status: 'IN TRANSIT', color: '#3B82F6' },
    { id: 'AGX-DEMO-240133', route: 'ERO → CBE', status: 'HUB SORTED', color: '#FFB020' },
    { id: 'AGX-DEMO-240138', route: 'TGD → CHN', status: 'PICKED UP', color: '#2FBF71' },
  ];
  rows.forEach((r, idx) => {
    const ry = 280 + idx * 62;
    drawRoundedRect(ctx, 608, ry, 370, 50, 8);
    ctx.fillStyle = idx === 0 ? '#1C222E' : '#0F131A';
    ctx.fill();
    ctx.fillStyle = '#F4F1EA';
    ctx.font = '700 14px monospace';
    ctx.fillText(r.id, 622, ry + 23);
    ctx.fillStyle = '#8F9AA8';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(r.route, 622, ry + 41);

    ctx.fillStyle = r.color;
    ctx.font = '700 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(r.status, 964, ry + 30);
    ctx.textAlign = 'left';
  });

  return finalizeColorTex(canvas, anisotropy);
}

/**
 * Backlit chiclet laptop keyboard + glass trackpad texture.
 */
export function createLaptopKeyboardTexture(anisotropy = 4): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 512);
  ctx.fillStyle = '#181C24';
  ctx.fillRect(0, 0, 1024, 512);

  // Recessed key well
  drawRoundedRect(ctx, 36, 28, 952, 294, 14);
  ctx.fillStyle = '#0D1016';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 5 rows of backlit chiclet keys
  const cols = [14, 14, 13, 12, 8];
  cols.forEach((count, rowIdx) => {
    const y = 44 + rowIdx * 54;
    const totalW = 916;
    const gap = 8;
    const keyW = (totalW - gap * (count - 1)) / count;
    for (let c = 0; c < count; c++) {
      const x = 54 + c * (keyW + gap);
      drawRoundedRect(ctx, x, y, keyW, 44, 6);
      ctx.fillStyle = '#1C212B';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle warm white backlight dot
      ctx.fillStyle = 'rgba(244,241,234,0.42)';
      ctx.fillRect(x + keyW * 0.42, y + 18, keyW * 0.16, 4);
    }
  });

  // Glass trackpad
  drawRoundedRect(ctx, 332, 346, 360, 144, 14);
  ctx.fillStyle = '#1D232E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  return finalizeColorTex(canvas, anisotropy);
}

/**
 * High-resolution Customer (Material 3 Light) or Rider (High-Contrast Dark) phone UI screen texture.
 */
export function createPhoneScreenTexture(
  mode: 'customer' | 'rider',
  anisotropy = 4,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 1024);

  if (mode === 'customer') {
    // Warm paper Material 3 light screen
    ctx.fillStyle = '#F4F1EA';
    ctx.fillRect(0, 0, 512, 1024);

    // Top status bar + Dynamic Island
    ctx.fillStyle = '#0B0D10';
    drawRoundedRect(ctx, 186, 18, 140, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#1E242E';
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.fillText('10:42', 32, 42);
    ctx.fillText('5G', 432, 42);

    // App bar
    drawAgniEmblem(ctx, 32, 80, 48);
    ctx.fillStyle = '#0B0D10';
    ctx.font = '800 28px system-ui, sans-serif';
    ctx.fillText('AGNI', 94, 112);
    ctx.fillStyle = COLORS.flame;
    ctx.fillText('EXPRESS', 176, 112);

    // Live Tracking Hero Card
    drawRoundedRect(ctx, 28, 152, 456, 268, 24);
    ctx.fillStyle = '#14181E';
    ctx.fill();

    // Mini route curve inside card
    ctx.strokeStyle = 'rgba(255,90,31,0.35)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(74, 336);
    ctx.quadraticCurveTo(256, 244, 434, 296);
    ctx.stroke();
    ctx.strokeStyle = COLORS.flame;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(74, 336);
    ctx.quadraticCurveTo(256, 244, 434, 296);
    ctx.stroke();

    ctx.fillStyle = COLORS.flame;
    ctx.beginPath();
    ctx.arc(74, 336, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2FBF71';
    ctx.beginPath();
    ctx.arc(434, 296, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#9AA4B2';
    ctx.font = '600 18px monospace';
    ctx.fillText('TRACKING ID', 54, 196);
    ctx.fillStyle = '#F4F1EA';
    ctx.font = '700 28px monospace';
    ctx.fillText('AGX-DEMO-240117', 54, 232);

    drawRoundedRect(ctx, 54, 362, 232, 36, 10);
    ctx.fillStyle = COLORS.flame;
    ctx.fill();
    ctx.fillStyle = '#0B0D10';
    ctx.font = '800 17px monospace';
    ctx.fillText('OUT FOR DELIVERY', 74, 386);

    // Timeline checklist card
    drawRoundedRect(ctx, 28, 446, 456, 412, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2DCD0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0B0D10';
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText('Shipment Milestones', 54, 496);

    const steps = [
      { label: 'Picked Up · Chennai', done: true },
      { label: 'Origin Hub Scanned', done: true },
      { label: 'Arrived Coimbatore Hub', done: true },
      { label: 'Out for Delivery · R-07', done: true, active: true },
    ];
    steps.forEach((st, i) => {
      const sy = 556 + i * 74;
      ctx.fillStyle = st.active ? COLORS.flame : '#2FBF71';
      ctx.beginPath();
      ctx.arc(68, sy, 14, 0, Math.PI * 2);
      ctx.fill();
      if (i < steps.length - 1) {
        ctx.fillStyle = '#D5CFC2';
        ctx.fillRect(66, sy + 16, 4, 42);
      }
      ctx.fillStyle = '#0B0D10';
      ctx.font = st.active ? '800 22px system-ui, sans-serif' : '600 21px system-ui, sans-serif';
      ctx.fillText(st.label, 100, sy + 7);
    });

    // Bottom primary CTA
    drawRoundedRect(ctx, 28, 888, 456, 86, 20);
    ctx.fillStyle = COLORS.flame;
    ctx.fill();
    ctx.fillStyle = '#0B0D10';
    ctx.font = '800 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIVE TRACKING MAP', 256, 940);
    ctx.textAlign = 'left';
  } else {
    // High-contrast Dark Outdoor Rider App screen
    ctx.fillStyle = '#0B0D10';
    ctx.fillRect(0, 0, 512, 1024);

    // Dynamic Island
    ctx.fillStyle = '#000000';
    drawRoundedRect(ctx, 186, 18, 140, 32, 16);
    ctx.fill();

    // Header
    ctx.fillStyle = '#141922';
    ctx.fillRect(0, 68, 512, 96);
    ctx.fillStyle = '#2FBF71';
    ctx.font = '800 18px monospace';
    ctx.fillText('RIDER R-07 · ON DUTY', 32, 108);
    ctx.fillStyle = '#F4F1EA';
    ctx.font = '800 28px system-ui, sans-serif';
    ctx.fillText('Stop #4 · Doorstep POD', 32, 146);

    // Dark Navigation Map Panel
    drawRoundedRect(ctx, 28, 190, 456, 360, 24);
    ctx.fillStyle = '#121822';
    ctx.fill();
    ctx.strokeStyle = 'rgba(47,191,113,0.45)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Streets grid
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(60, 260);
    ctx.lineTo(450, 260);
    ctx.moveTo(60, 440);
    ctx.lineTo(450, 440);
    ctx.moveTo(180, 210);
    ctx.lineTo(180, 530);
    ctx.moveTo(350, 210);
    ctx.lineTo(350, 530);
    ctx.stroke();

    // Bright green navigation route
    ctx.strokeStyle = '#2FBF71';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(180, 510);
    ctx.lineTo(180, 340);
    ctx.lineTo(350, 340);
    ctx.lineTo(350, 252);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(350, 252, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2FBF71';
    ctx.beginPath();
    ctx.arc(350, 252, 9, 0, Math.PI * 2);
    ctx.fill();

    // Stop details + COD badge
    drawRoundedRect(ctx, 28, 578, 456, 178, 22);
    ctx.fillStyle = '#141922';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#9AA4B2';
    ctx.font = '700 18px monospace';
    ctx.fillText('AGX-DEMO-240117', 54, 620);
    ctx.fillStyle = '#F4F1EA';
    ctx.font = '800 28px system-ui, sans-serif';
    ctx.fillText('A. Kumar · Race Course', 54, 662);

    drawRoundedRect(ctx, 54, 686, 200, 46, 12);
    ctx.fillStyle = 'rgba(255,176,32,0.16)';
    ctx.fill();
    ctx.strokeStyle = '#FFB020';
    ctx.stroke();
    ctx.fillStyle = '#FFB020';
    ctx.font = '800 22px monospace';
    ctx.fillText('COD ₹1,249', 76, 717);

    // Big outdoor touch button
    drawRoundedRect(ctx, 28, 788, 456, 94, 22);
    ctx.fillStyle = '#2FBF71';
    ctx.fill();
    ctx.fillStyle = '#0B0D10';
    ctx.font = '800 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCAN BARCODE & OTP', 256, 845);

    drawRoundedRect(ctx, 28, 902, 456, 76, 20);
    ctx.fillStyle = '#1A202B';
    ctx.fill();
    ctx.fillStyle = '#F4F1EA';
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.fillText('CALL RECEIVER', 256, 948);
    ctx.textAlign = 'left';
  }

  return finalizeColorTex(canvas, anisotropy);
}

/**
 * Commercial courier van flank livery paint texture with Agni Express diagonal stripe & seams.
 */
export function createVanLiveryTexture(anisotropy = 4): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 512);

  // Pearl off-white commercial vehicle base paint
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#F5F3EE');
  grad.addColorStop(0.76, '#E9E5DC');
  grad.addColorStop(0.77, '#212731');
  grad.addColorStop(1, '#181C24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle vertical body panel seams
  ctx.strokeStyle = 'rgba(15,20,28,0.14)';
  ctx.lineWidth = 3;
  [260, 540, 810].forEach((sx) => {
    ctx.beginPath();
    ctx.moveTo(sx, 20);
    ctx.lineTo(sx, 390);
    ctx.stroke();
  });

  // Dynamic diagonal Agni Express flame swoosh band
  ctx.fillStyle = COLORS.flame;
  ctx.beginPath();
  ctx.moveTo(0, 290);
  ctx.lineTo(1024, 246);
  ctx.lineTo(1024, 326);
  ctx.lineTo(0, 356);
  ctx.closePath();
  ctx.fill();

  // Warm amber accent pin-stripe
  ctx.fillStyle = '#FFB020';
  ctx.beginPath();
  ctx.moveTo(0, 356);
  ctx.lineTo(1024, 326);
  ctx.lineTo(1024, 342);
  ctx.lineTo(0, 370);
  ctx.closePath();
  ctx.fill();

  // Agni Express Logo & Branding
  drawAgniEmblem(ctx, 90, 96, 104);
  ctx.fillStyle = '#0B0D10';
  ctx.font = '800 66px system-ui, sans-serif';
  ctx.fillText('AGNI', 222, 160);
  ctx.fillStyle = COLORS.flame;
  ctx.fillText('EXPRESS', 410, 160);

  ctx.fillStyle = '#4B5563';
  ctx.font = '700 24px monospace';
  ctx.fillText('CONNECTED COURIER & LAST-MILE LOGISTICS', 224, 204);

  // Rear safety chevron decal
  ctx.fillStyle = '#FFB020';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(928, 398 + i * 24, 72, 12);
  }

  return finalizeColorTex(canvas, anisotropy);
}

/**
 * Tileable architectural corrugated metal wall texture + matching linear bump map.
 */
export function createCorrugatedWallTextures(anisotropy = 4): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);

  const ribs = 24;
  const ribW = 512 / ribs;

  for (let x = 0; x < 512; x++) {
    const phase = ((x % ribW) / ribW) * Math.PI * 2;
    const wave = (Math.sin(phase) + 1) * 0.5;
    const shade = Math.round(34 + wave * 28);
    ctxC.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
    ctxC.fillRect(x, 0, 1, 512);

    const bVal = Math.round(70 + wave * 165);
    ctxB.fillStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
    ctxB.fillRect(x, 0, 1, 512);
  }

  // Horizontal structural seam line & rivets
  ctxC.fillStyle = 'rgba(10,13,18,0.45)';
  ctxC.fillRect(0, 254, 512, 4);
  ctxB.fillStyle = '#222222';
  ctxB.fillRect(0, 254, 512, 4);

  return {
    map: finalizeColorTex(cColor, anisotropy, [3, 1]),
    bumpMap: finalizeLinearTex(cBump, anisotropy, [3, 1]),
  };
}

/**
 * Illuminated architectural fascia signage texture for Logistics Hubs.
 */
export function createHubSignTexture(
  label: string,
  accentHex: string,
  anisotropy = 4,
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 160);
  ctx.fillStyle = '#11161F';
  ctx.fillRect(0, 0, 1024, 160);

  // Glowing bottom accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 144, 1024, 16);

  drawAgniEmblem(ctx, 42, 34, 86);

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '800 44px system-ui, sans-serif';
  ctx.fillText(label.toUpperCase(), 156, 86);

  ctx.fillStyle = accentHex;
  ctx.font = '700 22px monospace';
  ctx.fillText('AUTOMATED SORTATION & LINE-HAUL DOCK', 158, 122);

  return finalizeColorTex(canvas, anisotropy);
}

/**
 * Realistic granular asphalt highway surface with dashed center markings & edge shoulders.
 */
export function createAsphaltRoadTextures(anisotropy = 4): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 256);
  const [cBump, ctxB] = makeCanvas(512, 256);

  ctxC.fillStyle = '#1C222C';
  ctxC.fillRect(0, 0, 512, 256);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, 512, 256);

  // Subtle deterministic asphalt aggregate speckling
  let seed = 4201;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 6500; i++) {
    const x = Math.floor(rand() * 512);
    const y = Math.floor(rand() * 256);
    const v = Math.floor(20 + rand() * 34);
    ctxC.fillStyle = `rgb(${v}, ${v + 4}, ${v + 10})`;
    ctxC.fillRect(x, y, 2, 2);

    const bv = Math.floor(85 + rand() * 90);
    ctxB.fillStyle = `rgb(${bv}, ${bv}, ${bv})`;
    ctxB.fillRect(x, y, 2, 2);
  }

  // Subtle dark tire wear tracks
  ctxC.fillStyle = 'rgba(10,12,16,0.28)';
  ctxC.fillRect(0, 54, 512, 26);
  ctxC.fillRect(0, 176, 512, 26);

  // Solid crisp road shoulder edge lines
  ctxC.fillStyle = 'rgba(244,241,234,0.68)';
  ctxC.fillRect(0, 14, 512, 6);
  ctxC.fillRect(0, 236, 512, 6);

  // Dashed center highway line (amber-white)
  ctxC.fillStyle = 'rgba(255,190,85,0.82)';
  ctxC.fillRect(48, 124, 160, 8);
  ctxC.fillRect(304, 124, 160, 8);

  return {
    map: finalizeColorTex(cColor, anisotropy, [14, 1]),
    bumpMap: finalizeLinearTex(cBump, anisotropy, [14, 1]),
  };
}

/**
 * Brushed concrete dock floor with expansion joints & industrial yellow-black safety trim.
 */
export function createConcreteDockTexture(anisotropy = 4): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#202630';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 8821;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 4200; i++) {
    const x = Math.floor(rand() * 512);
    const y = Math.floor(rand() * 512);
    const v = Math.floor(26 + rand() * 24);
    ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 9})`;
    ctx.fillRect(x, y, 3, 3);
  }

  // Concrete slab expansion grid joints
  ctx.strokeStyle = 'rgba(10,13,18,0.55)';
  ctx.lineWidth = 3;
  [128, 256, 384].forEach((p) => {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  });

  // Front safety yellow-black hazard stripe band
  ctx.fillStyle = '#FFB020';
  ctx.fillRect(0, 484, 512, 28);
  ctx.fillStyle = '#14181E';
  for (let sx = -28; sx < 540; sx += 44) {
    ctx.beginPath();
    ctx.moveTo(sx, 484);
    ctx.lineTo(sx + 20, 484);
    ctx.lineTo(sx + 4, 512);
    ctx.lineTo(sx - 16, 512);
    ctx.closePath();
    ctx.fill();
  }

  return finalizeColorTex(canvas, anisotropy);
}
