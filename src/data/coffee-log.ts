export interface CoffeeCup {
  /** Calendar day in Asia/Jakarta, `YYYY-MM-DD`. */
  date: string;
  /** 24-hour local time, `HH:mm`. */
  time: string;
  drink: string;
  /** Curated, lowercase group used for stats: `home`, `office`, `cafe`... */
  place: string;
  /** Who the coffee is from, e.g. `Starbucks`, wherever it was drunk. Optional. */
  brand?: string;
  note?: string;
  /** File name in `src/assets/coffee/`, e.g. `2026-11-27-0740.jpg`. Any ratio; thumbnails crop to a square. */
  photo?: string;
}

/** First day of the log. The heatmap never draws days before this. */
export const COFFEE_START = "2026-11-27";

// One object per cup, appended in any order; the page sorts them.
// { date: "2026-11-27", time: "07:40", drink: "Iced americano", place: "home" },
// { date: "2026-11-27", time: "14:30", drink: "V60 Ethiopia", place: "cafe", brand: "Starbucks" },
export const coffeeCups: CoffeeCup[] = [
  {
    date: "2026-11-27",
    time: "13:00",
    drink: "Hot Kopi Susu",
    place: "office",
    brand: "Bleum Coffee",
    photo: "2026-11-27-1300.jpg",
  },
  {
    date: "2026-11-28",
    time: "11:53",
    drink: "Kopi Kenangan Mantan",
    place: "home",
    brand: "Kopi Kenangan",
    photo: "2026-11-28-1153.png",
  },
  {
    date: "2026-11-28",
    time: "20:00",
    drink: "Sunrise Mont-Black",
    place: "cafe",
    brand: "Fore Coffee",
    photo: "2026-11-28-2000.jpg",
  },
  {
    date: "2026-11-29",
    time: "14:15",
    drink: "Iced Kopi dari Tani",
    place: "cafe",
    brand: "Fore Coffee",
    photo: "2026-11-29-1415.jpg",
  },
  {
    date: "2026-11-30",
    time: "09:45",
    drink: "Iced Americano",
    place: "cafe",
    brand: "Kopi Kenangan",
    photo: "2026-11-30-0945.jpg",
  },
  {
    date: "2026-12-01",
    time: "10:19",
    drink: "Iced Americano",
    place: "cafe",
    brand: "Kopi Kenangan",
    photo: "2026-12-01-1019.jpg",
  },
  {
    date: "2026-12-01",
    time: "13:15",
    drink: "Shaken Mont Blanc",
    place: "home",
    brand: "Kopi Jago",
    photo: "2026-12-01-1315.jpg",
  },
  {
    date: "2026-12-02",
    time: "13:33",
    drink: "Butterscotch Latte",
    place: "office",
    brand: "Nescafé & DRiPP",
    photo: "2026-12-02-1333.jpg",
  },
  {
    date: "2026-12-03",
    time: "10:27",
    drink: "Iced Americano",
    place: "office",
    brand: "Nescafé",
    photo: "2026-12-03-1027.jpg",
  },
  {
    date: "2026-12-04",
    time: "11:30",
    drink: "Butterscotch Latte",
    place: "office",
    brand: "Nescafé & DRiPP",
    photo: "2026-12-04-1130.jpg",
  },
  {
    date: "2026-12-05",
    time: "19:56",
    drink: "Campfire Coffee",
    place: "cafe",
    brand: "Harlan + Holden",
    photo: "2026-12-05-1956.jpg",
  },
  {
    date: "2026-12-06",
    time: "11:07",
    drink: "Magic",
    place: "cafe",
    brand: "Goffee",
    photo: "2026-12-06-1107.jpg",
  },
  {
    date: "2026-12-07",
    time: "10:00",
    drink: "Iced Americano",
    place: "cafe",
    brand: "Kopi Kenangan",
  },
  {
    date: "2026-12-09",
    time: "10:53",
    drink: "Kopi Hitam",
    place: "office",
    brand: "Kapal Api",
    photo: "2026-12-09-1053.jpg",
  },
  {
    date: "2026-12-09",
    time: "14:17",
    drink: "Butterscotch Latte",
    place: "office",
    brand: "Nescafé & DRiPP",
    photo: "2026-12-09-1417.jpg",
  },
  {
    date: "2026-12-10",
    time: "09:57",
    drink: "Iced Americano",
    place: "office",
    brand: "Tomoro Coffee",
    photo: "2026-12-10-0957.jpg",
  },
  {
    date: "2026-12-11",
    time: "09:13",
    drink: "Iced Mont Blanc",
    place: "office",
    brand: "Point Coffee",
    photo: "2026-12-11-0913.jpg",
  },
  {
    date: "2026-12-12",
    time: "08:00",
    drink: "Caramel Latte",
    place: "commute",
    brand: "Point Coffee",
  },
  {
    date: "2026-12-12",
    time: "10:30",
    drink: "Japanese Drip",
    place: "cafe",
    brand: "Kopi Nu Sae",
    photo: "2026-12-12-1030.jpg",
  },
  {
    date: "2026-12-13",
    time: "09:00",
    drink: "Kopi Kenangan Mantan",
    place: "commute",
    brand: "Kopi Kenangan",
  },
  {
    date: "2026-12-13",
    time: "16:39",
    drink: "Latte Gula Aren",
    place: "home",
    brand: "Flash Coffee",
    photo: "2026-12-13-1639.jpg",
  },
];
