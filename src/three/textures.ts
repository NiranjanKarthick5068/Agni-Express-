import * as THREE from 'three';
import { COLORS } from '../design/tokens';
import { HERO_SHIPMENT } from '../data/demo';

export interface ParcelTextureSet {
  cardboardMap: THREE.CanvasTexture;
  cardboardBump: THREE.CanvasTexture;
  tapeMap: THREE.CanvasTexture;
  labelMap: THREE.CanvasTexture;
  frontBrandMap: THREE.CanvasTexture;
  dispose: () => void;
}

function configureColorTexture(tex: THREE.CanvasTexture, anisotropy: number) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
}

export function createCardboardTextures(anisotropy = 4): {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  // Base warm corrugated kraft tone
  ctx.fillStyle = '#B88958';
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal corrugated flute lines
  for (let y = 0; y < size; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(65, 42, 20, 0.09)' : 'rgba(255, 232, 200, 0.06)';
    ctx.fillRect(0, y, size, 3);
  }

  // Deterministic paper fiber grain
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 3 + rand() * 14;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(72, 46, 22, 0.14)' : 'rgba(244, 226, 198, 0.12)';
    ctx.lineWidth = 0.8 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rand() - 0.5) * 2.5);
    ctx.stroke();
  }

  // Grayscale bump map
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 6) {
    bctx.fillStyle = y % 12 === 0 ? '#686868' : '#969696';
    bctx.fillRect(0, y, size, 3);
  }
  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    bctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.18)';
    bctx.fillRect(x, y, 2 + rand() * 8, 1.5);
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  configureColorTexture(map, anisotropy);

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.anisotropy = anisotropy;
  bump.needsUpdate = true;

  return { map, bump };
}

export function createTapeTexture(anisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#14181E';
  ctx.fillRect(0, 0, 512, 128);

  // Flame accent edge stripes
  ctx.fillStyle = COLORS.flame;
  ctx.fillRect(0, 0, 512, 12);
  ctx.fillRect(0, 116, 512, 12);

  // Repeating AGNI EXPRESS stencil
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('AGNI EXPRESS', 26, 64);
  ctx.fillText('AGNI EXPRESS', 282, 64);

  // Flame chevron dividers
  ctx.fillStyle = COLORS.flame;
  for (const cx of [235, 490]) {
    ctx.beginPath();
    ctx.moveTo(cx - 10, 48);
    ctx.lineTo(cx + 2, 64);
    ctx.lineTo(cx - 10, 80);
    ctx.lineTo(cx - 2, 80);
    ctx.lineTo(cx + 10, 64);
    ctx.lineTo(cx - 2, 48);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  configureColorTexture(tex, anisotropy);
  return tex;
}

export function createShippingLabelTexture(anisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  // Matte thermal paper background
  ctx.fillStyle = '#F6F3EC';
  ctx.fillRect(0, 0, 1024, 768);

  // Outer technical border
  ctx.strokeStyle = '#14181E';
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 984, 728);

  // Top header band
  ctx.fillStyle = '#14181E';
  ctx.fillRect(20, 20, 984, 112);

  // Flame accent bar on left of header
  ctx.fillStyle = COLORS.flame;
  ctx.fillRect(20, 20, 22, 112);

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 44px "Space Grotesk", sans-serif';
  ctx.fillText('AGNI EXPRESS', 64, 88);

  ctx.fillStyle = COLORS.flame;
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('PRIORITY COURIER · COD', 974, 84);
  ctx.textAlign = 'left';

  // Route banner row
  ctx.fillStyle = '#EAE4D8';
  ctx.fillRect(26, 136, 972, 92);
  ctx.fillStyle = '#0B0D10';
  ctx.font = '700 42px "Space Grotesk", sans-serif';
  ctx.fillText('CHN', 56, 196);
  ctx.fillStyle = COLORS.flame;
  ctx.fillText('→', 174, 196);
  ctx.fillStyle = '#0B0D10';
  ctx.fillText('CBE', 238, 196);

  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillStyle = '#333A44';
  ctx.fillText(`${HERO_SHIPMENT.weightKg.toFixed(1)} KG  |  MEDIUM BOX`, 440, 178);
  ctx.fillStyle = '#0B0D10';
  ctx.fillText(`COD: ₹${HERO_SHIPMENT.codAmountInr.toLocaleString('en-IN')}`, 440, 214);

  // Divider lines
  ctx.strokeStyle = '#14181E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, 232);
  ctx.lineTo(1004, 232);
  ctx.moveTo(512, 232);
  ctx.lineTo(512, 466);
  ctx.moveTo(20, 466);
  ctx.lineTo(1004, 466);
  ctx.stroke();

  // Sender block
  ctx.fillStyle = '#6B7280';
  ctx.font = '600 18px "Inter", sans-serif';
  ctx.fillText('FROM / ORIGIN HUB', 48, 272);
  ctx.fillStyle = '#0B0D10';
  ctx.font = '700 26px "Inter", sans-serif';
  ctx.fillText(HERO_SHIPMENT.senderName, 48, 314);
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillStyle = '#2A3038';
  ctx.fillText(HERO_SHIPMENT.originHub, 48, 354);
  ctx.fillText('Chennai, Tamil Nadu', 48, 390);
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#6B7280';
  ctx.fillText('DEMO DATA · ETA [TO CONFIRM]', 48, 438);

  // Receiver block
  ctx.fillStyle = '#6B7280';
  ctx.font = '600 18px "Inter", sans-serif';
  ctx.fillText('DELIVER TO / DESTINATION HUB', 540, 272);
  ctx.fillStyle = '#0B0D10';
  ctx.font = '700 26px "Inter", sans-serif';
  ctx.fillText(HERO_SHIPMENT.receiverName, 540, 314);
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillStyle = '#2A3038';
  ctx.fillText(HERO_SHIPMENT.destinationHub, 540, 354);
  ctx.fillText(`Phone: ${HERO_SHIPMENT.receiverPhone}`, 540, 390);
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillStyle = COLORS.flame;
  ctx.fillText(`RIDER: ${HERO_SHIPMENT.riderName}`, 540, 438);

  // Decorative high-contrast barcode band
  const barXStart = 68;
  const barY = 496;
  const barHeight = 148;
  let bx = barXStart;
  const pattern = [4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 2, 1, 3, 4, 1, 2, 2, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 2, 4, 1, 2, 3, 1, 2, 4, 2, 1, 3, 2, 4, 1, 2, 3, 2, 1, 4, 2, 3];
  ctx.fillStyle = '#0B0D10';
  for (let i = 0; i < pattern.length && bx < 944; i++) {
    const w = pattern[i] * 5.2;
    if (i % 2 === 0) {
      ctx.fillRect(bx, barY, w, barHeight);
    }
    bx += w + 3.2;
  }

  // Tracking ID printed large beneath barcode
  ctx.fillStyle = '#0B0D10';
  ctx.font = '700 38px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(HERO_SHIPMENT.id, 512, 704);
  ctx.textAlign = 'left';

  const tex = new THREE.CanvasTexture(canvas);
  configureColorTexture(tex, anisotropy);
  return tex;
}

export function createFrontBrandTexture(anisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 700;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 1024, 700);

  // Subtle dark ink stamp frame on front of kraft parcel
  ctx.strokeStyle = 'rgba(20, 24, 30, 0.72)';
  ctx.lineWidth = 6;
  ctx.strokeRect(112, 120, 800, 440);

  // Flame arrow emblem
  ctx.fillStyle = COLORS.flame;
  ctx.beginPath();
  ctx.moveTo(164, 232);
  ctx.lineTo(222, 270);
  ctx.lineTo(164, 308);
  ctx.lineTo(186, 270);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#14181E';
  ctx.font = '700 72px "Space Grotesk", sans-serif';
  ctx.fillText('AGNI EXPRESS', 246, 294);

  ctx.fillStyle = 'rgba(20, 24, 30, 0.78)';
  ctx.font = '600 26px "JetBrains Mono", monospace';
  ctx.fillText('CONNECTED COURIER NETWORK', 248, 354);

  // Bottom handling icons row (this side up, keep dry, parcel ID)
  ctx.strokeStyle = 'rgba(20, 24, 30, 0.65)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(148, 434);
  ctx.lineTo(876, 434);
  ctx.stroke();

  ctx.fillStyle = '#14181E';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('↑↑ THIS SIDE UP   ·   HANDLE WITH CARE   ·   AGX-DEMO-240117', 148, 496);

  const tex = new THREE.CanvasTexture(canvas);
  configureColorTexture(tex, anisotropy);
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.68)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createFloorMapTexture(anisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F1318';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle architectural grid on dark studio floor
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.07)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 1024; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Stylized Tamil Nadu corridor coast & highway contour line
  ctx.strokeStyle = 'rgba(255, 90, 31, 0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(780, 140);
  ctx.bezierCurveTo(790, 380, 740, 620, 620, 880);
  ctx.stroke();

  // Concentric hub rings at Origin (Chennai) and Destination (Coimbatore)
  const drawHubRing = (cx: number, cy: number, label: string) => {
    ctx.strokeStyle = 'rgba(255, 90, 31, 0.45)';
    ctx.lineWidth = 2;
    for (const r of [24, 52, 86]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(244, 241, 234, 0.85)';
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.fillText(label, cx - 56, cy + 114);
  };

  drawHubRing(240, 600, 'CHENNAI HUB');
  drawHubRing(780, 420, 'COIMBATORE HUB');

  // Vignette fade seamlessly into dark studio floor
  const rad = ctx.createRadialGradient(512, 512, 180, 512, 512, 512);
  rad.addColorStop(0, 'rgba(15, 19, 24, 0)');
  rad.addColorStop(0.75, 'rgba(15, 19, 24, 0.55)');
  rad.addColorStop(1, 'rgba(15, 19, 24, 1)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 1024, 1024);

  const tex = new THREE.CanvasTexture(canvas);
  configureColorTexture(tex, anisotropy);
  return tex;
}

export function createRolePanelTexture(
  title: string,
  metricValue: string,
  accentHex: string,
  subtitle: string,
  anisotropy = 4,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d')!;

  // Sleek dark obsidian panel surface
  ctx.fillStyle = '#14181E';
  ctx.fillRect(0, 0, 512, 340);

  // Subtle top bar
  ctx.fillStyle = '#0E1217';
  ctx.fillRect(0, 0, 512, 54);

  // Flame accent line
  ctx.fillStyle = accentHex === '#F4F1EA' ? COLORS.flame : accentHex;
  ctx.fillRect(0, 0, 512, 5);

  // Header brand + tracking note
  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('AGNI EXPRESS', 24, 35);

  ctx.fillStyle = '#8F96A3';
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('Demo data', 488, 35);
  ctx.textAlign = 'left';

  // Role title
  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(title, 24, 118);

  // Subtitle wrapped cleanly
  ctx.fillStyle = '#A1A6B2';
  ctx.font = '400 18px "DM Sans", sans-serif';
  const words = subtitle.split(' ');
  let line = '';
  let y = 156;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 460) {
      ctx.fillText(line, 24, y);
      line = w;
      y += 24;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 24, y);

  // Clean data summary row
  ctx.fillStyle = '#0D1015';
  ctx.fillRect(24, 224, 464, 88);
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 224, 464, 88);

  ctx.fillStyle = accentHex;
  ctx.font = '700 28px "IBM Plex Mono", monospace';
  ctx.fillText(metricValue, 42, 266);

  ctx.fillStyle = '#8F96A3';
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.fillText('Synced with AGX-DEMO-240117', 42, 294);

  const tex = new THREE.CanvasTexture(canvas);
  configureColorTexture(tex, anisotropy);
  return tex;
}

export function createParcelTextureSet(anisotropy = 4): ParcelTextureSet {
  const { map: cardboardMap, bump: cardboardBump } = createCardboardTextures(anisotropy);
  const tapeMap = createTapeTexture(anisotropy);
  const labelMap = createShippingLabelTexture(anisotropy);
  const frontBrandMap = createFrontBrandTexture(anisotropy);

  return {
    cardboardMap,
    cardboardBump,
    tapeMap,
    labelMap,
    frontBrandMap,
    dispose: () => {
      cardboardMap.dispose();
      cardboardBump.dispose();
      tapeMap.dispose();
      labelMap.dispose();
      frontBrandMap.dispose();
    },
  };
}
