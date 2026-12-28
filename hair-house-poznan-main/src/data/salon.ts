export const salonName = "MELANIN feat. Barber";
export const city = "Poznań";
export const district = "Winogrady / Stare Miasto";
export const phone = "729 550 732";
export const phoneHref = "tel:+48729550732";
export const nailsPhone = "579 220 877";
export const nailsPhoneHref = "tel:+48579220877";
export const email = "kontakt@melaninsalon.pl";
export const address = "ul. Słowiańska 42G, 61-664 Poznań";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=MELANIN+feat.+Barber+S%C5%82owia%C5%84ska+42G+Pozna%C5%84";
export const booksyUrl = "http://melaninsalon.booksy.com/";
export const instagramUrl = "https://www.facebook.com/SalonFryzjerskiMelanin";

export const rating = { score: 4.9, count: 974, source: "Booksy" };

export const hero = {
  eyebrow: "MELANIN feat. Barber · Słowiańska 42G, Poznań",
  heading: "Fryzjerstwo, barbering i strefa beauty w jednym miejscu.",
  subheading:
    "Precyzyjne cięcia barberskie, zaawansowane koloryzacje (Baleyage, Air Touch), manicure, pedicure, relaksujące masaże oraz stylizacja brwi i rzęs na poznańskich Winogradach.",
  ctaLabel: "Zarezerwuj termin na Booksy",
  secondaryCta: "Zobacz cennik",
};

export const marqueeItems = [
  "Barber & Combo Włosy + Broda",
  "Baleyage & Air Touch",
  "Manicure & Pedicure",
  "Masaże 60 / 90 min",
  "Rzęsy & Brwi",
  "MELANIN CLUB",
  "ul. Słowiańska 42G, Poznań",
  "4.9 / 5.0 na Booksy",
];

export const bento = {
  main: {
    title: "Strefa Damska & Koloryzacja",
    description:
      "Strzyżenia, modelowania, Air Touch, Baleyage, dekoloryzacje, nanoplastyka oraz regeneracje Olaplex i Honma Tokyo.",
    image:
      "https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  hairSpa: {
    title: "Barber, Paznokcie & Masaż",
    description:
      "Od precyzyjnego Fade i Combo z brodą, przez manicure/pedicure, aż po regenerujący masaż ciała lub twarzy.",
    image:
      "https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  rating: {
    title: "4.9 / 5.0 na Booksy",
    description: "Na podstawie 974 opinii klientek i klientów salonu.",
  },
};

export const team = [
  {
    name: "Julia",
    initials: "J",
    role: "Fryzjer",
    description:
      "Damsko-Męski. Stylistka z pasją, która chętnie doradzi i ze starannością wykona wybraną usługę.",
  },
  {
    name: "Sofia",
    initials: "S",
    role: "Fryzjer",
    description:
      "Stylistka fryzur dbająca o precyzyjne cięcia i dopracowane wykończenie.",
  },
  {
    name: "Helena",
    initials: "H",
    role: "Fryzjer / Barberka",
    description:
      "Doświadczona barberka, oferująca profesjonalne strzyżenie i stylizacje.",
  },
  {
    name: "Jana",
    initials: "J",
    role: "Fryzjer",
    description:
      "Stylist fryzjer z niezwykłym talentem i złotymi rękami!",
  },
  {
    name: "Ania",
    initials: "A",
    role: "Manicure",
    description:
      "Kreatywna specjalistka manicure i pedicure, gwarantująca perfekcyjny efekt oraz relaksującą atmosferę.",
  },
  {
    name: "Inessa",
    initials: "I",
    role: "Nails",
    description: "Manicure, pedicure.",
  },
  {
    name: "Yaryna",
    initials: "Y",
    role: "Makijaż",
    description:
      "Twoje piękno w rękach profesjonalistki z 10-letnim stażem.",
  },
  {
    name: "Daria",
    initials: "D",
    role: "Rzęsy",
    description:
      "Doświadczona stylistka z pasją do swojej pracy.",
  },
  {
    name: "Olga",
    initials: "O",
    role: "Masaż",
    description:
      "Masaż, po którym poczujesz różnicę – już po pierwszym razie!",
  },
  {
    name: "Anna Nazarova",
    initials: "AN",
    role: "Elektroepilacja",
    description:
      "Wykwalifikowana specjalistka elektroepilacji, dbająca o najwyższą precyzję i pełen komfort każdego zabiegu.",
  },
];

export type ServiceCategory = {
  name: string;
  services: {
    name: string;
    duration: string;
    price: string;
    clubPrice?: string;
    note?: string;
  }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Barber / Męskie",
    services: [
      { name: "Maszynka na 1 długość", duration: "20 min", price: "50 zł", clubPrice: "35 zł" },
      { name: "Klasyczne lub Fade, Crop", duration: "45 min", price: "80 zł", clubPrice: "60 zł" },
      { name: "Yana / Barberskie (Fade, Crop) lub klasyczne", duration: "50 min", price: "100 zł", clubPrice: "80 zł" },
      { name: "Tylko nożyczkami / Długie włosy", duration: "1 godz.", price: "100 zł", clubPrice: "80 zł" },
      { name: "Yana / Tylko nożyczkami / Długie włosy", duration: "1 godz. 10 min", price: "120 zł", clubPrice: "90 zł" },
      { name: "Broda tylko maszynką + konturowanie", duration: "15 min", price: "50 zł+", clubPrice: "35 zł" },
      { name: "Broda maszynka & nożyczki", duration: "20 min", price: "60 zł+", clubPrice: "45 zł" },
      { name: "Golenie głowy & broda", duration: "40 min", price: "90 zł+", clubPrice: "80 zł", note: "Promocja z 100 zł+" },
      { name: "Combo włosy & broda", duration: "1 godz.", price: "120 zł+", clubPrice: "100 zł" },
      { name: "Yana / Combo włosy & broda", duration: "1 godz.", price: "140 zł+", clubPrice: "120 zł" },
      { name: "Odsiwianie włosów lub brody (Cover 5 / American Crew)", duration: "20 min", price: "70 zł+", clubPrice: "55 zł" },
      { name: "Yana / Strzyżenie + tonowanie włosów", duration: "1 godz. 10 min", price: "160 zł+", clubPrice: "140 zł" },
      { name: "Trwała męska ondulacja — góra + strzyżenie", duration: "2 godz. 20 min", price: "250 zł+", clubPrice: "230 zł+" },
      { name: "Manicure męski", duration: "55 min", price: "90 zł+", clubPrice: "75 zł" },
      { name: "Regulacja brwi dla mężczyzn (wosk/pęseta)", duration: "30 min", price: "50 zł+" },
      { name: "Strzyżenie męskie SENIOR — klasyczne z myciem", duration: "45 min", price: "70 zł" },
      { name: "Strzyżenie męskie SENIOR — tylko nożyczkami", duration: "1 godz.", price: "90 zł" },
      { name: "Fryzjer dla dzieci — chłopiec do 10 lat", duration: "40 min", price: "70 zł", clubPrice: "60 zł", note: "Włosy gęste: dopłata 10 zł." },
    ],
  },
  {
    name: "Fryzjerstwo Damskie — Strzyżenie i Modelowanie",
    services: [
      { name: "Strzyżenie damskie — krótkie", duration: "1 godz.", price: "110 zł", clubPrice: "85 zł" },
      { name: "Strzyżenie damskie — średnie", duration: "1 godz. 15 min", price: "130 zł", clubPrice: "100 zł" },
      { name: "Strzyżenie damskie — długie", duration: "1 godz. 20 min", price: "140 zł", clubPrice: "105 zł" },
      { name: "Strzyżenie damskie — bardzo długie", duration: "1 godz. 30 min", price: "150 zł", clubPrice: "115 zł" },
      { name: "Strzyżenie gęstych włosów — krótkie / średnie", duration: "1 godz. 10–25 min", price: "120–140 zł", clubPrice: "95–110 zł" },
      { name: "Strzyżenie gęstych włosów — długie / bardzo długie", duration: "1 godz. 30–40 min", price: "150–160 zł", clubPrice: "115–125 zł" },
      { name: "Strzyżenie damskie SENIOR (krótkie / średnie / długie)", duration: "1–1,5 godz.", price: "100 / 120 / 130 zł" },
      { name: "Fryzjer dla dzieci — dziewczynka końcówki do 10 lat", duration: "40 min", price: "70 zł+", clubPrice: "60 zł" },
      { name: "Grzywka (każda długość)", duration: "20 min", price: "30 zł" },
      { name: "Końcówki bez mycia (średnie / długie / b. długie)", duration: "30–40 min", price: "70 / 80 / 90 zł" },
      { name: "Modelowanie Brush (krótkie / średnie / długie / b. długie)", duration: "45–80 min", price: "80–120 zł", clubPrice: "65–105 zł" },
      { name: "Modelowanie Prostownica (średnie / długie / b. długie)", duration: "1–1,5 godz.", price: "100–140 zł", clubPrice: "85–125 zł" },
      { name: "Modelowanie Fale i loki (średnie / długie / b. długie)", duration: "1,5–2 godz.", price: "130–190 zł", clubPrice: "115–175 zł" },
      { name: "Fryzura wieczorowa (średnie / długie)", duration: "1 godz. 50 min–2 godz.", price: "140 / 160 zł+" },
      { name: "Polerowanie włosów bez mycia (średnie / długie / b. długie)", duration: "50–90 min", price: "90 / 100 / 120 zł" },
      { name: "Polerowanie włosów z myciem (średnie / długie / b. długie)", duration: "1 godz. 10–50 min", price: "110 / 130 / 150 zł" },
    ],
  },
  {
    name: "Koloryzacja, Baleyage & Pielęgnacja",
    services: [
      { name: "Konsultacja", duration: "10 min", price: "Darmowa" },
      { name: "Koloryzacja odrostów (krótkie / średnie / długie)", duration: "1,5–2 godz.", price: "200 / 220 / 230 zł", clubPrice: "165 / 185 / 195 zł" },
      { name: "Koloryzacja odrostów + strzyżenie", duration: "2–2 godz. 40 min", price: "280 / 340 / 360 zł", clubPrice: "240 / 300 / 320 zł" },
      { name: "Koloryzacja całości (krótkie / średnie / długie)", duration: "1 godz. 40 min–2 godz. 20 min", price: "250 / 270 / 310 zł", clubPrice: "200 / 220 / 260 zł" },
      { name: "Koloryzacja całości + strzyżenie", duration: "2 godz. 10–50 min", price: "350 / 390 / 440 zł", clubPrice: "310 / 350 / 400 zł" },
      { name: "Tonowanie bez amoniaku (krótkie / średnie / długie)", duration: "1 godz. 10–50 min", price: "190 / 220 / 240 zł", clubPrice: "170 / 200 / 220 zł" },
      { name: "Farba klientki (krótkie / średnie / długie)", duration: "1 godz. 20–50 min", price: "120 / 140 / 150 zł", clubPrice: "100 / 120 / 130 zł" },
      { name: "Dekoloryzacja odrostów + tonowanie", duration: "2,5–3,5 godz.", price: "290 / 350 / 390 zł", clubPrice: "260 / 320 / 360 zł" },
      { name: "Dekoloryzacja całości + tonowanie", duration: "3,5–6 godz.", price: "390 / 490 / 580 zł", clubPrice: "360 / 460 / 550 zł" },
      { name: "Konturing przy twarzy + tonowanie (średnie / długie)", duration: "2–2,5 godz.", price: "240 / 300 zł", clubPrice: "210 / 270 zł" },
      { name: "Wyjście z czarnego (długie)", duration: "6 godz. 30 min", price: "650 zł+" },
      { name: "Baleyage / Pasemka — korona głowy", duration: "2 godz. 20 min–3 godz.", price: "270 / 350 / 380 zł+" },
      { name: "Baleyage / Pasemka — całość", duration: "3 godz. 40 min–5 godz.", price: "400 / 480 / 520 zł+" },
      { name: "Baleyage / Pasemka — całość + strzyżenie", duration: "4 godz. 10 min–5 godz. 40 min", price: "500 / 600 / 640 zł+" },
      { name: "Air Touch (średnie / długie)", duration: "4 godz. 50 min–6 godz.", price: "750 / 850 zł" },
      { name: "Air Touch + strzyżenie (średnie / długie)", duration: "6–6 godz. 40 min", price: "870 / 970 zł" },
      { name: "Pielęgnacja L’Oréal (krótkie / średnie / długie)", duration: "40–70 min", price: "90 / 100 / 120 zł+", clubPrice: "70 / 80 / 100 zł+" },
      { name: "Regeneracja Olaplex / Innovatis / Honma Tokyo", duration: "1,5–2 godz. 20 min", price: "250–270 zł+", clubPrice: "230–250 zł+" },
      { name: "Nanoplastyka Honma Tokyo", duration: "2–2 godz. 20 min", price: "300–320 zł+", clubPrice: "280–300 zł+" },
      { name: "Keratynowe prostowanie (promocja -10%)", duration: "2,5–4,5 godz.", price: "297 / 387 / 477 / 567 zł+" },
      { name: "Trwała ondulacja (do ramion / łopatek / poniżej)", duration: "2 godz.", price: "300 / 340 / 450 zł+" },
    ],
  },
  {
    name: "Manicure & Pedicure",
    services: [
      { name: "Manicure hybrydowy na czystej płytce", duration: "1 godz. 55 min", price: "130 zł", clubPrice: "110 zł" },
      { name: "Manicure hybrydowy S/M bez wzmacniania", duration: "2 godz. 10 min", price: "140 zł", clubPrice: "120 zł" },
      { name: "Manicure hybrydowy S/M z akrylożelem", duration: "2 godz. 20 min", price: "160 zł", clubPrice: "140 zł" },
      { name: "Uzupełnienie żelowe S/M / L/XL", duration: "2,5–3 godz.", price: "170 zł+ / 180 zł", clubPrice: "150 / 160 zł" },
      { name: "Przedłużanie żelowe S/M / L/XL", duration: "2 godz. 40 min–3 godz.", price: "200 zł+ / 220 zł", clubPrice: "180 / 200 zł" },
      { name: "Manicure klasyczny damski / męski", duration: "50–55 min", price: "80 zł+ / 90 zł", clubPrice: "65 / 75 zł" },
      { name: "Usuwanie hybrydy + manicure", duration: "1 godz.", price: "100 zł+", clubPrice: "85 zł" },
      { name: "Zdobienia salonowe / French, babyboomer, ombre", duration: "15–30 min", price: "10 zł+ / 30 zł" },
      { name: "Pedicure klasyczny — bez stóp / pełny", duration: "50–90 min", price: "100 / 120 zł", clubPrice: "85 / 100 zł" },
      { name: "Pedicure klasyczny — męski", duration: "1 godz. 30 min", price: "150 zł", clubPrice: "130 zł" },
      { name: "Pedicure klasyczny — hiperkeratoza / popękane pięty", duration: "1 godz. 40 min", price: "180 zł", clubPrice: "160 zł" },
      { name: "Pedicure hybrydowy — bez stóp / pełny", duration: "70–100 min", price: "120 / 160 zł", clubPrice: "100 / 140 zł" },
      { name: "Pedicure hybrydowy — French / hiperkeratoza", duration: "1 godz. 50–55 min", price: "185 / 200 zł", clubPrice: "165 / 180 zł" },
    ],
  },
  {
    name: "Masaże",
    services: [
      { name: "Masaż 30 min (Olga: ekspresowa terapia / dzieci / stopy)", duration: "40 min", price: "80 zł" },
      { name: "Masaż szyi i karku (60 min)", duration: "1 godz. 10 min", price: "100 zł", clubPrice: "80 zł" },
      { name: "Masaż pleców (60 min)", duration: "1 godz. 10 min", price: "120 zł", clubPrice: "100 zł" },
      { name: "Masaż relaksacyjny / klasyczny / + bańki / twarzy (60 min)", duration: "1 godz. 10 min", price: "150 zł", clubPrice: "130 zł" },
      { name: "Masaż leczniczo-profilaktyczny (60 min)", duration: "1 godz. 10 min", price: "160 zł", clubPrice: "140 zł" },
      { name: "Masaż limfatyczny (60 min)", duration: "1 godz. 10 min", price: "170 zł", clubPrice: "150 zł" },
      { name: "Masaż antycellulitowy ręczny (60 min)", duration: "1 godz. 10 min", price: "180 zł", clubPrice: "160 zł" },
      { name: "Masaż ogniowy (60 min)", duration: "1 godz. 10 min", price: "220 zł", clubPrice: "200 zł" },
      { name: "Masaż dla dzieci (od 6 lat) / nóg i stóp (60 min)", duration: "1 godz. 10 min", price: "130 zł", clubPrice: "110 zł" },
      { name: "Masaż 1,5 godz. (całego ciała / relaksacyjny / leczniczy)", duration: "1 godz. 40 min", price: "190 zł", clubPrice: "170 zł" },
      { name: "Masaż limfatyczny 1,5 godz.", duration: "1 godz. 40 min", price: "210 zł", clubPrice: "190 zł" },
      { name: "Masaż głowy / Kinesiotaping", duration: "35 min", price: "50 zł+ / 40 zł+" },
      { name: "Pakiet 10 masaży × 60 min (rabat 10%)", duration: "1 godz. 10 min", price: "1 350 zł" },
    ],
  },
  {
    name: "Brwi, Rzęsy & Makijaż",
    services: [
      { name: "Przedłużanie rzęs: kąciki / 1:1 / 2:1 / 3–4:1", duration: "1,5–2 godz.", price: "110 / 150+ / 180 / 190 zł", clubPrice: "90 / 130 / 160 / 170 zł" },
      { name: "Przedłużanie rzęs: Kim/Wispy / Tuszu / Mokry / Anime / Arabian", duration: "2–3,5 godz.", price: "200 / 200 / 220 / 220 / 350 zł", clubPrice: "180 / 180 / 200 / 200 / 330 zł" },
      { name: "Uzupełnienie rzęs (do 3 tyg.) — 1:1 / 2:1 / 3–4:1", duration: "1 godz. 30 min", price: "130 / 160 / 170 zł", clubPrice: "110 / 140 / 150 zł" },
      { name: "Uzupełnienie rzęs (do 3 tyg.) — Kim/Wispy / Mokry / Anime", duration: "1,5–2 godz.", price: "180 / 200 / 200 zł", clubPrice: "160 / 180 / 180 zł" },
      { name: "Laminacja rzęs (standard / z koloryzacją / + Botox)", duration: "1–1,5 godz.", price: "160 / 180 / 200 zł", clubPrice: "140 / 160 / 180 zł" },
      { name: "Brwi: architektura + geometria + regulacja + farbowanie", duration: "45 min", price: "80 zł+" },
      { name: "Brwi: od „0” architektura + geometria + regulacja + farbowanie", duration: "50 min", price: "90 zł+" },
      { name: "Laminacja brwi + regulacja / + farbowanie", duration: "40–60 min", price: "90 zł+ / 120 zł+" },
      { name: "Pakiet brwi i rzęsy (farbowanie + geom. + regulacja)", duration: "1 godz.", price: "100 zł+" },
      { name: "Makijaż dzienny / wieczorowy", duration: "1 godz. 35–50 min", price: "135 zł+ / 165 zł+" },
      { name: "Elektroepilacja (15 min próbny / 30 min / 60 min)", duration: "25–70 min", price: "50 / 80 / 150 zł" },
    ],
  },
];

export const faq = [
  {
    question: "Jak umówić się na wizytę w MELANIN feat. Barber?",
    answer:
      "Najszybciej przez Booksy (melaninsalon.booksy.com) lub telefonicznie: Fryzjer 729 550 732, Paznokcie 579 220 877.",
  },
  {
    question: "Gdzie znajduje się salon?",
    answer:
      "Mieścimy się w Poznaniu na Winogradach przy ul. Słowiańskiej 42G (61-664 Poznań).",
  },
  {
    question: "Czym jest karta MELANIN CLUB?",
    answer:
      "To karta rabatowa, którą możesz kupić przed wizytą w salonie. Daje stałe niższe ceny na większość usług fryzjerskich, barberskich, paznokci, masaży i stylizacji rzęs.",
  },
  {
    question: "Czy w salonie wykonujecie również zabiegi dla mężczyzn?",
    answer:
      "Tak — mamy pełną strefę Barber (Fade, Crop, nożyczki, broda, combo, golenie głowy, odsiwianie Cover 5) oraz manicure i pedicure męski.",
  },
];
