// Facts for the homepage. Source: veon/client.json and client-digest.md (ids in comments). Nothing invented here.

export const brand = {
  name: "V.I.P. Стоматологія", // company.name, K-001
  legal: "ТОВ «АТЛАНТІК ЛТД»", // company.legal_name
  email: "info@vip-dent.com", // company.contacts.emails[0]
  instagram: "https://www.instagram.com/v.i.p.dent/", // socials[0], confirmed
  facebook: "https://www.facebook.com/vipdentcom/", // socials[1], confirmed
};

// C-025, K-002: hours of the main site; one schedule for both clinics.
export const hours = {
  text: "Пн–Пт 9:00–20:00, Сб 9:00–14:00",
  weekdays: { opens: "09:00", closes: "20:00" },
  saturday: { opens: "09:00", closes: "14:00" },
};

export const ratingSource = "Google Maps, грудень 2026";

export interface Clinic {
  id: string;
  short: string; // street as patients say it
  street: string;
  full: string;
  phone: string; // display
  tel: string; // E.164
  rating: string;
  reviews: string;
  route: string;
}

// S-F002; phones[0..1] with notes binding them to the addresses; C-019, C-020.
export const clinics: Clinic[] = [
  {
    id: "lvivska",
    short: "Львівська, 13",
    street: "вул. Львівська, 13",
    full: "м. Івано-Франківськ, вул. Львівська, 13",
    phone: "067 991 38 93",
    tel: "+380679913893",
    rating: "4,9",
    reviews: "583 відгуки",
    route: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("вул. Львівська, 13, Івано-Франківськ"),
  },
  {
    id: "melnyka",
    short: "Мельника, 10, корп. 7",
    street: "вул. Андрія Мельника, 10, корп. 7",
    full: "м. Івано-Франківськ, вул. Андрія Мельника, 10, корп. 7",
    phone: "096 316 62 48",
    tel: "+380963166248",
    rating: "4,9",
    reviews: "835 відгуків",
    route: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("вул. Андрія Мельника, 10, Івано-Франківськ"),
  },
];

// company.products_services: 13 services grouped by the visitor's situation (ux/demo-home.md §5).
export const serviceGroups: { title: string; items: string[] }[] = [
  { title: "Профілактика й лікування", items: ["Професійна чистка зубів", "Лікування карієсу та каналів"] },
  { title: "Естетика", items: ["Відбілювання зубів", "Керамічні вініри", "Художня реставрація зубів"] },
  { title: "Хірургія та імплантація", items: ["Безболісне видалення зубів мудрості", "Імплантація"] },
  { title: "Протезування", items: ["Протезування зубів"] },
  { title: "Ортодонтія", items: ["Елайнери", "Брекети"] },
  { title: "Дітям", items: ["Дитяча стоматологія"] },
  { title: "Діагностика", items: ["ШІ-діагностика з використанням сканера", "Рентгенологічне дослідження зубів"] },
];

// C-024, K-004: 25 insurers listed on the current homepage.
export const insurers: string[] = [
  "Провідна", "Європейський страховий альянс", "Українська страхова група", "AXA-страхування", "Альфа-страхування",
  "Смарт Асістанс", "MAPC Асістанс", "СОС Сервіс Україна", "УНІКА", "ІНГО", "Країна", "ТАС", "ARX (АРКС)", "Аска",
  "Оберіг", "УПСК", "Універсальна", "ВУСО", "КНЯЖА", "Арсенал", "Еншурія", "Експрес Страхування", "Світар",
  "ББС Іншуранс", "Перша страхова",
].sort((a, b) => a.localeCompare(b, "uk"));
