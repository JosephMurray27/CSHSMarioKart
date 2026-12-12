window.CSHS = window.CSHS || {};

window.CSHS.CUPS = [
  { id: 'mushroom', name: 'Mushroom Cup', category: 'Switch Base', color: '#ef4444' },
  { id: 'flower', name: 'Flower Cup', category: 'Switch Base', color: '#f97316' },
  { id: 'star', name: 'Star Cup', category: 'Switch Base', color: '#eab308' },
  { id: 'special', name: 'Special Cup', category: 'Switch Base', color: '#a855f7' },
  { id: 'egg', name: 'Egg Cup', category: 'Switch Crossover', color: '#10b981' },
  { id: 'triforce', name: 'Triforce Cup', category: 'Switch Crossover', color: '#fbbf24' },
  { id: 'crossing', name: 'Crossing Cup', category: 'Switch Crossover', color: '#34d399' },
  { id: 'bell', name: 'Bell Cup', category: 'Switch Crossover', color: '#fb923c' }
];

window.CSHS.STRATEGY_META = {
  sprinter: {
    id: 'sprinter',
    label: 'Sprinter',
    shortLabel: 'Sprinter',
    subtitle: 'Pure Frontrun & Breakaway',
    color: '#00d2d3',
    badgeBg: 'rgba(0, 210, 211, 0.14)',
    badgeBorder: 'rgba(0, 210, 211, 0.4)',
    description: 'Push to P1–P3 immediately, stack 10 coins fast, and hold defensive items (banana/green shell/horn) to protect the lead.'
  },
  drafter: {
    id: 'drafter',
    label: 'Drafter / Drifter',
    shortLabel: 'Drafter',
    subtitle: 'Slipstream & Clean Drift Lines',
    color: '#f59e0b',
    badgeBg: 'rgba(245, 158, 11, 0.14)',
    badgeBorder: 'rgba(245, 158, 11, 0.42)',
    description: 'Use Lap 1 slipstreams and tight mini-turbo drift chaining to surge into top pack, then transition into clean defensive running.'
  },
  shroomer: {
    id: 'shroomer',
    label: 'Shroomer / Flex',
    shortLabel: 'Shroomer',
    subtitle: 'Shortcut Cut into Hybrid Pace',
    color: '#10b981',
    badgeBg: 'rgba(16, 185, 129, 0.14)',
    badgeBorder: 'rgba(16, 185, 129, 0.42)',
    description: 'Pull a Mushroom on early boxes to nail high-value off-road shortcuts, or flex between mid-pack support and late pushes.'
  },
  bagger: {
    id: 'bagger',
    label: 'Bagger / Flex',
    shortLabel: 'Bagger',
    subtitle: 'Item Farm & Late Cut Surge',
    color: '#a855f7',
    badgeBg: 'rgba(168, 85, 247, 0.16)',
    badgeBorder: 'rgba(168, 85, 247, 0.45)',
    description: 'Drop back slightly on Lap 1 to stack 10 coins and farm Bullet Bills, Stars, or Golden Mushrooms—then cut corners on Lap 3.'
  }
};
