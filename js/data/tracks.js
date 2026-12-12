window.CSHS = window.CSHS || {};

window.CSHS.TRACKS = [
  // ==========================================
  // MUSHROOM CUP (4 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'mario-kart-stadium',
    name: 'Mario Kart Stadium',
    cup: 'mushroom',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Mario_Kart_Stadium',
    strategy: 'drafter',
    secondary: 'sprinter',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'Low',
    lapPlan: 'Grab early Lap 1 slipstreams through wide Turn 1, stack 10 coins on the anti-grav split, and frontrun Lap 2–3.',
    shortcut: 'Final dirt bend before the finish line (1 Shroom) + inner anti-grav colored border cut.',
    bulletShock: 'Short track with weak Bill extensions. Hold Stars or Shrooms for the final dirt cut rather than burning on straightaways.',
    shortcuts: [
      { name: 'Final Dirt Bend Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Right after the big glider landing, aim straight across the dirt behind the pipes using 1 Mushroom to skip the final S-bend.' },
      { name: 'Anti-Gravity Left Border Cut', item: '1 Mushroom / Tight Drift', itemType: 'shroom', risk: 'Medium', how: 'Entering the curved anti-grav wall, cut across the inner colored dirt strip on the left with a Mushroom or Super Mini-Turbo.' },
      { name: 'Tight Glider Banner Line', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Angle your glider slightly left toward the finish banner instead of drifting wide right to shave tenths every lap.' }
    ],
    roleTips: {
      runner: 'Take the inside dirt line on Turn 1, grab anti-grav coins, and defend P1–P2.',
      support: 'Draft behind P1 through the glider ramp and guard the rear with greens or bananas.',
      drafter: 'Ride Lap 1 slipstreams off the grid to leapfrog mid-pack before the anti-grav jump.',
      bagger: 'Only soft-bag if hit early; save a Triple Shroom or Star for Lap 3 final corner cut.'
    }
  },
  {
    id: 'water-park',
    name: 'Water Park',
    cup: 'mushroom',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Water_Park',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'Low',
    lapPlan: 'Push immediately out of the gate; underwater physics and wide Ferris-wheel bends favor clean lines and coin lead.',
    shortcut: 'Final corner grass/water cut around the carousel (1 Shroom) and tight inside apex around the carousel.',
    bulletShock: 'Minimal Bill extensions; target Shock right as opponents enter the underwater glider or carousel ramp.',
    shortcuts: [
      { name: 'Carousel Shallow-Water Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'On the final turn around the spinning teacup carousel, boost straight through the shallow water/grass on the inside.' },
      { name: 'Submarine Curve Inside Drift', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Hug the dark cobblestone inside edge around the submarine loop while chaining an Orange/Purple Mini-Turbo.' }
    ],
    roleTips: {
      runner: 'Secure 10 coins in the water section and hold defensive items through the carousel.',
      support: 'Stay P2–P4 to block red shells aimed at your lead Sprinter.',
      drafter: 'Slipstream on the long opening straight to break free of the 8-player pack.',
      bagger: 'Avoid deep bagging here; push with a single Shroom at the final carousel if behind.'
    }
  },
  {
    id: 'sweet-sweet-canyon',
    name: 'Sweet Sweet Canyon',
    cup: 'mushroom',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Sweet_Sweet_Canyon',
    strategy: 'shroomer',
    secondary: 'sprinter',
    baggingScore: 4,
    teamSplit: '3 Sprinters / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Split routes after the donut tunnel: upper/right path yields steady coins while lower path is tighter with shrooms.',
    shortcut: 'Final wafer-donut gap cut right before the finish line (1 Shroom) + early chocolate frosting patch.',
    bulletShock: 'Pop Bullet Bill right before the split tunnel or final S-turn to extend through the donut arch.',
    shortcuts: [
      { name: 'Donut & Piranha Final Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Just before the final glider straightaway, boost straight through the frosting gap between the giant donut and Piranha Plant.' },
      { name: 'Anti-Gravity Chocolate Patch', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Early in the anti-grav turn, cut directly over the rough chocolate icing on the inside curve.' },
      { name: 'Pink Wafer Ramp Glider', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Trick off the raised wafer bridge cleanly and dive low toward the finish banner.' }
    ],
    roleTips: {
      runner: 'Take the faster right/lower donut line once at 10 coins and protect the glider landing.',
      support: 'Hold rear defense through the tight cake-tunnel choke point.',
      drafter: 'Use the long uphill boost-pad stretch to draft past opponents before the glider.',
      bagger: 'Soft-bag Lap 1 only if behind; pull Triple Shrooms to cut the final donut corner every lap.'
    }
  },
  {
    id: 'thwomp-ruins',
    name: 'Thwomp Ruins',
    cup: 'mushroom',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Thwomp_Ruins',
    strategy: 'shroomer',
    secondary: 'sprinter',
    baggingScore: 4,
    teamSplit: '3 Sprinters / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Clean cornering through the Thwomp temple sets up a high-speed glider finish; keep defense ready before the water wheel.',
    shortcut: 'Turn 1 rock-gap grass cut (1 Shroom) + left-side wooden glider ramp skip (1 Shroom).',
    bulletShock: 'Trigger Shock as enemies glide over the canyon gap; Bill extends well from the water wheel into the glider.',
    shortcuts: [
      { name: 'Start Dirt & Stone Ramp Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Right after the starting line, steer between the first rock cluster on the left and Mushroom across the grass onto the small ramp.' },
      { name: 'Left Wooden Glider Ramp', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Exiting the water-wheel section, boost across the dirt on the far left to hit the hidden wooden glider ramp over the canyon.' },
      { name: 'Temple Pillar Ledge Trick', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Inside the anti-grav ruins hallway, trick off the raised stone side ledges to hop past the recessed corners.' }
    ],
    roleTips: {
      runner: 'Take the inside stone path after Thwomps and save a Horn or banana for the glider.',
      support: 'Control the narrow temple hallway without bumping teammates.',
      drafter: 'Draft up the stone ramp into the anti-grav wall to gain free positions.',
      bagger: 'Hold a Shroom or Star for the left-side glider ramp cut on Lap 3.'
    }
  },

  // ==========================================
  // FLOWER CUP (4 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'mario-circuit',
    name: 'Mario Circuit',
    cup: 'flower',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Mario_Circuit_(Mario_Kart_8)',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'Low',
    lapPlan: 'Classic figure-8 Möbius strip where raw mini-turbo speed and clean drift angles dominate from start to finish.',
    shortcut: 'Final dirt patch before the finish (1 Shroom) and inside grass cut on the first anti-grav bend.',
    bulletShock: 'Very short Bill value; frontrunners dominate unless hit by a well-timed Shock over the castle jump.',
    shortcuts: [
      { name: 'Final Tire-Grass Corner Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Coming out of the final sweeping turn, Mushroom straight across the inner grass patch before the finish straight.' },
      { name: 'Mid-Lap Anti-Grav Grass Clip', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'After the castle curve, cut diagonally across the inner green grass patch using a Mushroom or Star.' }
    ],
    roleTips: {
      runner: 'Chain Purple Mini-Turbos around the figure-8 and guard P1.',
      support: 'Avoid throwing reds blindly on the narrow anti-grav climb where teammates ride close.',
      drafter: 'Abuse the opening straight slipstream and glide-pad boost.',
      bagger: 'Do not hard-bag; use a single Shroom on the final grass bend to steal spots.'
    }
  },
  {
    id: 'toad-harbor',
    name: 'Toad Harbor',
    cup: 'flower',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Toad_Harbor',
    strategy: 'shroomer',
    secondary: 'sprinter',
    baggingScore: 5,
    teamSplit: '3 Runners / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Multiple elevated trolley routes let players dodge mid-pack chaos; upper market awning path is fastest when clear.',
    shortcut: 'Market awning rooftop path (Shroomless) + left-side narrow alleyway strip + final fountain grass cut (1 Shroom).',
    bulletShock: 'Pop Bill entering the downhill market curves for a long extension toward the harbor straight.',
    shortcuts: [
      { name: 'Market Awning Rooftop Route', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Entering the town climb, aim right up the wooden plank onto the colorful market tents for coins and a trick boost ramp.' },
      { name: 'Left Narrow Alleyway Boost', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'At the bottom of the hill before the final turn, cut sharply into the narrow left alley with a boost strip.' },
      { name: 'Harbor Grass Edge Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Before the final boardwalk turn, Mushroom across the grassy curb on the inside.' }
    ],
    roleTips: {
      runner: 'Take the upper market awning route early for clean lines and easy coins.',
      support: 'Watch trolley crossings and hold defense entering the downhill chute.',
      drafter: 'Draft up the initial hillside climb before splitting away from pack traffic.',
      bagger: 'Soft-bag Lap 1 only if knocked down; use Shrooms across the lower harbor grass.'
    }
  },
  {
    id: 'twisted-mansion',
    name: 'Twisted Mansion',
    cup: 'flower',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Twisted_Mansion',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'Medium',
    lapPlan: 'Tight indoor hallways and underwater anti-grav bends severely punish back-pack traffic; frontrun early.',
    shortcut: 'Dirt patch after the anti-grav split (1 Shroom) + final carpet corner cut before the exit glider.',
    bulletShock: 'Shock during the exit glider over the void causes huge falls. Bill drops off inconsistently inside.',
    shortcuts: [
      { name: 'Post-Split Dirt Patch Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Right where the upside-down anti-grav split paths rejoin, Mushroom straight over the rough dirt triangle.' },
      { name: 'Glider Ramp Corner Skim', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Exit the rotating gear hallway tight on the inside and trick cleanly off the red-carpet glider ramp.' }
    ],
    roleTips: {
      runner: 'Hit the moving bookshelf boost lines cleanly and protect the narrow bridge.',
      support: 'Keep bananas behind you inside the foyer so opposing passers get trapped.',
      drafter: 'Use the courtyard straightaway to draft before entering the tight foyer.',
      bagger: 'Avoid bagging; tight walls ruin comeback speed items here.'
    }
  },
  {
    id: 'shy-guy-falls',
    name: 'Shy Guy Falls',
    cup: 'flower',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Shy_Guy_Falls',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'High',
    lapPlan: 'Vertical waterfall climb + sweeping downhill S-turns reward technical drift control and fearless glider lines.',
    shortcut: 'Turn 1 grass cut (1 Shroom) + left-side off-road jump near the finish line (1 Shroom).',
    bulletShock: 'Target Shock on the steep waterfall climb or big glider gap for maximum stall.',
    shortcuts: [
      { name: 'Turn 1 Grass Inside Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'On the very first sweeping curve after the start, cut across the inner off-road grass strip with 1 Mushroom.' },
      { name: 'Final Corner Dirt Ramp', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Near the bottom before the final straight, Mushroom through the grass on the left to hit the hidden dirt jump.' },
      { name: 'Waterfall Double-Bounce Line', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Trick off every timber beam while climbing and descending the rushing water chute for extra mini-turbos.' }
    ],
    roleTips: {
      runner: 'Master the anti-grav waterfall super-bounce and keep rear shield up on the descent.',
      support: 'Hold P2–P3 and protect the lead Sprinter from red shells in the open downhill.',
      drafter: 'Draft up the opening bridge before the vertical climb splits the pack.',
      bagger: 'Not a true bagger map; only use late Shroom/Star if knocked off the waterfall.'
    }
  },

  // ==========================================
  // STAR CUP (4 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'sunshine-airport',
    name: 'Sunshine Airport',
    cup: 'star',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Sunshine_Airport',
    strategy: 'shroomer',
    secondary: 'sprinter',
    baggingScore: 4,
    teamSplit: '3 Runners / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Fast runway pace with high coin count inside the terminal; nail the glider ramp jump to carry speed to the finish.',
    shortcut: 'Pre-terminal grass cut (1 Shroom) + final fountain dirt bend before the finish line (1 Shroom).',
    bulletShock: 'Pop Bill just before the airplane wing ramp or final runway S-turn; Shock opponents on the big glider.',
    shortcuts: [
      { name: 'Pre-Terminal Left Grass Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Right before entering the airport terminal doors, cut across the grassy median on the left using 1 Mushroom.' },
      { name: 'Final Runway Grass Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'After landing from the big airplane wing glider, Mushroom straight through the grass patch left of the final turn.' },
      { name: 'Sky-Ring Glider Chain', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Hit the floating boost rings in mid-air after the runway launch to keep top speed into the final bend.' }
    ],
    roleTips: {
      runner: 'Grab 10 coins quickly through the terminal and control the glider sky-rings.',
      support: 'Trail defense through the narrow plane fuselage so teammates stay safe.',
      drafter: 'Use the long tarmac straightaway to slipstream into top 3.',
      bagger: 'Soft-bag only if starved of coins; save a Shroom for the final runway grass cut.'
    }
  },
  {
    id: 'dolphin-shoals',
    name: 'Dolphin Shoals',
    cup: 'star',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Dolphin_Shoals',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'High',
    lapPlan: 'Technical underwater pipes, bumpy eel spine, and high-altitude glider curves reward clean driving over item luck.',
    shortcut: 'Final rock-arch sand cut before the finish (1 Shroom) and eel-spine triple trick chaining.',
    bulletShock: 'Target Shock on the giant eel bounce or final glider; Bill drops early on straight water lanes.',
    shortcuts: [
      { name: 'Giant Eel Triple Trick', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Ride straight along the undulating giant Moray Eel spine and trick off all 3 humps for consecutive speed boosts.' },
      { name: 'Final Arch Sand Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Just after landing from the water-spout glider, use 1 Mushroom to cut through the sandy rock-arch inside corner.' },
      { name: 'Underwater Vent Pipe Boost', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Ride directly over the bubbling underwater steam vents in the coral pipe room for free air tricks.' }
    ],
    roleTips: {
      runner: 'Trick off the eel three times for massive speed and hold a shell on the final arch.',
      support: 'Take the middle water pipe for coins and block opposing chargers.',
      drafter: 'Draft through the opening coral tunnel to clear mid-pack bumping.',
      bagger: 'High risk to bag due to narrow eel section; play for top-4 consistency.'
    }
  },
  {
    id: 'electrodrome',
    name: 'Electrodrome',
    cup: 'star',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Electrodrome',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'Medium',
    lapPlan: 'Wide neon disco track with huge anti-grav bends and split-path coins; pure frontrunning and defense rule here.',
    shortcut: 'Final off-road strip before the finish glider (1 Shroom) + tight inside anti-grav apexes.',
    bulletShock: 'Target Shock on the final anti-grav glider ramp; Bills end quickly on the wide straightaways.',
    shortcuts: [
      { name: 'Final Anti-Grav Off-Road Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Right before the final turn back to the finish straight, boost across the dark bumpy off-road floor panel inside.' },
      { name: 'Pink / Green Split Optimization', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Take the left (pink) anti-grav ribbon when clear for slightly tighter exit lines into the glider.' }
    ],
    roleTips: {
      runner: 'Take the pink/left split cleanly, hit 10 coins fast, and lock down P1.',
      support: 'Stay in P2–P3 and hold reds/greens to shield your lead teammate.',
      drafter: 'Chain drafts up the glowing beat-pads on Lap 1.',
      bagger: 'Do not bag; frontrunners escape effortlessly once they hold 10 coins.'
    }
  },
  {
    id: 'mount-wario',
    name: 'Mount Wario',
    cup: 'star',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Mount_Wario',
    strategy: 'sprinter',
    secondary: null,
    baggingScore: 1,
    teamSplit: '4 Sprinters (Pure Frontrun)',
    difficulty: 'High',
    lapPlan: '3-section point-to-point downhill sprint—zero loops! Escaping the initial airplane drop in top 3 is everything.',
    shortcut: 'Forest tree-line secret glider ramp (1 Shroom), dam ice cut, and slalom inside gates.',
    bulletShock: 'Worst bagging track in MK8; Target Shock at the dam jump or final ski-jump gap.',
    shortcuts: [
      { name: 'Forest Secret Glider Ramp', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'In Section 2 pine forest, fire a Mushroom straight through the snow left-center between trees to hit the hidden glider ramp.' },
      { name: 'Ice Cave Exit Cliff Hop', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Exiting the ice cave in Section 1, trick off the rocky snow ledge on the right to shave the final cave corner.' },
      { name: 'Dam Inside Snow Corner', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Cut across the snow edge on the sharp curve right before crossing the hydro-dam speed pads.' }
    ],
    roleTips: {
      runner: 'Hit 10 coins in the ice cave/dam, nail the forest S-lines cleanly, and never look back.',
      support: 'Do NOT throw items forward in the narrow forest; guard rear against opponent comebacks.',
      drafter: 'Get an immediate slipstream right out of the helicopter drop into the cave.',
      bagger: 'NEVER bag Mount Wario. Always push forward from second 1.'
    }
  },

  // ==========================================
  // SPECIAL CUP (4 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'cloudtop-cruise',
    name: 'Cloudtop Cruise',
    cup: 'special',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Cloudtop_Cruise',
    strategy: 'sprinter',
    secondary: 'shroomer',
    baggingScore: 4,
    teamSplit: '3 Runners / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'High-flying beanstalk climb into a lightning cloudship; hold speed off the airship glider and hit the final leaf cut.',
    shortcut: 'Final giant leaf-cluster grass cut right before the finish line (1 Shroom — huge save!).',
    bulletShock: 'Pop Bill entering the thundercloud tunnel for a nice carry; Shock enemies over the beanstalk glider.',
    shortcuts: [
      { name: 'Final Giant Leaf Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'On the very last sweeping curve before the finish banner, Mushroom straight across the huge green leaf bed inside.' },
      { name: 'Beanstalk Edge Tight Drift', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Hug the narrow wooden-green edge of the winding beanstalk vine closely without falling off.' }
    ],
    roleTips: {
      runner: 'Hug the beanstalk inside edge and keep defense entering the storm ship.',
      support: 'Guard the narrow thundercloud exit so teammates aren’t bumped off-road.',
      drafter: 'Slipstream up the opening cloud deck before the beanstalk glider.',
      bagger: 'Save a Mushroom or Star for the massive final leaf-turn cut on Lap 3.'
    }
  },
  {
    id: 'bone-dry-dunes',
    name: 'Bone-Dry Dunes',
    cup: 'special',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Bone-Dry_Dunes',
    strategy: 'bagger',
    secondary: 'shroomer',
    baggingScore: 6,
    teamSplit: '2 Runners / 2 Flex-Baggers',
    difficulty: 'High',
    lapPlan: 'Slippery desert sand and tight anti-grav bone curves punish mistakes; smart shroom/star cuts through sand flip races.',
    shortcut: 'Start split sand gap (1 Shroom) + pre-finish giant bone arch sand cut (1–2 Shrooms or Star).',
    bulletShock: 'Best base-MK8 Bill extension: pop Bill at the bone-curve sand into the final straightaway.',
    shortcuts: [
      { name: 'Pre-Finish Bone Arch Gap', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Before the final turn to the finish, aim left through the opening framed by giant rib bones and Mushroom across deep sand.' },
      { name: 'Start Path Split Sand Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Early in the first desert split, cut diagonally across the center sand patch to straighten out the curve.' },
      { name: 'Upper Bone-Bridge Line', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Take the elevated anti-grav bone spine route when holding lead for faster exit speed.' }
    ],
    roleTips: {
      runner: 'Take the upper bone-bridge route if leading and practice slippery sand drifts.',
      support: 'Use the lower coin route if pressured and hold green shells in narrow canyons.',
      drafter: 'Draft across the bumpy desert washboard section to stay in touch.',
      bagger: 'Top MK8 Switch soft-bagger: farm Stars/Shrooms/Bills to cut straight across deep desert sand.'
    }
  },
  {
    id: 'bowsers-castle',
    name: "Bowser's Castle",
    cup: 'special',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Bowser%27s_Castle_(Mario_Kart_8)',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'High',
    lapPlan: 'Punishing Bowser statue slams and narrow lava turns reward precision frontrunning and clean hazard timing.',
    shortcut: 'Outer-left raised ledge ramp skim after the Bowser statue (Shroomless) + tight inside lava apexes.',
    bulletShock: 'Target Shock on the Bowser statue split or final lava glider; Bills drop early on straightaways.',
    shortcuts: [
      { name: 'Post-Statue Ledge Boost Ramp', item: 'Shroomless', itemType: 'shroomless', risk: 'Advanced', how: 'On the big curving turn after passing the giant Bowser statue, skim the left raised ledge to launch onto a hidden ramp.' },
      { name: 'Final Lava Gap Tight Drift', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Before the final glider, hug the inner lava curb tight and trick cleanly off the ramp.' }
    ],
    roleTips: {
      runner: 'Learn the punching-statue rhythm and stay inside on the spinning laser cylinder.',
      support: 'Play safe around the giant Bowser fists—don’t bump teammates into lava.',
      drafter: 'Draft up the initial dungeon corridor before the anti-grav wall.',
      bagger: 'Do not bag; narrow hazards destroy back-pack recovery attempts.'
    }
  },
  {
    id: 'rainbow-road',
    name: 'Rainbow Road',
    cup: 'special',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Rainbow_Road_(Mario_Kart_8)',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 2,
    teamSplit: '4 Sprinters',
    difficulty: 'High',
    lapPlan: 'Zero off-road shortcuts and technical brake-drifting turns make MK8 Rainbow Road a strict mechanical runner track.',
    shortcut: 'No off-road cuts—save big time by nailing the diagonal split-belt transfer jump and tight brake-drifts.',
    bulletShock: 'Target Shock right over the glider pads or conveyor split; bagging yields almost zero comeback value.',
    shortcuts: [
      { name: 'Split-Belt Transfer Hop', item: 'Shroomless', itemType: 'shroomless', risk: 'Advanced', how: 'At the neon conveyor split, hop diagonally across the gap between the two ribbons instead of riding all the way around.' },
      { name: 'Double-S Curve Brake-Drift', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Tap brake lightly mid-drift on the sharp purple/yellow space bends to stay glued to the inside line.' }
    ],
    roleTips: {
      runner: 'Master the double-S curve brake-drifts and grab coins on the moving space station rings.',
      support: 'Stay clean on the narrow split belts and protect P1 from red shells.',
      drafter: 'Use opening straight slipstream to beat pack bumps into Turn 1.',
      bagger: 'Never bag—there are no off-road shortcuts to break open with Bills or Shrooms.'
    }
  },

  // ==========================================
  // EGG CUP (3 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'excitebike-arena',
    name: 'Excitebike Arena',
    cup: 'egg',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Excitebike_Arena',
    strategy: 'drafter',
    secondary: 'bagger',
    baggingScore: 6,
    teamSplit: '2 Drafters / 2 Baggers',
    difficulty: 'Low',
    lapPlan: 'Oval stadium of trick ramps and mud patches! Slipstreaming, ramp chaining, and Star/Bullet cuts across mud dictate finish.',
    shortcut: 'Mud/grass patches on the inside of both banked turns (1 Shroom/Star) + side-lane mud skips.',
    bulletShock: 'Pop Bill entering either banked turn to blast across the mud straight into the ramp straights.',
    shortcuts: [
      { name: 'Banked Turn Inner Mud Cuts', item: '1 Mushroom / Star', itemType: 'star', risk: 'Safe', how: 'Use a Mushroom, Golden, or Star to plow straight across the deep mud at the bottom of both 180-degree turns.' },
      { name: 'Side-Grass Ramp Bypass', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'When crowded on the main boost ramps, Mushroom flat across the right-side mud patch to keep steady speed.' }
    ],
    roleTips: {
      runner: 'Hit every boost pad + trick ramp cleanly and hold defensive items down the straights.',
      support: 'Drop bananas on boost pads inside the banked corners.',
      drafter: 'Elite Drafter track—chain slipstreams behind packs down both massive straights.',
      bagger: 'Save Stars/Goldens/Bills to cut straight through the inner mud banks on Lap 3.'
    }
  },
  {
    id: 'dragon-driftway',
    name: 'Dragon Driftway',
    cup: 'egg',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Dragon_Driftway',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'High',
    lapPlan: 'Continuous winding anti-grav dragon coils reward razor-sharp drifting and defense; very little room to pass safely from behind.',
    shortcut: 'Final dirt ramp grass cut right before the dragon mouth finish (1 Shroom) + mid-lap inside grass slice.',
    bulletShock: 'Bills drop early on straight mouth exits; Target Shock mid-coil to kill mini-turbo rhythm.',
    shortcuts: [
      { name: 'Final Dragon-Mouth Grass Slice', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Just before entering the glowing dragon head finish straight, Mushroom across the inside grass corner.' },
      { name: 'Mid-Lap Inner Grass Patch', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Along the second main curve after the wooden arches, cut across the inner grass corner with 1 Mushroom.' }
    ],
    roleTips: {
      runner: 'Link tight inside drifts along the dragon spine and protect P1.',
      support: 'Be careful with red shells on tight bends—they hit walls easily; hold rear shield.',
      drafter: 'Draft up the opening lantern climb before the coils narrow.',
      bagger: 'Not recommended to bag; only hold a late Shroom for the final grass bend.'
    }
  },
  {
    id: 'mute-city',
    name: 'Mute City',
    cup: 'egg',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Mute_City',
    strategy: 'drafter',
    secondary: 'sprinter',
    baggingScore: 4,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'Medium',
    lapPlan: 'F-Zero speedway with recharge coin strips instead of track coins! Speed pads everywhere make drafting and final cut king.',
    shortcut: 'Tower roof jump shortcut on the right + final off-road platform cut right before the finish line (1 Shroom).',
    bulletShock: 'Pop Bill right before the final S-bend to fly over the last off-road corner; Shock on the jump pad.',
    shortcuts: [
      { name: 'Final Off-Road Platform Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'On the very last sharp bend before the finish line, Mushroom straight across the gray off-road floor panel.' },
      { name: 'Right-Side Tower Boost Jump', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'After the anti-grav climb, steer right onto the tower structure ramps to fly over the winding S-turn.' },
      { name: 'Blue Recharge Strip Line', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Always touch the glowing blue F-Zero energy strips on Lap 1—they instantly fill your 10 coins without item boxes.' }
    ],
    roleTips: {
      runner: 'Hit the blue recharge strips early for 10 coins and ride every boost pad cleanly.',
      support: 'Protect teammates down the ultra-fast straights with rear bananas/shells.',
      drafter: 'Slipstreams are hyper-fast here—draft off packs to launch into top 3.',
      bagger: 'Soft-bag only for a final Lap 3 Shroom/Star cut at the last corner.'
    }
  },

  // ==========================================
  // TRIFORCE CUP (2 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'ice-ice-outpost',
    name: 'Ice Ice Outpost',
    cup: 'triforce',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Ice_Ice_Outpost',
    strategy: 'sprinter',
    secondary: 'shroomer',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Shroomer',
    difficulty: 'High',
    lapPlan: 'Dual green/yellow ice paths with tight gap-jumps! Clean technical routing beats item-dependent bagging.',
    shortcut: 'Double gap-jump cut near the end (shroomless hop for pros, 1 Shroom for safe clear) + hidden right-fence ramp.',
    bulletShock: 'Target Shock right as opponents jump between the yellow and green tracks!',
    shortcuts: [
      { name: 'Final Dual-Track Gap Jumps', item: 'Shroomless / 1 Shroom', itemType: 'shroomless', risk: 'Advanced', how: 'Near the end of the course, hop cleanly over the snow gaps connecting the green and yellow ice bridges.' },
      { name: 'Outer Right Fence Ramp', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'In the second half sharp turn, boost through the snow/fence edge on the right to hit a hidden launch ramp.' }
    ],
    roleTips: {
      runner: 'Take the faster yellow/green alternating speed lines and nail the final gap jump.',
      support: 'Take the opposite color path from your runner if pack traffic gets crowded.',
      drafter: 'Draft into the first split ramp to get clean track space.',
      bagger: 'Do not deep-bag; narrow ice ledges punish aggressive Star/Golden driving.'
    }
  },
  {
    id: 'hyrule-circuit',
    name: 'Hyrule Circuit',
    cup: 'triforce',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Hyrule_Circuit',
    strategy: 'shroomer',
    secondary: 'sprinter',
    baggingScore: 4,
    teamSplit: '3 Runners / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Rupee coins, Master Sword boost ramp, and a huge final castle grass cut define this fast, clean course.',
    shortcut: 'Massive castle-courtyard grass ramp skip (1 Shroom, or advanced shroomless hop) + Master Sword center jump.',
    bulletShock: 'Pop Bill entering the castle courtyard to extend past the Deku Baba plants.',
    shortcuts: [
      { name: 'Courtyard Grass Ramp Skip', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Exiting Hyrule Castle toward the final bend, Mushroom straight across the lawn between brick barriers onto the ramp.' },
      { name: 'Master Sword Chamber Ramp', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Touch the 3 glowing Triforce switches inside the castle fork to activate the center boost ramp straight through the pedestal.' },
      { name: 'Early Hyrule Field Grass Clip', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Before crossing the stone bridge, cut the inner grassy corner cleanly with a Mushroom.' }
    ],
    roleTips: {
      runner: 'Activate all 3 switches in Hyrule Castle to unlock the center Master Sword boost pad.',
      support: 'Hold rear defense through the bridge and Deku Baba straightaway.',
      drafter: 'Slipstream across the Hyrule Field grass bridge on Lap 1.',
      bagger: 'Hold a Shroom or Star specifically for the huge final courtyard cut.'
    }
  },

  // ==========================================
  // CROSSING CUP (2 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'wild-woods',
    name: 'Wild Woods',
    cup: 'crossing',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Wild_Woods',
    strategy: 'sprinter',
    secondary: 'shroomer',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Treehouse spiral, lilypad bounces, and river rapids heavily reward frontrunners with clean cornering.',
    shortcut: 'Final river-bank moss ramp cut (1 Shroom — hold left mid-air!) + split-path grass clips.',
    bulletShock: 'Target Shock over the final river glider; short Bills lose ground on narrow tree trunks.',
    shortcuts: [
      { name: 'Final Corner Dirt Ramp', item: '1 Mushroom', itemType: 'shroom', risk: 'Medium', how: 'Before the finish line, Mushroom across the mossy dirt on the inside to hit the hidden ramp—hold HARD LEFT mid-air to land cleanly.' },
      { name: 'Split-Path Left Grass Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'On the upper wooden split path, take the left branch and cut across the small mossy grass corner.' }
    ],
    roleTips: {
      runner: 'Chain drifts smoothly down the hollowed tree and grab 10 coins on the leaf bridges.',
      support: 'Defend P1 through the open river rapids before the final jump.',
      drafter: 'Draft up the spiral tree trunk climb at the start of Lap 1.',
      bagger: 'Do not hard-bag; keep 1 Shroom for the final mossy river ramp.'
    }
  },
  {
    id: 'animal-crossing',
    name: 'Animal Crossing',
    cup: 'crossing',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Animal_Crossing_(race_course)',
    strategy: 'shroomer',
    secondary: 'bagger',
    baggingScore: 6,
    teamSplit: '2 Runners / 2 Flex-Shroomers',
    difficulty: 'Low',
    lapPlan: 'Seasonal track variants tweak hazards/coins, while huge grass/beach shortcuts keep Shroomer and soft-bag plays potent.',
    shortcut: 'Final town-square grass cut before the finish + mid-lap beach/bridge sand cut (1 Shroom each).',
    bulletShock: 'Pop Bill entering the beach curve to extend smoothly across the bridge and final town cut.',
    shortcuts: [
      { name: 'Town Square Final Grass Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Rounding the final town square before the finish arch, Mushroom straight across the inner grass lawn.' },
      { name: 'Beach Sand Corner Cut', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'After dropping down to the beach shoreline, cut tightly across the dry sand inside the bend using 1 Mushroom or Star.' },
      { name: 'Hold Shoulder Button Season Pick', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Pro tip: hold L (Spring), R (Summer), ZL (Autumn), or ZR (Winter) on track loading to lock your team’s preferred layout!' }
    ],
    roleTips: {
      runner: 'Watch for falling fruit/snowmen depending on season and protect P1 on the beach.',
      support: 'Grab stray seasonal coins/fruit boosts while guarding the middle pack.',
      drafter: 'Slipstream down the wide town road straight out of the gate.',
      bagger: 'Soft-bagging shines here: hold Triple Shrooms/Star to cut the beach and final corner.'
    }
  },

  // ==========================================
  // BELL CUP (2 MK8 Switch Tracks)
  // ==========================================
  {
    id: 'super-bell-subway',
    name: 'Super Bell Subway',
    cup: 'bell',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Super_Bell_Subway',
    strategy: 'sprinter',
    secondary: 'shroomer',
    baggingScore: 3,
    teamSplit: '3 Runners / 1 Shroomer',
    difficulty: 'Medium',
    lapPlan: 'Subway train tracks! Top platform/rail routes avoid oncoming trains while frontrunning avoids tunnel bottlenecks.',
    shortcut: 'Center subway rail boost tracks (Shroomless) + final escalator/dirt edge cut near the exit.',
    bulletShock: 'Target Shock inside the train tunnel; Bills can end awkwardly in front of trains.',
    shortcuts: [
      { name: 'Early Subway Rail Drop & Boosts', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Drop into the subway track bed early and ride the glowing speed pads between trains instead of the slower wide side platforms.' },
      { name: 'Exit Staircase & Dirt Trim', item: '1 Mushroom', itemType: 'shroom', risk: 'Safe', how: 'Climbing out of the station, trick off the platform stairs and cut the slight dirt edge before the finish turn.' }
    ],
    roleTips: {
      runner: 'Stay on the center divider or side platforms early to avoid train hits.',
      support: 'Hold rear defense exiting the dark subway up the escalators.',
      drafter: 'Draft down the ticket hall escalators into the main tunnel.',
      bagger: 'Avoid deep bagging—subway bottlenecks trap comeback items.'
    }
  },
  {
    id: 'big-blue',
    name: 'Big Blue',
    cup: 'bell',
    origin: 'Switch',
    mapUrl: 'https://www.mariowiki.com/Big_Blue',
    strategy: 'sprinter',
    secondary: 'drafter',
    baggingScore: 3,
    teamSplit: '3 Sprinters / 1 Drafter',
    difficulty: 'High',
    lapPlan: '3-section ultra-speed sprint! Like Mount Wario, there are no loops—fast coins, water-slide lines, and final gap cut rule.',
    shortcut: 'Section 2 left water-slide cut (Shroomless) + Section 3 massive off-track gap jumps (1 Shroom / Star).',
    bulletShock: 'Target Shock on the Section 3 split conveyor jumps; deep bagging leaves too little track left.',
    shortcuts: [
      { name: 'Section 3 Ultra Gap Jump', item: '1 Mushroom', itemType: 'shroom', risk: 'Advanced', how: 'In Section 3 near the conveyor splits, launch with a Mushroom off the upper platform edge to leap across the void onto the lower road.' },
      { name: 'Section 2 Water-Slide Inside', item: 'Shroomless', itemType: 'shroomless', risk: 'Medium', how: 'Stay tight on the left flowing water channel around the Section 2 bends to carry maximum anti-grav speed.' },
      { name: 'Section 1 Coin Strip Line', item: 'Shroomless', itemType: 'shroomless', risk: 'Safe', how: 'Cross the blue recharge coin strips right at the Section 1 curve to lock in 10 coins immediately.' }
    ],
    roleTips: {
      runner: 'Hit coin strips in Section 1 immediately and nail the Section 3 jump lines cleanly.',
      support: 'Draft behind P1 on the long straight speedways and cover against reds.',
      drafter: 'Slipstream power is insane at 150cc F-Zero speeds—use early drafts to surge.',
      bagger: 'Never hard-bag a 1-lap section course; hold at most 1 Shroom for Section 3 cuts.'
    }
  }
];
