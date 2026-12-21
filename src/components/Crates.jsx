import { CRATES } from '../data.js';

export default function Crates() {
  return (
    <section id="crates" className="border-b border-seam">
      <div className="wrap py-14 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-700 md:text-3xl">Коробки в зале</h2>
          <p className="max-w-md text-sm text-dust">
            Цена — «от» за пластинку в указанном состоянии. Точный грейд каждой — на цене в зале.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CRATES.map(c => (
            <li key={c.id} className="group overflow-hidden rounded-lg border border-seam bg-coal">
              <div className="overflow-hidden">
                <img
                  src={c.img} alt={c.alt} loading="lazy"
                  width="640" height="420"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 p-4">
                <div>
                  <h3 className="font-600 text-bone">{c.genre}</h3>
                  <p className="mt-1 text-xs text-dust">{c.count} пластинок в коробках</p>
                </div>
                <p className="font-display text-lg font-700 text-label">от {c.from} ₽</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
