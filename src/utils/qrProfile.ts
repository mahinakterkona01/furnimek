import QRCode from 'qrcode';
import { MakerProposal } from '../types';

/**
 * Generates an opaque, credential-free public token for a Maker's QR link.
 * Never embeds passwords, emails, phone numbers, or auth data.
 */
export function generateQrToken(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const time = Date.now().toString(36).slice(-4).toUpperCase();
  return `QR${time}${rand}`;
}

export function getMakerQrToken(maker: MakerProposal): string {
  if (maker.qrToken) return maker.qrToken;
  const cleanId = maker.id.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase();
  return `QR${cleanId || 'FMK'}`;
}

export function buildMakerPublicUrl(
  makerId: string,
  qrToken?: string,
  origin?: string
): string {
  const resolvedOrigin =
    origin ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://furnimek.app');
  const safePath = `/maker/${encodeURIComponent(makerId)}`;
  return qrToken
    ? `${resolvedOrigin}${safePath}?qr=${encodeURIComponent(qrToken)}`
    : `${resolvedOrigin}${safePath}`;
}

export function parseMakerRouteFromLocation(): {
  makerId: string | null;
  isQrVisit: boolean;
} {
  if (typeof window === 'undefined') {
    return { makerId: null, isQrVisit: false };
  }
  const params = new URLSearchParams(window.location.search);
  const hasQrParam = Boolean(params.get('qr'));
  const pathMatch = window.location.pathname.match(/^\/maker\/([^/?#]+)\/?$/i);
  if (pathMatch && pathMatch[1]) {
    try {
      return {
        makerId: decodeURIComponent(pathMatch[1]),
        isQrVisit: hasQrParam,
      };
    } catch {
      return { makerId: pathMatch[1], isQrVisit: hasQrParam };
    }
  }
  const queryMaker = params.get('maker');
  if (queryMaker) {
    return {
      makerId: queryMaker,
      isQrVisit: hasQrParam,
    };
  }
  return { makerId: null, isQrVisit: false };
}

export async function renderMakerQrDataUrl(
  url: string,
  size = 420
): Promise<string> {
  return QRCode.toDataURL(url, {
    width: size,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#1E1B16',
      light: '#FFFFFF',
    },
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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

export async function downloadMakerQrCardPng(params: {
  makerId: string;
  makerName: string;
  locationLabel: string;
  profileUrl: string;
  qrDataUrl: string;
  tagline: string;
  servicesLine: string;
}): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1140;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm FurniMek cream card background
  ctx.fillStyle = '#fff8f1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle architectural outer frame
  ctx.strokeStyle = '#e8e1d8';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 28, 28, 844, 1084, 32);
  ctx.stroke();

  // Top studio band
  ctx.fillStyle = '#faf3e9';
  drawRoundedRect(ctx, 48, 48, 804, 168, 24);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1e1b16';
  ctx.font = 'bold 46px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('FurniMek', 450, 118);

  ctx.fillStyle = '#855230';
  ctx.font = '600 24px "DM Sans", system-ui, sans-serif';
  ctx.fillText(params.tagline, 450, 170);

  // White QR container box
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, 185, 255, 530, 530, 28);
  ctx.fill();
  ctx.strokeStyle = '#e8e1d8';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw QR image inside box
  const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = params.qrDataUrl;
  });
  ctx.drawImage(qrImg, 225, 295, 450, 450);

  // Maker Name & Location
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 38px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(params.makerName, 450, 858, 780);

  ctx.fillStyle = '#855230';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText(params.locationLabel, 450, 904, 780);

  // Services bar
  ctx.fillStyle = '#faf3e9';
  drawRoundedRect(ctx, 78, 940, 744, 72, 18);
  ctx.fill();

  ctx.fillStyle = '#1e1b16';
  ctx.font = '600 20px "DM Sans", system-ui, sans-serif';
  ctx.fillText(params.servicesLine, 450, 984, 710);

  // Clean public URL footer
  ctx.fillStyle = '#444748';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText(params.profileUrl, 450, 1068, 780);

  const link = document.createElement('a');
  const slug = params.makerId.replace(/[^a-zA-Z0-9_-]/g, '-');
  link.download = `furnimek-qr-${slug}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
