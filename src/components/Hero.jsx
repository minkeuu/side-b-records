import heroStore from '../assets/img/hero-store.jpg';

export default function Hero() {
  return (
    <section id="top" className="border-b border-seam">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="mb-5 text-xs font-600 tracking-[0.2em] text-label uppercase">
            Магазин винила и листендинг-бар · Москва
          </p>
          <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.08] font-700 text-balance">
            Винил, который можно послушать до покупки
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-dust md:text-lg">
            Сорок лет мы отбираем пластинки по состоянию, а не по остаткам на складе.
            В зале — вертушка, усилитель и кресло: поставьте свою сторону и послушайте,
            как это звучит у нас, прежде чем унести домой.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#crates" className="rounded-full bg-label px-6 py-3 text-sm font-600 text-vinyl transition-colors hover:bg-label-deep">
              Смотреть коробки
            </a>
            <a href="#sessions" className="rounded-full border border-seam px-6 py-3 text-sm font-600 text-bone transition-colors hover:border-groove">
              Афиша сессий
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-seam pt-6 md:gap-6">
            <div className="min-w-0">
              <dt className="text-xs text-dust">Позиций в залах</dt>
              <dd className="font-display text-lg font-700 text-bone md:text-2xl">4 200</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-dust">Сессий в год</dt>
              <dd className="font-display text-lg font-700 text-bone md:text-2xl">120</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs text-dust">Состояние</dt>
              <dd className="font-display text-lg font-700 text-bone md:text-2xl">Mint → VG</dd>
            </div>
          </dl>
        </div>
        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-seam">
            <img
              src={heroStore}
              alt="Зал магазина винила: стеллажи с пластинками и вертушка на переднем плане"
              width="900" height="1200"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs text-dust">
            Новое поступление приехало в коробках: слушаем, греним и расставляем по залу.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
