window.CSHS = window.CSHS || {};

window.CSHS.PLAYBOOK = {
  scoringTable: [
    { place: '1st', pts: 15 },
    { place: '2nd', pts: 12 },
    { place: '3rd', pts: 10 },
    { place: '4th', pts: 9 },
    { place: '5th', pts: 8 },
    { place: '6th', pts: 7 },
    { place: '7th', pts: 6 },
    { place: '8th', pts: 5 }
  ],
  playvsRules: [
    {
      title: 'Best-of-3 Sets (6 Races / Game)',
      detail: '4v4 Team Race at 150cc, Normal Items, No COM. All 8 racers total 72 points per race — scoring 37+ wins the race!'
    },
    {
      title: 'Zero Duplicate Tracks (-15 Pt Penalty)',
      detail: 'Once a map is played in a 6-race game, DO NOT pick it again! Manual duplicate picks cost -15 points (Random repeats are exempt). Use the Set Tracker tab!'
    },
    {
      title: 'All Vehicles & Smart Assist Allowed',
      detail: 'All kart combos are legal in PlayVS. Smart Steering / Auto-Accelerate are permitted, though competitive runners turn Smart Steering off for tight off-road cuts.'
    },
    {
      title: 'Score-State Map Voting',
      detail: 'Leading by 10+ points? Vote low-variance Sprinter maps (Mount Wario, Electrodrome, Rainbow Road) to lock in a safe win. Trailing late? Vote Shroom/Flex maps (Bone-Dry Dunes, Excitebike Arena, Animal Crossing)!'
    }
  ],
  metaBuilds: [
    {
      name: 'All-Around Meta (Gold Standard)',
      combo: 'Yoshi / Birdo / Daisy + Teddy Buggy + Rollers + Cloud/Paper Glider',
      stats: 'Elite Mini-Turbo + High Speed + Nimble Handling',
      bestFor: 'Sprinters, Drafters & Hybrid Flex'
    },
    {
      name: 'Bagger & Comeback Heavy',
      combo: 'Rosalina / King Boo / Link + Teddy Buggy or Inkstriker + Rollers',
      stats: 'Extra Top Speed for straightaway surges & Star/Shroom cuts',
      bestFor: 'Designated Baggers / Shroomers on Bone-Dry Dunes, Excitebike, Animal Crossing'
    },
    {
      name: 'Technical / Tight Grip',
      combo: 'Yoshi / Shy Guy + Biddybuggy / Mr. Scooty + Azure Rollers',
      stats: 'Max Acceleration & Mini-Turbo for recovery & tight S-curves',
      bestFor: 'Bowser’s Castle, Dragon Driftway, Rainbow Road'
    }
  ],
  teamComms: [
    {
      call: '"Holding Dodge!"',
      meaning: 'You have a Star, Bullet Bill, or Boo in P5–P8. Teammates know NOT to waste a Shock until you pop, OR enemies’ Shock won’t stop you.'
    },
    {
      call: '"Shock Ready — Target?"',
      meaning: 'Wait until opponents are over a glider/gap (Mount Wario dam, Thwomp Ruins canyon, Big Blue conveyors) before firing Lightning!'
    },
    {
      call: '"1–2 Locked, Don’t Red!"',
      meaning: 'CSHS holds top spots—teammates in P3–P5 hold Red Shells backward/defensively instead of firing forward into friendly traffic.'
    },
    {
      call: '"Bagging to 10 Coins"',
      meaning: 'Designated Bagger intentionally slows at the first item set to hit 10 coins and roll Stars/Bills—runners know not to wait up.'
    }
  ],
  mechanics: [
    {
      title: 'The 10-Coin Rule (+Speed)',
      body: 'Every coin boosts top speed up to 10 coins (~7–8% faster total). Sprinters race to 10 coins on Lap 1; Baggers safely grab 10 coins in the back before burning Stars/Bills.'
    },
    {
      title: 'Bullet Bill Extensions',
      body: 'A Bullet Bill lasts ~8s normally, BUT never drops you inside dangerous curves or off-road sections. Trigger Bills 6–7s BEFORE complex turns (Bone-Dry Dunes bone sand, Toad Harbor downhill, Excitebike banks) for 11–12s mega-skips!'
    },
    {
      title: 'Item Smuggling',
      body: 'Hold a Star or Golden Mushroom in Slot 2 while pulling fresh defensive/coin boxes in Slot 1 as you move up into P3–P5, protecting yourself from a surprise Shock on Lap 3.'
    },
    {
      title: 'Friendly Fire Discipline',
      body: 'In 4v4, green shells bounce and red shells can lock onto teammates if fired carelessly! Trail bananas/shells defensively when a teammate is immediately ahead.'
    }
  ]
};
