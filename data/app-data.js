(function (global) {
  'use strict';

  var COMPANION_WORLDS = [
    {
      id: 'gracebound',
      name: 'GRACEBOUND',
      world: 'Elden Ring',
      url: 'https://jimadw.github.io/Gracebound/',
      status: 'LIVE'
    },
    {
      id: 'shellbound',
      name: 'SHELLBOUND',
      world: 'Hollow Knight',
      url: 'https://jimadw.github.io/Shellbound/',
      status: 'LIVE'
    },
    {
      id: 'guiltbound',
      name: 'GUILTBOUND',
      world: 'Blasphemous 1 & 2',
      url: 'https://jimadw.github.io/Guiltbound/',
      status: 'LIVE'
    }
  ];

  var GAMES = {
    ds1: {
      key: 'ds1',
      roman: 'I',
      realmLabel: 'Lordran',
      title: 'Dark Souls',
      subtitle: 'Prepare to Die · Artorias of the Abyss',
      footerScope: 'Dark Souls I (+ Artorias of the Abyss) · Bundled Offline',
      ringSlots: 2,
      supportsDark: false,
      elements: ['Physical', 'Magic', 'Fire', 'Lightning'],
      dlcs: ['All Editions', 'Base Game', 'Artorias of the Abyss'],
      stages: ['All', 'Early', 'Mid', 'Late', 'Endgame', 'DLC'],
      quickChips: ['Claymore', 'Artorias', 'Havel', 'Black Knight', 'Power Within'],
      featuredIds: [
        'ds1-wpn-claymore',
        'ds1-wpn-uchigatana',
        'ds1-wpn-zweihander',
        'ds1-wpn-black-knight-halberd',
        'ds1-wpn-moonlight-greatsword',
        'ds1-wpn-grass-crest-shield',
        'ds1-ring-ring-of-favor-and-protection',
        'ds1-ring-cloranthy-ring',
        'ds1-spl-great-chaos-fireball',
        'ds1-spl-crystal-soul-spear',
        'ds1-arm-elite-knight-set',
        'ds1-boss-dragon-slayer-ornstein-and-executioner-smough',
        'ds1-boss-knight-artorias',
        'ds1-boss-manus-father-of-the-abyss'
      ],
      iconicDefaults: {
        archiveId: 'ds1-wpn-claymore',
        bossId: 'ds1-boss-dragon-slayer-ornstein-and-executioner-smough',
        evaluator: {
          slots: { rh1: 'ds1-wpn-claymore', rh2: '', lh1: 'ds1-wpn-grass-crest-shield', lh2: '' },
          rings: ['ds1-ring-ring-of-favor-and-protection', 'ds1-ring-cloranthy-ring'],
          spells: ['', '', '', '', '', '']
        }
      }
    },
    ds2: {
      key: 'ds2',
      roman: 'II',
      realmLabel: 'Drangleic',
      title: 'Dark Souls II',
      subtitle: 'Scholar of the First Sin · Three Crowns',
      footerScope: 'Dark Souls II: Scholar of the First Sin (+ Three Crowns) · Bundled Offline',
      ringSlots: 4,
      supportsDark: true,
      elements: ['Physical', 'Magic', 'Fire', 'Lightning', 'Dark'],
      dlcs: [
        'All Editions',
        'Base Game',
        'Crown of the Sunken King',
        'Crown of the Old Iron King',
        'Crown of the Ivory King'
      ],
      stages: ['All', 'Early', 'Mid', 'Late', 'Endgame', 'DLC'],
      quickChips: ['Greatsword', 'Rapier', 'Fume Knight', 'Dark Orb', 'Third Dragon'],
      featuredIds: [
        'ds2-wpn-greatsword',
        'ds2-wpn-rapier',
        'ds2-wpn-santiers-spear',
        'ds2-wpn-crypt-blacksword',
        'ds2-wpn-sunset-staff',
        'ds2-ring-third-dragon-ring',
        'ds2-ring-ring-of-blades',
        'ds2-ring-chloranthy-ring',
        'ds2-spl-dark-orb',
        'ds2-spl-sunlight-blade',
        'ds2-arm-vengarls-set',
        'ds2-boss-fume-knight',
        'ds2-boss-sir-alonne',
        'ds2-boss-the-pursuer'
      ],
      iconicDefaults: {
        archiveId: 'ds2-wpn-greatsword',
        bossId: 'ds2-boss-fume-knight',
        evaluator: {
          slots: { rh1: 'ds2-wpn-greatsword', rh2: '', lh1: 'ds2-wpn-watchdragon-parma', lh2: '' },
          rings: ['ds2-ring-ring-of-blades', 'ds2-ring-chloranthy-ring', 'ds2-ring-third-dragon-ring', ''],
          spells: ['', '', '', '', '', '']
        }
      }
    },
    ds3: {
      key: 'ds3',
      roman: 'III',
      realmLabel: 'Lothric',
      title: 'Dark Souls III',
      subtitle: 'The Fire Fades · Ariandel & The Ringed City',
      footerScope: 'Dark Souls III (+ Ashes of Ariandel & The Ringed City) · Bundled Offline',
      ringSlots: 4,
      supportsDark: true,
      elements: ['Physical', 'Magic', 'Fire', 'Lightning', 'Dark'],
      dlcs: ['All Editions', 'Base Game', 'Ashes of Ariandel', 'The Ringed City'],
      stages: ['All', 'Early', 'Mid', 'Late', 'Endgame', 'DLC'],
      quickChips: ['Lothric Knight', 'Claymore', 'Abyss Watchers', 'Gael', 'Chaos Bed'],
      featuredIds: [
        'ds3-wpn-lothric-knight-sword',
        'ds3-wpn-claymore',
        'ds3-wpn-sellsword-twinblades',
        'ds3-wpn-exile-greatsword',
        'ds3-wpn-onyx-blade',
        'ds3-wpn-grass-crest-shield',
        'ds3-ring-ring-of-favor',
        'ds3-ring-chloranthy-ring',
        'ds3-spl-chaos-bed-vestiges',
        'ds3-spl-tears-of-denial',
        'ds3-arm-alva-set',
        'ds3-boss-abyss-watchers',
        'ds3-boss-darkeater-midir',
        'ds3-boss-slave-knight-gael'
      ],
      iconicDefaults: {
        archiveId: 'ds3-wpn-lothric-knight-sword',
        bossId: 'ds3-boss-abyss-watchers',
        evaluator: {
          slots: { rh1: 'ds3-wpn-lothric-knight-sword', rh2: '', lh1: 'ds3-wpn-grass-crest-shield', lh2: '' },
          rings: ['ds3-ring-ring-of-favor', 'ds3-ring-chloranthy-ring', '', ''],
          spells: ['', '', '', '', '', '']
        }
      }
    }
  };

  var CURATED_TACTICS = {
    'ds1-boss-dragon-slayer-ornstein-and-executioner-smough': {
      approach: 'Pillars & Separation',
      poiseAdvice: 'Do not trade into Smough’s shovel charge or hammer slams. Use broken pillar bases to stall Smough while punishing Ornstein’s gap-closers.',
      dodgeAdvice: 'Roll forward-left through Ornstein’s spear lunges; keep both bosses inside the camera frame at all times.',
      healWindow: 'Only heal behind an intact pillar base right after both bosses commit to recovery animations.',
      keyCounters: [
        'Ornstein is weak to Fire and vulnerable to stagger; Smough takes heavy Lightning & Bleed damage.',
        'Kill order determines Phase 2: defeat Smough first for Ornstein’s Leo Ring, or Ornstein first for an easier Super Smough.',
        'Lightning butt-slam in Phase 2 has a wide AoE—sprint away or double-roll back as soon as either rises.'
      ],
      recommended: {
        weapons: ['ds1-wpn-quelaags-furysword', 'ds1-wpn-claymore', 'ds1-wpn-eagle-shield'],
        rings: ['ds1-ring-ring-of-favor-and-protection', 'ds1-ring-cloranthy-ring'],
        spells: ['ds1-spl-great-combustion', 'ds1-spl-power-within']
      }
    },
    'ds1-boss-knight-artorias': {
      approach: 'Pure Physical Duel & Buff Interrupt',
      poiseAdvice: 'Artorias boasts high elemental resistance to Magic, Fire, and Lightning. Pure physical damage and high-stability shields shine here.',
      dodgeAdvice: 'Dodge sideways on his leaping slam and triple front-flip—never greed a second hit if he starts rolling away.',
      healWindow: 'Wait out his thrust or leaping slam recovery; healing while neutral triggers his dash-thrust punish.',
      keyCounters: [
        'When he backsteps twice and begins channeling Abyssal power, sprint in and break his poise (2H R2 or heavy hits) to cancel the damage buff.',
        'Greatshields with 70+ stability trivialize his sweeping combos if stamina is managed between strings.',
        'Avoid elemental split-damage weapons; pure Standard/Strike physical AR hits significantly harder.'
      ],
      recommended: {
        weapons: ['ds1-wpn-black-knight-halberd', 'ds1-wpn-claymore', 'ds1-wpn-silver-knight-shield'],
        rings: ['ds1-ring-ring-of-favor-and-protection', 'ds1-ring-cloranthy-ring'],
        spells: ['ds1-spl-power-within']
      }
    },
    'ds1-boss-manus-father-of-the-abyss': {
      approach: 'Close-Mid Spacing & Pendant Timing',
      poiseAdvice: 'His five-hit frenzy combo destroys low-stability shields. Either pack a Greatshield of Artorias or stay just outside his hand-slam reach.',
      dodgeAdvice: 'Roll back twice when he roars to avoid the 5-hit combo; roll diagonally into his sweeping slam.',
      healWindow: 'Punish or heal after his long vertical hand slam—his arm stays pinned briefly, giving a safe 1-estus window.',
      keyCounters: [
        'Silver Pendant deflects his Dark Sorcery waves (rain, shotgun, and inward-converging ring) in Phase 2.',
        'When the dark ring contracts inward toward Manus, sprint close to him or pop Silver Pendant twice.',
        'Pure physical weapons or Fire-infused backups outperform Magic and Lightning.'
      ],
      recommended: {
        weapons: ['ds1-wpn-zweihander', 'ds1-wpn-greatshield-of-artorias', 'ds1-wpn-pyromancy-flame'],
        rings: ['ds1-ring-ring-of-favor-and-protection', 'ds1-ring-dark-wood-grain-ring'],
        spells: ['ds1-spl-great-combustion', 'ds1-spl-power-within']
      }
    },
    'ds1-boss-gwyn-lord-of-cinder': {
      approach: 'Parry Punish or Pillar Kite',
      poiseAdvice: 'Gwyn is relentless with fast fire-infused swings. A high-fire-resist shield (Black Knight Shield) or parrying tool turns the fight upside down.',
      dodgeAdvice: 'Block the first swing of his 3-hit combo and parry the second swing reliably, or roll sideways around stalagmites.',
      healWindow: 'Use rock pillars to break line of sight—Gwyn leaps aggressively the moment you press Estus in open space.',
      keyCounters: [
        'Parryable on nearly every sword swing; Hornet Ring massively accelerates the fight.',
        'Weak to Fire and Occult; resistant to Lightning.',
        'Flash Sweat or Black Knight Shield reduces chip damage dramatically.'
      ],
      recommended: {
        weapons: ['ds1-wpn-uchigatana', 'ds1-wpn-black-knight-shield', 'ds1-wpn-target-shield'],
        rings: ['ds1-ring-hornet-ring', 'ds1-ring-ring-of-favor-and-protection'],
        spells: ['ds1-spl-flash-sweat', 'ds1-spl-great-combustion']
      }
    },
    'ds2-boss-the-pursuer': {
      approach: 'Strafe Right & Parry',
      poiseAdvice: 'Do not panic-roll backward; his dash thrust tracks backward rolls. High Agility (96–105) or parrying shuts him down completely.',
      dodgeAdvice: 'Simply strafe right around his shield side during his charging thrust—most swings whiff cleanly without even rolling.',
      healWindow: 'After parrying him (especially in front of the Forest ballista) or after his 3-hit shield-bash finisher.',
      keyCounters: [
        'Weak to Strike damage and Lightning.',
        'His blue-glowing curse stab has deceptive reach; roll right or behind him.',
        'Buckler / Target Shield parries lock him in place for 3+ seconds.'
      ],
      recommended: {
        weapons: ['ds2-wpn-mace', 'ds2-wpn-buckler', 'ds2-wpn-rapier'],
        rings: ['ds2-ring-ring-of-blades', 'ds2-ring-chloranthy-ring', 'ds2-ring-stone-ring'],
        spells: ['ds2-spl-sunlight-blade']
      }
    },
    'ds2-boss-fume-knight': {
      approach: 'Low-Equipment Roll & Stamina Discipline',
      poiseAdvice: 'Blocking Raime drains entire stamina bars in Phase 2. Drop weight below 50% for longer rolls and keep 99+ Agility.',
      dodgeAdvice: 'Roll left into his straight sword sweeps in Phase 1, and roll through the slow flaming UGS sweep in Phase 2.',
      healWindow: 'Only heal immediately after he finishes his overhead UGS slam or slow sweeping flame arc.',
      keyCounters: [
        'Destroy all 4 Ashen Idols outside the arena with Smelter Wedges before entering, or he regenerates HP.',
        'Wearing Velstadt’s Helm forces instant Phase 2—helpful if you prefer his slower, more telegraphed greatsword moveset.',
        'Thrust and Lightning/Magic perform best; avoid Fire and Dark.'
      ],
      recommended: {
        weapons: ['ds2-wpn-rapier', 'ds2-wpn-ice-rapier', 'ds2-wpn-watchdragon-parma'],
        rings: ['ds2-ring-third-dragon-ring', 'ds2-ring-ring-of-blades', 'ds2-ring-old-leo-ring', 'ds2-ring-chloranthy-ring'],
        spells: ['ds2-spl-sunlight-blade', 'ds2-spl-sacred-oath']
      }
    },
    'ds2-boss-sir-alonne': {
      approach: 'Counter-Thrust Rhythm',
      poiseAdvice: 'Alonne dashes across the polished floor with tight punish windows. Fast recovery weapons prevent getting clipped on his retreat.',
      dodgeAdvice: 'Roll left-forward through his rushing slashes and away from his Dark-buff impale grab.',
      healWindow: 'Heal only after his leaping plunge or jumping slam, never after a single dash slash.',
      keyCounters: [
        'Weak to Lightning, Dark, and Thrust; strongly resistant to Fire and Poison.',
        'Avoid greedy multi-hit combos—take 1–2 quick pokes and reset stamina.',
        'High Dark + Bleed resist helps if he lands his Seppuku buff stab.'
      ],
      recommended: {
        weapons: ['ds2-wpn-rapier', 'ds2-wpn-drakeblood-greatsword', 'ds2-wpn-sunset-staff'],
        rings: ['ds2-ring-third-dragon-ring', 'ds2-ring-chloranthy-ring', 'ds2-ring-ring-of-blades', 'ds2-ring-old-leo-ring'],
        spells: ['ds2-spl-dark-weapon', 'ds2-spl-dark-orb']
      }
    },
    'ds3-boss-abyss-watchers': {
      approach: 'Backstab Punish & Red-Eye Bait',
      poiseAdvice: 'Watchers have low poise and get staggered by almost any weapon. Greatswords and Straight Swords interrupt their light chains.',
      dodgeAdvice: 'In Phase 1, kite until the Red-Eyed Watcher spawns and draws aggro; in Phase 2, roll into his left side to land backstabs after flips.',
      healWindow: 'Create space after his leaping fire slam in Phase 2—watch out for lingering flame trails.',
      keyCounters: [
        'Weak to Lightning and vulnerable to both Parries and Backstabs.',
        'Phase 2 flame trails punish panic rolling straight backward; roll diagonally forward.',
        'Keep one eye on the second hostile Watcher in Phase 1 before committing to a backstab.'
      ],
      recommended: {
        weapons: ['ds3-wpn-claymore', 'ds3-wpn-lothric-knight-sword', 'ds3-wpn-grass-crest-shield'],
        rings: ['ds3-ring-chloranthy-ring', 'ds3-ring-ring-of-favor', 'ds3-ring-lloyds-sword-ring'],
        spells: ['ds3-spl-lightning-blade', 'ds3-spl-tears-of-denial']
      }
    },
    'ds3-boss-pontiff-sulyvahn': {
      approach: 'Opening Parry & Clone Burst',
      poiseAdvice: 'Sulyvahn chains long 6-hit combos that shred stamina if blocked with medium shields. Use a Parrying Shield or circle tight to his right.',
      dodgeAdvice: 'Parry his opening leaping slash as his flame blade comes across, then stay close to force shorter swings.',
      healWindow: 'Only heal right after his double-slam finisher or while he kneels to summon his Phase 2 phantom.',
      keyCounters: [
        'Weak to Fire, Lightning, and Thrust; parrying Phase 1 drastically shortens the fight.',
        'Burst the Phase 2 phantom immediately as it spawns—it telegraphs Sulyvahn’s next attack a split-second early.',
        'Chaos Bed Vestiges or Lightning Spear melts the clone before it moves.'
      ],
      recommended: {
        weapons: ['ds3-wpn-sellsword-twinblades', 'ds3-wpn-target-shield', 'ds3-wpn-pyromancy-flame'],
        rings: ['ds3-ring-hornet-ring', 'ds3-ring-ring-of-favor', 'ds3-ring-chloranthy-ring', 'ds3-ring-pontiffs-right-eye'],
        spells: ['ds3-spl-chaos-bed-vestiges', 'ds3-spl-carthus-flame-arc']
      }
    },
    'ds3-boss-the-nameless-king': {
      approach: 'Unlock Discipline (P1) & Delayed Roll (P2)',
      poiseAdvice: 'Do not fight King of the Storm’s feet—stand in front of the dragon head to avoid the downward fire breath trigger.',
      dodgeAdvice: 'Phase 2 attacks have deliberate half-second windup delays; wait for his spear arm to move forward rather than rolling on initial twitch.',
      healWindow: 'Heal after his lightning stake slam or airborne dive thrust; punish with 1–2 swings max.',
      keyCounters: [
        'Phase 1 dragon head is extremely weak to Lightning and Frost; Phase 2 Nameless King resists Lightning and is weak to Fire & Dark.',
        'Carry a Dark/Fire backup or Chaos/Dark spell for Phase 2.',
        'Lothric Knight Shield or Dragonslayer Greatshield blocks Phase 2 lightning chip safely.'
      ],
      recommended: {
        weapons: ['ds3-wpn-dragonslayer-greataxe', 'ds3-wpn-onyx-blade', 'ds3-wpn-lothric-knight-shield'],
        rings: ['ds3-ring-ring-of-favor', 'ds3-ring-thunder-stoneplate-ring', 'ds3-ring-chloranthy-ring', 'ds3-ring-ring-of-steel-protection'],
        spells: ['ds3-spl-dorhys-gnawing', 'ds3-spl-tears-of-denial']
      }
    },
    'ds3-boss-sister-friede': {
      approach: 'Backstab Spacing & Ariandel Focus',
      poiseAdvice: 'Friede has zero poise and can be staggered or backstabbed, while Father Ariandel takes huge Bleed and Dark damage in Phase 2.',
      dodgeAdvice: 'Track snow puffs and audio cues when Friede turns invisible; sprinting toward where she leaped reveals her before the scythe grab.',
      healWindow: 'Heal after her Phase 3 blackflame leap or while Ariandel is recovering from his bowl slam.',
      keyCounters: [
        'Weak to Lightning, Dark, Strike, and Backstabs across all three phases.',
        'In Phase 2, stay mobile around Ariandel while listening for Friede’s heal chime cue—interrupt her immediately.',
        'Frostbite resistance or Bloodred Moss helps during Phase 1 & 3.'
      ],
      recommended: {
        weapons: ['ds3-wpn-claymore', 'ds3-wpn-sellsword-twinblades', 'ds3-wpn-sunless-talisman'],
        rings: ['ds3-ring-ring-of-favor', 'ds3-ring-prisoners-chain', 'ds3-ring-chloranthy-ring', 'ds3-ring-estus-ring'],
        spells: ['ds3-spl-dorhys-gnawing', 'ds3-spl-tears-of-denial']
      }
    },
    'ds3-boss-darkeater-midir': {
      approach: 'Head-First Positioning Only',
      poiseAdvice: 'Always stand directly in front of Midir’s head—hitting legs deals half damage and triggers his deadly tail swipe and downward fire.',
      dodgeAdvice: 'Walk/roll backward from his claw swipes so your counterattack lands cleanly on his lowered snout.',
      healWindow: 'Safe to Estus during his laser recovery or right after his forward fire-walk ends.',
      keyCounters: [
        'Weak to Lightning and Thrust; immune to Bleed, Poison, Toxic, and Frost, and heavily resistant to Dark & Fire.',
        'Pestilent Mist deals percentage-based damage if playing a Sorcerer, while Dragonslayer Greataxe/Lightning Blade dominates melee.',
        'At ~25% HP, landing enough head hits triggers a massive riposte critical.'
      ],
      recommended: {
        weapons: ['ds3-wpn-lothric-knight-greatsword', 'ds3-wpn-dragonslayer-greataxe', 'ds3-wpn-court-sorcerers-staff'],
        rings: ['ds3-ring-ring-of-favor', 'ds3-ring-chloranthy-ring', 'ds3-ring-prisoners-chain', 'ds3-ring-lightning-clutch-ring'],
        spells: ['ds3-spl-pestilent-mist', 'ds3-spl-lightning-blade']
      }
    },
    'ds3-boss-slave-knight-gael': {
      approach: 'Roll Into Cape & Frost/Strike Punish',
      poiseAdvice: 'Phase 2 & 3 cape sweeps have a delayed hitbox immediately after the sword swing—roll diagonally into his swings, not away.',
      dodgeAdvice: 'Keep steady mid-range cadence in Phase 2/3; sprint sideways during repeating crossbow volleys and lightning strikes.',
      healWindow: 'After his Phase 1 leaping lunge or Phase 3 triple-flip greatsword slam.',
      keyCounters: [
        'Weak to Frost, Strike, and Poison (Storyteller’s Staff or Toxic/Poison procs chunk Phase 2–3); resistant to Dark and Slash.',
        'Hollowslayer Greatsword gains +20% Hollow bonus damage in Phase 2 & 3.',
        'Irithyll Straight Sword or Vordt’s Great Hammer triggers quick Frostbite bursts.'
      ],
      recommended: {
        weapons: ['ds3-wpn-hollowslayer-greatsword', 'ds3-wpn-vordts-great-hammer', 'ds3-wpn-grass-crest-shield'],
        rings: ['ds3-ring-ring-of-favor', 'ds3-ring-prisoners-chain', 'ds3-ring-chloranthy-ring', 'ds3-ring-ring-of-steel-protection'],
        spells: ['ds3-spl-tears-of-denial', 'ds3-spl-snap-freeze']
      }
    }
  };

  global.APP_DATA = {
    COMPANION_WORLDS: COMPANION_WORLDS,
    GAMES: GAMES,
    CURATED_TACTICS: CURATED_TACTICS
  };
})(window);
