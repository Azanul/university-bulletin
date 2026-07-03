export type BoardCategory = "news" | "article" | "student" | "event";

export interface BoardItem {
  id: string;
  category: BoardCategory;
  title: string;
  body: string;
  author?: string;
  meta?: string;
  rotate: number; // degrees
  isNew?: boolean; // legacy — client now derives NEW from useSeenPosts
  isAd?: boolean;
  color?: "yellow" | "pink" | "mint" | "blue" | "paper";
  imageUrl?: string;
  videoUrl?: string;
}

// Small, chunky picsum images render nicely with image-rendering: pixelated.
const pic = (seed: string, w = 240, h = 160) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const seedItems: BoardItem[] = [
  {
    id: "1",
    category: "news",
    title: "LIBRARY EXTENDS TO 24H",
    body: "Main library now open all night during finals week. Free coffee at the help desk after 11pm while supplies last.",
    meta: "Registrar — 2h ago",
    rotate: -2,
    color: "paper",
    imageUrl: pic("library", 240, 140),
  },
  {
    id: "2",
    category: "article",
    title: "Why the Quad Oak Matters",
    body: "A 140-year story of the tree at the center of campus, and the squirrels who run it.",
    author: "M. Alvarez",
    meta: "6 min read",
    rotate: 1.5,
    color: "paper",
  },
  {
    id: "3",
    category: "student",
    title: "LOST: BLUE HYDROFLASK",
    body: "Row 4, Lecture Hall B. Frog sticker. Reward: cookie.",
    author: "@jules",
    rotate: 3,
    color: "yellow",
  },
  {
    id: "ad-1",
    category: "student",
    title: "PIXELPRINT COPY SHOP",
    body: "10¢ B&W ▪ 25¢ COLOR ▪ Free binding on orders over $20. Show your student ID.",
    meta: "PIXELPRINT ▪ 12 CAMPUS DR",
    rotate: -1,
    isAd: true,
    color: "yellow",
    imageUrl: pic("printshop", 260, 120),
  },
  {
    id: "4",
    category: "event",
    title: "PIXEL ART CLUB",
    body: "Friday 7pm — Art Studio 2. BYOM (bring your own mouse). Newcomers welcome, snacks provided.",
    meta: "FRI 19:00",
    rotate: -3,
    color: "mint",
    imageUrl: pic("pixels", 240, 180),
  },
  {
    id: "5",
    category: "news",
    title: "TUITION FORUM TUE",
    body: "Open student forum with the Provost. Submit questions in advance via the SGA portal.",
    meta: "Student Gov — 1d ago",
    rotate: 2,
    color: "paper",
  },
  {
    id: "6",
    category: "student",
    title: "Roommate Wanted",
    body: "2BR off-campus, $620/mo, dishwasher works most days. Cat-friendly. Non-smoker.",
    author: "@sam.k",
    rotate: -1,
    color: "pink",
    imageUrl: pic("apartment", 240, 180),
  },
  {
    id: "ad-2",
    category: "event",
    title: "SLICE HOUSE PIZZA",
    body: "$2 slice night every Wednesday after 9pm. Show this pin (or don't, we can't check).",
    meta: "SLICE HOUSE ▪ MAIN & 4TH",
    rotate: 2,
    isAd: true,
    color: "pink",
  },
  {
    id: "7",
    category: "article",
    title: "The Unsung Cafeteria Workers",
    body: "A profile of the four people who feed 3,000 students before 9am every morning. Includes recipes, oral histories, and one very controversial opinion about grits.",
    author: "K. Tanaka",
    meta: "9 min read",
    rotate: -2.5,
    color: "paper",
    imageUrl: pic("kitchen", 260, 200),
  },
  {
    id: "8",
    category: "event",
    title: "JAZZ NIGHT",
    body: "Student combo + faculty quartet. Memorial Chapel, Sat 8pm. Free with ID.",
    meta: "SAT 20:00",
    rotate: 1,
    color: "blue",
  },
  {
    id: "9",
    category: "student",
    title: "FREE COUCH",
    body: "Beige. You haul. Texts only after 5pm.",
    author: "@dorm-403",
    rotate: 2.5,
    color: "yellow",
    imageUrl: pic("couch", 240, 160),
  },
  {
    id: "10",
    category: "news",
    title: "NEW BIKE LANES",
    body: "Construction begins next week on the east-side cycle path. Expect detours on Elm Ave through mid-November.",
    meta: "Facilities — 3h ago",
    rotate: -1.5,
    color: "paper",
  },
  {
    id: "11",
    category: "article",
    title: "How I Failed Organic Chem (Twice)",
    body: "An honest account of bombing, regrouping, and the office hours that finally worked.",
    author: "R. Okafor",
    meta: "4 min read",
    rotate: 2,
    color: "paper",
  },
  {
    id: "ad-3",
    category: "article",
    title: "CAMPUS BOOKSTORE — 40% OFF",
    body: "Weekend blowout on last semester's textbooks. Trade-in credit doubled through Sunday.",
    meta: "CAMPUS BOOKS ▪ UNION LVL 2",
    rotate: -2,
    isAd: true,
    color: "mint",
    imageUrl: pic("books", 260, 140),
  },
  {
    id: "12",
    category: "event",
    title: "RETRO GAME NIGHT",
    body: "CRTs. Cartridges. Pizza. Student Union basement, Thu 8pm. Bracket at door.",
    meta: "THU 20:00",
    rotate: -2,
    color: "mint",
    imageUrl: pic("arcade", 240, 200),
  },
  {
    id: "13",
    category: "student",
    title: "STUDY GROUP: LINEAR ALGEBRA",
    body: "Thursdays 6pm, Café Aleph. All welcome, bring problems.",
    author: "@mira",
    rotate: -1,
    color: "pink",
  },
  {
    id: "14",
    category: "news",
    title: "PARKING LOT C CLOSED",
    body: "Repaving Nov 8–12. Shuttles running from Lot F every 10 min.",
    meta: "Facilities — 5h ago",
    rotate: 1,
    color: "paper",
  },
  {
    id: "15",
    category: "article",
    title: "A Day In Physical Plant",
    body: "12 hours with the crew that keeps the heat on. Photo essay.",
    author: "L. Park",
    meta: "8 min read",
    rotate: -0.5,
    color: "paper",
    imageUrl: pic("boiler", 260, 220),
  },
  {
    id: "16",
    category: "student",
    title: "SELLING: BIKE",
    body: "'12 Trek, tuned, new tires. $180 firm.",
    author: "@ben",
    rotate: 2,
    color: "yellow",
    imageUrl: pic("bike", 240, 180),
  },
];

export const deadlines = [
  "ADD/DROP CLOSES FRI",
  "HOUSING DEPOSIT DUE NOV 15",
  "SCHOLARSHIP APPS — DEC 1",
  "WINTER BREAK STARTS DEC 18",
  "LAST DAY TO WITHDRAW: NOV 22",
  "FINALS WEEK BEGINS DEC 9",
];
