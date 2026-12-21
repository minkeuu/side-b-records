const CREDITS = [
  ['Browsing vinyl music at a fair', 'Artificial Photography', 'CC0', 'https://commons.wikimedia.org/wiki/File:Browsing_vinyl_music_at_a_fair_(Unsplash).jpg'],
  ['Enjoying a cozy afternoon with coffee and vinyl records', 'Shixart1985', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Enjoying_a_cozy_afternoon_with_coffee_and_vinyl_records_at_home.jpg'],
  ['Discos Sonoramico, CDMX', 'Rotulismo hispano', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Discos_Sonoramico_dic_2022_CDMX.jpg'],
  ['Groove and needle in close embrace', 'Franz van Duns', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groove_and_needle_in_close_embrace_from_beginning_to_end.jpg'],
  ['Columbia Record Store Window', 'Lisette Lebaillif', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Columbia_Record_Store_Window_in_Mexico.jpg'],
  ['Good Taste Records storefront', 'Goodtasterecords', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:GOOD_TASTE_Records_retail_store_in_Boston,_MA.jpg'],
  ['Turntable (vintage portable deck)', 'Eva Boels', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Turntable_(2).jpg'],
  ['Badlands Records exterior', 'Cobbler14', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Badlands_Records_Cheltenham_Exterior.jpg'],
];

export default function Footer() {
  return (
    <footer className="py-10">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs text-dust">© 2026 «Сторона Б» — концепт-сайт демонстрации.</p>
          <p className="mt-2 text-xs text-dust">Фото — Wikimedia Commons; лицензии и авторы ниже.</p>
        </div>
        <ul className="grid gap-x-8 gap-y-2 text-xs text-dust sm:grid-cols-2 lg:col-span-8">
          {CREDITS.map(([title, author, lic, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-bone">{title}</a>
              {' — '}{author}, {lic}
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap mt-8 flex justify-end">
        <a href="#top" className="hover:text-bone">наверх ↑</a>
      </div>
    </footer>
  );
}
