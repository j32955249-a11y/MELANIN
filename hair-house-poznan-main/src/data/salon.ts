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
      { name: "Strzyżenie gęstych włosów — długie / bardzo długie", duration: "1 godz. 30–40 min", price: "150–160 zł", clubPrice: "
