import { useState } from 'react';
import { SESSIONS } from '../data.js';

import sessionsTurntable from '../assets/img/sessions-turntable.jpg';


export default function Sessions() {
  const [booked, setBooked] = useState(() => new Set());
  const toggle = i => setBooked(prev => {
    const next = new Set(prev);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });
  return (
    <section id="sessions" className="border-b border-seam bg-coal/40">
      <div className="wrap py-14 lg:py-20">
        <h2 className="font-display text-2xl font-700 md:text-3xl">Сессии и афиша</h2>
        <p className="mt-3 max-w-xl text-sm text-dust">
          Вечера на вертушке: диджеи, клуб прослушивания, обмен пластинками.
          Бронь держим до начала, место у вертушки — по живой очереди.
        </p>
        <div className="mt-8 overflow-hidden rounded-lg border border-seam">
          <img
            src={sessionsTurntable}
            alt="Винтажный переносной проигрыватель в тёплом полутёмном свете"
            width="1400" height="467" loading="lazy"
            className="h-40 w-full object-cover md:h-56"
          />
        </div>
        <ul className="mt-10 divide-y divide-seam border-y border-seam">
          {SESSIONS.map((s, i) => (
            <li key={s.date} className="grid gap-3 py-6 md:grid-cols-[7rem_1fr_auto] md:items-center md:gap-8">
              <div>
                <p className="font-display text-3xl font-700 text-label">{s.date}</p>
                <p className="text-xs text-dust">{s.day}</p>
              </div>
              <div className="min-w-0">
                <h3 className="font-600 text-bone">{s.title}</h3>
                <p className="mt-1 text-sm text-dust">{s.place}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-sm text-dust">{s.price}</p>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={booked.has(i)}
                  className={`rounded-full px-4 py-2 text-sm font-600 transition-colors ${
                    booked.has(i)
                      ? 'bg-seam text-dust'
                      : 'bg-label text-vinyl hover:bg-label-deep'
                  }`}
                >
                  {booked.has(i) ? 'Забронировано ✓' : 'Забронировать'}
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-dust">
          Демонстрационная афиша: бронь хранится только в этой вкладке браузера.
        </p>
      </div>
    </section>
  );
}
