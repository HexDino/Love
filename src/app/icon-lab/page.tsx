// ============================================================================
// TRANG TAM DE KIEM TRA BO ICON - se bi xoa sau khi chup anh.
// ============================================================================

import * as Icons from '@/components/icons';
import { AudienceMark, BrandMark, GroupMark, TemplateMark, ThemeMark } from '@/components/icons/marks';
import { TEMPLATE_LIST, THEME_LIST, WISH_AUDIENCES, TEMPLATE_GROUPS } from '@/lib/constants';

const ICON_NAMES = Object.keys(Icons).filter(
  (name) => name !== 'IconBase' && typeof (Icons as Record<string, unknown>)[name] === 'function'
) as (keyof typeof Icons)[];

const SIZES = [14, 16, 18, 20, 24, 28, 32, 44];

export default function IconLab() {
  return (
    <main className="min-h-screen bg-white p-6 text-slate-900">
      <h1 className="text-2xl font-bold">Bộ icon — {ICON_NAMES.length} icon</h1>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-500">Thang kích thước</h2>
      <div className="mt-3 flex flex-wrap items-end gap-6">
        {SIZES.map((size) => (
          <div key={size} className="text-center">
            <Icons.Gift size={size} />
            <p className="mt-1 text-[10px] text-slate-500">{size}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-500">Toàn bộ icon</h2>
      <div className="mt-3 grid grid-cols-6 gap-4 sm:grid-cols-10">
        {ICON_NAMES.map((name) => {
          const Icon = (Icons as Record<string, React.ComponentType<{ size?: number }>>)[name];
          return (
            <div key={name} className="rounded-xl border border-slate-200 p-2 text-center">
              <div className="flex justify-center text-slate-700">
                <Icon size={24} />
              </div>
              <p className="mt-1 text-[9px] leading-tight text-slate-500">{name}</p>
            </div>
          );
        })}
      </div>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-500">Icon dạng đặc (fill)</h2>
      <div className="mt-3 flex flex-wrap gap-6 text-love-500">
        <div className="text-center">
          <Icons.Heart size={24} fill="currentColor" />
          <p className="mt-1 text-[9px]">Heart</p>
        </div>
        <div className="text-center">
          <Icons.Star size={24} fill="currentColor" />
          <p className="mt-1 text-[9px]">Star</p>
        </div>
        <div className="text-center">
          <Icons.Play size={24} fill="currentColor" />
          <p className="mt-1 text-[9px]">Play</p>
        </div>
      </div>

      <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-500">Mark 32×32</h2>
      <div className="mt-3 grid grid-cols-5 gap-4">
        {TEMPLATE_LIST.map((template) => (
          <div key={template.id} className="rounded-2xl border border-slate-200 p-3 text-center text-love-500">
            <div className="flex justify-center">
              <TemplateMark id={template.id} size={44} />
            </div>
            <p className="mt-2 text-[10px] leading-tight text-slate-600">{template.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-love-500 sm:grid-cols-4">
        {TEMPLATE_GROUPS.map((group) => (
          <div key={group.id} className="rounded-2xl border border-slate-200 p-3 text-center">
            <div className="flex justify-center">
              <GroupMark id={group.id} size={32} />
            </div>
            <p className="mt-2 text-[10px] text-slate-600">{group.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-love-500">
        {THEME_LIST.map((theme) => (
          <div key={theme.id} className="rounded-2xl border border-slate-200 p-3 text-center">
            <div className="flex justify-center">
              <ThemeMark id={theme.id} size={28} />
            </div>
            <p className="mt-2 text-[10px] text-slate-600">{theme.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-love-500">
        {WISH_AUDIENCES.map((audience) => (
          <div key={audience.id} className="rounded-2xl border border-slate-200 p-3 text-center">
            <div className="flex justify-center">
              <AudienceMark id={audience.id} size={24} />
            </div>
            <p className="mt-2 text-[10px] text-slate-600">{audience.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 inline-block rounded-2xl bg-gradient-to-br from-love-400 to-love-600 p-3 text-white">
        <BrandMark size={40} />
      </div>
    </main>
  );
}
