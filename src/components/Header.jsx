export default function Header() {
  const links = [
    ['Коробки', '#crates'],
    ['Сессии', '#sessions'],
    ['Сервис', '#services'],
 ['Контакты', '#contacts'],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-seam bg-vinyl/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="13" fill="none" stroke="currentColor" strokeWidth="2" className="text-bone" />
            <circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="1" className="text-dust" />
            <circle cx="14" cy="14" r="3.5" className="fill-label" />
          </svg>
          <span className="font-display text-sm font-700 tracking-wide">СТОРОНА&nbsp;Б</span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-dust transition-colors hover:text-bone">{label}</a>
          ))}
        </nav>
        <a href="#contacts" className="rounded-full bg-label px-4 py-2 text-sm font-600 text-vinyl transition-colors hover:bg-label-deep">
          Забронировать вертушку
        </a>
      </div>
    </header>
  );
}
