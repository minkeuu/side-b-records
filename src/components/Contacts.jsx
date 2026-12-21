import { useState } from 'react';

import contactsStore from '../assets/img/contacts-store.jpg';


export default function Contacts() {
  const [form, setForm] = useState({ name: '', phone: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const submit = e => {
    e.preventDefault();
    if (form.name.trim().length < 2) { setError('Как к вам обращаться?'); return; }
    if (!/^[+\d][\d\s()-]{9,}$/.test(form.phone.trim())) { setError('Проверьте номер телефона.'); return; }
    setError('');
    setSent(true);
  };
  return (
    <section id="contacts" className="border-b border-seam bg-coal/40">
      <div className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <figure className="mb-8 overflow-hidden rounded-lg border border-seam">
            <img
              src={contactsStore}
              alt="Фасад белого двухэтажного магазина винила с вывеской Badlands Records"
              width="800" height="1000" loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="p-3 text-xs text-dust">
              Так выглядит наш вход: дверь со двора, вывеска над ней.
            </figcaption>
          </figure>
          <h2 className="font-display text-2xl font-700 md:text-3xl">Контакты</h2>
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-xs text-dust">Адрес</dt>
              <dd className="mt-1 text-bone">Москва, Столешников пер., 9, вход со двора</dd>
            </div>
            <div>
              <dt className="text-xs text-dust">Часы</dt>
              <dd className="mt-1 text-bone">пн–сб 12:00–22:00, вс — по афише</dd>
            </div>
            <div>
              <dt className="text-xs text-dust">Телефон и телеграм</dt>
              <dd className="mt-1">
                <a href="tel:+74950000000" className="text-bone hover:text-label">+7 495 000-00-00</a>
                {' · '}
                <a href="https://t.me/sideb_records" className="text-bone hover:text-label">@sideb_records</a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-lg border border-seam bg-coal p-6">
              <p className="font-600 text-bone">Заявка сохранена в этой вкладке — это демонстрация.</p>
              <p className="mt-2 text-sm text-dust">
                {form.name}, мы бы перезвонили на {form.phone} и подтвердили время у вертушки.
              </p>
              <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm text-label hover:text-label-deep">
                Изменить заявку
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="rounded-lg border border-seam bg-coal p-6" noValidate>
              <p className="font-600 text-bone">Забронировать вертушку на вечер</p>
              <p className="mt-1 text-xs text-dust">Демонстрационная форма: данные никуда не отправляются.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="text-dust">Имя</span>
                  <input
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full rounded-md border border-seam bg-vinyl px-3 py-2 text-bone outline-none focus:border-label"
                    placeholder="Аня" autoComplete="name"
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-dust">Телефон</span>
                  <input
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="mt-1 w-full rounded-md border border-seam bg-vinyl px-3 py-2 text-bone outline-none focus:border-label"
                    placeholder="+7 900 000-00-00" autoComplete="tel" inputMode="tel"
                  />
                </label>
              </div>
              {error && <p role="alert" className="mt-3 text-sm text-label">{error}</p>}
              <button type="submit" className="mt-5 rounded-full bg-label px-6 py-3 text-sm font-600 text-vinyl hover:bg-label-deep">
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
