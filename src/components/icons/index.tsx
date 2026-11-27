'use client';

// ============================================================================
// LoveBox 3D - BO ICON RIENG (thay cho lucide-react)
// ----------------------------------------------------------------------------
// VI SAO TU VE:
//   Bo icon mac dinh (lucide) co net manh 2px deu nhau, khong co khoi, va bi
//   tron lan voi hang nghin website khac -> giao dien doc ra "do sinh vien".
//   Bo nay duoc ve rieng theo mot he thong co dinh, co khoi duotone nen nhin
//   "co thiet ke" hon ma van nhe (chi la SVG noi tuyen, khong font, khong anh).
//
// HE THONG THIET KE (BAT BUOC GIU KHI VE THEM ICON):
//   - Khung 24x24, vung an toan 3..21 (18px) de icon khong bi sat mep.
//   - Net 1.6 (1.45 cho co <= 16px). Tat ca dung strokeLinecap/Linejoin round.
//   - Moi icon co MOT khoi nen mo (fillOpacity 0.13) phia sau net -> tao chieu
//     sau nhe (duotone). Icon nao khong co khoi ro rang (mui ten, dau check)
//     thi de net thuan.
//   - Mau: 100% currentColor. Khong hard-code mau -> doi theo chu de, sang/toi.
//   - Kich thuoc dung thang co dinh: 14 / 16 / 18 / 20 / 24 / 28 (32 / 36 / 40
//     chi cho icon lon nhu huy hieu hoac o trong vong tron). KHONG dung
//     className "h-3 w-3" le te nhu truoc.
//   - fill="currentColor" van duoc ho tro cho icon co dang dac (tim, sao, play).
//
// ICON NAO DUNG O DAU: xem muc "Bo icon" trong README.
// ============================================================================

import React from 'react';

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, 'width' | 'height' | 'viewBox'> & {
  /** Canh icon (px). Dung 14 / 16 / 18 / 20 / 24 / 28; 32+ cho icon lon. */
  size?: number;
  /** Ghi de do day net. Mac dinh 1.6 (1.45 voi size <= 16). */
  strokeWidth?: number;
};

/** Kieu component icon, dung cho cac mang cau hinh (vd: STUDIO_STEPS) */
export type IconComponent = React.ComponentType<IconProps>;

/** Khoi nen mo phia sau net - tao hieu ung duotone */
const soft = { fill: 'currentColor', fillOpacity: 0.13, stroke: 'none' } as const;

/** Icon dang dac khi nguoi goi truyen fill="currentColor" */
function isSolid(fill: IconProps['fill']): boolean {
  return typeof fill === 'string' && fill !== 'none' && fill !== 'transparent';
}

function IconBase({ size = 20, strokeWidth, children, ...rest }: IconProps & { children: React.ReactNode }) {
  const width = strokeWidth ?? (size <= 16 ? 1.45 : 1.6);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// DIEU HUONG
// ---------------------------------------------------------------------------

export function ArrowRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.5 12h14.2" />
      <path d="M13 6.3l5.7 5.7-5.7 5.7" />
    </IconBase>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19.5 12H5.3" />
      <path d="M11 6.3L5.3 12l5.7 5.7" />
    </IconBase>
  );
}

export function ChevronLeft(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14.6 5.8L8.4 12l6.2 6.2" />
    </IconBase>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9.4 5.8L15.6 12l-6.2 6.2" />
    </IconBase>
  );
}

export function ExternalLink(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M13.6 4.2h6.2v6.2" />
      <path d="M19.8 4.2l-8.4 8.4" />
      <path d="M18.2 14.4v3.9a2.5 2.5 0 0 1-2.5 2.5H6.7a2.5 2.5 0 0 1-2.5-2.5V9.3a2.5 2.5 0 0 1 2.5-2.5h3.9" />
    </IconBase>
  );
}

// ---------------------------------------------------------------------------
// TRANG THAI
// ---------------------------------------------------------------------------

export function Check(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.8 12.6l4.4 4.4L19.2 6.8" />
    </IconBase>
  );
}

export function CheckCircle2(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.6" {...soft} />
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.1 12.2l2.7 2.7 5.1-5.4" />
    </IconBase>
  );
}

export function AlertCircle(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.6" {...soft} />
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.8v5.1" />
      <path d="M12 16.2h.01" strokeWidth={2.2} />
    </IconBase>
  );
}

export function Info(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.6" {...soft} />
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 11.2v5" />
      <path d="M12 7.9h.01" strokeWidth={2.2} />
    </IconBase>
  );
}

/** Vong tron ho - dung voi class animate-spin */
export function Loader2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.6a8.4 8.4 0 0 1 8.4 8.4" strokeWidth={2} />
      <path d="M12 20.4A8.4 8.4 0 0 1 3.6 12" strokeWidth={2} opacity={0.32} />
      <path d="M3.6 12A8.4 8.4 0 0 1 7 4.9" strokeWidth={2} opacity={0.62} />
    </IconBase>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.2l7.4 2.9v6.1c0 4.4-3 7.6-7.4 9.4-4.4-1.8-7.4-5-7.4-9.4V6.1z" {...soft} />
      <path d="M12 3.2l7.4 2.9v6.1c0 4.4-3 7.6-7.4 9.4-4.4-1.8-7.4-5-7.4-9.4V6.1z" />
      <path d="M9 12.1l2.2 2.2 3.9-4.2" />
    </IconBase>
  );
}

// ---------------------------------------------------------------------------
// THANH TOAN / VE / MA
// ---------------------------------------------------------------------------

export function QrCode(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.4" y="3.4" width="6.4" height="6.4" rx="1.6" {...soft} />
      <rect x="3.4" y="3.4" width="6.4" height="6.4" rx="1.6" />
      <rect x="14.2" y="3.4" width="6.4" height="6.4" rx="1.6" {...soft} />
      <rect x="14.2" y="3.4" width="6.4" height="6.4" rx="1.6" />
      <rect x="3.4" y="14.2" width="6.4" height="6.4" rx="1.6" {...soft} />
      <rect x="3.4" y="14.2" width="6.4" height="6.4" rx="1.6" />
      <path d="M6.6 6.6h.01M17.4 6.6h.01M6.6 17.4h.01" strokeWidth={2.2} />
      <path d="M14.2 14.2h2.6v2.6M20.6 14.2v2.6M14.2 20.6h2.6M19 19h1.6v1.6" />
    </IconBase>
  );
}

export function Banknote(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="2.8" y="6.2" width="18.4" height="11.6" rx="2.6" {...soft} />
      <rect x="2.8" y="6.2" width="18.4" height="11.6" rx="2.6" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M6.4 12h.01M17.6 12h.01" strokeWidth={2.2} />
    </IconBase>
  );
}

export function Wallet(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.4 8.4a2.6 2.6 0 0 1 2.6-2.6h10.6a2.6 2.6 0 0 1 2.6 2.6v.5" {...soft} />
      <path d="M3.4 8.4a2.6 2.6 0 0 1 2.6-2.6h10.6a2.6 2.6 0 0 1 2.6 2.6v.5" />
      <rect x="3.4" y="8.9" width="17.2" height="10.5" rx="2.6" {...soft} />
      <rect x="3.4" y="8.9" width="17.2" height="10.5" rx="2.6" />
      <path d="M20.6 12.4h-3.4a2.2 2.2 0 0 0 0 4.4h3.4" />
    </IconBase>
  );
}

export function Ticket(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M3.4 9.3V7.6a2 2 0 0 1 2-2h13.2a2 2 0 0 1 2 2v1.7a2.7 2.7 0 0 0 0 5.4v1.7a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2v-1.7a2.7 2.7 0 0 0 0-5.4z"
        {...soft}
      />
      <path d="M3.4 9.3V7.6a2 2 0 0 1 2-2h13.2a2 2 0 0 1 2 2v1.7a2.7 2.7 0 0 0 0 5.4v1.7a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2v-1.7a2.7 2.7 0 0 0 0-5.4z" />
      <path d="M9.4 5.6v1.6M9.4 11v2M9.4 16.8v1.6" />
    </IconBase>
  );
}

export function Copy(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8.6" y="8.6" width="11.6" height="11.6" rx="2.6" {...soft} />
      <rect x="8.6" y="8.6" width="11.6" height="11.6" rx="2.6" />
      <path d="M15.2 8.6V6.2a2.6 2.6 0 0 0-2.6-2.6H6.2a2.6 2.6 0 0 0-2.6 2.6v6.4a2.6 2.6 0 0 0 2.6 2.6h2.4" />
    </IconBase>
  );
}

export function Link2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9.4 14.6l5.2-5.2" />
      <path d="M12.9 6.6l1.4-1.4a3.9 3.9 0 0 1 5.5 5.5l-1.4 1.4" />
      <path d="M11.1 17.4l-1.4 1.4a3.9 3.9 0 0 1-5.5-5.5l1.4-1.4" />
    </IconBase>
  );
}

export function Clock(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.6" {...soft} />
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2v5.2l3.4 2" />
    </IconBase>
  );
}

export function Send(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.8 3.4L3.6 10.2l6.9 3.3 3.3 6.9z" {...soft} />
      <path d="M20.8 3.4L3.6 10.2l6.9 3.3 3.3 6.9z" />
      <path d="M20.8 3.4l-10.3 10.1" />
    </IconBase>
  );
}

// ---------------------------------------------------------------------------
// KHOA / MAT MA
// ---------------------------------------------------------------------------

export function Lock(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4.4" y="10.2" width="15.2" height="10.4" rx="3" {...soft} />
      <rect x="4.4" y="10.2" width="15.2" height="10.4" rx="3" />
      <path d="M8 10.2V7.9a4 4 0 0 1 8 0v2.3" />
      <path d="M12 14.6v1.8" strokeWidth={2.2} />
    </IconBase>
  );
}

export function LockOpen(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4.4" y="10.2" width="15.2" height="10.4" rx="3" {...soft} />
      <rect x="4.4" y="10.2" width="15.2" height="10.4" rx="3" />
      <path d="M8 10.2V7.9a4 4 0 0 1 7.6-1.8" />
      <path d="M12 14.6v1.8" strokeWidth={2.2} />
    </IconBase>
  );
}

export function KeyRound(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="7.8" cy="12" r="4.1" {...soft} />
      <circle cx="7.8" cy="12" r="4.1" />
      <path d="M11.9 12h8.6" />
      <path d="M17.4 12v3.1M20.5 12v2.2" />
    </IconBase>
  );
}

export function Delete(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8.9 5.4H19a1.8 1.8 0 0 1 1.8 1.8v9.6a1.8 1.8 0 0 1-1.8 1.8H8.9L3.2 12z" {...soft} />
      <path d="M8.9 5.4H19a1.8 1.8 0 0 1 1.8 1.8v9.6a1.8 1.8 0 0 1-1.8 1.8H8.9L3.2 12z" />
      <path d="M12.6 9.6l4.2 4.8M16.8 9.6l-4.2 4.8" />
    </IconBase>
  );
}

// ---------------------------------------------------------------------------
// AM NHAC / PHUONG TIEN
// ---------------------------------------------------------------------------

export function Play(props: IconProps) {
  const solid = isSolid(props.fill);
  const path = 'M8.4 5.6v12.8a1.1 1.1 0 0 0 1.7.9l9.5-6.4a1.1 1.1 0 0 0 0-1.8L10.1 4.7a1.1 1.1 0 0 0-1.7.9z';
  return (
    <IconBase {...props}>
      {!solid && <path d={path} {...soft} />}
      <path d={path} fill={solid ? 'currentColor' : 'none'} />
    </IconBase>
  );
}

export function Pause(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8.2" y="5.4" width="2.8" height="13.2" rx="1.4" {...soft} />
      <rect x="8.2" y="5.4" width="2.8" height="13.2" rx="1.4" />
      <rect x="13" y="5.4" width="2.8" height="13.2" rx="1.4" {...soft} />
      <rect x="13" y="5.4" width="2.8" height="13.2" rx="1.4" />
    </IconBase>
  );
}

export function Volume2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 9.4h3.3l4.5-3.9v13l-4.5-3.9H4z" {...soft} />
      <path d="M4 9.4h3.3l4.5-3.9v13l-4.5-3.9H4z" />
      <path d="M15.2 9.1a4.1 4.1 0 0 1 0 5.8" />
      <path d="M17.9 6.6a7.7 7.7 0 0 1 0 10.8" />
    </IconBase>
  );
}

export function VolumeX(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 9.4h3.3l4.5-3.9v13l-4.5-3.9H4z" {...soft} />
      <path d="M4 9.4h3.3l4.5-3.9v13l-4.5-3.9H4z" />
      <path d="M15.4 9.4l4.4 5.2M19.8 9.4l-4.4 5.2" />
    </IconBase>
  );
}

export function Music2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9.2 17.6V6.4l10-2.1v11.2" />
      <circle cx="6.5" cy="17.9" r="2.7" {...soft} />
      <circle cx="6.5" cy="17.9" r="2.7" />
      <circle cx="16.5" cy="15.7" r="2.7" {...soft} />
      <circle cx="16.5" cy="15.7" r="2.7" />
    </IconBase>
  );
}

export function Disc3(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.6" {...soft} />
      <circle cx="12" cy="12" r="8.6" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 5.6a6.4 6.4 0 0 1 6.4 6.4" />
      <path d="M12 18.4A6.4 6.4 0 0 1 5.6 12" />
    </IconBase>
  );
}

export function RotateCcw(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.2 12a7.8 7.8 0 1 0 2.4-5.6" />
      <path d="M3.6 4.6v4.6h4.6" />
    </IconBase>
  );
}

export function RefreshCw(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.2 12a8.2 8.2 0 0 1-13.9 5.9" />
      <path d="M3.8 12a8.2 8.2 0 0 1 13.9-5.9" />
      <path d="M17.2 2.9v3.4h-3.4" />
      <path d="M6.8 21.1v-3.4h3.4" />
    </IconBase>
  );
}

// ---------------------------------------------------------------------------
// NOI DUNG / TINH NANG
// ---------------------------------------------------------------------------

export function Gift(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.6" y="9.2" width="16.8" height="11.2" rx="2.4" {...soft} />
      <rect x="3.6" y="9.2" width="16.8" height="11.2" rx="2.4" />
      <path d="M3.2 6.2a1.8 1.8 0 0 1 1.8-1.8h14a1.8 1.8 0 0 1 1.8 1.8v1.6a1.4 1.4 0 0 1-1.4 1.4H4.6a1.4 1.4 0 0 1-1.4-1.4z" />
      <path d="M12 9.2v11.2" />
      <path d="M12 4.4c-1.5-2.3-4.2-2.6-4.8-1.1-.6 1.5 1.6 2.5 4.8 1.1zM12 4.4c1.5-2.3 4.2-2.6 4.8-1.1.6 1.5-1.6 2.5-4.8 1.1z" />
    </IconBase>
  );
}

export function Heart(props: IconProps) {
  const solid = isSolid(props.fill);
  const path =
    'M12 20.2S3.4 15.2 3.4 9.3a4.7 4.7 0 0 1 8.6-2.6 4.7 4.7 0 0 1 8.6 2.6c0 5.9-8.6 10.9-8.6 10.9z';
  return (
    <IconBase {...props}>
      {!solid && <path d={path} {...soft} />}
      <path d={path} fill={solid ? 'currentColor' : 'none'} />
    </IconBase>
  );
}

export function Star(props: IconProps) {
  const solid = isSolid(props.fill);
  const path = 'M12 3.6l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z';
  return (
    <IconBase {...props}>
      {!solid && <path d={path} {...soft} />}
      <path d={path} fill={solid ? 'currentColor' : 'none'} />
    </IconBase>
  );
}

export function Sparkles(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10.6 3.8l1.8 4.6 4.6 1.8-4.6 1.8-1.8 4.6-1.8-4.6L4.2 10.2l4.6-1.8z" {...soft} />
      <path d="M10.6 3.8l1.8 4.6 4.6 1.8-4.6 1.8-1.8 4.6-1.8-4.6L4.2 10.2l4.6-1.8z" />
      <path d="M17.6 14.6l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" />
    </IconBase>
  );
}

export function PartyPopper(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.4 20.6l3.3-8.9 5.6 5.6z" {...soft} />
      <path d="M3.4 20.6l3.3-8.9 5.6 5.6z" />
      <path d="M14.2 9.8l1.6-1.6" />
      <path d="M16.6 6.2l1.1-1.1M19.4 9.6l1.1-1.1M12.2 5.4l.6-1.5M19 12.6l1.5-.6" />
      <path d="M14.9 12.5l.01.01" strokeWidth={2.4} />
      <path d="M17.7 15.3l.01.01" strokeWidth={2.4} />
    </IconBase>
  );
}

export function Scissors(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="6.4" cy="6.6" r="2.6" {...soft} />
      <circle cx="6.4" cy="6.6" r="2.6" />
      <circle cx="6.4" cy="17.4" r="2.6" {...soft} />
      <circle cx="6.4" cy="17.4" r="2.6" />
      <path d="M8.4 8.4l11.4 10.8M8.4 15.6L19.8 4.8" />
    </IconBase>
  );
}

export function Package(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.6 8.3L12 4.1l8.4 4.2v7.4L12 19.9l-8.4-4.2z" {...soft} />
      <path d="M3.6 8.3L12 4.1l8.4 4.2v7.4L12 19.9l-8.4-4.2z" />
      <path d="M3.6 8.3L12 12.5l8.4-4.2" />
      <path d="M12 12.5V19.9" />
    </IconBase>
  );
}

export function PackageOpen(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.6 9.6L12 5.4l8.4 4.2v6.1L12 19.9l-8.4-4.2z" {...soft} />
      <path d="M3.6 9.6L12 5.4l8.4 4.2v6.1L12 19.9l-8.4-4.2z" />
      <path d="M3.6 9.6L12 13.8l8.4-4.2" />
      <path d="M12 13.8V19.9" />
      <path d="M12 5.4L8.2 3.4M12 5.4l3.8-2" />
    </IconBase>
  );
}

export function Wand2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.4 19.6L14.8 9.2" />
      <path d="M13.2 7.6l3.2 3.2" />
      <path d="M18.4 3.6v3.4M16.7 5.3h3.4" />
      <path d="M19.8 11.2v2.4M18.6 12.4h2.4" />
      <path d="M6.2 5.2l.9 1.8 1.8.9-1.8.9-.9 1.8-.9-1.8L3.5 7.9l1.8-.9z" />
    </IconBase>
  );
}

export function Palette(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M12 3.6a8.4 8.4 0 1 0 0 16.8c1.3 0 1.9-.9 1.9-1.9 0-1.6 1-2.3 2.4-2.3h1.4a3.1 3.1 0 0 0 3.1-3.1A8.7 8.7 0 0 0 12 3.6z"
        {...soft}
      />
      <path d="M12 3.6a8.4 8.4 0 1 0 0 16.8c1.3 0 1.9-.9 1.9-1.9 0-1.6 1-2.3 2.4-2.3h1.4a3.1 3.1 0 0 0 3.1-3.1A8.7 8.7 0 0 0 12 3.6z" />
      <path d="M8.1 9.4h.01M11.2 7.6h.01M15 8.6h.01M7.4 13.4h.01" strokeWidth={2.4} />
    </IconBase>
  );
}

export function LayoutTemplate(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.6" {...soft} />
      <rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.6" />
      <path d="M3.4 9.6h17.2" />
      <path d="M10.4 9.6v10" />
    </IconBase>
  );
}

export function Eye(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M2.6 12S6.1 5.8 12 5.8 21.4 12 21.4 12 17.9 18.2 12 18.2 2.6 12 2.6 12z" {...soft} />
      <path d="M2.6 12S6.1 5.8 12 5.8 21.4 12 21.4 12 17.9 18.2 12 18.2 2.6 12 2.6 12z" />
      <circle cx="12" cy="12" r="2.9" />
    </IconBase>
  );
}

export function PenLine(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.2 19.8l1-4.2L16.3 4.5a2.4 2.4 0 0 1 3.4 3.4L8.6 19 4.2 19.8z" {...soft} />
      <path d="M4.2 19.8l1-4.2L16.3 4.5a2.4 2.4 0 0 1 3.4 3.4L8.6 19 4.2 19.8z" />
      <path d="M14.6 6.2l3.4 3.4" />
      <path d="M4.2 22.2h9" />
    </IconBase>
  );
}

export function Dice5(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.2" {...soft} />
      <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.2" />
      <path d="M8.6 8.6h.01M15.4 8.6h.01M12 12h.01M8.6 15.4h.01M15.4 15.4h.01" strokeWidth={2.6} />
    </IconBase>
  );
}

export function Zap(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M13.4 2.8L4.8 13.4h6.2l-.8 7.8 8.6-10.6h-6.2z" {...soft} />
      <path d="M13.4 2.8L4.8 13.4h6.2l-.8 7.8 8.6-10.6h-6.2z" />
    </IconBase>
  );
}

export function Camera(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="2.9" y="6.9" width="18.2" height="12.4" rx="3" {...soft} />
      <rect x="2.9" y="6.9" width="18.2" height="12.4" rx="3" />
      <path d="M8.6 6.9l1.5-2.3h3.8l1.5 2.3" />
      <circle cx="12" cy="13.1" r="3.4" />
    </IconBase>
  );
}

export function ImagePlus(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4.6" width="18" height="14.8" rx="3" {...soft} />
      <rect x="3" y="4.6" width="18" height="14.8" rx="3" />
      <path d="M3.6 16.8l4.3-4a2 2 0 0 1 2.7 0l4.6 4.4" />
      <path d="M17.6 4.6v4.6M15.3 6.9h4.6" />
      <path d="M8.4 9.4h.01" strokeWidth={2.4} />
    </IconBase>
  );
}

export function Upload(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 16.4V4.2" />
      <path d="M7.4 8.8L12 4.2l4.6 4.6" />
      <path d="M4.4 15.2v3a2.6 2.6 0 0 0 2.6 2.6h10a2.6 2.6 0 0 0 2.6-2.6v-3" />
    </IconBase>
  );
}

export function Trash2(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.4 6.8h15.2" />
      <path d="M9.4 6.8V5.2a1.4 1.4 0 0 1 1.4-1.4h2.4a1.4 1.4 0 0 1 1.4 1.4v1.6" />
      <path d="M6.6 6.8l.8 12.1a2 2 0 0 0 2 1.9h5.2a2 2 0 0 0 2-1.9l.8-12.1" {...soft} />
      <path d="M6.6 6.8l.8 12.1a2 2 0 0 0 2 1.9h5.2a2 2 0 0 0 2-1.9l.8-12.1" />
      <path d="M10.2 10.6v6M13.8 10.6v6" />
    </IconBase>
  );
}

export function Home(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 10.4L12 3.8l8 6.6v8.6a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19z" {...soft} />
      <path d="M4 10.4L12 3.8l8 6.6v8.6a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19z" />
      <path d="M9.4 21.2v-6.4h5.2v6.4" />
    </IconBase>
  );
}

export function X(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6.4 6.4l11.2 11.2M17.6 6.4L6.4 17.6" />
    </IconBase>
  );
}
