// Trivia Crack–inspired palette, one color per category.
export const CATEGORIES = {
  sports: {
    id: 'sports',
    name: 'Sports',
    color: '#ff7a1a',
    colorDark: '#c74f00',
    icon: '⚽',
    characterName: 'Kick',
    characterEmoji: '🏆'
  },
  science: {
    id: 'science',
    name: 'Science',
    color: '#2ec27e',
    colorDark: '#147a48',
    icon: '🧪',
    characterName: 'Bolt',
    characterEmoji: '🧬'
  },
  inventions: {
    id: 'inventions',
    name: 'Inventions',
    color: '#ffc21a',
    colorDark: '#c48800',
    icon: '💡',
    characterName: 'Spark',
    characterEmoji: '⚙️'
  },
  history: {
    id: 'history',
    name: 'History',
    color: '#c7362f',
    colorDark: '#821c17',
    icon: '🏛️',
    characterName: 'Chrono',
    characterEmoji: '📜'
  }
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
