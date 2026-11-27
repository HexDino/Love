'use client';

// ============================================================================
// LoveBox 3D - BO "MARK" (huy hieu minh hoa) thay cho emoji
// ----------------------------------------------------------------------------
// Truoc day the chon kieu trinh dien dung emoji (🌌 🎞️ 🎤 ...). Emoji do he
// dieu hanh ve, moi may mot kieu, co may thieu glyph (ra o vuong) -> nhin
// "khong chuyen nghiep" va khong dong nhat.
//
// Bo nay ve rieng tung bieu tuong theo cung mot he thong voi bo icon:
//   - Khung 32x32, vung an toan 4..28, net 1.7, round cap/join.
//   - Khoi nen mo (fillOpacity 0.13) + net ro.
//   - 100% currentColor -> an mau theo chu de / theo the.
//   - Kich thuoc dung: 24 (do tuong nguoi nhan), 28 (the nho trong chip),
//     32 (the chon kieu, hop qua demo), 40/44 (huy hieu lon tren Hero).
//     KHONG ve mark 32x32 o co 14-16px: noi dung se ra khoi mo, khong doc duoc.
// ============================================================================

import React from 'react';
import type { TemplateStyle, TemplateGroup, ThemeId, WishAudience } from '@/lib/constants';

const soft = { fill: 'currentColor', fillOpacity: 0.13, stroke: 'none' } as const;

function MarkBase({ size = 32, children }: { size?: number; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// 9 KIEU TRINH DIEN
// ---------------------------------------------------------------------------

export function TemplateMark({ id, size = 32 }: { id: TemplateStyle; size?: number }) {
  return <MarkBase size={size}>{TEMPLATE_ART[id]}</MarkBase>;
}

const TEMPLATE_ART: Record<TemplateStyle, React.ReactNode> = {
  // Tinh cau: quy dao nghieng + hanh tinh + ngoi sao
  'galaxy-3d': (
    <>
      <ellipse cx="16" cy="17" rx="12" ry="5.4" transform="rotate(-18 16 17)" />
      <circle cx="16" cy="17" r="4.4" {...soft} />
      <circle cx="16" cy="17" r="4.4" />
      <path d="M25.6 7.4l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" />
      <path d="M6.4 11.4h.01" strokeWidth={2.4} />
    </>
  ),

  // Dia than + tam hinh Polaroid
  'polaroid-vinyl': (
    <>
      <circle cx="12.4" cy="18.6" r="8.2" {...soft} />
      <circle cx="12.4" cy="18.6" r="8.2" />
      <circle cx="12.4" cy="18.6" r="1.9" />
      <path d="M12.4 13.2a5.4 5.4 0 0 1 5.4 5.4" />
      <rect x="18.4" y="4.6" width="9.6" height="11.4" rx="1.6" transform="rotate(9 23.2 10.3)" {...soft} />
      <rect x="18.4" y="4.6" width="9.6" height="11.4" rx="1.6" transform="rotate(9 23.2 10.3)" />
      <path d="M20.4 9.6l2.4 2.6 1.6-1.8" transform="rotate(9 23.2 10.3)" />
    </>
  ),

  // San khau: cot nhac + den chieu
  'neon-equalizer': (
    <>
      <path d="M9 8.6L5.4 16h5.2z" {...soft} />
      <path d="M9 8.6L5.4 16h5.2z" />
      <path d="M23 8.6L26.6 16h-5.2z" {...soft} />
      <path d="M23 8.6L26.6 16h-5.2z" />
      <rect x="8.6" y="19" width="2.8" height="6" rx="1.4" {...soft} />
      <rect x="8.6" y="19" width="2.8" height="6" rx="1.4" />
      <rect x="13.2" y="15.6" width="2.8" height="9.4" rx="1.4" {...soft} />
      <rect x="13.2" y="15.6" width="2.8" height="9.4" rx="1.4" />
      <rect x="17.8" y="18.2" width="2.8" height="6.8" rx="1.4" {...soft} />
      <rect x="17.8" y="18.2" width="2.8" height="6.8" rx="1.4" />
      <rect x="22.4" y="20.4" width="2.8" height="4.6" rx="1.4" {...soft} />
      <rect x="22.4" y="20.4" width="2.8" height="4.6" rx="1.4" />
    </>
  ),

  // Bang cassette: vo + 2 cuon bang
  'cassette-tape': (
    <>
      <rect x="3.4" y="8.4" width="25.2" height="15.4" rx="3.2" {...soft} />
      <rect x="3.4" y="8.4" width="25.2" height="15.4" rx="3.2" />
      <rect x="7.6" y="12" width="16.8" height="5.2" rx="1.6" />
      <circle cx="11.6" cy="18.6" r="2.6" {...soft} />
      <circle cx="11.6" cy="18.6" r="2.6" />
      <circle cx="20.4" cy="18.6" r="2.6" {...soft} />
      <circle cx="20.4" cy="18.6" r="2.6" />
      <path d="M14.6 18.6h2.8" />
      <path d="M6.4 11.6h.01M25.6 20.6h.01" strokeWidth={2.4} />
    </>
  ),

  // Hop nhac xoay: mai vong + truc + 2 khung anh treo
  'music-box': (
    <>
      <path d="M16 4.4l11.4 8.2H4.6z" {...soft} />
      <path d="M16 4.4l11.4 8.2H4.6z" />
      <path d="M16 12.6v13.8" />
      <rect x="6.2" y="15" width="6.4" height="7.4" rx="1.4" {...soft} />
      <rect x="6.2" y="15" width="6.4" height="7.4" rx="1.4" />
      <rect x="19.4" y="15" width="6.4" height="7.4" rx="1.4" {...soft} />
      <rect x="19.4" y="15" width="6.4" height="7.4" rx="1.4" />
      <path d="M10.4 26.4h11.2" />
      <path d="M16 4.4V1.8" />
    </>
  ),

  // May hat: ken loa + than may + tay kim
  gramophone: (
    <>
      <path d="M9.6 21.4V15a7.4 7.4 0 0 1 14.8 0v3.4h-4.2v-3.4a3.2 3.2 0 0 0-6.4 0v6.4z" {...soft} />
      <path d="M9.6 21.4V15a7.4 7.4 0 0 1 14.8 0v3.4h-4.2v-3.4a3.2 3.2 0 0 0-6.4 0v6.4z" />
      <path d="M6.4 24.6h19.2a2 2 0 0 0 2-2v-1.2H4.4v1.2a2 2 0 0 0 2 2z" {...soft} />
      <path d="M6.4 24.6h19.2a2 2 0 0 0 2-2v-1.2H4.4v1.2a2 2 0 0 0 2 2z" />
      <path d="M12.4 21.4l-3.6 3.2" />
      <path d="M26.6 10.4l2.2-2.6" />
    </>
  ),

  // Cau guong: day treo + cau + luoi kinh
  'disco-ball': (
    <>
      <path d="M16 1.8v5" />
      <circle cx="16" cy="18.2" r="9.4" {...soft} />
      <circle cx="16" cy="18.2" r="9.4" />
      <path d="M6.6 18.2h18.8" />
      <path d="M8.4 13.6c2 1.2 4.7 1.9 7.6 1.9s5.6-.7 7.6-1.9" />
      <path d="M8.4 22.8c2-1.2 4.7-1.9 7.6-1.9s5.6.7 7.6 1.9" />
      <path d="M16 8.8c-2.6 2.4-3.9 5.6-3.9 9.4s1.3 7 3.9 9.4" />
      <path d="M16 8.8c2.6 2.4 3.9 5.6 3.9 9.4s-1.3 7-3.9 9.4" />
    </>
  ),

  // Bay tinh yeu: trai tim + mui ten lech huong
  'sweet-trap': (
    <>
      <path d="M16 27.4S5.4 21.2 5.4 13.9a5.9 5.9 0 0 1 10.6-3.3 5.9 5.9 0 0 1 10.6 3.3c0 7.3-10.6 13.5-10.6 13.5z" {...soft} />
      <path d="M16 27.4S5.4 21.2 5.4 13.9a5.9 5.9 0 0 1 10.6-3.3 5.9 5.9 0 0 1 10.6 3.3c0 7.3-10.6 13.5-10.6 13.5z" />
      <path d="M19.8 15.6l6.6-6.4" />
      <path d="M22.2 7.8l4.2 1.4-1.4 4.2" />
      <path d="M9.2 14.2c.8-1.2 1.9-1.8 3-1.6" />
    </>
  ),

  // Tui mu: tui + day thun + tia sang
  'blindbox-2010': (
    <>
      <path d="M6.4 12.6h19.2l-1.8 12.2a3 3 0 0 1-3 2.6H11.2a3 3 0 0 1-3-2.6z" {...soft} />
      <path d="M6.4 12.6h19.2l-1.8 12.2a3 3 0 0 1-3 2.6H11.2a3 3 0 0 1-3-2.6z" />
      <path d="M8.8 12.6L6.6 7.4l9.4-3.6 9.4 3.6-2.2 5.2" />
      <path d="M13.6 12.6l2.4 3.4 2.4-3.4" />
      <path d="M16 20.4v3.6" />
      <path d="M16 3.8v-2" />
    </>
  )
};

// ---------------------------------------------------------------------------
// 3 NHOM (chip loc)
// ---------------------------------------------------------------------------

export function GroupMark({ id, size = 16 }: { id: TemplateGroup; size?: number }) {
  return <MarkBase size={size}>{GROUP_ART[id]}</MarkBase>;
}

const GROUP_ART: Record<TemplateGroup, React.ReactNode> = {
  music: (
    <>
      <path d="M5.6 18.4v-4.2a10.4 10.4 0 0 1 20.8 0v4.2" />
      <rect x="4" y="17.4" width="4.6" height="8.2" rx="2.3" {...soft} />
      <rect x="4" y="17.4" width="4.6" height="8.2" rx="2.3" />
      <rect x="23.4" y="17.4" width="4.6" height="8.2" rx="2.3" {...soft} />
      <rect x="23.4" y="17.4" width="4.6" height="8.2" rx="2.3" />
    </>
  ),
  romance: (
    <>
      <path d="M16 27.4S5.4 21.2 5.4 13.9a5.9 5.9 0 0 1 10.6-3.3 5.9 5.9 0 0 1 10.6 3.3c0 7.3-10.6 13.5-10.6 13.5z" {...soft} />
      <path d="M16 27.4S5.4 21.2 5.4 13.9a5.9 5.9 0 0 1 10.6-3.3 5.9 5.9 0 0 1 10.6 3.3c0 7.3-10.6 13.5-10.6 13.5z" />
    </>
  ),
  game: (
    <>
      <rect x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4" {...soft} />
      <rect x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4" />
      <path d="M11.2 11.2h.01M20.8 11.2h.01M16 16h.01M11.2 20.8h.01M20.8 20.8h.01" strokeWidth={3} />
    </>
  )
};

// ---------------------------------------------------------------------------
// 3 CHU DE MAU
// ---------------------------------------------------------------------------

export function ThemeMark({ id, size = 20 }: { id: ThemeId; size?: number }) {
  return <MarkBase size={size}>{THEME_ART[id]}</MarkBase>;
}

const THEME_ART: Record<ThemeId, React.ReactNode> = {
  'pastel-pink': (
    <>
      <circle cx="16" cy="10.4" r="3.4" {...soft} />
      <circle cx="16" cy="10.4" r="3.4" />
      <circle cx="10.4" cy="16" r="3.4" {...soft} />
      <circle cx="10.4" cy="16" r="3.4" />
      <circle cx="21.6" cy="16" r="3.4" {...soft} />
      <circle cx="21.6" cy="16" r="3.4" />
      <circle cx="16" cy="21.6" r="3.4" {...soft} />
      <circle cx="16" cy="21.6" r="3.4" />
      <circle cx="16" cy="16" r="2.4" {...soft} />
      <circle cx="16" cy="16" r="2.4" />
    </>
  ),
  'starry-night': (
    <>
      <path d="M20.8 19.4A9.6 9.6 0 0 1 12.6 5.6a9.6 9.6 0 1 0 8.2 13.8z" {...soft} />
      <path d="M20.8 19.4A9.6 9.6 0 0 1 12.6 5.6a9.6 9.6 0 1 0 8.2 13.8z" />
      <path d="M23.4 6.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      <path d="M6.4 8.6h.01" strokeWidth={2.6} />
    </>
  ),
  'warm-sunset': (
    <>
      <path d="M4.6 21.6a11.4 11.4 0 0 1 22.8 0z" {...soft} />
      <path d="M4.6 21.6a11.4 11.4 0 0 1 22.8 0z" />
      <path d="M16 5.4v2.8M7.6 9.4l2 2M24.4 9.4l-2 2" />
      <path d="M3.4 26.4h25.2" />
    </>
  )
};

// ---------------------------------------------------------------------------
// LOGO THUONG HIEU (hinh anh, khong con icon generic)
// ---------------------------------------------------------------------------

export function BrandMark({ size = 22 }: { size?: number }) {
  return (
    <MarkBase size={size}>
      {/* Hop qua mo + trai tim bay len + 2 tia sang */}
      <rect x="4.2" y="13.2" width="23.6" height="13.4" rx="3.2" {...soft} />
      <rect x="4.2" y="13.2" width="23.6" height="13.4" rx="3.2" />
      <path d="M4.2 17.2h23.6" />
      <path d="M16 13.2v13.4" />
      <path d="M16 13.2L11 8.4M16 13.2l5-4.8" />
      <path d="M16 8.6s-3-2-3-3.9a1.8 1.8 0 0 1 3-1.3 1.8 1.8 0 0 1 3 1.3c0 1.9-3 3.9-3 3.9z" {...soft} />
      <path d="M16 8.6s-3-2-3-3.9a1.8 1.8 0 0 1 3-1.3 1.8 1.8 0 0 1 3 1.3c0 1.9-3 3.9-3 3.9z" />
      <path d="M25.8 4.6l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7z" />
    </MarkBase>
  );
}

// ---------------------------------------------------------------------------
// 3 DOI TUONG NGUOI NHAN (kho goi y loi chuc)
// ---------------------------------------------------------------------------

export function AudienceMark({ id, size = 20 }: { id: WishAudience['id']; size?: number }) {
  return <MarkBase size={size}>{AUDIENCE_ART[id]}</MarkBase>;
}

const AUDIENCE_ART: Record<WishAudience['id'], React.ReactNode> = {
  // Nguoi yeu: hai trai tim long nhau
  lover: (
    <>
      <path d="M13 26.4S4.4 20.8 4.4 14.7a5.2 5.2 0 0 1 8.6-3.8 5.2 5.2 0 0 1 8.6 3.8c0 6.1-8.6 11.7-8.6 11.7z" {...soft} />
      <path d="M13 26.4S4.4 20.8 4.4 14.7a5.2 5.2 0 0 1 8.6-3.8 5.2 5.2 0 0 1 8.6 3.8c0 6.1-8.6 11.7-8.6 11.7z" />
      <path d="M20.4 21.8s-4.2-2.7-4.2-5.7a2.5 2.5 0 0 1 4.2-1.8 2.5 2.5 0 0 1 4.2 1.8c0 3-4.2 5.7-4.2 5.7z" {...soft} />
      <path d="M20.4 21.8s-4.2-2.7-4.2-5.7a2.5 2.5 0 0 1 4.2-1.8 2.5 2.5 0 0 1 4.2 1.8c0 3-4.2 5.7-4.2 5.7z" />
    </>
  ),
  // Crush: phong bi co trai tim niem
  crush: (
    <>
      <rect x="3.8" y="8.6" width="24.4" height="16.4" rx="3.2" {...soft} />
      <rect x="3.8" y="8.6" width="24.4" height="16.4" rx="3.2" />
      <path d="M4.8 10.4l11.2 7.6 11.2-7.6" />
      <path d="M16 6.6s-3.4-2.2-3.4-4.6a2 2 0 0 1 3.4-1.4 2 2 0 0 1 3.4 1.4c0 2.4-3.4 4.6-3.4 4.6z" {...soft} />
      <path d="M16 6.6s-3.4-2.2-3.4-4.6a2 2 0 0 1 3.4-1.4 2 2 0 0 1 3.4 1.4c0 2.4-3.4 4.6-3.4 4.6z" />
    </>
  ),
  // Me / chi: nhanh hoa tulip
  family: (
    <>
      <path d="M16 12.6a4.4 4.4 0 0 1 4.4 4.4c0 3.4-2 5.4-4.4 7.4-2.4-2-4.4-4-4.4-7.4a4.4 4.4 0 0 1 4.4-4.4z" {...soft} />
      <path d="M16 12.6a4.4 4.4 0 0 1 4.4 4.4c0 3.4-2 5.4-4.4 7.4-2.4-2-4.4-4-4.4-7.4a4.4 4.4 0 0 1 4.4-4.4z" />
      <path d="M16 24.4v5.2" />
      <path d="M16 27.2c-2.6 0-4.6-1.4-5.6-3.4 2.8-.8 4.6.4 5.6 3.4z" />
    </>
  )
};
