import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OUT_DIR = path.resolve('assets/covers');
fs.mkdirSync(OUT_DIR, { recursive: true });

const covers = [
  { id: 1490, file: 'adhd-planning-workbook-fa-cover.png', dir: 'rtl', lang: 'fa', badge: 'دفترچه دیجیتال · ۳۲ صفحه A4', title: 'سیستم برنامه‌ریزی روزانه و هفتگی سازگار با ADHD', subtitle: 'نسخه فارسی · قابل چاپ و سازگار با تبلت', meta: '9 USDT / USDC · Ethereum', accent: '#9A7852', theme: 'slate-dark', icon: 'grid' },
  { id: 1491, file: 'adhd-planning-workbook-en-cover.png', dir: 'ltr', lang: 'en', badge: 'DIGITAL WORKBOOK · 32 PAGES A4', title: 'The ADHD-Friendly Daily & Weekly Planning System', subtitle: 'English Edition · Printable & Tablet-Friendly', meta: '9 USDT / USDC · Ethereum', accent: '#9A7852', theme: 'slate-dark', icon: 'grid' },
  { id: 1492, file: 'adhd-planning-workbook-ru-cover.png', dir: 'ltr', lang: 'ru', badge: 'РАБОЧАЯ ТЕТРАДЬ · 32 СТР. A4', title: 'Система планирования для ADHD', subtitle: 'Русская версия · Для печати и планшета', meta: '9 USDT / USDC · Ethereum', accent: '#9A7852', theme: 'slate-dark', icon: 'grid' },
  { id: 1493, file: 'adhd-planning-workbook-de-cover.png', dir: 'ltr', lang: 'de', badge: 'ARBEITSBUCH · 32 SEITEN A4', title: 'ADHS-Planungssystem', subtitle: 'Deutsche Ausgabe · Druck- & tabletfreundlich', meta: '9 USDT / USDC · Ethereum', accent: '#9A7852', theme: 'slate-dark', icon: 'grid' },
  { id: 1494, file: 'healthy-boundaries-workbook-ru-cover.png', dir: 'ltr', lang: 'ru', badge: 'РАБОЧАЯ ТЕТРАДЬ · 32 СТР. A4', title: 'Любовь без потери себя', subtitle: 'Здоровые границы с семьёй · Русская версия', meta: '9 USDT / USDC · Ethereum', accent: '#4F7A70', theme: 'clinical-light', icon: 'shield' },
  { id: 1495, file: 'healthy-boundaries-workbook-en-cover.png', dir: 'ltr', lang: 'en', badge: 'DIGITAL WORKBOOK · 32 PAGES A4', title: 'Love Without Losing Yourself', subtitle: 'Healthy Boundaries with Family · English Edition', meta: '9 USDT / USDC · Ethereum', accent: '#4F7A70', theme: 'clinical-light', icon: 'shield' },
  { id: 1496, file: 'healthy-boundaries-workbook-de-cover.png', dir: 'ltr', lang: 'de', badge: 'ARBEITSBUCH · 32 SEITEN A4', title: 'Liebe ohne sich selbst zu verlieren', subtitle: 'Gesunde Grenzen in der Familie · Deutsche Ausgabe', meta: '9 USDT / USDC · Ethereum', accent: '#4F7A70', theme: 'clinical-light', icon: 'shield' },
  { id: 1497, file: 'healthy-boundaries-workbook-fa-cover.png', dir: 'rtl', lang: 'fa', badge: 'دفترچه دیجیتال · ۳۲ صفحه A4', title: 'ارتباط، بدون ازدست‌دادن خودت', subtitle: 'مرزگذاری سالم با خانواده · نسخه فارسی', meta: '9 USDT / USDC · Ethereum', accent: '#4F7A70', theme: 'clinical-light', icon: 'shield' },
  { id: 1172, file: 'support-coffee-cake-cover.png', dir: 'rtl', lang: 'fa', badge: 'حمایت اختیاری از تولید محتوا', title: 'یه قهوه و کیک مهمونم کن', subtitle: 'حمایت از ترجمه و خوانش‌های صوتی دوزبانه', meta: '۴۵۰ هزار تومان', accent: '#9A7852', theme: 'warm-slate', icon: 'coffee-cake' },
  { id: 1173, file: 'support-coffee-cover.png', dir: 'rtl', lang: 'fa', badge: 'حمایت اختیاری از تولید محتوا', title: 'یه قهوه مهمونم کن', subtitle: 'حمایت از ترجمه و خوانش‌های صوتی دوزبانه', meta: '۲۶۰ هزار تومان', accent: '#9A7852', theme: 'warm-slate', icon: 'coffee' },
  { id: 1174, file: 'support-latte-cover.png', dir: 'rtl', lang: 'fa', badge: 'حمایت اختیاری از تولید محتوا', title: 'یه لته مهمونم کن', subtitle: 'حمایت از ترجمه و خوانش‌های صوتی دوزبانه', meta: '۳۲۰ هزار تومان', accent: '#9A7852', theme: 'warm-slate', icon: 'latte' }
];

function iconSvg(kind, accent) {
  if (kind === 'grid') return `<svg viewBox="0 0 120 120" width="120" height="120" fill="none"><rect x="14" y="14" width="40" height="40" rx="10" stroke="${accent}" stroke-width="3" fill="${accent}22"/><rect x="66" y="14" width="40" height="40" rx="10" stroke="rgba(255,255,255,0.45)" stroke-width="2.5"/><rect x="14" y="66" width="40" height="40" rx="10" stroke="rgba(255,255,255,0.45)" stroke-width="2.5"/><rect x="66" y="66" width="40" height="40" rx="10" stroke="${accent}" stroke-width="3" fill="${accent}15"/><path d="M26 34l6 6 12-13" stroke="${accent}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  if (kind === 'shield') return `<svg viewBox="0 0 120 120" width="120" height="120" fill="none"><circle cx="60" cy="60" r="46" stroke="${accent}" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.5"/><circle cx="60" cy="60" r="32" stroke="${accent}" stroke-width="3" fill="${accent}18"/><circle cx="60" cy="60" r="14" fill="${accent}" opacity="0.85"/></svg>`;
  if (kind === 'coffee-cake') return `<svg viewBox="0 0 120 120" width="120" height="120" fill="none"><path d="M22 52h44v26a18 18 0 0 1-18 18H40a18 18 0 0 1-18-18V52z" stroke="${accent}" stroke-width="3" fill="${accent}20"/><path d="M66 58h8a9 9 0 0 1 0 18h-8" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M36 38c0-6 5-6 5-12M48 38c0-6 5-6 5-12" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/><path d="M74 96h30L98 68H80l-6 28z" stroke="${accent}" stroke-width="3" fill="${accent}18" stroke-linejoin="round"/><circle cx="89" cy="64" r="4" fill="${accent}"/></svg>`;
  if (kind === 'latte') return `<svg viewBox="0 0 120 120" width="120" height="120" fill="none"><path d="M30 46h52v32a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22V46z" stroke="${accent}" stroke-width="3" fill="${accent}20"/><path d="M82 54h10a10 10 0 0 1 0 20H82" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M44 34c0-5 6-5 6-10M58 34c0-5 6-5 6-10" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/><path d="M48 64c4-5 12-5 16 0-4 6-12 6-16 0z" fill="${accent}" opacity="0.8"/></svg>`;
  return `<svg viewBox="0 0 120 120" width="120" height="120" fill="none"><path d="M28 48h54v28a20 20 0 0 1-20 20H48a20 20 0 0 1-20-20V48z" stroke="${accent}" stroke-width="3" fill="${accent}20"/><path d="M82 56h10a9 9 0 0 1 0 18H82" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M45 34c0-6 5-6 5-12M60 34c0-6 5-6 5-12" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/></svg>`;
}

function buildHtml(c) {
  const isLight = c.theme === 'clinical-light';
  const isWarm = c.theme === 'warm-slate';
  const bg = isLight ? 'linear-gradient(135deg,#F8FAFC 0%,#EEF2F5 100%)' : isWarm ? 'linear-gradient(135deg,#1E242B 0%,#151A20 100%)' : 'linear-gradient(135deg,#182230 0%,#0F172A 100%)';
  const textPrimary = isLight ? '#15221C' : '#F8FAFC';
  const textMuted = isLight ? '#475569' : '#CBD5E1';
  const cardBorder = isLight ? 'rgba(21,34,28,0.10)' : 'rgba(255,255,255,0.12)';
  const pillBg = isLight ? 'rgba(79,122,112,0.12)' : 'rgba(154,120,82,0.18)';
  const fontFamily = c.lang === 'fa' ? "'Vazirmatn',system-ui,sans-serif" : "'Inter','Noto Sans',system-ui,sans-serif";
  const align = c.dir === 'rtl' ? 'right' : 'left';
  const edge = c.dir === 'rtl' ? 'right' : 'left';
  const opp = c.dir === 'rtl' ? 'left' : 'right';
  return `<!doctype html><html lang="${c.lang}" dir="${c.dir}"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;700;800&display=swap" rel="stylesheet"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1040px;height:780px;overflow:hidden;font-family:${fontFamily};background:${bg};color:${textPrimary}}.canvas{position:relative;width:1040px;height:780px;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}.frame{position:absolute;inset:28px;border:1px solid ${cardBorder};border-radius:24px;pointer-events:none}.glow{position:absolute;width:420px;height:420px;border-radius:999px;background:radial-gradient(circle,${c.accent}24 0%,transparent 70%);top:-110px;${opp}:-80px;pointer-events:none}.top{display:flex;justify-content:space-between;align-items:center;z-index:2}.badge{display:inline-flex;align-items:center;padding:10px 20px;border-radius:999px;background:${pillBg};color:${c.accent};font-size:20px;font-weight:700}.main{display:flex;align-items:center;justify-content:space-between;gap:48px;z-index:2;flex:1;padding:24px 0}.copy{flex:1;text-align:${align};border-${edge}:6px solid ${c.accent};padding-${edge}:34px}h1{font-size:${c.title.length > 34 ? '44px' : '54px'};line-height:1.28;font-weight:800;margin-bottom:24px}.sub{font-size:26px;line-height:1.5;color:${textMuted};font-weight:500}.icon-wrap{width:196px;height:196px;border-radius:28px;border:1px solid ${cardBorder};background:${isLight ? '#FFFFFF' : 'rgba(255,255,255,0.04)'};display:flex;align-items:center;justify-content:center;flex-shrink:0}.footer{display:flex;justify-content:space-between;align-items:center;z-index:2;padding-top:22px;border-top:1px solid ${cardBorder}}.price{font-size:24px;font-weight:700;color:${c.accent}}.brand{font-size:22px;font-weight:600;color:${textMuted};direction:ltr;letter-spacing:.04em}</style></head><body><div class="canvas"><div class="frame"></div><div class="glow"></div><div class="top"><div class="badge">${c.badge}</div><div class="brand">hamidhmk.ir</div></div><div class="main"><div class="copy"><h1>${c.title}</h1><div class="sub">${c.subtitle}</div></div><div class="icon-wrap">${iconSvg(c.icon, c.accent)}</div></div><div class="footer"><div class="price">${c.meta}</div><div class="brand">${c.dir === 'rtl' ? 'حمید کتابفروش' : 'Hamid Ketabforoosh'}</div></div></div></body></html>`;
}

const chrome = ['google-chrome', 'chromium', 'chromium-browser'].find((bin) => {
  try { execFileSync('which', [bin], { stdio: 'ignore' }); return true; } catch { return false; }
});
if (!chrome) throw new Error('No Chromium binary found');

for (const c of covers) {
  const htmlPath = path.join('/tmp', `${c.id}.html`);
  const outPath = path.join(OUT_DIR, c.file);
  fs.writeFileSync(htmlPath, buildHtml(c), 'utf8');
  execFileSync(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1040,780', '--virtual-time-budget=4000',
    `--screenshot=${outPath}`, `file://${htmlPath}`
  ], { stdio: 'inherit' });
  console.log(`Rendered ${outPath}`);
}
