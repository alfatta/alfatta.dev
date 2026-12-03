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
];
