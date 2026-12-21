import jazz from './assets/img/crate-jazz.jpg';
import rock from './assets/img/crate-rock.jpg';
import electro from './assets/img/crate-electro.jpg';
import sovok from './assets/img/crate-sovok.jpg';
import sound from './assets/img/crate-sound.jpg';

export const CRATES = [
  { id: 'jazz', genre: 'Джаз и соул', from: 1200, count: 640, img: jazz, alt: 'Вечер дома: пластинка на проигрывателе и чашка кофе рядом' },
  { id: 'rock', genre: 'Рок и пост-панк', from: 900, count: 810, img: rock, alt: 'Закрытая витрина магазина с расписной афишной надписью SONORAMICO' },
  { id: 'electro', genre: 'Электроника и хаус', from: 1500, count: 420, img: electro, alt: 'Макросъёмка иглы и картриджей над вращающейся пластинкой' },
  { id: 'sovok', genre: 'Архив и старые издания', from: 400, count: 350, img: sovok, alt: 'Историческое чёрно-белое фото витрины Columbia Grafofonos' },
  { id: 'sound', genre: 'Саундтреки и джаз-банды', from: 1100, count: 260, img: sound, alt: 'Фасад магазина винила с круглой вывеской GOOD TASTE RECORDS' },
];

export const SESSIONS = [
  { date: '26.12', day: 'суббота', title: 'Диджей-сет: Blue Note на вертушке', place: 'Зал, Столешников 9', price: 'вход свободный' },
  { date: '09.01', day: 'пятница', title: 'Клуб «Сторона Б»: прослушивание Soul Tracks', place: 'Зал + вертушка для гостей', price: '500 ₽' },
  { date: '23.01', day: 'суббота', title: 'Ярмарка обмена: приноси свой винил', place: 'Двор, вход с улицы', price: 'бесплатно' },
];

export const SERVICES = [
  ['Ультразвуковая мойка', 'Пластина становится тише, щелчки уходят — 600 ₽ за disc.'],
  ['Правка волны', 'Тонкая кривизна уходит на специальном прессе.'],
  ['Грейдинг', 'Честная оценка состояния: Mint, NM, VG+ по Industry Standard.'],
  ['Трейд-ин', 'Привозите коллекцию — обсудим зачёт на месте.'],
];
