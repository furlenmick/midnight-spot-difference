// The three scenes and the seven differences hidden in each twin.
// Coordinates are in the 640x480 picture space; `r` is how generous the
// click target is, and `found` is the line the game celebrates with.
import { drawStore } from "./scene-store.js";
import { drawStudy } from "./scene-study.js";
import { drawCourtyard } from "./scene-courtyard.js";

export const LEVELS = [
  {
    id: "store",
    name: "The Midnight Corner Store",
    short: "Corner Store",
    blurb: "Shelves of jars, a shop cat, and a window onto a quiet street. The shopkeeper swears nothing has moved.",
    seconds: 180,
    difficulty: 1,
    draw: drawStore,
    differences: [
      { id: "moon", x: 106, y: 128, r: 40, label: "Moon phase", found: "The moon slipped into a crescent." },
      { id: "clock", x: 556, y: 108, r: 42, label: "Wall clock", found: "The clock is telling a different time." },
      { id: "jar", x: 352, y: 210, r: 42, label: "Shelf jar", found: "That jar changed its colour." },
      { id: "cat-tail", x: 198, y: 304, r: 44, label: "Cat's tail", found: "The shop cat curled its tail." },
      { id: "sign", x: 272, y: 396, r: 42, label: "Open sign", found: "The sign swapped its star for a heart." },
      { id: "bottle", x: 452, y: 316, r: 40, label: "Green bottle", found: "A green bottle went missing." },
      { id: "plant", x: 572, y: 268, r: 40, label: "Counter plant", found: "The counter plant bloomed overnight." },
    ],
  },
  {
    id: "study",
    name: "The Reading Room",
    short: "Reading Room",
    blurb: "Tall shelves, a desk under the window, and tea going cold. Someone has been rearranging the quiet.",
    seconds: 165,
    difficulty: 2,
    draw: drawStudy,
    differences: [
      { id: "book", x: 114, y: 176, r: 40, label: "Book spine", found: "One book changed its spine." },
      { id: "curtain", x: 262, y: 188, r: 38, label: "Curtain bow", found: "A gold bow appeared on the curtain." },
      { id: "picture", x: 320, y: 316, r: 40, label: "Framed picture", found: "The picture's sun became a moon." },
      { id: "steam", x: 214, y: 292, r: 40, label: "Teapot steam", found: "The teapot stopped steaming." },
      { id: "ribbon", x: 336, y: 356, r: 40, label: "Bookmark ribbon", found: "The red bookmark ribbon vanished." },
      { id: "lamp", x: 452, y: 314, r: 44, label: "Desk lamp", found: "The desk lamp went cool and dim." },
      { id: "globe", x: 574, y: 338, r: 40, label: "Globe star", found: "A gold star landed on the globe." },
    ],
  },
  {
    id: "courtyard",
    name: "The Courtyard at Dusk",
    short: "Courtyard",
    blurb: "Lanterns, an apple tree, and the last of the light. Dusk is when the courtyard plays its tricks.",
    seconds: 150,
    difficulty: 3,
    draw: drawCourtyard,
    differences: [
      { id: "lantern", x: 320, y: 134, r: 44, label: "Middle lantern", found: "The middle lantern turned teal." },
      { id: "apple", x: 512, y: 150, r: 40, label: "Apple tree", found: "Someone picked an apple." },
      { id: "window", x: 99, y: 265, r: 46, label: "House window", found: "The house window went dark." },
      { id: "bird", x: 404, y: 268, r: 44, label: "Fence bird", found: "The little bird flew away." },
      { id: "sunflower", x: 96, y: 398, r: 46, label: "Sunflower", found: "The sunflower became a pink bloom." },
      { id: "scarf", x: 356, y: 366, r: 40, label: "Cat's scarf", found: "The cat changed its scarf." },
      { id: "can", x: 456, y: 430, r: 46, label: "Watering can", found: "The watering can changed colour." },
    ],
  },
];
