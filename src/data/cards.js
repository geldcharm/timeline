// Each card: a single event with a known year.
// The year is hidden from the player while the card is in hand,
// and only revealed once the card has been placed on the timeline.
export const CARDS = [
  // ─────────── SPORTS ───────────
  { id: 'sp-1', category: 'sports', year: 1896, event: 'The first modern Olympic Games are held in Athens' },
  { id: 'sp-2', category: 'sports', year: 1903, event: 'The first Tour de France cycling race takes place' },
  { id: 'sp-3', category: 'sports', year: 1930, event: 'The first FIFA World Cup is held in Uruguay' },
  { id: 'sp-4', category: 'sports', year: 1947, event: 'Jackie Robinson breaks the MLB color barrier' },
  { id: 'sp-5', category: 'sports', year: 1954, event: 'Roger Bannister runs the first sub‑four‑minute mile' },
  { id: 'sp-6', category: 'sports', year: 1966, event: 'England wins its first (and only) FIFA World Cup' },
  { id: 'sp-7', category: 'sports', year: 1980, event: 'USA hockey beats the USSR — the "Miracle on Ice"' },
  { id: 'sp-8', category: 'sports', year: 1986, event: 'Diego Maradona scores the "Hand of God" goal' },
  { id: 'sp-9', category: 'sports', year: 1992, event: 'The NBA "Dream Team" debuts at the Barcelona Olympics' },
  { id: 'sp-10', category: 'sports', year: 1999, event: 'The Women\u2019s FIFA World Cup final draws 90,000 fans in the USA' },
  { id: 'sp-11', category: 'sports', year: 2008, event: 'Usain Bolt sets a 100m world record at the Beijing Olympics' },
  { id: 'sp-12', category: 'sports', year: 2016, event: 'Leicester City wins the English Premier League at 5000‑1 odds' },
  { id: 'sp-13', category: 'sports', year: 2022, event: 'Argentina wins the FIFA World Cup in Qatar' },

  // ─────────── SCIENCE ───────────
  { id: 'sc-1', category: 'science', year: 1543, event: 'Copernicus publishes his heliocentric model of the solar system' },
  { id: 'sc-2', category: 'science', year: 1687, event: 'Isaac Newton publishes the Principia Mathematica' },
  { id: 'sc-3', category: 'science', year: 1859, event: 'Charles Darwin publishes "On the Origin of Species"' },
  { id: 'sc-4', category: 'science', year: 1898, event: 'Marie and Pierre Curie discover radium and polonium' },
  { id: 'sc-5', category: 'science', year: 1905, event: 'Einstein publishes the Special Theory of Relativity' },
  { id: 'sc-6', category: 'science', year: 1928, event: 'Alexander Fleming discovers penicillin' },
  { id: 'sc-7', category: 'science', year: 1953, event: 'Watson and Crick describe the structure of DNA' },
  { id: 'sc-8', category: 'science', year: 1969, event: 'Apollo 11 astronauts make the first crewed moon landing' },
  { id: 'sc-9', category: 'science', year: 1990, event: 'The Hubble Space Telescope is launched into orbit' },
  { id: 'sc-10', category: 'science', year: 1996, event: 'Dolly the sheep becomes the first cloned mammal' },
  { id: 'sc-11', category: 'science', year: 2012, event: 'Physicists at CERN confirm the discovery of the Higgs boson' },
  { id: 'sc-12', category: 'science', year: 2015, event: 'LIGO makes the first direct detection of gravitational waves' },
  { id: 'sc-13', category: 'science', year: 2019, event: 'The first image of a black hole is released by Event Horizon Telescope' },

  // ─────────── INVENTIONS ───────────
  { id: 'in-1', category: 'inventions', year: 1440, event: 'Johannes Gutenberg invents the movable‑type printing press' },
  { id: 'in-2', category: 'inventions', year: 1804, event: 'Richard Trevithick builds the first working steam locomotive' },
  { id: 'in-3', category: 'inventions', year: 1876, event: 'Alexander Graham Bell patents the telephone' },
  { id: 'in-4', category: 'inventions', year: 1879, event: 'Thomas Edison demonstrates a practical incandescent light bulb' },
  { id: 'in-5', category: 'inventions', year: 1885, event: 'Karl Benz builds the first modern automobile' },
  { id: 'in-6', category: 'inventions', year: 1903, event: 'The Wright brothers make the first powered airplane flight' },
  { id: 'in-7', category: 'inventions', year: 1927, event: 'The first fully electronic television system is demonstrated' },
  { id: 'in-8', category: 'inventions', year: 1947, event: 'Bell Labs scientists invent the transistor' },
  { id: 'in-9', category: 'inventions', year: 1969, event: 'ARPANET, the precursor to the internet, goes online' },
  { id: 'in-10', category: 'inventions', year: 1973, event: 'Motorola makes the first handheld mobile phone call' },
  { id: 'in-11', category: 'inventions', year: 1989, event: 'Tim Berners‑Lee proposes the World Wide Web at CERN' },
  { id: 'in-12', category: 'inventions', year: 2007, event: 'Apple releases the first iPhone' },
  { id: 'in-13', category: 'inventions', year: 2020, event: 'SpaceX Crew Dragon makes its first crewed flight to the ISS' },

  // ─────────── HISTORY ───────────
  { id: 'hi-1', category: 'history', year: 476, event: 'The fall of the Western Roman Empire' },
  { id: 'hi-2', category: 'history', year: 1066, event: 'William the Conqueror wins the Battle of Hastings' },
  { id: 'hi-3', category: 'history', year: 1215, event: 'King John of England seals the Magna Carta' },
  { id: 'hi-4', category: 'history', year: 1492, event: 'Christopher Columbus reaches the Americas' },
  { id: 'hi-5', category: 'history', year: 1776, event: 'The United States Declaration of Independence is signed' },
  { id: 'hi-6', category: 'history', year: 1789, event: 'The French Revolution begins with the storming of the Bastille' },
  { id: 'hi-7', category: 'history', year: 1865, event: 'The American Civil War ends' },
  { id: 'hi-8', category: 'history', year: 1914, event: 'World War I begins' },
  { id: 'hi-9', category: 'history', year: 1918, event: 'World War I ends with the armistice of November 11' },
  { id: 'hi-10', category: 'history', year: 1929, event: 'The Wall Street Crash sets off the Great Depression' },
  { id: 'hi-11', category: 'history', year: 1945, event: 'World War II ends' },
  { id: 'hi-12', category: 'history', year: 1969, event: 'The Woodstock music festival takes place' },
  { id: 'hi-13', category: 'history', year: 1989, event: 'The Berlin Wall falls' },
  { id: 'hi-14', category: 'history', year: 2001, event: 'The September 11 attacks occur in the United States' }
];

export function shuffle(arr) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function getDeckForCategory(categoryId) {
  return shuffle(CARDS.filter((c) => c.category === categoryId));
}

export function getMixedDeck() {
  return shuffle(CARDS);
}
