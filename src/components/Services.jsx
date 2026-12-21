import { SERVICES } from '../data.js';

export default function Services() {
  return (
    <section id="services" className="border-b border-seam">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <h2 className="font-display text-2xl font-700 md:text-3xl">Сервис</h2>
          <p className="mt-4 text-sm leading-relaxed text-dust">
            Пластинка живёт дольше игрока. Поэтому мойка, правка и честный грейд —
            не допродажа, а часть работы магазина.
          </p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {SERVICES.map(([title, note], i) => (
            <li key={title} className="border-t border-seam pt-4">
              <p className="font-display text-sm font-700 text-label">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-600 text-bone">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-dust">{note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
