(function (global) {
  'use strict';
  global.SOULBOUND_DATA = global.SOULBOUND_DATA || {};
  global.SOULBOUND_DATA["ds3"] = {
  "meta": {
    "game": "ds3",
    "label": "Dark Souls III",
    "shortLabel": "DS III",
    "edition": "The Fire Fades Edition (Base + Ashes of Ariandel + The Ringed City)",
    "ringSlots": 4,
    "supportsDark": true
  },
  "weapons": [
    {
      "id": "ds3-wpn-ancient-dragon-greatshield",
      "name": "Ancient Dragon Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "A wooden shield bearing the image of an ancient dragon. Very slowly regenerates HP. The painting is the result of an exquisite but painstaking technique. Lingering, undying traces of the ancient dragons can still be seen in their descendants, the man-serpents, though they have fallen far from grace.",
      "summary": "Greatshield (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 16,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 87,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 77,
        "magic": 45,
        "fire": 43,
        "lightning": 46,
        "dark": 45,
        "stability": 54,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/ancient-dragon-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-anris-straight-sword",
      "name": "Anri's Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Anri of Astora",
      "loreQuote": "Sword precious to Anri, another Unkindled. The dullest type of blade found in the ruined land of Astora. Only, it was once the sword of an earnest noble figure, and its attacks are boosted by that elusive, essential property unique to humans: luck. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 10/10/0/0 · Scaling E/E/-/E",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "-",
        "fth": "E"
      },
      "damage": {
        "physical": 117,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/anris-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-aquamarine-dagger",
      "name": "Aquamarine Dagger",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "A dagger fitted with aquamarine crystal. Engraved with a prayer in the old tongue to ward off incident. Perhaps it was a parting gift given to one sent off on great travels. Skill: Crystal Blade Release magic for the aquamarine crystals, creating a fleeting blue crystal blade, lengthy enough to swing as a straight sword.",
      "summary": "Dagger (Slash/Thrust) · Req 5/14/18/0 · Scaling E/D/D/-",
      "weight": 1.5,
      "requirements": {
        "str": 5,
        "dex": 14,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "D",
        "fth": "-"
      },
      "damage": {
        "physical": 67,
        "magic": 67,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "magic"
      ],
      "image": "./assets/ds3/weapons/aquamarine-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-arbalest",
      "name": "Arbalest",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "The largest crossbow, and suitably powerful for its size. The bow string is made of metal, requiring great strength to fire. Skill: Tackle Lunge into a shoulder tackle, pushing back enemies to create distance.",
      "summary": "Crossbow (None) · Req 18/8/0/0 · Scaling -/-/-/-",
      "weight": 6,
      "requirements": {
        "str": 18,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 78,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/arbalest.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-archdeacons-great-staff",
      "name": "Archdeacon's Great Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Aldrich Faithful",
      "loreQuote": "Large staff bestowed upon Archdeacons of the Cathedral of the Deep. The Archdeacon McDonnell's trespass, the sin of channeling faith for sorcery, transformed what was once merely a symbol of ecclesiastic authority into a catalyst for sorceries. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 8/0/12/12 · Scaling D/-/-/A",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 89,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/archdeacons-great-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-arstors-spear",
      "name": "Arstor's Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Rotted Greatwood",
      "loreQuote": "One of the curses that festered within the belly of the Greatwood, and a terrible weapon favored by Earl Arstor the Impaler. The spear is enwreathed in rotten, heavily poisonous meat. Defeating foes restores HP. Skill: Shield Splitter Take a large step forward and make a single focused thrust to puncture enemy shields and inflict damage.",
      "summary": "Spear (Thrust) · Req 11/19/0/0 · Scaling D/C/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 11,
        "dex": 19,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 118,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "poison"
      ],
      "image": "./assets/ds3/weapons/arstors-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-astora-greatsword",
      "name": "Astora Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "This greatsword, bestowed only upon elite knights, is a relic of the ruined land of Astora. Designed for a focus on thrust attacks, this sword is hard and sharp, but not unusually heavy. Skill: Charge Hold sword at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 16/18/0/0 · Scaling D/C/-/-",
      "weight": 8,
      "requirements": {
        "str": 16,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 132,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/astora-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-astora-straight-sword",
      "name": "Astora Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "A well-crafted sword named after the ruined land. Astora, before its fall, was a land replete with royal blood, and this weapon is both a reminder and heirloom of that era. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 10/10/0/12 · Scaling D/E/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 129,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/astora-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-avelyn",
      "name": "Avelyn",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "An extremely rare rapid-firing crossbow. Fires three successive bolts by means of an elaborate mechanism. Inflict heavy damage by making all three shots count. Despite its use as a weapon, this crossbow is also a priceless work of art, and it bears resemblance to a musical instrument.",
      "summary": "Crossbow (None) · Req 16/14/0/0 · Scaling -/-/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 16,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 64,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/avelyn.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-bandits-knife",
      "name": "Bandit's Knife",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Thief",
      "loreQuote": "A wide single-edged shortsword. Primarily a slicing weapon, but its blade is crafted to cause bleeding, making it a favorite of lowly thieves and bandits. Skill: Quickstep Instantly step behind or around the side of foes. Especially effective when locked on to target.",
      "summary": "Dagger (Slash/Thrust) · Req 6/12/0/0 · Scaling D/D/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 6,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 79,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/bandits-knife.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-barbed-straight-sword",
      "name": "Barbed Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Sword of Longfinger Kirk, the infamous Knight of Thorns. This sword's blade is lined with countless deadly thorns. The thorns of this ominous weapon induce heavy bleeding. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 11/11/0/0 · Scaling D/D/-/-",
      "weight": 3,
      "requirements": {
        "str": 11,
        "dex": 11,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 111,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/barbed-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-bastard-sword",
      "name": "Bastard Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "A widely-used heavy greatsword normally wielded with two hands. Broad horizontal sweeping attacks make this sword effective against multiple enemies, but unwieldy in narrow spaces. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with a strong attack for an upward slash.",
      "summary": "Greatsword (Standard) · Req 16/10/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 16,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 138,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/bastard-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-battle-axe",
      "name": "Battle Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Warrior",
      "loreQuote": "Easily-wielded axe crafted for battle and inflicting standard damage. It's weight can be used to inflict high damage, but must be used carefully as it leaves its wielder open to retaliation. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enables a special consecutive strong attack.",
      "summary": "Axe (Standard) · Req 12/8/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/battle-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-blade",
      "name": "Black Blade",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "loreQuote": "A short katana wielded by the swordsman and distinguished guest of High Lord Wolnir. This shiny black blade is thick, but shorter than the typical katana. The swordsman was a master of a rare technique, traces of which can be observed in this weapon's strong attack. Skill: Hold Assume a holding stance to rapidly execute a lunging slash with normal attack, or a deflecting parry with strong attack.",
      "summary": "Katana (Slash/Thrust) · Req 18/18/0/0 · Scaling E/C/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 18,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 122,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/black-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-bow-of-pharis",
      "name": "Black Bow of Pharis",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "A black longbow named after a hero of old. Known for the unusual stance from which it is fired. Has a longer range than standard bows, but successful usage requires a trained, dexterous hand. Skill: Pharis Triple-shot Swiftly nocks three arrows with finesse after drawing the bow, firing them simultaneously.",
      "summary": "Bow (None) · Req 9/18/0/0 · Scaling E/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 9,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 67,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/black-bow-of-pharis.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-iron-greatshield",
      "name": "Black Iron Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Knight Slayer Tsorig",
      "loreQuote": "Greatshield made of black iron, deeply feared for its association with Knightslayer Tsorig. Black iron offers high defense, and is particularly effective at warding off fire. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 32/0/0/0 · Scaling D/-/-/-",
      "weight": 14.5,
      "requirements": {
        "str": 32,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 112,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 69,
        "fire": 83,
        "lightning": 53,
        "dark": 69,
        "stability": 64,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/black-iron-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-knight-glaive",
      "name": "Black Knight Glaive",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "loreQuote": "Glaive of the black knights who wander the lands. Used to face chaos demons. The unique attack of this glaive greatly reduces enemy poise, reflecting the tremendous size of the enemies that the knights have fearlessly faced. Skill: Spin Sweep Sweep foes in a large spinning motion, and utilize momentum to transition into and overhanded strong attack slash.",
      "summary": "Halberd (Standard) · Req 28/18/0/0 · Scaling D/D/-/-",
      "weight": 9,
      "requirements": {
        "str": 28,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 159,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 30,
        "lightning": 20,
        "dark": 25,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/black-knight-glaive.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-knight-greataxe",
      "name": "Black Knight Greataxe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Black Knights",
      "loreQuote": "Greataxe of the black knights who wander the lands. Used to face chaos demons. The unique attack of this axe greatly reduces enemy poise, reflecting the tremendous size of the enemies that the knights have fearlessly faced. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enables a special consecutive attack.",
      "summary": "Greataxe (Standard) · Req 36/18/0/0 · Scaling C/D/-/-",
      "weight": 19.5,
      "requirements": {
        "str": 36,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 201,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 45,
        "fire": 50,
        "lightning": 40,
        "dark": 45,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/black-knight-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-knight-greatsword",
      "name": "Black Knight Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Black Knights",
      "loreQuote": "Ultra greatsword wielded by the Black Knights who wander the lands. Designed to face chaos demons. The Black Knights constantly faced foes larger than themselves, and this sword's unique attack greatly reduces enemy poise. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with a crushing strong attack.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 30/18/0/0 · Scaling C/D/-/-",
      "weight": 16,
      "requirements": {
        "str": 30,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 185,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 65,
        "magic": 50,
        "fire": 50,
        "lightning": 45,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/black-knight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-knight-shield",
      "name": "Black Knight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Black Knights",
      "loreQuote": "Shield of the Black Knights who roam the lands. A flowing canal is chiseled deeply into its face. Long ago, the black knights faced the chaos demons, and were charred black, but their shields became highly resistant to fire. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 18/0/0/0 · Scaling D/-/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 18,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 113,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 65,
        "fire": 85,
        "lightning": 52,
        "dark": 63,
        "stability": 60,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/black-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-black-knight-sword",
      "name": "Black Knight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Greatsword wielded by the Black Knights who wander the lands. Designed to face chaos demons. The unique attack of this sword greatly reduces enemy poise, reflecting the tremendous size of the enemies that the knights have fearlessly faced. Skill: Perseverance Raise sword in the name of the First Lord to temporarily boost poise. Damage reduced while activated.",
      "summary": "Greatsword (Standard/Thrust) · Req 20/18/0/0 · Scaling D/D/-/-",
      "weight": 10,
      "requirements": {
        "str": 20,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 173,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 40,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/black-knight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-blacksmith-hammer",
      "name": "Blacksmith Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "loreQuote": "Metal hammer passed down amongst blacksmiths of the shrine. Serves as a strike weapon, but also excels at reducing poise and breaking the guard of a shield. Of course, a hammer's true potential is realized in the hands of a blacksmith. Skill: Perseverance Assume an unfaltering stance of prayer to temporarily boost poise. Damage reduced while activated.",
      "summary": "Hammer (Strike) · Req 13/13/0/0 · Scaling C/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 13,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds3/weapons/blacksmith-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-bloodlust",
      "name": "Bloodlust",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Mound-makers",
      "loreQuote": "Katana of the old Mound-Maker. The Mound-Maker piled sacrifices upon the altar, but became the final offering himself, leaving this katana as a gift for his dear family. Skill: Bloodlust Stain blade with one's own blood to temporarily grant uncanny sharpness. For one driven by bloodlust, nothing deserves to remain standing.",
      "summary": "Katana (Slash/Thrust) · Req 11/24/0/0 · Scaling E/C/-/-",
      "weight": 5,
      "requirements": {
        "str": 11,
        "dex": 24,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/bloodlust.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-blue-wooden-shield",
      "name": "Blue Wooden Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Starting equipment",
      "loreQuote": "A wooden shield painted bright blue, the symbol of clerics who have become undead. Close to a small shield in size. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 77,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 56,
        "magic": 70,
        "fire": 54,
        "lightning": 56,
        "dark": 39,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/blue-wooden-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-bonewheel-shield",
      "name": "Bonewheel Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Skeleton Wheel",
      "loreQuote": "A giant wooden wheel, encircled by spikes and half-melded to a strange skeleton. Can serve as a makeshift greatshield, albeit one with great gaps. Its true value is revealed through use of its Skill. Skill: Wheel of Fate Thrust out the wheel and give it a good spin, shredding enemies with the outer lining of spikes.",
      "summary": "Greatshield (Strike) · Req 30/10/0/0 · Scaling D/-/-/-",
      "weight": 15,
      "requirements": {
        "str": 30,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 111,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 63,
        "fire": 59,
        "lightning": 54,
        "dark": 63,
        "stability": 59,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/bonewheel-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-brigand-axe",
      "name": "Brigand Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Axe favored by brigands of a distant land. Surprisingly sturdy battle axe that requires more strength to wield than a standard axe. Skill: Warcry Let out a spirited warcry that temporarily boosts attack.",
      "summary": "Axe (Standard) · Req 14/8/0/0 · Scaling D/D/-/-",
      "weight": 3,
      "requirements": {
        "str": 14,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 124,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/brigand-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-brigand-twindaggers",
      "name": "Brigand Twindaggers",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger (paired)",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "These paired daggers are the preferred weapons of the brigands of a distant land. When two-handed, the wielder holds a blade in each hand, allowing for divergent attacks that include left handed moves. Skill: Quickstep Instantly step behind or around the side of foes. Especially effective when locked on to target.",
      "summary": "Dagger (paired) (Slash/Thrust) · Req 10/18/0/0 · Scaling D/D/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 10,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/brigand-twindaggers.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-broadsword",
      "name": "Broadsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "A straight sword with a broad blade designed for slashing. A large sweeping attack makes this effective against crowds, but is prone to deflection from walls in narrow spaces. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard) · Req 10/10/0/0 · Scaling C/D/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 117,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds3/weapons/broadsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-broken-straight-sword",
      "name": "Broken Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Hollow Soldiers",
      "loreQuote": "A straight sword with a broken blade. A weapon with no exceptional qualities. Only a mad Hollow would choose to fight with this. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge. Only, neither move will appear very impressive with a broken sword.",
      "summary": "Straight Sword (Standard) · Req 8/8/0/0 · Scaling D/D/-/-",
      "weight": 1,
      "requirements": {
        "str": 8,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds3/weapons/broken-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-buckler",
      "name": "Buckler",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "A very small round metal shield. It features a large central protrusion designed for parrying attacks. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 7/13/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 67,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 49,
        "magic": 35,
        "fire": 30,
        "lightning": 11,
        "dark": 28,
        "stability": 33,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/buckler.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-butcher-knife",
      "name": "Butcher Knife",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Isabella the Mad",
      "loreQuote": "Butcher's knife with an oddly large blade wielded by the madwoman haunting the Road of Sacrifices. Squarely-landed hits restore HP. Back in the Undead Settlement, the woman acquired a taste for human flesh, of which she took glee in partaking.",
      "summary": "Axe (Slash) · Req 24/0/0/0 · Scaling A/-/-/-",
      "weight": 7,
      "requirements": {
        "str": 24,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "A",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 40,
        "fire": 30,
        "lightning": 30,
        "dark": 40,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds3/weapons/butcher-knife.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-caduceus-round-shield",
      "name": "Caduceus Round Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Pyromancer",
      "loreQuote": "Standard round wooden shield. It is decorated with twin snakes, an ancient symbol of the Great Swamp. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 52,
        "magic": 63,
        "fire": 46,
        "lightning": 36,
        "dark": 25,
        "stability": 39,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/caduceus-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-caestus",
      "name": "Caestus",
      "game": "ds3",
      "category": "weapon",
      "subType": "Fist",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "A fistfighter's weapon made from thick straps of leather studded with iron rivets. When two handed, caesti are equipped in each hand. Skill: Perseverance Cross arms in front of the body to temporarily boost poise. Damage reduced while activated.",
      "summary": "Fist (Strike) · Req 5/8/0/0 · Scaling D/D/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 91,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/caestus.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-caithas-chime",
      "name": "Caitha's Chime",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Sacred chime blessed by Caitha, goddess of tears. Rare even amongst Carim clerics. Affected by intelligence, a rare thing for miracle catalysts, and also agreeable with miracles that lean towards the Dark. Its existence is concealed in the name of the Archbishop, as it is anathema. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/12/12 · Scaling E/-/C/B",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "C",
        "fth": "B"
      },
      "damage": {
        "physical": 74,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 20,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/caithas-chime.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-canvas-talisman",
      "name": "Canvas Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Medium for casting miracles of the Gods. Canvas talismans are austere items carried by heralds. Equip a talisman or a sacred chime to cast miracles. Miracles must be attuned at a bonfire before use. Skill: Unfaltering Prayer Temporarily increase poise while casting miracles, preventing enemy attacks from interrupting prayer. Works while equipped in either hand.",
      "summary": "Talisman (Strike) · Req 4/0/0/14 · Scaling D/-/-/B",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 52,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/canvas-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-carthus-curved-greatsword",
      "name": "Carthus Curved Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Skeleton Swordsmen",
      "loreQuote": "Large curved sword wielded by swordsmen of Carthus. The lightest of the curved greatswords. Crafted to cause bleeding. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into strong attack.",
      "summary": "Curved Greatsword (Slash) · Req 18/22/0/0 · Scaling D/C/-/-",
      "weight": 10.5,
      "requirements": {
        "str": 18,
        "dex": 22,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 36,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/carthus-curved-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-carthus-curved-sword",
      "name": "Carthus Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Skeleton Swordsmen",
      "loreQuote": "Curved sword of Carthus swordsmen. This weapon's thick, heavy blade is crafted to cause bleeding, and requires ample strength and dexterity to wield effectively, suggesting that the swordsmen of Carthus were amongst the mightiest. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into strong attack.",
      "summary": "Curved Sword (Slash) · Req 15/18/0/0 · Scaling D/D/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 15,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/carthus-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-carthus-shield",
      "name": "Carthus Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Skeleton Swordsmen",
      "loreQuote": "The tattered remnants of a leather shield used by a Carthus swordsman. The swordsmen of Carthus were particularly agile, and this common shield is surprisingly light for one of medium size. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 56,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 61,
        "magic": 45,
        "fire": 21,
        "lightning": 56,
        "dark": 52,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/carthus-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-carthus-shotel",
      "name": "Carthus Shotel",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Skeleton Swordsmen",
      "loreQuote": "Strangely curved sword crafted to cause bleeding, wielded by Carthus swordsmen. Shaped to sneak around the defenses of shields, this sword requires ample dexterity to wield effectively. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into strong attack.",
      "summary": "Curved Sword (Slash) · Req 12/19/0/0 · Scaling E/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 12,
        "dex": 19,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 106,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 35,
        "fire": 25,
        "lightning": 25,
        "dark": 35,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/carthus-shotel.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-cathedral-knight-greatshield",
      "name": "Cathedral Knight Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "A heavy iron shield used by the knights of the Cathedral of the Deep. The blessings of the Cathedral have granted it high dark absorption. The face of the shield is decorated with the emblem of an old king of Lothric: a bold image of a great bird gazing skywards. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 32/0/0/0 · Scaling D/-/-/-",
      "weight": 15.5,
      "requirements": {
        "str": 32,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 112,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 63,
        "fire": 60,
        "lightning": 54,
        "dark": 83,
        "stability": 67,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/cathedral-knight-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-cathedral-knight-greatsword",
      "name": "Cathedral Knight Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Ultra greatsword wielded by the knights of the Cathedral of the Deep. Highly destructive if intolerably heavy. Its blade is flattened for use as a strike weapon, but the point at the end allows for thrusting.",
      "summary": "Ultra Greatsword (Strike) · Req 26/10/0/0 · Scaling C/E/-/-",
      "weight": 15,
      "requirements": {
        "str": 26,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 149,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 50,
        "fire": 40,
        "lightning": 40,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/cathedral-knight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-chaos-blade",
      "name": "Chaos Blade",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "loreQuote": "A cursed sword of unknown origin bearing uncanny streaks on its blade. Attacks also damage its wielder. The sword is not unlike a thing misshapen, granted life, but never welcome in this world. In other words, chaos itself.",
      "summary": "Katana (Slash/Thrust) · Req 16/14/0/0 · Scaling E/A/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "A",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 103,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/chaos-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-claw",
      "name": "Claw",
      "game": "ds3",
      "category": "weapon",
      "subType": "Claw",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Consumed King's Garden",
      "loreQuote": "Weapon favored by intelligencers of an eastern land. The lacerations it inflicts do not mend easily. When two-handed, claws are equipped to each hand. Skill: Leaping Slash Perform a forward leaping slash at the opponent's head. When successful, functions as a head shot, inflicting heavy damage.",
      "summary": "Claw (Slash/Thrust) · Req 6/14/0/0 · Scaling E/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 6,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 86,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/claw.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-claymore",
      "name": "Claymore",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "An unusually large and heavy greatsword normally wielded with two hands. This highly versatile weapon can be swung broadly or thrusted. Skill: Stance While in stance, use normal attacks to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Greatsword (Standard/Thrust) · Req 16/13/0/0 · Scaling D/D/-/-",
      "weight": 9,
      "requirements": {
        "str": 16,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 138,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/claymore.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-clerics-candlestick",
      "name": "Cleric's Candlestick",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Deacons of the Deep",
      "loreQuote": "Candle stick used as both sword and catalyst. Used for worship by the Deacons of the Deep. The deacons, under the guidance of Archdeacon McDonnell, became both clergymen and sorcerers. Skill: Guiding Light A candle provides a temporary source of light which reveals additional guidance.",
      "summary": "Straight Sword (Standard/Thrust) · Req 8/12/0/12 · Scaling D/D/C/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 12,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 77,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "magic"
      ],
      "image": "./assets/ds3/weapons/clerics-candlestick.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-clerics-sacred-chime",
      "name": "Cleric's Sacred Chime",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cleric",
      "loreQuote": "Sacred chime for casting miracles of the Gods. Chimes such as these are often given to clerics who become Undead. Equip a talisman or a sacred chime to cast miracles. Miracles must be attuned at a bonfire before use. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/0/14 · Scaling D/-/-/A",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 52,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/clerics-sacred-chime.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-club",
      "name": "Club",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Starting weapon",
      "loreQuote": "A simple wooden club. Characterized by savage leaping attacks. This crude bladeless strike weapon is effective against most foes, and can break the guard of a shield. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enabled a special consecutive strong attack.",
      "summary": "Hammer (Strike) · Req 10/0/0/0 · Scaling C/-/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 108,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 35,
        "lightning": 30,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds3/weapons/club.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-composite-bow",
      "name": "Composite Bow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Composite short bow emphasizing power. Its size allows for quick shots. Though more powerful than standard bows, it also requires more strength of the user, and its range is short. Skill: Rapid Fire Swiftly nocks arrows with finesse after drawing the bow, allowing for consecutive shots.",
      "summary": "Bow (None) · Req 12/12/0/0 · Scaling D/D/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 73,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/composite-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-corvian-greatknife",
      "name": "Corvian Greatknife",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Corvian",
      "loreQuote": "Dagger of the unwanted, those guided by heretical storytellers. A rather large dagger with a powerful attack, but this transparent attempt to intimidate foes reveals much about its owner's fears. Skill: Blind Spot Use against shielded foes to break through their guard by attacking from the side.",
      "summary": "Dagger (Slash/Thrust) · Req 12/16/0/0 · Scaling E/E/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 12,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 93,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/corvian-greatknife.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-court-sorcerers-staff",
      "name": "Court Sorcerer's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Mimic",
      "loreQuote": "Catalyst used by the court sorcerers of the Profaned Capital. Very powerful when wielded by an exceptionally intelligent sorcerer. The court sorcerers laid claim to the legacy of the renowned Big Hat Logan, going so far as to emulate him with copies of the staff he used. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 6/0/14/0 · Scaling E/-/A/-",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 0,
        "int": 14,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/court-sorcerers-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crescent-axe",
      "name": "Crescent Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "A crescent-shaped halberd resembling a long-handled battle axe. Traditionally wielded by Way of White clerics. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enables a special consecutive strong attack.",
      "summary": "Halberd (Slash) · Req 14/12/0/0 · Scaling D/D/-/-",
      "weight": 6,
      "requirements": {
        "str": 14,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 119,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds3/weapons/crescent-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crescent-moon-sword",
      "name": "Crescent Moon Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Ringfinger Leonhard",
      "loreQuote": "Ringfinger Leonhard's weapon of choice, a type of shotel imbued with the power of the moon. Leonhard set out on a journey of rebirth, but decided instead to serve the goddess as a knight, and inherited this weapon. Skill: Crescent Blade Assume a broad stance and fire off crescent moon blades.",
      "summary": "Curved Sword (Slash) · Req 10/16/0/0 · Scaling -/C/D/-",
      "weight": 2.5,
      "requirements": {
        "str": 10,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "C",
        "int": "D",
        "fth": "-"
      },
      "damage": {
        "physical": 78,
        "magic": 78,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "magic"
      ],
      "image": "./assets/ds3/weapons/crescent-moon-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crest-shield",
      "name": "Crest Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "A knight's shield engraved with a crest. One of the enchanted blue shields. The Crest Shield greatly reduces dark damage. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 14/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 67,
        "fire": 56,
        "lightning": 43,
        "dark": 86,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crimson-parma",
      "name": "Crimson Parma",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Standard round wooden shield. It is daubed with a red paint that symbolizes the blood of warriors. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 7/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 52,
        "magic": 63,
        "fire": 40,
        "lightning": 36,
        "dark": 39,
        "stability": 39,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/crimson-parma.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crow-quills",
      "name": "Crow Quills",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Corvian Settlement",
      "loreQuote": "Thrusting sword wielded by Corvian Knights, and a special paired weapon. When twin-handed, brandish four thin-edge blades in the left hand. In their infatuation with Sister Friede, the Corvian Knights swore to protect the painting from fire, and to this end, took to the execution of their own brethren. Skill: Quill Dart Simultaneously throw temporarily substantial illusions of the four thin-edged blades wielded in the left hand.",
      "summary": "Thrusting Sword (Slash/Thrust) · Req 9/16/0/0 · Scaling E/C/-/-",
      "weight": 4,
      "requirements": {
        "str": 9,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 98,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/crow-quills.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crow-talons",
      "name": "Crow Talons",
      "game": "ds3",
      "category": "weapon",
      "subType": "Claw (paired)",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Corvian Settlement",
      "loreQuote": "Talons used by Corvian Knights. Inflicts five perpendicular slashes, causing heavy bleeding. In their infatuation with Sister Friede, the Corvian Knights swore to protect the painting from fire and to this end, too to the execution of their own brethren. Skill: Raptor Flurry Spread right and left talons like a broad set of wings and launch into a tornado of consecutive attacks.",
      "summary": "Claw (paired) (Slash/Thrust) · Req 6/19/0/0 · Scaling E/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 6,
        "dex": 19,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 91,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/crow-talons.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crucifix-of-the-mad-king",
      "name": "Crucifix of the Mad King",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard/Strike",
      "dlc": "The Ringed City",
      "area": "Shira, Knight of Filianore",
      "loreQuote": "A cross spear hung with a malformed corpse. Once, a mad king was born to the pygmy royalty and Shira, knight of Filianore, put him to rest. But Shira's cross spear, unable to kill the undying king, only pinned itself to him. Shira delivered them together to the darkroom, where she stayed and held them close. Skill: Mad King's Folly Slam malformed corpse into the ground to briefly awaken it, then fillet with strong attack to trigger a roar, a blessing, or vexation.",
      "summary": "Halberd (Standard/Strike) · Req 19/0/10/14 · Scaling D/-/E/D",
      "weight": 12,
      "requirements": {
        "str": 19,
        "dex": 0,
        "int": 10,
        "fth": 14
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "E",
        "fth": "D"
      },
      "damage": {
        "physical": 124,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 74,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "dark"
      ],
      "image": "./assets/ds3/weapons/crucifix-of-the-mad-king.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crystal-chime",
      "name": "Crystal Chime",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "A sacred chime, once the possession of Gertrude, the Heavenly Daughter, and defiled by the scholars of the Grand Archives. The power of crystals granted the scholars a degree of success. In this case, their work enabled this chime to be suitable for casting both miracles and sorceries. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/18/18 · Scaling E/-/D/D",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 18,
        "fth": 18
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 73,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 20,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/crystal-chime.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-crystal-sages-rapier",
      "name": "Crystal Sage's Rapier",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Soul of a Crystal Sage",
      "loreQuote": "Thrusting sword with tiny crystals scattered across its blade, used by the Crystal Sages for self-defense. The crystals boost the magic damage inflicted by the sword, and the item discovery of its wielder, fruits of the lifetime of research conducted by the sages. Skill: Stance From stance, use normal attack to back step and execute a surprise attack, or strong attack for consecutive thrusting.",
      "summary": "Thrusting Sword (Thrust) · Req 13/18/0/0 · Scaling E/E/C/-",
      "weight": 2.5,
      "requirements": {
        "str": 13,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 55,
        "magic": 82,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "magic"
      ],
      "image": "./assets/ds3/weapons/crystal-sages-rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-curse-ward-greatshield",
      "name": "Curse Ward Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Greatshield given to those who resisted the curse long ago. Far too heavy for an ordinary person, perhaps it signifies the foolishness of resisting the curse. And yet, those who bear the weight of this shield will not find its protections against curses wanting.",
      "summary": "Greatshield (Strike) · Req 34/0/0/0 · Scaling D/-/-/-",
      "weight": 17,
      "requirements": {
        "str": 34,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 75,
        "fire": 69,
        "lightning": 63,
        "dark": 75,
        "stability": 66,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/curse-ward-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dagger",
      "name": "Dagger",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Standard small dagger. Small daggers lack power or reach, but can deal quick consecutive hits due to their light weight. Highly effective when used for critical hits, such as after parrying or attacking from behind. Skill: Quickstep Instantly step behind or around the side of foes. Especially effective when locked on to target.",
      "summary": "Dagger (Slash/Thrust) · Req 5/9/0/0 · Scaling E/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 5,
        "dex": 9,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 65,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dancers-enchanted-swords",
      "name": "Dancer's Enchanted Swords",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword (Paired)",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Soul of the Dancer",
      "loreQuote": "Paired enchanted swords that Pontiff Sulyvahn bestowed upon the Dancer of the Boreal Valley. These blades, symbolic of the Dancer's vows, are enchanted with dark magic in the right-hand, and fire in the left, mirroring the Pontiff. Skill: Dancer's Grace Unleash the fury of both blades in a dancing spin motion and use strong attack to continue the performance until stamina is exhausted.",
      "summary": "Curved Sword (Paired) (Slash) · Req 12/20/9/9 · Scaling D/D/D/D",
      "weight": 8.5,
      "requirements": {
        "str": 12,
        "dex": 20,
        "int": 9,
        "fth": 9
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 79,
        "magic": 62,
        "fire": 62,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "magic",
        "fire"
      ],
      "image": "./assets/ds3/weapons/dancers-enchanted-swords.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dark-hand",
      "name": "Dark Hand",
      "game": "ds3",
      "category": "weapon",
      "subType": "Fist",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Yuria of Londor",
      "loreQuote": "Weapon that allows its wielder to evoke an art unique to Londor, the land of the Hollow. It is also said to be an ancient relic of a Primordial Serpent. The Dark Hand mercilessly saps the essence of its victims, and can also double as a special shield. Cannot be used two-handed. Skill: Lifedrain Embrace the victim and steal their HP. Can only be used against humans.",
      "summary": "Fist (Strike) · Req 0/0/0/0 · Scaling C/C/D/D",
      "weight": 0,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 88,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 150,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 65,
        "magic": 65,
        "fire": 65,
        "lightning": 65,
        "dark": 65,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fast",
        "dark"
      ],
      "image": "./assets/ds3/weapons/dark-hand.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dark-sword",
      "name": "Dark Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Darkwraiths",
      "loreQuote": "Pitch-black straight sword of the Darkwraith, survivor of the land swallowed by darkness. The Darkwraiths were the first red orb invaders, and originators of a unique sword technique inspired by their thick, broad blades. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with strong attack for an upward slash.",
      "summary": "Straight Sword (Standard/Thrust) · Req 16/15/0/0 · Scaling C/D/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 16,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/dark-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-darkdrift",
      "name": "Darkdrift",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "A cursed sword with an unseen blade, the choice weapon for Yuria of Londor. Yuria, a mentor of the Sable Church and accomplished swordswoman, is said to have claimed a hundred lives with this weapon. Skill: Darkdrift Aim carefully, and pierce with a large forward lunge. The unseen blade penetrates straight through shields, for nothing can defend from Darkdrift.",
      "summary": "Katana (Slash/Thrust) · Req 10/28/0/0 · Scaling E/D/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 10,
        "dex": 28,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 134,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/darkdrift.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-darkmoon-longbow",
      "name": "Darkmoon Longbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Soul of Aldrich",
      "loreQuote": "Longbow of Darkmoon Gwyndolin. who was gradually devoured by Aldrich. This golden bow is imbued with powerful magic and is most impressive with Moonlight Arrows. Skill: Darkmoon Arrow Infuse a readied arrow with Darkmoon essence, granting it magic damage and the ability to pierce shields.",
      "summary": "Bow (None) · Req 7/16/10/0 · Scaling -/E/C/-",
      "weight": 4.5,
      "requirements": {
        "str": 7,
        "dex": 16,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "E",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 36,
        "magic": 44,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged",
        "magic"
      ],
      "image": "./assets/ds3/weapons/darkmoon-longbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-demons-fist",
      "name": "Demon's Fist",
      "game": "ds3",
      "category": "weapon",
      "subType": "Fist",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Soul of a Demon",
      "loreQuote": "A demonic fist that burns with fiery essence. Its wielder can release this power through use of its Skill. When two-handed, fists are equipped in each hand. Skill: Flame Whirlwind Spin through opponents with abandon, flaming fists outstretched. Using a strong attack while spinning utilizes your momentum to slam the ground with both fists.",
      "summary": "Fist (Strike) · Req 20/8/9/9 · Scaling D/-/E/E",
      "weight": 5.5,
      "requirements": {
        "str": 20,
        "dex": 8,
        "int": 9,
        "fth": 9
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 111,
        "magic": 0,
        "fire": 77,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fast",
        "fire"
      ],
      "image": "./assets/ds3/weapons/demons-fist.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-demons-greataxe",
      "name": "Demon's Greataxe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of a Demon",
      "loreQuote": "This greataxe, a favorite among demons, contains the strength of fire. The demons, born of Chaos, harbor fire, and yet they are twisted and malformed, such that they were never meant to be. Skill: Demonic Flare Briefly cause flame within to flare, and smash it upon earth and foes.",
      "summary": "Greataxe (Standard) · Req 28/0/12/12 · Scaling C/E/D/D",
      "weight": 14.5,
      "requirements": {
        "str": 28,
        "dex": 0,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 157,
        "magic": 0,
        "fire": 88,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/demons-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-demons-scar",
      "name": "Demon's Scar",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "The Ringed City",
      "area": "Soul of the Demon Prince",
      "loreQuote": "This chaotic thing, the last flame kindled by the demon prince, is shaped like the claw marks of a demon. It is both a fiery bladed weapon and pyromancy flame. Skill: Spin Slash Spin to stoke a fierce chaos flame, and use momentum to transition into a spinning strong attack, creating a short-lived lava pool.",
      "summary": "Curved Sword (Slash) · Req 0/16/17/17 · Scaling -/E/D/D",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 16,
        "int": 17,
        "fth": 17
      },
      "scaling": {
        "str": "-",
        "dex": "E",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 99,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 35,
        "fire": 65,
        "lightning": 30,
        "dark": 35,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "fire"
      ],
      "image": "./assets/ds3/weapons/demons-scar.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragon-crest-shield",
      "name": "Dragon Crest Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "A knight's shield engraved with a crest depicting a dragon. One of the enchanted blue shields. The Dragon Crest Shield greatly reduces fire damage. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 14/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 67,
        "fire": 89,
        "lightning": 43,
        "dark": 53,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/dragon-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragon-tooth",
      "name": "Dragon Tooth",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Created from an everlasting dragon tooth that will never break. Left by Havel himself, along with his boulder-like great shield. Grants its wielder resistance to magic and fire. Skill: Perseverance Anchor weapon in earth to temporarily boost poise. Damage reduced while activated.",
      "summary": "Great Hammer (Strike) · Req 40/0/0/0 · Scaling C/-/-/-",
      "weight": 21,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 188,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/dragon-tooth.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonhead-greatshield",
      "name": "Dragonhead Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "This shield, as hard as a great boulder, is formed by the head of the descendant of an Archdragon. The Ringed Knights, by command of the gods, stood amongst the ranks who set out to slay the dragons, but their contributions were never lauded. Skill: Dragon Roar Even the descendant of an Archdragon perishes not, and use of this skill restores its former strength, sending surrounding foes flying with a dragon roar.",
      "summary": "Greatshield (Strike) · Req 35/0/0/15 · Scaling D/-/-/E",
      "weight": 18,
      "requirements": {
        "str": 35,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "E"
      },
      "damage": {
        "physical": 145,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 55,
        "fire": 90,
        "lightning": 30,
        "dark": 55,
        "stability": 60,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/dragonhead-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonhead-shield",
      "name": "Dragonhead Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "This shield, as hard as a great boulder, is formed by the head of the descendant of an Archdragon. The Ringed Knights, by command of the gods, stood amongst the ranks who set out to slay the dragons, but their contributions were never lauded. Skill: Dragon Breath Even the descendant of an Archdragon perishes not, and use of this skill restores its former strength, sweeping foes with a frontal exhalation of dragon breath.",
      "summary": "Small Shield (Strike) · Req 12/0/11/12 · Scaling D/-/E/E",
      "weight": 4.5,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 11,
        "fth": 12
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 116,
        "magic": 0,
        "fire": 12,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 70,
        "magic": 65,
        "fire": 90,
        "lightning": 35,
        "dark": 55,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast",
        "fire"
      ],
      "image": "./assets/ds3/weapons/dragonhead-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonrider-bow",
      "name": "Dragonrider Bow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Longbow of the Dragonriders, who served the Old King of Want. The Dragonriders were the Old King's royal guard, and great strength was demanded of them. Merely drawing this bow calls for inhuman strength. The worthy few who can master this bow, however, use it to devastating effect. Skill: Puncture Pull the arrow even further back for a more powerful shot that can also pierce shields.",
      "summary": "Bow (None) · Req 19/15/0/0 · Scaling D/E/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 19,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/dragonrider-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayer-greataxe",
      "name": "Dragonslayer Greataxe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of Dragonslayer Armour",
      "loreQuote": "Melted iron greataxe that once formed part of the Dragonslayer Armour. Thickly imbued with the power of lightning. Use skill to draw upon the techniques used to slay the archdragons. Skill: Falling Bolt Hold axe high in air to gather fierce lightning, and smash ground to whip the bolts to the ground.",
      "summary": "Greataxe (Standard) · Req 40/0/0/0 · Scaling D/E/-/D",
      "weight": 20,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 200,
        "magic": 0,
        "fire": 0,
        "lightning": 74,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/dragonslayer-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayer-greatbow",
      "name": "Dragonslayer Greatbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Greatbow used by the Dragonslayers during the age of gods. Far greater in size than any normal bow, and far more devastating. The bow must be anchored to the ground when fired, a time-consuming operation that leaves the user vulnerable. Only specialized great arrows can be fired from the bow. Skill: Puncturing Arrow Masterfully fires off a great arrow that pierces through all enemies in its path, inflicting damage.",
      "summary": "Greatbow (None) · Req 20/20/0/0 · Scaling D/D/-/-",
      "weight": 10,
      "requirements": {
        "str": 20,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 126,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/dragonslayer-greatbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayer-greatshield",
      "name": "Dragonslayer Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Soul of Dragonslayer Armour",
      "loreQuote": "Melted iron shield that once formed part of the Dragonslayer Armour. The shield offers high protection to lightning, which the Dragonslayer commanded as his own, and its Skill has faint echoes of the Dragonslayer's own fighting style. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 38/0/0/0 · Scaling D/-/-/-",
      "weight": 26,
      "requirements": {
        "str": 38,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 134,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 71,
        "fire": 70,
        "lightning": 95,
        "dark": 77,
        "stability": 74,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/dragonslayer-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayer-spear",
      "name": "Dragonslayer Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Cross spear associated with Ornstein the Dragonslayer. A weapon of the gods imbued with the strength of lightning. Two-handed thrust utilizes the support of the cross and requires great might, but can pierce deep into the flesh of dragons, and send mere men flying. Skill: Lightning Charge Charge with spear at waist to enwreathe with lightning, then release bolts with final thrust.",
      "summary": "Spear (Thrust) · Req 20/20/0/0 · Scaling D/C/-/D",
      "weight": 9.5,
      "requirements": {
        "str": 20,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 97,
        "magic": 0,
        "fire": 0,
        "lightning": 70,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/dragonslayer-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayer-swordspear",
      "name": "Dragonslayer Swordspear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Nameless King",
      "loreQuote": "A dragon hunting weapon from the age of the gods. The earliest form of the cross spear, serving as both sword and spear. Its owner was the Nameless King and deific hunter of dragons. The swordspear is imbued with lightning, of which he was the heir. Skill: Falling Bolt Hold swordspear high in the air to summon fierce lightning that descends upon distant foes.",
      "summary": "Spear (Standard/Thrust) · Req 16/22/0/18 · Scaling D/D/-/D",
      "weight": 14.5,
      "requirements": {
        "str": 16,
        "dex": 22,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 128,
        "magic": 0,
        "fire": 0,
        "lightning": 34,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/dragonslayer-swordspear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-dragonslayers-axe",
      "name": "Dragonslayer's Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Creighton the Wanderer",
      "loreQuote": "Axe favored by Creighton the Wanderer, infamous deserter of the Knights of Mirrah. Called Dragonslayer's Axe for the lightning that pulsates within its blade, but Creighton used it to slay men. Skill: Warcry Let out a spirited warcry that temporarily boosts attack.",
      "summary": "Axe (Standard) · Req 18/14/0/0 · Scaling D/E/-/-",
      "weight": 4,
      "requirements": {
        "str": 18,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 105,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/dragonslayers-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-drakeblood-greatsword",
      "name": "Drakeblood Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Greatsword wielded by an order of knights who venerate dragon blood. This sword, its blade engraved with script symbolizing dragon blood, inflicts magic and lightning damage. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Greatsword (Standard/Thrust) · Req 18/16/0/0 · Scaling D/D/-/-",
      "weight": 6,
      "requirements": {
        "str": 18,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 89,
        "magic": 71,
        "fire": 0,
        "lightning": 71,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "magic",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/drakeblood-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-drang-hammers",
      "name": "Drang Hammers",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer (paired)",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Paired hammers of the Drang Knights, proclaimed descendants from the land known for the legend of the Linking of the Fire. When the Drang Knights disbanded, they scattered across the lands as sellswords. They quickly became known for shieldless, aggressive tactics that struck fear into the hearts of men. Skill: Spin Bash Bash foes with a large spinning motion, and utilize momentum to transition into an overhanded strong attack smash.",
      "summary": "Hammer (paired) (Strike) · Req 18/16/0/0 · Scaling C/E/-/-",
      "weight": 9,
      "requirements": {
        "str": 18,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds3/weapons/drang-hammers.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-drang-twinspears",
      "name": "Drang Twinspears",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear (paired)",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Drang Knight",
      "loreQuote": "Paired spears of the Drang Knights, proclaimed descendants from the land known for the legend of the Linking of the Fire. When the Drang Knights disbanded, they scattered across the lands as sellswords. They quickly became known for shieldless, aggressive tactics that struck fear into the hearts of men. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Spear (paired) (Standard/Thrust) · Req 14/20/0/0 · Scaling D/C/-/-",
      "weight": 8,
      "requirements": {
        "str": 14,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 100,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/drang-twinspears.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-earth-seeker",
      "name": "Earth Seeker",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Ashes of Ariandel",
      "area": "Snowy Mountain Pass",
      "loreQuote": "This large twin-bladed axe forged with bronze is a ceremonial weapon normally used in sacred rites. Millwood is a land of primitive earth worship where chieftain knights served as high priests. Skill: Earthen Wrath Thrust weapon into earth with a prayer to trigger explosive tremors.",
      "summary": "Greataxe (Standard) · Req 24/0/0/15 · Scaling C/-/-/D",
      "weight": 17,
      "requirements": {
        "str": 24,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 154,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/earth-seeker.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-east-west-shield",
      "name": "East-West Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cemetery of Ash",
      "loreQuote": "A wooden shield decorated with the ancient symbol of the two-headed eagle. Close to a small shield in size. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 76,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 70,
        "fire": 53,
        "lightning": 56,
        "dark": 46,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/east-west-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-eastern-iron-shield",
      "name": "Eastern Iron Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "A thick, round metal shield decorated with the unique crest of an eastern land. Heaviest of the small shields, it is impressively weighty and thus able to deflect attacks with ease. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Small Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 81,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 85,
        "magic": 40,
        "fire": 41,
        "lightning": 22,
        "dark": 39,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/eastern-iron-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-eleonora",
      "name": "Eleonora",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "A strange weapon found among malformed inhabitants of the Profaned Capital. The Profaned Flame was triggered by the curse of these women, relatives of a certain oracle, but despite their culpability, they went on living without any cares. Skill: Feast Bell Hold up axe and wave to emit a solemn chime to temporarily make weapons lacerating, and to restore HP for each hit.",
      "summary": "Axe (Standard) · Req 20/8/0/0 · Scaling D/E/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 20,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 156,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 30,
        "lightning": 30,
        "dark": 40,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/eleonora.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-elkhorn-round-shield",
      "name": "Elkhorn Round Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Standard round wooden shield. The blue antlers are reminiscent of designs found in Mirrah. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 8/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 59,
        "magic": 63,
        "fire": 33,
        "lightning": 36,
        "dark": 25,
        "stability": 39,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/elkhorn-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-estoc",
      "name": "Estoc",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Assassin",
      "loreQuote": "Large thrusting sword used for piercing through the armor of knights. The sharp edge of the sword's rock-solid blade can also be used in slashing attacks. Skill: Shield Splitter Aim carefully, and attack in a large forward lunge to pierce through enemy shields and inflict damage directly.",
      "summary": "Thrusting Sword (Standard/Thrust) · Req 10/12/0/0 · Scaling D/D/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 10,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/estoc.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ethereal-oak-shield",
      "name": "Ethereal Oak Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "Charbronze shield used by Millwood Knights that slowly regenerates HP. This shield appears to be blessed by a great, if faded, image of the ethereal oak. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 103,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 65,
        "fire": 35,
        "lightning": 70,
        "dark": 60,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/ethereal-oak-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-executioners-greatsword",
      "name": "Executioner's Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Greatsword of a debauched executioner used for beheadings. This sword retains a keen memory of its executioner's duty, and absorbs FP from each fallen foe. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with strong attack for a spinning slash.",
      "summary": "Greatsword (Strike) · Req 19/13/0/0 · Scaling C/E/-/-",
      "weight": 9,
      "requirements": {
        "str": 19,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 134,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/executioners-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-exile-greatsword",
      "name": "Exile Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Exile Watchdog",
      "loreQuote": "Bloodstained greatsword wielded by one of the Watchdogs of Farron, who preside over the slumber of fallen warriors. The blade is a reminder of the exile's past misdeeds. Inhuman strength is required to wield this heaviest of curved greatswords. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into a strong attack.",
      "summary": "Curved Greatsword (Slash) · Req 24/16/0/0 · Scaling C/D/-/-",
      "weight": 17,
      "requirements": {
        "str": 24,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 148,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 65,
        "magic": 50,
        "fire": 45,
        "lightning": 45,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds3/weapons/exile-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-falchion",
      "name": "Falchion",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Skeletons",
      "loreQuote": "Standard curved sword and widely-used slashing weapon. The falchion's flesh-rending slash attacks are greatly compromised against armor and tough scale-covered hides. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into strong attack.",
      "summary": "Curved Sword (Slash) · Req 9/13/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 9,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 117,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/falchion.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-farron-greatsword",
      "name": "Farron Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword (Unique)",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Blood of the Wolf",
      "loreQuote": "Greatsword of the Abyss Watchers which is atypically paired with an unusual dagger. The dagger is utilized as a wedge in the left hand while the greatsword is held in the right, a unique technique that was synonymous with the Undead Legion. Confounds foes in the manner of wolves hunting prey. Skill: Parry Deflect an attack when timed properly and follow up with a critical hit, executed with the dagger.",
      "summary": "Ultra Greatsword (Unique) (Standard/Thrust) · Req 18/20/0/0 · Scaling D/C/-/-",
      "weight": 12.5,
      "requirements": {
        "str": 18,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 141,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/farron-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-firelink-greatsword",
      "name": "Firelink Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of the Lords",
      "loreQuote": "The Lords of Cinder linked the First Flame, and this Greatsword was wielded by their deific manifestation. This coiled sword, found thrust in the bonfire, existed long before the throneless lords themselves. Skill: Ember The fading flame momentarily illuminates and launches itself forward.",
      "summary": "Greatsword (Standard) · Req 20/10/10/10 · Scaling D/D/-/-",
      "weight": 9,
      "requirements": {
        "str": 20,
        "dex": 10,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 128,
        "magic": 0,
        "fire": 89,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 35,
        "fire": 40,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/firelink-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-flamberge",
      "name": "Flamberge",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "The Ringed City",
      "area": "Thrall",
      "loreQuote": "Greatsword with an undulating blade. The blade, resembling flame, was crafted to mutilate flesh and induce bleeding. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Greatsword (Slash) · Req 15/14/0/0 · Scaling D/D/-/-",
      "weight": 8.5,
      "requirements": {
        "str": 15,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 158,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 36,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/flamberge.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-follower-javelin",
      "name": "Follower Javelin",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "Light spear wielded by the Farron Followers. Balanced to allow for throwing. The Followers attack in groups, surrounding foes, shielding themselves, and thrusting their spears at their foes. On a final command, they hurl their spears at their fallen foe, to give the retired warrior an honorable send-off. Skill: Hurl Spear Emulate the practice of the Followers by throwing an illusory spear that assumes temporary form.",
      "summary": "Spear (Thrust) · Req 12/12/0/0 · Scaling C/E/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 106,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/follower-javelin.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-follower-sabre",
      "name": "Follower Sabre",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Ashes of Ariandel",
      "area": "Ariandel Chapel",
      "loreQuote": "Great curved sword wielded by Farron Followers. Its great weight enables heavy-handed chain attacks. The Followers brandish their swords to hunt warriors taken by the Abyss. Their technique is honed to face men, implying those yet to lose their human aspect are their likeliest prey. Skill: Prying Wedge A chain attack that wedges below foes and swings upward, breaking their guard. Strong attack can be used to follow up the onslaught with a fatal blow.",
      "summary": "Curved Sword (Slash) · Req 9/14/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 9,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 108,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/follower-sabre.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-follower-shield",
      "name": "Follower Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Ashes of Ariandel",
      "area": "Snowy Mountain Pass",
      "loreQuote": "Standard shield used by the Farron Followers. Crafted with wood and reinforced with metal. Imbued with a faint resistance to the Abyss. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 9/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 9,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 84,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 80,
        "magic": 50,
        "fire": 35,
        "lightning": 50,
        "dark": 65,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/follower-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-follower-torch",
      "name": "Follower Torch",
      "game": "ds3",
      "category": "weapon",
      "subType": "Torch",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Ashes of Ariandel",
      "area": "bonfire",
      "loreQuote": "An offensive torch used by the Farron Followers. Provides light and doubles as a weapon. Some forms of the Abyss manifest as pus within the body, treated from ancient times with fire. Skill: Breathe Fire Spit a combustible fuel across the torch to breathe flame in a front-sweeping motion.",
      "summary": "Torch (Strike) · Req 14/0/10/10 · Scaling D/E/E/E",
      "weight": 6,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 90,
        "magic": 0,
        "fire": 65,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fire"
      ],
      "image": "./assets/ds3/weapons/follower-torch.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-four-pronged-plow",
      "name": "Four-Pronged Plow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Peasant Hollow",
      "loreQuote": "This four-pronged plow is shaped like a fist, and is a worker's tool in the Undead Settlement. Not originally intended for battle, but serves as a deadly weapon owing to its sharp points. Skill: Charge Hold spear at waist and charge at foe. Only, it is important to have good footing.",
      "summary": "Spear (Thrust) · Req 13/11/0/0 · Scaling D/D/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 13,
        "dex": 11,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/four-pronged-plow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-frayed-blade",
      "name": "Frayed Blade",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "The Ringed City",
      "area": "Soul of Darkeater Midir",
      "loreQuote": "A dragon weapon symbolizing Darkeater Midir. The once-exquisite blade is now stained black, and frayed at the hilt. Without its sheath, it will soon crumble into nothing. Skill: Hold Assume a holding stance in which a normal attack sends a shockwave along the earth, and a strong attack commences a series of slashes.",
      "summary": "Katana (Slash/Thrust) · Req 11/40/0/0 · Scaling E/B/-/-",
      "weight": 8,
      "requirements": {
        "str": 11,
        "dex": 40,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "B",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 101,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 41,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 30,
        "lightning": 15,
        "dark": 40,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "dark",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/frayed-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-friedes-great-scythe",
      "name": "Friede's Great Scythe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Reaper",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Ashes of Ariandel",
      "area": "Soul of Sister Friede",
      "loreQuote": "A great scythe wielded by Sister Elfriede, with a curved blade thinly coated by Painted World frost that easily breaks the guard of shields. In the painting, the scythe is a symbol of a long-lost home, possibly explaining Elfriede's preference for it. Skill: Elfriede's Stance Conjure a magic bladed support scythe into the left hand while the great scythe remains in the right, a stance derived from Elfriede's former swordmanship. Use normal attack to leap forward and swing twice, or strong attack to coat the earth with running frost.",
      "summary": "Reaper (Slash) · Req 12/16/12/11 · Scaling E/B/C/E",
      "weight": 13,
      "requirements": {
        "str": 12,
        "dex": 16,
        "int": 12,
        "fth": 11
      },
      "scaling": {
        "str": "E",
        "dex": "B",
        "int": "C",
        "fth": "E"
      },
      "damage": {
        "physical": 110,
        "magic": 77,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 45
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "magic",
        "frost"
      ],
      "image": "./assets/ds3/weapons/friedes-great-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-fume-ultra-greatsword",
      "name": "Fume Ultra Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Knight Slayer Tsorig",
      "loreQuote": "This twisted sword, the heaviest of all ultra greatswords, resembles black slate. This weapon, said to belong to a traitor from long ago, was so heavy that it found no owner, and became a forgotten relic of history. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with a crushing strong attack.",
      "summary": "Ultra Greatsword (Strike) · Req 50/10/0/0 · Scaling A/E/-/-",
      "weight": 25.5,
      "requirements": {
        "str": 50,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "A",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 149,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 80,
        "magic": 55,
        "fire": 65,
        "lightning": 60,
        "dark": 65,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/fume-ultra-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-gaels-greatsword",
      "name": "Gael's Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Strike/Thrust",
      "dlc": "The Ringed City",
      "area": "Soul of Slave Knight Gael",
      "loreQuote": "Greatsword of Slave Knight Gael, the only weapon that he kept with him from beginning to end. Originally an executioner's sword made for decapitation, this blade is heavily chipped and stained with the blood of countless battles. Skill: Blade of Peril A precarious technique unique to undead Gael. Leap in any direction, slamming the greatsword to the ground, then follow with normal attack for a large spinning slash, or strong attack to back-step and jump forward in an overhead slam.",
      "summary": "Greatsword (Strike/Thrust) · Req 19/13/0/0 · Scaling C/D/-/-",
      "weight": 9,
      "requirements": {
        "str": 19,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 147,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/gaels-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-gargoyle-flame-hammer",
      "name": "Gargoyle Flame Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Gargoyle",
      "loreQuote": "Stone torch hammer wielded by gargoyles of the Profaned Capital. The Profaned Flame, which never goes out, imbues this weapon with a fire attack. Skill: Kindled Flurry Anchor weapon in earth and use strong attack to launch successive volleys of fire form the tip of the hammer.",
      "summary": "Great Hammer (Strike) · Req 22/0/9/9 · Scaling D/-/E/E",
      "weight": 11,
      "requirements": {
        "str": 22,
        "dex": 0,
        "int": 9,
        "fth": 9
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 122,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/gargoyle-flame-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-gargoyle-flame-spear",
      "name": "Gargoyle Flame Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Gargoyle",
      "loreQuote": "Stone torch spear wielded by gargoyles of the Profaned Capital. The Profaned Flame, which never goes out, imbues this weapon with a fire attack. Skill: Kindled Charge Hold spear at waist and charge at foe, and use momentum to transition to a fiery strong attack.",
      "summary": "Spear (Thrust) · Req 15/18/9/9 · Scaling E/D/E/E",
      "weight": 9.5,
      "requirements": {
        "str": 15,
        "dex": 18,
        "int": 9,
        "fth": 9
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 90,
        "magic": 0,
        "fire": 83,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fire"
      ],
      "image": "./assets/ds3/weapons/gargoyle-flame-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ghru-rotshield",
      "name": "Ghru Rotshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Ghru",
      "loreQuote": "A rotting makeshift shield scavenged by the forest-dwelling Ghrus. Barely effective as a shield. However, its rotten state has made it poisonous, and resistant to other poisons as a result. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 5/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 5,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 78,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 62,
        "magic": 43,
        "fire": 39,
        "lightning": 34,
        "dark": 37,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast",
        "poison"
      ],
      "image": "./assets/ds3/weapons/ghru-rotshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-giant-door-shield",
      "name": "Giant Door Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield (Paired)",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "Unusually shaped paired greatshields resembling great doors. Heirlooms of the knight who was known as the protector of the meek, yet who failed to protect anyone. Skill: Lockout Get a stalwart defense, and shield bash, or strong attack for a heave that holds shields to block nearly all damage.",
      "summary": "Greatshield (Paired) (Strike) · Req 45/0/0/0 · Scaling C/-/-/-",
      "weight": 21.5,
      "requirements": {
        "str": 45,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 107,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 75,
        "fire": 45,
        "lightning": 80,
        "dark": 75,
        "stability": 60,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/giant-door-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-glaive",
      "name": "Glaive",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Greirat",
      "loreQuote": "This halberd with a large blade was a scythe refitted for battle. Designed for slicing, and inflicts slash damage. Skill: Spin Sweep Sweep foes in a large spinning motion, and utilize momentum to transition into an overhanded strong attack smash.",
      "summary": "Halberd (Slash) · Req 17/11/0/0 · Scaling D/E/-/-",
      "weight": 11,
      "requirements": {
        "str": 17,
        "dex": 11,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 141,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds3/weapons/glaive.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-golden-falcon-shield",
      "name": "Golden Falcon Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Crucifixion Woods",
      "loreQuote": "A metal shield fashioned in the form of a falcon with wings outstretched. The golden falcon was the emblem of an ancient band of sellswords, and even to this day, many mercenaries remain who look upon it as a token of good fortune. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 74,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 59,
        "magic": 45,
        "fire": 39,
        "lightning": 20,
        "dark": 37,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/golden-falcon-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-golden-ritual-spear",
      "name": "Golden Ritual Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "A ritual spear presented to Darkmoon Knights before Sulyvahn claimed the title of Pontiff. Can also be used as a staff. Sorceries cast using this weapon channel the wielder's faith. Skill: Steady Chant Boost the strength of sorceries for a very short period.",
      "summary": "Spear (Thrust) · Req 10/10/18/14 · Scaling E/D/-/B",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 18,
        "fth": 14
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 73,
        "magic": 77,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "magic"
      ],
      "image": "./assets/ds3/weapons/golden-ritual-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-golden-wing-crest-shield",
      "name": "Golden Wing Crest Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lion Knight Albert",
      "loreQuote": "A blue knight's shield engraved with a golden wing crest. This shield is exceptional amongst the enchanted blue shields; not only does it boast high magic absorption, but also enables its wielder to parry spells. Skill: Spell Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand. Also deflects spells.",
      "summary": "Medium Shield (Strike) · Req 14/0/0/0 · Scaling D/-/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 102,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 75,
        "fire": 50,
        "lightning": 57,
        "dark": 47,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/golden-wing-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-gotthard-twinswords",
      "name": "Gotthard Twinswords",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword (paired)",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "The hunters known as the King's Black Hands wielded paired weapons. These belonged to Gotthard, who fled the castle. Gotthard rose quickly through the knighthood, no surprise to those who have witnessed his swordsmanship. Skill:Spin Slash Slice into foes with a large spinning motion, and use strong attack to lengthen attack and end with a double-bladed thrust.",
      "summary": "Straight Sword (paired) (Standard/Thrust) · Req 12/18/0/0 · Scaling D/D/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 12,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 100,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/gotthard-twinswords.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-grass-crest-shield",
      "name": "Grass Crest Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Old medium metal shield of unknown origin. The grass crest is lightly imbued with magic, which slightly speeds stamina recovery. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 92,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 89,
        "magic": 43,
        "fire": 38,
        "lightning": 33,
        "dark": 36,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/grass-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-club",
      "name": "Great Club",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Exile Watchdog",
      "loreQuote": "Wood club fashioned from the branch of a giant tree. Requires considerable strength to wield. A hard, durable weapon. Its weight makes it easier to break the guard of shields. Skill: Warcry Let out a spirited war cry that temporarily boosts attack, and enables special consecutive attacks.",
      "summary": "Great Hammer (Strike) · Req 28/0/0/0 · Scaling C/-/-/-",
      "weight": 12,
      "requirements": {
        "str": 28,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 152,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 45,
        "lightning": 40,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/great-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-corvian-scythe",
      "name": "Great Corvian Scythe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Reaper",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Corvian",
      "loreQuote": "Great scythe of the forlorn souls guided by heretical storytellers. The mistress of the Painted World is said to wield a great scythe herself. Great scythes inflict profuse bleeding, such that the blood splatters on the wielder. Skill: Neck Swipe This attack aims for the scruff of a foe's neck, and when successful, functions as a head shot, inflicting heavy damage.",
      "summary": "Reaper (Slash) · Req 16/18/0/0 · Scaling D/C/-/-",
      "weight": 9,
      "requirements": {
        "str": 16,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 97,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 38,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 20,
        "lightning": 20,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/great-corvian-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-mace",
      "name": "Great Mace",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Large mace wielded by the knights of the Cathedral of the Deep. The extremely heavy strike attacks of this weapon are devastating and will break weaker shields with a single blow. Wielding such a weapon will require inhuman strength. Skill: Perseverance Anchor weapon in earth to temporarily boost poise. Damage reduced while activated.",
      "summary": "Great Hammer (Strike) · Req 32/0/0/0 · Scaling D/-/-/-",
      "weight": 18,
      "requirements": {
        "str": 32,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 185,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 50,
        "lightning": 45,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/great-mace.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-machete",
      "name": "Great Machete",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Hollow Manservant",
      "loreQuote": "This giant machete has a slash attack, and is a worker's tool in the Undead Settlement. This dismantling tool was not originally intended for use in battle. Skill: Sharpen Scrape the blade to sharpen and enable a cleaner cut.",
      "summary": "Greataxe (Slash) · Req 24/10/0/0 · Scaling D/E/-/-",
      "weight": 14,
      "requirements": {
        "str": 24,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 167,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/great-machete.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-scythe",
      "name": "Great Scythe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Reaper",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Attacks with this large scythe, normally used for crop harvesting, are effective at breaking past shields. The magnificent sharp curved blade instils fear in opponents. Perhaps it is their survival instinct at work. Skill: Neck Swipe This attack aims for the scruff of a foe's neck, and when successful, functions as a head shot, inflicting heavy damage.",
      "summary": "Reaper (Slash) · Req 14/14/0/0 · Scaling E/C/-/-",
      "weight": 7,
      "requirements": {
        "str": 14,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/great-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-great-wooden-hammer",
      "name": "Great Wooden Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Peasant Hollow",
      "loreQuote": "This giant wooden hammer is a worker's tool in the Undead Settlement. Intended to grind flesh and bone to prepare for burial, rather than use in battle. Skill: Spin Bash Bash foes with a large spinning motion, utilizing momentum to transition into a overhand strong attack smash.",
      "summary": "Great Hammer (Strike) · Req 18/0/0/0 · Scaling C/-/-/-",
      "weight": 6,
      "requirements": {
        "str": 18,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/great-wooden-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-greataxe",
      "name": "Greataxe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "Greataxe resembling a hunk of raw iron. If one possesses the inhuman strength required to lift the weapon, the great heft of its attacks will send foes flying. However, since every swing makes use of one's entire body, attacks leave the wielder wide open retaliation.",
      "summary": "Greataxe (Standard) · Req 32/8/0/0 · Scaling D/E/-/-",
      "weight": 16,
      "requirements": {
        "str": 32,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 188,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-greatlance",
      "name": "Greatlance",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pike",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "This lance features a long pole, and was originally intended to be used by knights for jousting. This weapon is primarily used in charging attacks, and would require tremendous strength and dexterity to be handled by a mere foot soldier. Skill: Charge Hold spear at waist and charge at foe. Only, it is important to have good footing.",
      "summary": "Pike (Thrust) · Req 21/16/0/0 · Scaling D/D/-/-",
      "weight": 10.5,
      "requirements": {
        "str": 21,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 129,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/greatlance.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-greatshield-of-glory",
      "name": "Greatshield of Glory",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Mimic",
      "loreQuote": "A greatshield adorned with flowing patterns, a celebration of an ancient glory. Boasts the highest stability of such shields, but with reduced stamina regeneration speed. Perhaps it is glory that begets indolence.",
      "summary": "Greatshield (Strike) · Req 40/0/0/0 · Scaling D/-/-/-",
      "weight": 18.5,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 134,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 70,
        "fire": 65,
        "lightning": 52,
        "dark": 63,
        "stability": 80,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/greatshield-of-glory.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-greatsword",
      "name": "Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "This ultra greatsword, with its thick blade, is one of the heaviest of its kind. Highly destructive if intolerably heavy. There would appear to be some credence to the rumors that this sword tested the true limits of human strength.",
      "summary": "Ultra Greatsword (Standard) · Req 28/10/0/0 · Scaling D/D/-/-",
      "weight": 20,
      "requirements": {
        "str": 28,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 159,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 65,
        "magic": 50,
        "fire": 45,
        "lightning": 45,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-greatsword-of-judgment",
      "name": "Greatsword of Judgment",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of Pontiff Sulyvahn",
      "loreQuote": "A ceremonial sword, held in Pontiff Sulyvahn's left hand, representing the judgment of the moon, but with magic far closer to sorcery than any existing lunar power. Its dark blue hues, deeper than the darkest moon, reflect sorcerer Sulyvahn's true nature. Skill: Stance of Judgment Assume stance to unleash dark magic. Use normal attack for a lunging thrust, and strong attack to emit side-sweeping wave.",
      "summary": "Greatsword (Standard) · Req 17/15/12/0 · Scaling D/D/C/-",
      "weight": 9,
      "requirements": {
        "str": 17,
        "dex": 15,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 86,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds3/weapons/greatsword-of-judgment.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-gundyrs-halberd",
      "name": "Gundyr's Halberd",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of Champion Gundyr",
      "loreQuote": "Halberd of Gundyr the Champion, received when he was charged with his duty. This old cast-iron halberd has the power to break poise, and is said to never crumble, seeming to suggest that Gundyr was fated to eternal service from the beginning. Skill: Champion's Charge Hold spear at waist and charge at foe, and use momentum to transition into sweeping strong attack.",
      "summary": "Halberd (Standard) · Req 30/15/0/0 · Scaling C/E/-/-",
      "weight": 13,
      "requirements": {
        "str": 30,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 145,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/gundyrs-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-halberd",
      "name": "Halberd",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "This long-hilted weapon mixing spear and axe is difficult to handle, requiring both strength and dexterity. Can be thrust like a spear or swept sideways like an axe, making it a versatile weapon effective against multiple foes. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Halberd (Standard/Thrust) · Req 16/12/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 16,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-hand-axe",
      "name": "Hand Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Starting weapon",
      "loreQuote": "A crude hand-axe that serves both as a weapon, and a tool of many uses. Favored by pyromancers of the Great Swamp, this axe has a short range but only moderate weight, and reasonable damage. Easily wielded, and more powerful than it appears. Skill: Warcry Let out a spirited warcry that temporarily boosts attack.",
      "summary": "Axe (Standard) · Req 9/8/0/0 · Scaling D/D/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 9,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/hand-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-handmaids-dagger",
      "name": "Handmaid's Dagger",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Jailer Handmaid",
      "loreQuote": "Dagger used by handmaids of the Profaned Capital. Each successful attack replenishes a slight amount of FP. It is said that these women took pleasure in wounding others.",
      "summary": "Dagger (Slash/Thrust) · Req 4/8/0/0 · Scaling E/E/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 85,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/handmaids-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-harald-curved-greatsword",
      "name": "Harald Curved Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "Giant gold-decorated curved sword wielded by warriors of the Harald Legion, who sought the dark soul. The swords sank into the dark with the legion, where their blades were severely corroded. Skill: Sever Hold the giant blade with both hands and slash repeatedly at foe's feet.",
      "summary": "Curved Greatsword (Slash) · Req 22/18/0/0 · Scaling D/D/-/-",
      "weight": 14,
      "requirements": {
        "str": 22,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 140,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 50,
        "fire": 40,
        "lightning": 40,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds3/weapons/harald-curved-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-harpe",
      "name": "Harpe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Peasant Hollow",
      "loreQuote": "The large sickle-shaped body, used for severing corpses, is a worker's tool in the Undead Settlement. The sharp edge is on the inside of the weapon, itself designed for cutting and pulling, the allowing for good damage against shielded foes. Skill: Quickstep Instantly step behind or around the side of foes. Especially effective when lock on to target.",
      "summary": "Dagger (Slash/Thrust) · Req 8/10/0/0 · Scaling E/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 8,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 62,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/harpe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-havels-greatshield",
      "name": "Havel's Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Havel the Rock",
      "loreQuote": "A tremendously solid and heavy greatshield, cut straight from a great slab of stone. Said to be a relic of the legendary Havel the Rock, along with the Dragon Tooth. The shield is imbued with a special power reminiscent of Havel himself. Skill: Stone Flesh Raise the shield in silent prayer, turning the user's body into a solid mass of stone.",
      "summary": "Greatshield (Strike) · Req 40/0/0/0 · Scaling D/-/-/-",
      "weight": 28,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 143,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 83,
        "fire": 83,
        "lightning": 82,
        "dark": 83,
        "stability": 75,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/havels-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-hawkwoods-shield",
      "name": "Hawkwood's Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cemetery of Ash",
      "loreQuote": "Shield that belonged to Hawkwood, a deserter from the Undead Legion. The unique swordsmanship of the Watchers does not normally allow for the use of shields. The unique swordsmanship of the Watchers would not allow such a shield, and Hawkwood's very possession of it was telltale of his defeat. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 5/0/0/0 · Scaling E/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 5,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 72,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 56,
        "magic": 35,
        "fire": 58,
        "lightning": 45,
        "dark": 55,
        "stability": 41,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/hawkwoods-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-heavy-crossbow",
      "name": "Heavy Crossbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Cathedral Knight",
      "loreQuote": "A large, powerful crossbow. Must be readied before firing. Bolts must be equipped in order to use crossbows. Up to two kinds of bolts can be equipped at a time, and these can be switched as necessary. Skill: Tackle Lunge into a shoulder tackle, pushing back enemies to create distance.",
      "summary": "Crossbow (None) · Req 14/8/0/0 · Scaling -/-/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 14,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 72,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/heavy-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-heretics-staff",
      "name": "Heretic's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Catalyst used by generations of heretic sorcerers. Sorcery is a logical academic discipline, and the power of sorceries depends heavily on the caster's intelligence. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 8/0/16/0 · Scaling D/-/B/-",
      "weight": 3,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 16,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 63,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/heretics-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-heysel-pick",
      "name": "Heysel Pick",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Choice weapon of Yellowfinger Heysel, a Finger of Rosaria and xanthous scholar. This is both a weapon and a sorcery staff. The gold specks are remnants of lost sorceries. Skill: Steady Chant For a short moment, boost the strength of sorceries. Works while equipped in either hand.",
      "summary": "Hammer (Thrust) · Req 12/10/19/0 · Scaling D/E/B/-",
      "weight": 4.5,
      "requirements": {
        "str": 12,
        "dex": 10,
        "int": 19,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 93,
        "magic": 70,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "magic"
      ],
      "image": "./assets/ds3/weapons/heysel-pick.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-hollowslayer-greatsword",
      "name": "Hollowslayer Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Rotted Greatwood",
      "loreQuote": "Greatsword used for a lifetime by a masked knight. Harbors the fears that lurk within the minds of Hollows, and is particularly effective against them. Bestowed to a proper Mirrah knight long ago. Two-hand to execute special sword techniques. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Greatsword (Standard/Thrust) · Req 14/18/0/0 · Scaling D/C/-/-",
      "weight": 8.5,
      "requirements": {
        "str": 14,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 145,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/hollowslayer-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-immolation-tinder",
      "name": "Immolation Tinder",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Fire Witch",
      "loreQuote": "Profaned Flame wielded by the Irithyllian witches, frigid spirits roaming the Boreal Valley. This torch, both a weapon and a staff, is enshrouded in an everlasting flame. Skill: Punitive Flame Punish foes with a flame that blankets the ground.",
      "summary": "Halberd (Thrust) · Req 18/18/12/12 · Scaling D/D/B/-",
      "weight": 10,
      "requirements": {
        "str": 18,
        "dex": 18,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 118,
        "magic": 0,
        "fire": 75,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fire"
      ],
      "image": "./assets/ds3/weapons/immolation-tinder.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-irithyll-rapier",
      "name": "Irithyll Rapier",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Boreal Outrider Knight",
      "loreQuote": "Thrusting sword bestowed upon the Outrider Knights of the Boreal Valley. This weapon is shrouded in frost, and causes frostbite. Every Outrider Knight one day devolves into a beast, constantly hounded by Pontiff Sulyvahn's black eyes. Skill: Shield Splitter Aim carefully, and attack in a large forward lunge to pierce through enemy shields and inflict damage directly.",
      "summary": "Thrusting Sword (Thrust) · Req 10/16/0/0 · Scaling D/D/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 116,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 55
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "frost"
      ],
      "image": "./assets/ds3/weapons/irithyll-rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-irithyll-straight-sword",
      "name": "Irithyll Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Straight sword bestowed upon the Outrider Knights of the Boreal Valley. This weapon is enshrouded in frost, and causes frostbite. Every Outrider Knight one day devolves into a beast, constantly hounded by Pontiff Sulyvahn's black eyes. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 12/14/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 124,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 55
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "frost"
      ],
      "image": "./assets/ds3/weapons/irithyll-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-iron-round-shield",
      "name": "Iron Round Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Thief",
      "loreQuote": "An orthodox, round small shield made from metal. Small shields offer little damage absorption and stability, but they are lightweight and ideal for parrying. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 5/0/0/0 · Scaling E/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 5,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 71,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 67,
        "magic": 44,
        "fire": 38,
        "lightning": 19,
        "dark": 36,
        "stability": 47,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/iron-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-izalith-staff",
      "name": "Izalith Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Ancient catalyst of the Witch of Izalith and her daughters, used long before the dawn of chaos and of pyromancy. With the birth of the Chaos Flame, the flame witches were at once both sorcerers and shamans. Faith adjusts the power of sorceries cast using this catalyst, and the staff also seems to boost the power of dark sorceries. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 12/0/14/10 · Scaling D/D/B/C",
      "weight": 3,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 14,
        "fth": 10
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "B",
        "fth": "C"
      },
      "damage": {
        "physical": 120,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/izalith-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-kite-shield",
      "name": "Kite Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Herald",
      "loreQuote": "An orthodox metal shield. Medium shields are the most average of shields, providing a practical balance of damage absorption, stability and weight. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 80,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 50,
        "fire": 52,
        "lightning": 33,
        "dark": 50,
        "stability": 47,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/kite-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-knight-shield",
      "name": "Knight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Knight",
      "loreQuote": "Orthodox shield of the kind commonly used by low-ranking knights. Medium shields are the most average of shields, providing a practical balance of damage absorption, stability and weight. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 13/0/0/0 · Scaling D/-/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 13,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 79,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 51,
        "fire": 46,
        "lightning": 34,
        "dark": 44,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-knights-crossbow",
      "name": "Knight's Crossbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "sword",
      "loreQuote": "Crossbow used by the proud knights of Lothric. It bears an elaborate gold design. The crossbow has been blessed with the power of lightning, in anticipation of the use of Lightning Bolts. Skill: Tackle Lunge into a shoulder tackle, pushing back enemies to create distance.",
      "summary": "Crossbow (None) · Req 12/8/0/0 · Scaling -/-/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 40,
        "magic": 0,
        "fire": 0,
        "lightning": 40,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/knights-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-large-club",
      "name": "Large Club",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Large wooden club. Requires considerable strength to wield. Characterized by savage leaping attacks. Its weight makes it easier to break the guard of shields. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enables a special consecutive strong attack.",
      "summary": "Great Hammer (Strike) · Req 22/0/0/0 · Scaling C/-/-/-",
      "weight": 10,
      "requirements": {
        "str": 22,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 148,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 45,
        "lightning": 40,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/large-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-large-leather-shield",
      "name": "Large Leather Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Orthodox round shield covered with leather. Medium shields are the most average of shields, providing a practical balance of damage absorption, stability and weight. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 78,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 85,
        "magic": 54,
        "fire": 56,
        "lightning": 58,
        "dark": 48,
        "stability": 51,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/large-leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-leather-shield",
      "name": "Leather Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Sorcerer",
      "loreQuote": "An orthodox, round small shield covered with leather. Small shields offer little damage absorption or stability, but they are lightweight and make ideal instruments for parrying. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 7/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 52,
        "magic": 38,
        "fire": 40,
        "lightning": 42,
        "dark": 32,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ledos-great-hammer",
      "name": "Ledo's Great Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "Silver Knight Ledo",
      "loreQuote": "Great Hammer wielded by the Silver Knight Ledo. Ledo's Hammer is by far the heaviest weapon amongst those wielded by the knights of Anor Londo. Ledo, an eccentric who traveled across the outskirts, became a close friend to the giants and even Havel, the Rock. Skill: Call to Stone Spin to lure stones to the steel hammer, and use strong attack to transition into an earth slam that shatters the stones in a shockwave.",
      "summary": "Great Hammer (Strike) · Req 60/0/0/0 · Scaling B/-/-/-",
      "weight": 28,
      "requirements": {
        "str": 60,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 170,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 85,
        "magic": 55,
        "fire": 60,
        "lightning": 55,
        "dark": 55,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/ledos-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-light-crossbow",
      "name": "Light Crossbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Standard crossbow wielded by common soldiers. Must be readied before firing. Bolts must be equipped in order to use crossbows. Up to two kinds of bolt can be equipped at a time, and these can be switched between as necessary. Skill: Tackle Lunge into a shoulder tackle, pushing back enemies to create distance.",
      "summary": "Crossbow (None) · Req 10/8/0/0 · Scaling -/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 64,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/light-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-llewellyn-shield",
      "name": "Llewellyn Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Horace the Hushed",
      "loreQuote": "Metal shield crafted by the great smith. Fashioned from rare geisteel, it excels at various types of damage absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 76,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 68,
        "magic": 69,
        "fire": 63,
        "lightning": 44,
        "dark": 61,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/llewellyn-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-long-sword",
      "name": "Long Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Knight",
      "loreQuote": "A balanced, widely-used standard straight sword. Inflicts reliable standard damage, as well as high thrust damage. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 10/10/0/0 · Scaling D/D/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/long-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-longbow",
      "name": "Longbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "Longbow commonly used by hunters. Arrows must be equipped in order to use bows. Up to two kinds of arrow can be equipped at a time, and these can be switched as necessary. Skill: Puncture Pull the arrow further back for a more powerful shot that can also pierce shields.",
      "summary": "Bow (None) · Req 9/14/0/0 · Scaling E/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 9,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 82,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/longbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lorians-greatsword",
      "name": "Lorian's Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Twin Princes",
      "loreQuote": "Ultra greatsword of Lorian, Prince Lothric's older brother. Cast in smoldering molten steel, and stained black. Before Lorian embraced his brother's curse, he was a knight who single-handedly slayed the demon prince, but the victory eternally scorched his sword with flame. Skill: Flame of Lorian Lunge forward to transform smolder into flame, and follow with strong attack to launch flame across ground.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 26/10/0/0 · Scaling D/D/D/D",
      "weight": 14,
      "requirements": {
        "str": 26,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 151,
        "magic": 0,
        "fire": 79,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/lorians-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-knight-greatshield",
      "name": "Lothric Knight Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lothric Knight",
      "loreQuote": "Greatshield of the renowned Lothric Knights, decorated with a holy symbol. The knights who formed the High Priestess' guard carried greatshields such as these, which were granted high magic absorption through her blessing. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 36/0/0/0 · Scaling D/-/-/-",
      "weight": 15,
      "requirements": {
        "str": 36,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 111,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 83,
        "fire": 66,
        "lightning": 54,
        "dark": 63,
        "stability": 64,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/lothric-knight-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-knight-greatsword",
      "name": "Lothric Knight Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Lothric Knight",
      "loreQuote": "Ultra greatsword of the venerable knights of Lothric. Imbued with the strength of lightning, the trademark of dragon hunting. Very few have demonstrated the extreme strength and dexterity required for this weapon, even in the long history of the Lothric Knights. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with strong attack for an upward slash.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 24/16/0/0 · Scaling D/D/-/-",
      "weight": 16.5,
      "requirements": {
        "str": 24,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 131,
        "magic": 0,
        "fire": 0,
        "lightning": 87,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 45,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "lightning"
      ],
      "image": "./assets/ds3/weapons/lothric-knight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-knight-long-spear",
      "name": "Lothric Knight Long Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pike",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Lothric Knight",
      "loreQuote": "Long spear wielded by the proud Lothric Knights. Designed for long-range thrusting. Lothric spear knights are known for their steadfastness, and this spear boosts the poise of its wielder. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Pike (Thrust) · Req 14/20/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 14,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 112,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/lothric-knight-long-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-knight-shield",
      "name": "Lothric Knight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lothric Knight",
      "loreQuote": "Shield of the renowned Lothric Knights, decorated with the royal crest. The Lothric Knights contended with dragons, and their shields have suitably high lightning absorption befitting a Dragonslayer's arms. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 18/0/0/0 · Scaling D/-/-/-",
      "weight": 6,
      "requirements": {
        "str": 18,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 83,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 59,
        "fire": 53,
        "lightning": 87,
        "dark": 51,
        "stability": 54,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/lothric-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-knight-sword",
      "name": "Lothric Knight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Lothric Knight",
      "loreQuote": "A well-crafted straight sword designed for thrusting attacks, wielded by the venerable Knights of Lothric The Knights of Lothric, with their drakes, once crushed anything that threatened their shores. Of course, that was a long, long time ago. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 11/18/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 11,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 103,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 35,
        "fire": 25,
        "lightning": 25,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/lothric-knight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothric-war-banner",
      "name": "Lothric War Banner",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pike",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "The flagpole that once carried the Lothric crest, and guided the knights long ago. The tip of the pole is fitted with a sharply pointed decoration, letting it serve as a spear. Skill: Lothric War Banner Wave the flagpole high in the air, like the days of yore, summoning an ethereal war banner that invigorates the attack of those who gather under it.",
      "summary": "Pike (Thrust) · Req 14/14/0/0 · Scaling D/D/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 100,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/lothric-war-banner.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lothrics-holy-sword",
      "name": "Lothric's Holy Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Twin Princes",
      "loreQuote": "Prince Lothric's straight sword, blessed by Emma with potent magic. Young Lothric was meant to be a champion, and was expected to wield this platinum sword, but some things will remain distant dreams forever. Skill: Sacred Lothric Light Assume stance to imbue sword with sacred light, and use strong attack to release light together with a great thrust of the sword.",
      "summary": "Straight Sword (Standard/Thrust) · Req 10/18/0/14 · Scaling D/D/-/E",
      "weight": 4,
      "requirements": {
        "str": 10,
        "dex": 18,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "E"
      },
      "damage": {
        "physical": 107,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/lothrics-holy-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-lucerne",
      "name": "Lucerne",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "A polearm with a sharp, hard pronged head that inflicts thrust attacks. The Lucerne is wielded overhand like a hammer, or can be swung from the side to break through shields. Skill: Spin Sweep Sweep foes in a large spinning motion, and utilize momentum to transition into an overhanded strong attack smash.",
      "summary": "Halberd (Thrust) · Req 15/13/0/0 · Scaling D/D/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 15,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 126,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/lucerne.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-mace",
      "name": "Mace",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Starting equipment",
      "loreQuote": "Iron hammer designed for use in battle. A common weapon for clerics. This bladeless strike weapon is effective against most foes, and can break the guard of a shield. Skill: Perseverance Assume an unfaltering stance of prayer to temporarily boost poise. Damage reduced while activated.",
      "summary": "Hammer (Strike) · Req 12/7/0/0 · Scaling C/E/-/-",
      "weight": 5,
      "requirements": {
        "str": 12,
        "dex": 7,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 115,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds3/weapons/mace.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-mail-breaker",
      "name": "Mail Breaker",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Sorcerer",
      "loreQuote": "A small sword made for thrusting attacks. This hard, edgeless sword can pierce through tough armor, and boasts a deadly critical attack. Skill: Shield Splitter Aim carefully, and attack in a large forward lunge to pierce through enemy shields and inflict damage directly.",
      "summary": "Dagger (Slash/Thrust) · Req 7/12/0/0 · Scaling E/D/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 89,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/mail-breaker.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-man-serpent-hatchet",
      "name": "Man Serpent Hatchet",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Man Serpent",
      "loreQuote": "Hatchet of the serpent men guarding Archdragon Peak. Has a unique, broadly curved blade that can sneak past shields. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and pierce through shields to inflict direct damage.",
      "summary": "Axe (Standard) · Req 16/13/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 16,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/man-serpent-hatchet.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-man-grubs-staff",
      "name": "Man-grub's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Rosaria's Fingers",
      "loreQuote": "Staff of the man-grubs who guard Rosaria's Bed Chamber. Their holy symbol is formed at the tip. Wielder's luck strengthens the effects of sorceries. The man-grubs have clearly been reborn, but as what? Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 9/0/18/0 · Scaling D/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 9,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/man-grubs-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-manikin-claws",
      "name": "Manikin Claws",
      "game": "ds3",
      "category": "weapon",
      "subType": "Claw",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Londor Pale Shade",
      "loreQuote": "Weapon of the Pale Shades, assassins of the Sable Church of Londor. The curved claws cause heavy bleeding. When two-handed, claws are equipped to each hand. Skill: Quick Step Instantly step behind or around the side of foes. Especially effective when locked on to target.",
      "summary": "Claw (Slash/Thrust) · Req 8/18/0/0 · Scaling E/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 8,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 81,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/manikin-claws.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-mendicants-staff",
      "name": "Mendicant's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Man Serpent Summoner",
      "loreQuote": "A staff with a small bowl attached to the tip, similar to a mendicant's crook. Absorb additional souls from fallen foes. The staff's history is unclear. It may be a relic of an ancient serpent's greed, or a ritual artifact used to summon souls.",
      "summary": "Staff (Strike) · Req 7/0/18/0 · Scaling D/-/B/-",
      "weight": 2.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/mendicants-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-millwood-battle-axe",
      "name": "Millwood Battle Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "Battle axe wielded by Millwood Knights. Its blade is blessed by the symbol of the Ethereal Oak. A hefty axe normally wielded by the mightiest of warriors. Skill: Warcry The unique warcry of the Millwood Knights entailed a leap straight toward the enemy and a fearsome roar.",
      "summary": "Axe (Standard) · Req 15/10/0/0 · Scaling C/E/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 15,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 135,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/millwood-battle-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-millwood-greatbow",
      "name": "Millwood Greatbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Ashes of Ariandel",
      "area": "Snowfield",
      "loreQuote": "Greatbow crafted with black oak and wielded by Millwood Knights. Only specialized great arrows can be fired from the bow. It is said that the Millwood Knights used these to face their sworn enemy, the Abyss Dragon. Skill: Pierce Earth Fire a greatarrow with a burst of strength and a prayer that violently shakes its target and explodes on impact.",
      "summary": "Greatbow (None) · Req 28/12/0/0 · Scaling C/E/-/-",
      "weight": 9,
      "requirements": {
        "str": 28,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 139,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/millwood-greatbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-moaning-shield",
      "name": "Moaning Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Eygon of Carim",
      "loreQuote": "A deformed greatshield given to Eygon of Carim upon being conferred knighthood. The giant woman's face that protects Eygon is that of his sister, some years his senior. Skill: Moan Offer a gentle prayer to the shield, causing the woman's face to give out a low moan and attract enemies.",
      "summary": "Greatshield (Strike) · Req 50/0/0/0 · Scaling D/-/-/-",
      "weight": 21.5,
      "requirements": {
        "str": 50,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 136,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 81,
        "fire": 69,
        "lightning": 76,
        "dark": 67,
        "stability": 77,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/moaning-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-moonlight-greatsword",
      "name": "Moonlight Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of Consumed Oceiros",
      "loreQuote": "Legendary dragon weapon associated with Seath the paledrake. Charge strong attack to its limit to unleash moonlight wave. Oceiros, the Consumed King, was infatuated with the search for moonlight, but in the end, it never revealed itself to him.",
      "summary": "Greatsword (Standard) · Req 16/11/26/0 · Scaling E/-/C/-",
      "weight": 10.5,
      "requirements": {
        "str": 16,
        "dex": 11,
        "int": 26,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 130,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 60,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds3/weapons/moonlight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-morion-blade",
      "name": "Morion Blade",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Yuria of Londor",
      "loreQuote": "A twisted sword resembling the towers of Londor's Sable Church. Eight branching blades and thorns induce bleeding. The church's blessing makes the weapon revel in the agony of its owner. Heavy losses of HP boost attack, a curse most befitting its deformed appearance. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and a strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 12/17/0/0 · Scaling D/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 17,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 131,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 35,
        "fire": 25,
        "lightning": 25,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/morion-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-mornes-great-hammer",
      "name": "Morne's Great Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Eygon of Carim",
      "loreQuote": "Great Hammer bestowed upon Carim Knights with demonstrate outstanding strength and unwavering faith. Decorated by a warding charm of Carim Temple, and imbued with the twisted rage of Apostle Morne. Skill: Morne's Rage Stick weapon into earth and emit a powerful shockwave. Also, similar to Perseverance, temporarily boosts poise and reduces damage received.",
      "summary": "Great Hammer (Strike) · Req 50/0/0/30 · Scaling D/-/-/D",
      "weight": 24,
      "requirements": {
        "str": 50,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 200,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 70,
        "magic": 50,
        "fire": 45,
        "lightning": 45,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/mornes-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-morning-star",
      "name": "Morning Star",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Hammer with a sharp spike on its pommel. One of the more barbaric cleric weapons. The sharp thorns allow this strike weapon to induce bleeding. Skill: Perseverance Assume an unfaltering stance of prayer to temporarily boost poise. Damage reduced while activated.",
      "summary": "Hammer (Strike) · Req 11/9/0/0 · Scaling D/E/-/-",
      "weight": 5,
      "requirements": {
        "str": 11,
        "dex": 9,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 122,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/morning-star.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-murakumo",
      "name": "Murakumo",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Alva, Seeker of the Spurned",
      "loreQuote": "The curved greatsword of Alva, Seeker of the Spurned, specially forged in an eastern land. Sharp but heavy, this sword requires extreme strength and dexterity to wield. The search for the spurned had no end, and so the wayfaring knight warmed to a most deformed weapon. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into a strong attack.",
      "summary": "Curved Greatsword (Slash) · Req 20/18/0/0 · Scaling D/C/-/-",
      "weight": 11,
      "requirements": {
        "str": 20,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 132,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds3/weapons/murakumo.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-murky-hand-scythe",
      "name": "Murky Hand Scythe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "The Ringed City",
      "area": "the Dreg Heap",
      "loreQuote": "A short-shafted hand scythe wielded by the murkmen who rise from the depths. Enveloped by a black dampness, and imbued with the strength of dark.",
      "summary": "Dagger (Slash) · Req 6/11/11/11 · Scaling D/D/E/E",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 11,
        "int": 11,
        "fth": 11
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 72,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 22,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "dark"
      ],
      "image": "./assets/ds3/weapons/murky-hand-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-murky-longstaff",
      "name": "Murky Longstaff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "The long-handled staff wielded by the murkmen who rise from the depths. Slathered with a black murkiness, and fit for dark sorceries. Skill: Chant from the Depths Works with staff equipped in left or right hand. Briefly boosts the strength of dark sorceries.",
      "summary": "Staff (Strike) · Req 6/0/12/0 · Scaling D/D/B/E",
      "weight": 3,
      "requirements": {
        "str": 6,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "B",
        "fth": "E"
      },
      "damage": {
        "physical": 86,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 20,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 20,
        "fire": 10,
        "lightning": 10,
        "dark": 25,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "dark",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/murky-longstaff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-notched-whip",
      "name": "Notched Whip",
      "game": "ds3",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "A whip with thorny spikes that shred skin, causing heavy bleeding. The Cleansing Chapel uses whips such as these in order to produce the drops as puddles to wipe clean during its rituals. Skill: Impact Strike from the left to evade shields and deal a stinging blow that temporarily slows stamina recovery. The shackles of bondage lie deep in the hearts of all humankind.",
      "summary": "Whip (Slash) · Req 6/19/0/0 · Scaling -/D/-/-",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 19,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/notched-whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-old-kings-great-hammer",
      "name": "Old King's Great Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Soul of the Old Demon King",
      "loreQuote": "Great Hammer of the Old Demon King. This weapon has survived since old Izalith, and is imbued with remnants of the Chaos Flame. Skill: Molten Perseverance Anchor weapon in earth to temporarily boost poise, and use strong attack to repeatedly stab earth to trigger molten explosions.",
      "summary": "Great Hammer (Strike) · Req 30/0/10/10 · Scaling D/-/D/D",
      "weight": 18.5,
      "requirements": {
        "str": 30,
        "dex": 0,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 180,
        "magic": 0,
        "fire": 69,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/old-kings-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-old-wolf-curved-sword",
      "name": "Old Wolf Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "Curved sword bearing the soul of the old wolf that stays with the Watchdogs of Farron. This sword, like a wolf on the prowl, boosts attack and restores HP with each consecutive hit. Skill: Wolf Leap Slice into foes with a large spinning motion, then leap out of harms way and follow with a strong attack.",
      "summary": "Curved Greatsword (Slash) · Req 19/25/0/0 · Scaling D/C/-/-",
      "weight": 13,
      "requirements": {
        "str": 19,
        "dex": 25,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 155,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds3/weapons/old-wolf-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-onikiri-and-ubadachi",
      "name": "Onikiri and Ubadachi",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana (paired)",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Black Hand Kamui",
      "loreQuote": "The hunters known as the King's Black Hands wielded paired weapons. These belonged to Kamui, who looked after the prince. Kamui brought Onikiri with him to the Undead Settlement, where he forged Ubadachi, and was finally prepared to join the ranks of the royal hunters. Skill: Onislayer Leap forward and slash mercilessly with both blades, cutting open foes.",
      "summary": "Katana (paired) (Slash/Thrust) · Req 13/25/0/0 · Scaling D/C/-/-",
      "weight": 8.5,
      "requirements": {
        "str": 13,
        "dex": 25,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/onikiri-and-ubadachi.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-onislayer-greatbow",
      "name": "Onislayer Greatbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "A unique greatbow handed down in an eastern land, where tales are told of its use in slaying giant horned oni. Drawing a bow of this size takes time, and leaves the user vulnerable. Only specialized great arrows can be fired from the bow. Skill: Puncturing Arrow Masterfully fires off a great arrow that pierces through all enemies in its path, inflicting damage.",
      "summary": "Greatbow (None) · Req 18/24/0/0 · Scaling E/C/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 18,
        "dex": 24,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 111,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/onislayer-greatbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-onyx-blade",
      "name": "Onyx Blade",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Sir Vilhelm",
      "loreQuote": "Elfriede, the eldest amongst her sisters and leader of the Sable Church, bestowed this sword to her knight. Only, the sword was a farewell gift, and acceptance signified the knight's resignation from Elfriede's service. Skill: Elfriede's Blackflame Enwreath blade with blackflame, born of the similarly-hued flame that smolders within her.",
      "summary": "Greatsword (Standard/Thrust) · Req 14/12/15/15 · Scaling E/E/D/D",
      "weight": 9,
      "requirements": {
        "str": 14,
        "dex": 12,
        "int": 15,
        "fth": 15
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 80,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 115,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "dark"
      ],
      "image": "./assets/ds3/weapons/onyx-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-painting-guardians-curved-sword",
      "name": "Painting Guardian's Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "A weapon described in legends passed down amongst heretics, wielded by the Painting Guardians. A uniquely shaped weapon with a flat tip. Skill: Chained Dance Execute relentless consecutive attacks while tracing a circle in a unique dance of deadly grace.",
      "summary": "Curved Sword (Slash) · Req 7/19/0/0 · Scaling E/B/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 19,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "B",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 88,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 25,
        "fire": 25,
        "lightning": 25,
        "dark": 25,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/painting-guardians-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-parrying-dagger",
      "name": "Parrying Dagger",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Unbreakable Patches",
      "loreQuote": "Dagger with a greatly curved guard. A dagger made especially for parrying which is usually equipped in one's left hand in place of a shield. Skill: Parry Deflect an attack when timed properly and follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Dagger (Slash/Thrust) · Req 5/14/0/0 · Scaling E/C/-/-",
      "weight": 1,
      "requirements": {
        "str": 5,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/parrying-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-partizan",
      "name": "Partizan",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Spear with blade attached to broad point. Long reach, and can be used with shield up. Attacks faster with shield down. This weapon can utilize its blade for slicing attacks, and is generally adaptable to many situations, but in cramped quarters, its slices ricochet off walls. Skill: Spin Sweep Sweep foes in a large spinning motion, and utilize momentum to transition into an overhanded strong attack smash.",
      "summary": "Spear (Standard/Thrust) · Req 14/12/0/0 · Scaling D/D/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 14,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 108,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/partizan.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pickaxe",
      "name": "Pickaxe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Tool used by a miner for digging up earth. Not intended for use in battle. Yet the strong downward swing of this tool once shattered large boulders, and easily punctures weaker armor. Skill: Galvanize Temporarily boost stamina recovery speed by sheer force of will, which an old miner needed to get through the day.",
      "summary": "Great Hammer (Thrust) · Req 18/9/0/0 · Scaling C/-/-/-",
      "weight": 8,
      "requirements": {
        "str": 18,
        "dex": 9,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 140,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/pickaxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pierce-shield",
      "name": "Pierce Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Siegward of Catarina",
      "loreQuote": "An unusual style of round shield peculiar to the knights of Catarina. The center of the shield features a large, sharpened spike, which is used to skewer opponents. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Medium Shield (Thrust) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 87,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 93,
        "magic": 62,
        "fire": 50,
        "lightning": 31,
        "dark": 48,
        "stability": 53,
        "poise": 0
      },
      "tags": [
        "shield",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/pierce-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pike",
      "name": "Pike",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pike",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Long spear with a very long hilt. Designed for long-range thrusting. Has the longest range of the non-projectile weapons, but its very length makes it unwanted in certain situations. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend distance.",
      "summary": "Pike (Thrust) · Req 18/14/0/0 · Scaling D/C/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 18,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 105,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/pike.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-plank-shield",
      "name": "Plank Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Deprived",
      "loreQuote": "Makeshift shield cobbled together from wooden planks. Provides minimal protection, and at the cost of moderate humiliation. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 8/0/0/0 · Scaling E/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 53,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 41,
        "magic": 24,
        "fire": 27,
        "lightning": 23,
        "dark": 25,
        "stability": 34,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/plank-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pontiff-knight-curved-sword",
      "name": "Pontiff Knight Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Curved sword wielded by the Pontiff’s knights, frigid spirits that linger in Irithyll. The large blade appears to be eaten away by insects, making it lightweight but also brittle. Skill: Frost Blade Execute large spinning motion to imbue blade with frost, and follow through with a strong attack that slashes with a giant blade made of frost.",
      "summary": "Curved Sword (Slash) · Req 12/18/10/0 · Scaling D/D/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 12,
        "dex": 18,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 123,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/pontiff-knight-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pontiff-knight-great-scythe",
      "name": "Pontiff Knight Great Scythe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Reaper",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Pontiff Knight",
      "loreQuote": "Great scythe wielded by the Pontiff's knights, frigid spirits that linger in Irithyll. The large blade appears to be eaten away by insects, making it lightweight but also brittle. Skill: Frost Create a bone-chilling frost with each swing of the greatscythe that causes a temporary frost effect.",
      "summary": "Reaper (Slash) · Req 14/19/0/12 · Scaling E/A/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 14,
        "dex": 19,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "E",
        "dex": "A",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 100,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/pontiff-knight-great-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pontiff-knight-shield",
      "name": "Pontiff Knight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Shield of the Pontiff's knights, frigid spirits that linger in Irithyll. This blue-gray shield, shrouded in a thinly cold air, is light and brittle. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 8/12/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 8,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 63,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 73,
        "magic": 79,
        "fire": 69,
        "lightning": 69,
        "dark": 72,
        "stability": 42,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/pontiff-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-porcine-shield",
      "name": "Porcine Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Bone Shard",
      "loreQuote": "Shield base on a pig's head, depicted with unsettling authenticity. Shields such as these were made to shame weak-willed knights, and those who carried these shields were subject to merciless ridicule. No one will defend a craven who abases himself. Skill: Shield Bash Without lowering your guard, give the enemy a good shove with the shameful pig's snout. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 85,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 74,
        "magic": 43,
        "fire": 38,
        "lightning": 27,
        "dark": 36,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/porcine-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-preachers-right-arm",
      "name": "Preacher's Right Arm",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike/Thrust",
      "dlc": "The Ringed City",
      "area": "Ringed City",
      "loreQuote": "The dessicated right hand of a white-faced locust that rose from the abyssal swamp, that happens to perform as a catalyst for sorcery. The white-faced locusts were meant to beckon men to the dark with sermons, but most of them are unable to think past their own stomachs, the unruly mob! Skill: Feasting Branch Use souls to weave a sharp branch to fillet prey. Can be used repeatedly.",
      "summary": "Staff (Strike/Thrust) · Req 12/0/14/0 · Scaling E/-/A/-",
      "weight": 2,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 14,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 109,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 20,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "thrust",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/preachers-right-arm.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-priests-chime",
      "name": "Priest's Chime",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Greirat",
      "loreQuote": "Sacred chime for casting miracles of the Gods, of the type given to Lothric priests. To cast a miracle, the caster learns a tale of the Gods, and says a prayer to be blessed by its revelations. The faith of the supplicant affects the strength of the miracle. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/0/10 · Scaling E/-/-/B",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 0,
        "fth": 10
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 52,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/priests-chime.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-profaned-greatsword",
      "name": "Profaned Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of Pontiff Sulyvahn",
      "loreQuote": "A ceremonial sword, held in Pontiff Sulyvahn's right hand, representing the Profaned Flame. Long ago, when Sulyvahn was yet a young sorcerer, he discovered the Profaned Capital and an unfading flame below a distant tundra of Irithyll, and a burning ambition took root within him. Skill: Profaned Flame Temporarily summon the Profaned Flame. Lunge forward and use strong attack to enshroud blade in flame.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 22/10/0/0 · Scaling C/D/-/-",
      "weight": 13.5,
      "requirements": {
        "str": 22,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 161,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/profaned-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pyromancers-parting-flame",
      "name": "Pyromancer's Parting Flame",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pyromancy Flame",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "The pyromancy flame of Livid Pyromancer Dunnel that attracts the echoes of the death. When Dunnel lost his hideous spouse, he gave his own pyromancy flame as an offering, which transformed into a parting flame. Not long after, Dunnel became a mad spirit, cursed to wander the lands. Skill: Parting Flame Release store of death echoes to gain a modest dose of Estus.",
      "summary": "Pyromancy Flame (Strike) · Req 15/0/13/13 · Scaling -/-/D/D",
      "weight": 0,
      "requirements": {
        "str": 15,
        "dex": 0,
        "int": 13,
        "fth": 13
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 110,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "fire",
        "pyro-catalyst"
      ],
      "image": "./assets/ds3/weapons/pyromancers-parting-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-pyromancy-flame",
      "name": "Pyromancy Flame",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pyromancy Flame",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Pyromancer",
      "loreQuote": "Flame catalyst used by pyromancers. Equip a pyromancy flame to utilize pyromancy. Pyromancies must be attuned at a bonfire to use. Skill: Combustion Creates a powerful flame in the wielder's hand. One of the most basic pyromancies, and for this very reason, the flame create is fierce. Works while equipped in either hand.",
      "summary": "Pyromancy Flame (Strike) · Req 0/0/0/0 · Scaling -/-/C/C",
      "weight": 0,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "C",
        "fth": "C"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "fire",
        "pyro-catalyst"
      ],
      "image": "./assets/ds3/weapons/pyromancy-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-quakestone-hammer",
      "name": "Quakestone Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Ashes of Ariandel",
      "area": "Snowy Mountain Pass",
      "loreQuote": "A Stonehammer wielded by the Millwood Knights, with a head of naturally-formed stone. The Knights of Millwood would fight hand-in-hand with the earth itself, and this weapon, among the oldest in Millwood, is symbolic of that relationship. Skill: Quake Burrow hammer head into the ground with a great slam, and use strong attack to upheave earth, creating a shockwave that rumbles like a mighty warcry.",
      "summary": "Great Hammer (Strike) · Req 40/0/0/0 · Scaling C/-/-/-",
      "weight": 15,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 170,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/quakestone-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-rapier",
      "name": "Rapier",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "A lightweight thrusting sword used in noble duels employing refined techniques. The primary attack of a thrusting sword is a series of stabs that render foes vulnerable for a devastating final thrust. Can also attack with shield up. Skill: Stance From stance, use normal attack to back step and execute a surprise attack, or strong attack for consecutive thrusting.",
      "summary": "Thrusting Sword (Thrust) · Req 7/12/0/0 · Scaling E/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 7,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-red-and-white-shield",
      "name": "Red and White Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Standard round wooden shield. It features a striking red and white design. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 52,
        "magic": 58,
        "fire": 46,
        "lightning": 36,
        "dark": 32,
        "stability": 39,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/red-and-white-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-red-hilted-halberd",
      "name": "Red Hilted Halberd",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Long-hilted weapon mixing spear and axe. The red-hilted halberd is associated with clerics. Can be thrust like a spear or swept sideways like an axe, making it a versatile weapon effective against multiple foes. Skill: Perseverance Assume an unfaltering stance of prayer to temporarily boost poise. Damage reduced while activated.",
      "summary": "Halberd (Standard/Thrust) · Req 14/14/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 14,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 130,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/red-hilted-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-reinforced-club",
      "name": "Reinforced Club",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "A club made more deadly by the attachment of numerous nails to its heads. The nails allow this strike weapon to be lacerating, but the damage caused by their insertion has reduced its durability, making the weapon fragile. Skill: Warcry Let out a spirited war cry that temporarily boosts attack, and enables a special consecutive strong attack",
      "summary": "Hammer (Strike) · Req 12/0/0/0 · Scaling C/-/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 30,
        "lightning": 30,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/reinforced-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-repeating-crossbow",
      "name": "Repeating Crossbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "-",
      "dlc": "The Ringed City",
      "area": "Soul of Slave Knight Gael",
      "loreQuote": "This crossbow, customized for repeat-firing to face mobs alone, was wielded by Slave Knight Gael. Used in the battles of an endless journey, this crossbow is covered with twists and dinks, rusted with blood, and made extremely brittle from overuse. Skill: Repeat Fire Assume stance to activate repeat firing mechanism, and repeat fire with normal and strong attacks.",
      "summary": "Crossbow (-) · Req 16/20/0/0 · Scaling -/-/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 16,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 83,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/repeating-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ricards-rapier",
      "name": "Ricard's Rapier",
      "game": "ds3",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Rapier Champion",
      "loreQuote": "A strikingly decorative rapier of an Undead prince spoken of in ancient stories. Although many of the tales surrounding the prince are questionable, this thrusting weapon suggests that the stories of his graceful technique were in fact true. Skill: Ricard's Lunge and Press Assume a quick stance, lunge forward, and execute a stunning chain attack. Sustain offensive with strong attack.",
      "summary": "Thrusting Sword (Thrust) · Req 8/20/0/0 · Scaling D/C/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 97,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/ricards-rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ringed-knight-paired-greatswords",
      "name": "Ringed Knight Paired Greatswords",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword (Paired)",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "Paired black greatswords wielded by the Ringed Knights. The arms of early men were forged in the Abyss, and betray a smidgen of life. For this the gods cast a seal of fire upon such weapons, and those who possessed them. Skill: Ember Cross the twin timeworn greatswords to reignite a short-lived flame. A lightning-quick upward heave slices the very air, and transitions into normal or strong attacks.",
      "summary": "Ultra Greatsword (Paired) (Standard/Thrust) · Req 40/15/0/0 · Scaling C/E/E/E",
      "weight": 22.5,
      "requirements": {
        "str": 40,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 185,
        "magic": 0,
        "fire": 11,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/ringed-knight-paired-greatswords.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ringed-knight-spear",
      "name": "Ringed Knight Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Pike",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "The Ringed City",
      "area": "the Ringed City",
      "loreQuote": "Black spear wielded by the Ringed Knights. The arms of early men were forged in the Abyss, and betray a smidgen of life. For this reason the gods cast a seal of fire upon these spears, and those who possessed them. Skill: Ember Thrust the timeworn spear and watch it restore its ancient brilliance and reignite a short-lived flame, whose dull aftermath will carry on.",
      "summary": "Pike (Thrust) · Req 15/17/0/0 · Scaling D/D/E/E",
      "weight": 9,
      "requirements": {
        "str": 15,
        "dex": 17,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 126,
        "magic": 0,
        "fire": 12,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 20,
        "lightning": 20,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fire"
      ],
      "image": "./assets/ds3/weapons/ringed-knight-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-ringed-knight-straight-sword",
      "name": "Ringed Knight Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "Straight sword wielded by the Ringed Knights. The arms of early men were forged in the Abyss, and betray a smidgen of life. For this reason the gods cast a seal of fire upon these swords, and those who possessed them. Skill: Ember Stand ready with the timeworn blade as it restores its ancient brilliance and reignites a short-lived flame. From this stance, transition to normal or strong attack.",
      "summary": "Straight Sword (Standard/Thrust) · Req 17/15/0/0 · Scaling C/D/E/E",
      "weight": 4.5,
      "requirements": {
        "str": 17,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "E",
        "fth": "E"
      },
      "damage": {
        "physical": 120,
        "magic": 0,
        "fire": 11,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "fire"
      ],
      "image": "./assets/ds3/weapons/ringed-knight-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-rose-of-ariandel",
      "name": "Rose of Ariandel",
      "game": "ds3",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Ashes of Ariandel",
      "area": "Soul of Sister Friede",
      "loreQuote": "A flail used by the bulbous Father of the Painted World to shred his own skin, producing blood to appease the flame. Both a weapon and a miracle catalyst. Ariandel, being the restorer of the Painted World, knew that it was painted with blood, and only blood could protect the secret. Skill: Awakening Violently flail oneself to trigger an awakening that temporarily boosts the strength of miracles, just as the good Father used the rose himself.",
      "summary": "Whip (Standard) · Req 10/12/0/17 · Scaling C/E/-/B",
      "weight": 3.5,
      "requirements": {
        "str": 10,
        "dex": 12,
        "int": 0,
        "fth": 17
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 79,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 34,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "weapon",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/rose-of-ariandel.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-rotten-ghru-curved-sword",
      "name": "Rotten Ghru Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "A crude, half-rotten curved sword. Choice weapon of the blunt-horned Ghrus, descendants of the acolytes of Farron Keep. The rancid blade is drenched in rotten waste, making it acutely poisonous.",
      "summary": "Curved Sword (Slash) · Req 10/13/0/0 · Scaling E/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 10,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 103,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "poison"
      ],
      "image": "./assets/ds3/weapons/rotten-ghru-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-rotten-ghru-dagger",
      "name": "Rotten Ghru Dagger",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Ghru",
      "loreQuote": "A crude, half-rotten dagger. Choice weapon of the blunt-horned Ghrus, descendants of the acolytes of Farron Keep. The rancid blade is drenched in rotten waste, making it acutely poisonous.",
      "summary": "Dagger (Slash/Thrust) · Req 10/8/0/0 · Scaling E/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 10,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 64,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "poison"
      ],
      "image": "./assets/ds3/weapons/rotten-ghru-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-rotten-ghru-spear",
      "name": "Rotten Ghru Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "A crude, half-rotten curved spear. Choice weapon of the blunt-horned Ghrus, descendants of the acolytes of Farron Keep. The rancid tip is drenched in rotten waste, making it acutely poisonous.",
      "summary": "Spear (Thrust) · Req 10/12/0/0 · Scaling D/D/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 10,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "poison"
      ],
      "image": "./assets/ds3/weapons/rotten-ghru-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-round-shield",
      "name": "Round Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Warrior",
      "loreQuote": "Standard round wooden shield. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 79,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 86,
        "magic": 68,
        "fire": 50,
        "lightning": 45,
        "dark": 41,
        "stability": 51,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sacred-bloom-shield",
      "name": "Sacred Bloom Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "A treasured antique of the Way of White, known to some as the Sorcerer's Bane. The large blossom design that graces the shield is said to be a sacred flame, and the shield is blessed with high magic protection. Skill: Spell Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand. Also deflects spells.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 82,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 54,
        "magic": 81,
        "fire": 49,
        "lightning": 44,
        "dark": 47,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/sacred-bloom-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sacred-chime-of-filianore",
      "name": "Sacred Chime of Filianore",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "Ringed City",
      "loreQuote": "A sacred chime blessed by Princess Filianore, matriarch of the church. Filianore's favor knows no boundaries, and this sacred chime expand the range of vicinity-affecting miracles that heal, cure, or provide other enhancements. Skill: Pray for Favor Works with chime equipped in left or right hand. Heal HP very slowly for a duration of time. Affect caster and those in vicinity.",
      "summary": "Sacred Chime (Strike) · Req 4/0/0/18 · Scaling E/-/-/C",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 74,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/sacred-chime-of-filianore.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sages-crystal-staff",
      "name": "Sage's Crystal Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Daughter of Crystal Kriemhild",
      "loreQuote": "Crystal catalyst presented as a gift by the Crystal Sages to their favorite pupil, Kriemhild. Crystal spheres devour the will of the user, and this staff increases the potency of sorceries at the cost of increased FP consumption for Skills. Skill: Steady Chant Boosts the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 7/0/24/0 · Scaling E/-/B/-",
      "weight": 2.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 24,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 84,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/sages-crystal-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-saint-bident",
      "name": "Saint Bident",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "A silver bident decorated by a holy symbol, formerly wielded by Saint Klimt. He discarded this weapon, that draws upon one's faith, on the day that he put his own faith behind him. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Spear (Thrust) · Req 12/12/0/16 · Scaling D/E/-/C",
      "weight": 8.5,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 98,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/saint-bident.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-saint-tree-bellvine",
      "name": "Saint-tree Bellvine",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "Cathedral of the Deep",
      "loreQuote": "Sacred chime for casting miracles of the Gods. A bellvine cut from a small saint-tree that has been meticulously tended to. Saint-tree bellvines are customary in the far north, and allow for faster casting than ordinary sacred chimes. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/0/18 · Scaling E/-/-/C",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 52,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/saint-tree-bellvine.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-saints-talisman",
      "name": "Saint's Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Medium for casting miracles of the Gods. Ivory talismans are given only to women clerics, and faith greatly affects their effectiveness. There is a certain frailty to this talisman, which undermines the steadfastness granted by its Skill. Skill: Unfaltering Prayer Temporarily increases poise while casting miracles, preventing enemy attacks from interrupting prayer. Works while equipped in either hand.",
      "summary": "Talisman (Strike) · Req 4/0/0/16 · Scaling D/-/-/A",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 53,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/saints-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-scholars-candlestick",
      "name": "Scholar's Candlestick",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "A candlestick covered in ivory scales once used by the Scholars of the Great Archives. This served as their guiding light, as well as a tool of self-restrain. Even today, wielders of this weapon benefit from the resulting sorcery-strengthening properties. Weapon Skill: Guiding Light The candle provides a temporary source of light which reveals additional guidance.",
      "summary": "Dagger (Slash/Thrust) · Req 7/0/0/16 · Scaling E/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 68,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/scholars-candlestick.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-scimitar",
      "name": "Scimitar",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Small curved sword that excels in swift movements and consecutive attacks. The scimitar's flesh-rending slash attacks are greatly compromised against armor and tough scale-covered hides. Skill: Spin Slash Slice into foes with a large spinning motion, and follow with strong attack for a spinning vertical-slash.",
      "summary": "Curved Sword (Slash) · Req 7/13/0/0 · Scaling E/B/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 7,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "B",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 90,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/scimitar.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sellsword-twinblades",
      "name": "Sellsword Twinblades",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword (Paired)",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Mercenary",
      "loreQuote": "Paired scimitars used by certain sellswords. The scimitars' sharp blades make for effective slashing attacks, but fare poorly against metal armor and tough scale-covered hides. With a scimitar in each hand, the wielder can vary their onslaught with unique left-handed attacks when in the proper stance. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into a strong attack.",
      "summary": "Curved Sword (Paired) (Slash) · Req 10/16/0/0 · Scaling E/C/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 10,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 99,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/sellsword-twinblades.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-shield-of-want",
      "name": "Shield of Want",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Shield of an ancient king who was cursed by an all-consuming thirst. In the end, he was no king. The residue of the king's lust still smolders within this shield, increasing the number of souls absorbed when enemies are defeated. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 18/0/0/0 · Scaling D/-/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 18,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 61,
        "fire": 63,
        "lightning": 43,
        "dark": 61,
        "stability": 58,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/shield-of-want.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-short-bow",
      "name": "Short Bow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Thief class",
      "loreQuote": "Standard small bow. Its size allows for quick shots. Arrows must be equipped in order to use bows. Up to two kinds of arrow can be equipped at a time, and these can be switched between as necessary. Skill: Rapid Fire Swiftly nocks arrows with finesse after drawing the bow, allowing for consecutive shots.",
      "summary": "Bow (None) · Req 7/12/0/0 · Scaling E/D/-/-",
      "weight": 2,
      "requirements": {
        "str": 7,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 77,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/short-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-shortsword",
      "name": "Shortsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Small straight sword excelling in thrusting attacks. The shortsword is a light and easily wielded straight sword, due to its minimal attribute requirements. Skill: Stance While in stance, use normal attack to break a foe's guard from below, and strong attack to slash upwards with a forward lunge.",
      "summary": "Straight Sword (Standard/Thrust) · Req 8/10/0/0 · Scaling D/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 99,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/shortsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-shotel",
      "name": "Shotel",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Unbreakable Patches",
      "loreQuote": "Broadly curved sword known as the favored weapon of the tragic Embraced Knight. Shaped to sneak around the defenses of shields, this sword requires ample dexterity to wield effectively. Skill: Spin Slash Slice into foes with a large spinning motion, and follow with strong attack for a spinning vertical-slash.",
      "summary": "Curved Sword (Slash) · Req 9/14/0/0 · Scaling E/C/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 9,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/shotel.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-silver-eagle-kite-shield",
      "name": "Silver Eagle Kite Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "loreQuote": "Orthodox metal shield engraved with a crest depicting a silver eagle. Medium shields are the most average of shields, providing a practical balance of damage absorption, stability and weight. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 11/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 11,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 88,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 44,
        "fire": 45,
        "lightning": 33,
        "dark": 43,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/silver-eagle-kite-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-silver-knight-shield",
      "name": "Silver Knight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Silver Knights",
      "loreQuote": "Heavy shield carried by the Silver Knights who served the old royal family. A flowing canal is chiseled deeply into its face. The Silver Knights stayed behind to protect the humble manor and ruined cathedral. Though their goddess has long since left, her blessing upon her knights' shields remains. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 16,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 98,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 60,
        "fire": 54,
        "lightning": 48,
        "dark": 52,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/silver-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-small-leather-shield",
      "name": "Small Leather Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "A small, leather-covered round shield. It features a large central protrusion designed for parrying attacks. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 7/0/0/0 · Scaling E/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 42,
        "magic": 42,
        "fire": 50,
        "lightning": 38,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/small-leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-smoughs-great-hammer",
      "name": "Smough's Great Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Twisted great Hammer associated with Smough, the last knight to remain at his post, guarding the ruined cathedral. Restore HP while attacking, a carryover from Smough's past as an executioner. Skill: Perseverance Anchor weapon in earth to temporarily boost poise. Damage reduced while activated.",
      "summary": "Great Hammer (Strike) · Req 45/0/0/0 · Scaling C/-/-/-",
      "weight": 24,
      "requirements": {
        "str": 45,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 205,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 70,
        "magic": 50,
        "fire": 45,
        "lightning": 45,
        "dark": 50,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/smoughs-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sniper-crossbow",
      "name": "Sniper Crossbow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Long-range heavy crossbow used by Carim snipers. Its lengthy base makes aiming difficult, and accurate usage requires a trained, dexterous hand. Skill: Tackle Lunge into a shoulder tackle, pushing back enemies to create distance.",
      "summary": "Crossbow (None) · Req 18/16/0/0 · Scaling -/-/-/-",
      "weight": 7.5,
      "requirements": {
        "str": 18,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/sniper-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-soldering-iron",
      "name": "Soldering Iron",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Jailer",
      "loreQuote": "Branding iron used by the jailers prowling Irithyll Dungeon. Press its searing tip against foes to inflict fire damage, and temporarily block Estus healing. Skill: Charge Hold iron at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Spear (Standard) · Req 10/12/0/0 · Scaling D/D/-/-",
      "weight": 5,
      "requirements": {
        "str": 10,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 39,
        "magic": 0,
        "fire": 96,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fire"
      ],
      "image": "./assets/ds3/weapons/soldering-iron.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sorcerers-staff",
      "name": "Sorcerer's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Sorcerer",
      "loreQuote": "Staff used to cast sorceries. A common catalyst given to sorcerers of the Vinheim Dragon School. Equip a catalyst to use sorceries. Sorceries must be attuned at a bonfire before use. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 6/0/10/0 · Scaling E/-/B/-",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 0,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 20,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/sorcerers-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spear",
      "name": "Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Herald",
      "loreQuote": "Common short spear that allows attacking with shield up. Spear attacks are centered on thrusting, but can inflict high damage when timed with the end of an enemy's swing. Skill: Shield Splitter Take a large step forward and make a single focused thrust to puncture enemy shields and inflict damage.",
      "summary": "Spear (Thrust) · Req 11/10/0/0 · Scaling D/C/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 11,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spider-shield",
      "name": "Spider Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Brigand",
      "loreQuote": "A shield bearing a large etching of a spider. Shields of this style are commonly used by savage mountain bandits, and offer high resistance to poison. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 88,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 80,
        "magic": 52,
        "fire": 47,
        "lightning": 29,
        "dark": 46,
        "stability": 56,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/spider-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spiked-mace",
      "name": "Spiked Mace",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Evangelist",
      "loreQuote": "Choice weapon of the evangelists of the Cathedral of the Deep, mentors of the dwellers of the Undead Settlement. Its long, sharp spikes cause great pain and bleeding. Skill: Spin Bash Bash foes with a large spinning motion, utilizing momentum to transition into a overhand strong attack smash.",
      "summary": "Great Hammer (Strike) · Req 21/13/0/0 · Scaling C/-/-/-",
      "weight": 16,
      "requirements": {
        "str": 21,
        "dex": 13,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 149,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 43,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/spiked-mace.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spiked-shield",
      "name": "Spiked Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Longfinger Kirk",
      "loreQuote": "Shield of Longfinger Kirk, the notorious Knight of Thorns. The surface bristles with thorns. Its vicious design makes it an effective weapon, and its thorns can inflict heavy bleeding on those unfortunate enough to be struck. Skill: Shield Strike Use shield to attack enemies. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 12/12/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 86,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 91,
        "magic": 49,
        "fire": 51,
        "lightning": 32,
        "dark": 56,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/spiked-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spirit-tree-crest-shield",
      "name": "Spirit Tree Crest Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "A knight's shield engraved with a crest depicting a spirit tree. One of the enchanted blue shields. The Spirit Tree Crest Shield greatly reduces lightning damage. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 14/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 67,
        "fire": 56,
        "lightning": 83,
        "dark": 53,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/spirit-tree-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-splitleaf-greatsword",
      "name": "Splitleaf Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "The Ringed City",
      "area": "Stone-humped Hag",
      "loreQuote": "A long-handled greatsword that made its way from a distant land. Crafted entirely with bronze, making it exceedingly heavy. Splitleaf refers to the shape of the great blade, and its resemblance to the veins of a leaf. Skill: Wind Wheel Spin weapon vigorously above head and sweep foes, and transition with normal or strong attack for continued spin attacks, which whip up wind and gain momentum, strengthening subsequent attacks.",
      "summary": "Halberd (Standard) · Req 26/16/0/0 · Scaling C/E/-/-",
      "weight": 13.5,
      "requirements": {
        "str": 26,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 132,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/splitleaf-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-spotted-whip",
      "name": "Spotted Whip",
      "game": "ds3",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Whip mottled with venomous-looking spots. Favored by some female pyromancers of the Great Swamp. As its noxious appearance would suggest, damage from this whip poisons its victims, slowly but surely guiding them to their deaths. Skill: Impact Strike from the left to evade shields and deal a stinging blow that temporarily slows stamina recovery. The shackles of bondage lie deep in the hearts of all humankind.",
      "summary": "Whip (Slash) · Req 9/20/0/0 · Scaling -/D/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 9,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 102,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 36,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "poison"
      ],
      "image": "./assets/ds3/weapons/spotted-whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-stone-greatshield",
      "name": "Stone Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Elder Ghru",
      "loreQuote": "A mossy stone disc. Though terribly heavy, it can serve as a shield. The disc is a relic of ancient magic, and one can practically feel the power flowing through it. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Standard) · Req 38/0/0/0 · Scaling D/-/-/-",
      "weight": 18,
      "requirements": {
        "str": 38,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 115,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 75,
        "fire": 71,
        "lightning": 71,
        "dark": 75,
        "stability": 67,
        "poise": 0
      },
      "tags": [
        "shield",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/stone-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-stone-parma",
      "name": "Stone Parma",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "A round, stone shield, once carried by an old knight who turned to stone himself. It has powerful defensive properties for its size, but is extremely heavy. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 17/0/0/0 · Scaling D/-/-/-",
      "weight": 7,
      "requirements": {
        "str": 17,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 94,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 58,
        "fire": 52,
        "lightning": 53,
        "dark": 57,
        "stability": 57,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/stone-parma.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-storm-curved-sword",
      "name": "Storm Curved Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Soul of the Nameless King",
      "loreQuote": "Curved sword imbued with the strength of the Stormdrake. The Nameless King, ally of the ancient dragons, fought beside the Stormdrake in countless battles. When the great beast fell, the king claimed his soul, as was the custom in the age of the gods. Skill: Tornado Imbue blade with the wrath of storm in a spinning motion, and follow with a strong attack to bear that wrath upon foes.",
      "summary": "Curved Sword (Slash) · Req 14/20/0/0 · Scaling D/C/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds3/weapons/storm-curved-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-storm-ruler",
      "name": "Storm Ruler",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Yhorm the Giant",
      "loreQuote": "Greatsword with a broken blade, also known as the Giantslayer for the residual strength of storm that brings giants to their knees. Yhorm the Giant once held two of these, but gave one to the humans who doubted him, and left the other to a dear friend before facing his fate as a Lord of Cinder. Skill: Storm King Assume stance to imbue sword with storm. Most effective when facing giants.",
      "summary": "Greatsword (Standard) · Req 0/0/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 154,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/storm-ruler.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-storytellers-staff",
      "name": "Storyteller's Staff",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Corvian Storyteller",
      "loreQuote": "Staff of a heretic storyteller who shares tales of the Painted World to forlorn souls. The storytellers, too, are wretched beings with no place to go. Their bodies, souls, and even their staves are all tainted through and through. Skill: Poison Spores Expel noxious spores from the formless, parasitical things that inhabit the staff.",
      "summary": "Staff (Strike) · Req 6/0/12/0 · Scaling E/-/B/-",
      "weight": 2.5,
      "requirements": {
        "str": 6,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 60,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 25,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/storytellers-staff.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sunless-talisman",
      "name": "Sunless Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Sirris of the Sunless Realms",
      "loreQuote": "Talisman given to the knights of the Sunless Realms, who serve the nameless moon. Scales with intelligence, which is rare for a miracle catalyst, but makes it compatible with Dark. In the Sunless Realms, this fact is related first as an initial warning. Skill: Unfaltering Prayer Temporarily increases poise while casting miracles, preventing enemy attacks from interrupting prayer. Works while equipped in either hand.",
      "summary": "Talisman (Standard) · Req 4/0/0/24 · Scaling E/-/C/B",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 24
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "C",
        "fth": "B"
      },
      "damage": {
        "physical": 74,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/sunless-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sunlight-shield",
      "name": "Sunlight Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Mendicant's Staff",
      "loreQuote": "A large, circular shield made of metal and decorated with a holy symbol depicting the sun. This shield was used by the old Knight of Sunlight, and the illustration is his own. Regardless, it has no particular divine powers. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 82,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 54,
        "fire": 49,
        "lightning": 44,
        "dark": 47,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/sunlight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sunlight-straight-sword",
      "name": "Sunlight Straight Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Straight sword imbued with the strength of lightning. This featureless long sword contains the very power of the sun. Perhaps is a relic of one-sided adoration. Skill: Oath of Sunlight Raise the sword aloft when praising the sun to boost attack and damage absorption for self and allies in vicinity. The warriors of sunlight are co-operators from an ancient age.",
      "summary": "Straight Sword (Standard/Thrust) · Req 12/12/0/16 · Scaling D/D/-/C",
      "weight": 3,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 112,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/sunlight-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sunlight-talisman",
      "name": "Sunlight Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "Farron Keep",
      "loreQuote": "The Knight of Sunlight's personal talisman for casting miracles of the Gods. The talisman bears the Knight's own holy illustration, an emblem of his unwavering faith. Use of the talisman's Skill fills the user with similar steadfastness. Skill: Unfaltering Prayer Temporarily increases poise while casting miracles, preventing enemy attacks from interrupting prayer . Works while equipped in either hand.",
      "summary": "Talisman (Strike) · Req 4/0/0/14 · Scaling D/-/-/B",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 53,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/sunlight-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-sunset-shield",
      "name": "Sunset Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "The Ringed City",
      "area": "Cemetery of Ash",
      "loreQuote": "Shield of the Holy Knights of the Sunless Realms. Engraved with a brilliant flame crest that burns brightly within the order's customary sunset colors. This design symbolizes those who both harbor and oppose the power of flame. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Medium Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 82,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 60,
        "fire": 55,
        "lightning": 55,
        "dark": 26,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/sunset-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-tailbone-short-sword",
      "name": "Tailbone Short Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Wretch",
      "loreQuote": "Twisted dagger cherished by the wretched prisoners of Irithyll Dungeon. Crafted from a feeble tailbone, and seen as a sign of the dragons. Their screams are oft heard inside the dungeon, as they naively mutilate their unworthy flesh. Skill: Unleash Dragon Thrust the dagger to unleash the strength of dragons, similar to an ancient dragon weapon, only with its power tragically faded.",
      "summary": "Dagger (Slash/Thrust) · Req 8/14/0/0 · Scaling E/E/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 106,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 35,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/tailbone-short-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-tailbone-spear",
      "name": "Tailbone Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Wretch",
      "loreQuote": "Twisted spear favored by the wretched, failed prisoners of Irithyll Dungeon. Crafted from a feeble tailbone, and seen as a sign of the dragons. Their screams are oft heard inside the dungeon, as they naively mutilate their unworthy flesh. Skill: Unleash Dragon Thrust the spear to unleash the strength of dragons, similar to an ancient dragon weapon, only with its power tragically faded.",
      "summary": "Spear (Thrust) · Req 13/15/0/0 · Scaling E/D/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 13,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 118,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/tailbone-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-talisman",
      "name": "Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Herald",
      "loreQuote": "Talisman for casting miracle of the Gods. Once a very common item among the ranks of the old Way of White. Equip a talisman or a sacred chime to cast miracles. Miracles must be attuned at a bonfire before use. Skill: Unfaltering Prayer Temporarily increase poise while casting miracles, preventing enemy attacks from interrupting prayer. Works while equipped in either hand.",
      "summary": "Talisman (Strike) · Req 4/0/0/10 · Scaling E/-/-/B",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 10
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 52,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-target-shield",
      "name": "Target Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Assassin",
      "loreQuote": "A small, round metal shield. The four distinctive protrusions are designed to brush attacks aside, making it ideal for parrying. Skill: Parry Repel an attack at the right time to follow up with a critical hit. Works while equipped in either hand.",
      "summary": "Small Shield (Strike) · Req 8/11/0/0 · Scaling E/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 11,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 69,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 61,
        "magic": 36,
        "fire": 31,
        "lightning": 12,
        "dark": 29,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/target-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-thrall-axe",
      "name": "Thrall Axe",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Thrall",
      "loreQuote": "Small hand axe used by Lothric slaves. A cunning weapon for a cunning lot, this axe is quick and deadly. Skill: Quickstep Instantly step behind or around the side of foes. Especially effective when locked on to target.",
      "summary": "Axe (Standard) · Req 8/8/0/0 · Scaling D/D/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 8,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 104,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/thrall-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-torch",
      "name": "Torch",
      "game": "ds3",
      "category": "weapon",
      "subType": "Torch",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "A simple, makeshift torch made from an oily rag wrapped around the end of a stick. Torches such as these are the easiest way to illuminate one's surroundings, but their use comes at the cost of occupying a hand that would otherwise be free. Can be used as a rudimentary weapon to inflict fire damage. It possesses no Skill, being an ordinary, basic tool.",
      "summary": "Torch (Strike) · Req 5/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 5,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 35,
        "magic": 0,
        "fire": 80,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 20,
        "fire": 15,
        "lightning": 15,
        "dark": 20,
        "stability": 17,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fire"
      ],
      "image": "./assets/ds3/weapons/torch.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-twin-dragon-greatshield",
      "name": "Twin Dragon Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "The lightest of all greatshields, made from wood and decorated with a two-headed dragon. Greatshields are the largest type of shield, and offer both high stability and damage absorption, making it easy to deflect enemy attacks. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 7,
      "requirements": {
        "str": 16,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 106,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 84,
        "magic": 59,
        "fire": 63,
        "lightning": 66,
        "dark": 59,
        "stability": 63,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/twin-dragon-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-twin-princes-greatsword",
      "name": "Twin Princes' Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Lorian's Greatsword",
      "loreQuote": "Sword forged from the reunion of the inseparable swords born from the souls of Lothric and Lorian, the twin princes. Their union is rooted in a curse, and perpetuated by grief. Skill: Sacred Light and Flame While in stance, use normal attack to cast Sacred Lothric Light, and strong attack to cast Flame of Lorian.",
      "summary": "Greatsword (Standard) · Req 22/14/0/0 · Scaling D/D/D/D",
      "weight": 9.5,
      "requirements": {
        "str": 22,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 126,
        "magic": 0,
        "fire": 83,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 35,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "fire"
      ],
      "image": "./assets/ds3/weapons/twin-princes-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-uchigatana",
      "name": "Uchigatana",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Sword Master",
      "loreQuote": "A unique katana characterized by the fine craftsmanship of an eastern land where it was forged. The finely-sharpened blade cuts flesh like butter and causes bleeding, but breaks easily as a result. Skill: Hold Assume a holding stance to rapidly execute a lunging slash with normal attack, or a deflecting parry with strong attack.",
      "summary": "Katana (Slash/Thrust) · Req 11/16/0/0 · Scaling E/C/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 11,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 115,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/uchigatana.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-valorheart",
      "name": "Valorheart",
      "game": "ds3",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Standard/Strike/Thrust",
      "dlc": "Ashes of Ariandel",
      "area": "Champion's Gravetender and Gravetender Greatwolf",
      "loreQuote": "Weapon once wielded by the Champion of the Undead Match. A special paired set consisting of a broad sword and a lion shield. The champion fought on, without rest, until he lost his mind. In the end, only his page and a lone wolf stayed at his side. Skill: Lion Stance While in stance, use normal attack to thrust forward with shield up, and strong attack to execute a shield bash with a lion's roar.",
      "summary": "Straight Sword (Standard/Strike/Thrust) · Req 12/12/0/0 · Scaling D/D/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 120,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 40,
        "fire": 35,
        "lightning": 30,
        "dark": 35,
        "stability": 50,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds3/weapons/valorheart.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-vordts-great-hammer",
      "name": "Vordt's Great Hammer",
      "game": "ds3",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Soul of Boreal Valley Vordt",
      "loreQuote": "Great Hammer wielded by Vordt, the outrider knight of the Boreal Valley. Weapon is imbued with frost, and causes frostbite. Frost accumulated in the body causes frostbite, which saps one's health, lowers absorption, and slows stamina recovery. Skill: Perseverance Anchor weapon in earth to temporarily boost poise. Damage reduced while activated.",
      "summary": "Great Hammer (Strike) · Req 30/0/0/0 · Scaling C/-/-/-",
      "weight": 17,
      "requirements": {
        "str": 30,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 176,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 110
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 35,
        "lightning": 35,
        "dark": 45,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy",
        "frost"
      ],
      "image": "./assets/ds3/weapons/vordts-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-warden-twinblades",
      "name": "Warden Twinblades",
      "game": "ds3",
      "category": "weapon",
      "subType": "Curved Sword (Paired)",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Grave Wardens",
      "loreQuote": "Paired weapon wielded by the grave wardens of the Cathedral of the Deep. The grave wardens of the cathedral, who put down reincarnating copses, wield weapons that cause profuse bleeding, for the loss of blood and bodily fluids is said to slow reanimation. Skill: Spin Slash Slice into foes with a large spinning motion, and continue spinning to transition into strong attack.",
      "summary": "Curved Sword (Paired) (Slash) · Req 10/18/0/0 · Scaling D/D/-/-",
      "weight": 6.5,
      "requirements": {
        "str": 10,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 93,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 35,
        "fire": 25,
        "lightning": 25,
        "dark": 35,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/warden-twinblades.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-wargod-wooden-shield",
      "name": "Wargod Wooden Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Wooden shield reinforced with metal. The largest of the wooden medium shields. The bizarre pattern featured on the shield is the mark of a mad god, revered as a god of war in remote regions. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Medium Shield (Strike) · Req 12/0/0/0 · Scaling D/-/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 88,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 84,
        "magic": 47,
        "fire": 69,
        "lightning": 64,
        "dark": 67,
        "stability": 57,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/wargod-wooden-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-warpick",
      "name": "Warpick",
      "game": "ds3",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Greirat",
      "loreQuote": "A war hammer with a hard pronged head. Was originally a pickaxe, but was refitted for battle. This simple but deadly weapon hits heavily with thrust damage, easily puncturing metal armor. Skill: Galvanize Temporarily boost stamina recovery speed by sheer force of will, or perhaps as a channeling of the original owner's industrious efforts.",
      "summary": "Hammer (Thrust) · Req 12/10/0/0 · Scaling C/E/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 12,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 113,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/warpick.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-warriors-round-shield",
      "name": "Warrior's Round Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Standard round wooden shield. It bears a double-bladed axe, the mark of a warrior. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling E/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 74,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 62,
        "magic": 68,
        "fire": 45,
        "lightning": 46,
        "dark": 36,
        "stability": 41,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds3/weapons/warriors-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-washing-pole",
      "name": "Washing Pole",
      "game": "ds3",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "A stunning, unusually long katana forged in an eastern land. The extreme length of this blade provides immense range, but also renders the blade extremely fragile. Skill: Hold Assume a holding stance to rapidly execute a lunging slash with normal attack, or a deflecting parry with strong attack.",
      "summary": "Katana (Slash/Thrust) · Req 18/20/0/0 · Scaling E/D/-/-",
      "weight": 8.5,
      "requirements": {
        "str": 18,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 121,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 30,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast",
        "bleed"
      ],
      "image": "./assets/ds3/weapons/washing-pole.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-whip",
      "name": "Whip",
      "game": "ds3",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "A leather whip that was never intended for use in combat. Of little use against armor and tough scales, but quite formidable against enemies with exposed skin. Skill: Impact Strike from the left to evade shields and deal a stinging blow that temporarily slows stamina recovery. The shackles of bondage lie deep in the hearts of all humankind.",
      "summary": "Whip (Slash) · Req 6/14/0/0 · Scaling -/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 90,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds3/weapons/whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-white-birch-bow",
      "name": "White Birch Bow",
      "game": "ds3",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "A short bow crafted with white birch. Endowed with light-manipulating magic. The bow is a relic from an ancient land of sorceries that was swallowed by the Abyss, most known for its folktale of the heroic Abysswalker. Skill: Unseen Arrow Arrows shot by large pulls of the bow are enchanted with a golden spell that turns them nearly invisible.",
      "summary": "Bow (None) · Req 8/20/0/0 · Scaling E/D/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 82,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "weapon",
        "ranged"
      ],
      "image": "./assets/ds3/weapons/white-birch-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-white-hair-talisman",
      "name": "White Hair Talisman",
      "game": "ds3",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "illusory wall",
      "loreQuote": "Talisman made from a lock of white hair. This lock of hair belonged to a deformed member of the chaos witches, mothers of the art of pyromancy. Fashioned into a talisman, it enables the wielder to cast both miracles and pyromancies. Skill: Combustion Creates a powerful flame in the wielder's hand. One of the most basic pyromancies, and for this reason, the flame created is fierce. Works while equipped in either hand.",
      "summary": "Talisman (Strike) · Req 4/0/16/20 · Scaling E/-/D/D",
      "weight": 0.5,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 16,
        "fth": 20
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "D",
        "fth": "D"
      },
      "damage": {
        "physical": 73,
        "magic": 0,
        "fire": 79,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 15,
        "lightning": 15,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "fire",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/white-hair-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-winged-knight-halberd",
      "name": "Winged Knight Halberd",
      "game": "ds3",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Winged Knight",
      "loreQuote": "Halberd wielded by the Winged Knights, who swore themselves to the Angels. The thick, heavy, bloodstained blade can only be swung by one with inhuman strength. Skill: Chain Spin Sweep foes in a large spinning motion and use strong attack to continue the motion until stamina is exhausted.",
      "summary": "Halberd (Standard) · Req 26/16/0/0 · Scaling D/E/-/-",
      "weight": 14,
      "requirements": {
        "str": 26,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 145,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/winged-knight-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-winged-knight-twinaxess",
      "name": "Winged Knight Twinaxess",
      "game": "ds3",
      "category": "weapon",
      "subType": "Axe (paired)",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Paired beheading axes wielded by the Winged Knights, who swore themselves to the Angels. These axes, more befitting of an executioner than a knight, are indented to fit the human body. Skill: Chain Spin Sweep foes in a large spinning motion and use strong attack to continue the motion until stamina is exhausted.",
      "summary": "Axe (paired) (Standard) · Req 20/12/0/0 · Scaling D/D/-/-",
      "weight": 8.5,
      "requirements": {
        "str": 20,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 122,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 30,
        "fire": 25,
        "lightning": 25,
        "dark": 30,
        "stability": 35,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds3/weapons/winged-knight-twinaxess.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-winged-spear",
      "name": "Winged Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Unbreakable Patches",
      "loreQuote": "A long-hilted spear with wing lugs. Long reach, and can be used with shield up. Spear attacks are centered on thrusting, but can inflict high damage when timed with the end of an enemy's swing. Skill: Charge Hold spear at waist and charge at foe. Use strong attack while charging to extend the length of the charge.",
      "summary": "Spear (Thrust) · Req 12/15/0/0 · Scaling D/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 12,
        "dex": 15,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 25,
        "fire": 20,
        "lightning": 20,
        "dark": 25,
        "stability": 20,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/winged-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-witchs-locks",
      "name": "Witch's Locks",
      "game": "ds3",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "A whip fashioned from the black hair of a daughter of the Witch of Izalith, creator of the Flame of Chaos. The long, shining locks woven together to create this whip are imbued with the essence of fire, which can be channeled through the use of its Skill. Skill: Flame Whip Temporarily coat the whip in fire, the self-same fire as that which consumed the Witch herself, it is said.",
      "summary": "Whip (Slash) · Req 9/17/12/12 · Scaling -/D/C/C",
      "weight": 3,
      "requirements": {
        "str": 9,
        "dex": 17,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "D",
        "int": "C",
        "fth": "C"
      },
      "damage": {
        "physical": 77,
        "magic": 0,
        "fire": 80,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 30,
        "magic": 15,
        "fire": 20,
        "lightning": 10,
        "dark": 15,
        "stability": 15,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fire"
      ],
      "image": "./assets/ds3/weapons/witchs-locks.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-witchtree-branch",
      "name": "Witchtree Branch",
      "game": "ds3",
      "category": "weapon",
      "subType": "Staff",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "The branch of a large, well-tended witchtree, used as a sorcery catalyst. Witchtree staves are customary in the far north, and allow for faster casting than ordinary catalysts. Skill: Steady Chant Boost the strength of sorceries for a very short period. Works while equipped in either hand.",
      "summary": "Staff (Strike) · Req 7/0/18/0 · Scaling E/-/C/-",
      "weight": 2,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 57,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 20,
        "fire": 10,
        "lightning": 10,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/witchtree-branch.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-wolf-knights-greatshield",
      "name": "Wolf Knight's Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Watchdogs of Farron",
      "loreQuote": "Greatshield of a knight tainted by the dark of the Abyss, and master of the wolf's blood of Farron. Boasts consistent defense and divine protection against various status effects. Skill: Weapon Skill Equipping this shield in the left hand allows one to perform the Skill of the right hand weapon.",
      "summary": "Greatshield (Strike) · Req 30/0/0/0 · Scaling D/-/-/-",
      "weight": 11,
      "requirements": {
        "str": 30,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 124,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 68,
        "fire": 65,
        "lightning": 52,
        "dark": 68,
        "stability": 67,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/wolf-knights-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-wolf-knights-greatsword",
      "name": "Wolf Knight's Greatsword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Soul of the Blood of the Wolf",
      "loreQuote": "Greatsword of a knight tainted by the dark of the Abyss, and master of the wolf's blood of Farron. The wolf knight was the first Abyss Watcher, and his sword is more punishing against creations of the abyss. Skill: Wolf Sword While in stance, use normal attack for a low spinning slash, or strong attack to leap forward in a vertically-slashing somersault.",
      "summary": "Greatsword (Standard/Thrust) · Req 24/18/0/0 · Scaling C/D/-/-",
      "weight": 11.5,
      "requirements": {
        "str": 24,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 139,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/wolf-knights-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-wolnirs-holy-sword",
      "name": "Wolnir's Holy Sword",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of High Lord Wolnir",
      "loreQuote": "A holy sword eroded by the Abyss. When Wolnir fell to the Abyss, he was gripped by a fear of true darkness, and pleaded to the gods for the first time. This holy sword, together with three armlets stripped from the corpses of clerics, gave him some semblance of comfort. Skill: Wrath of the Gods Thrust weapon into earth to emit powerful shockwave. The wrath of those swallowed by the Abyss is a thing to be wary of indeed.",
      "summary": "Greatsword (Standard) · Req 13/13/0/13 · Scaling D/E/-/D",
      "weight": 7.5,
      "requirements": {
        "str": 13,
        "dex": 13,
        "int": 0,
        "fth": 13
      },
      "scaling": {
        "str": "D",
        "dex": "E",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 151,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 35,
        "fire": 30,
        "lightning": 30,
        "dark": 45,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/wolnirs-holy-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-wooden-shield",
      "name": "Wooden Shield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Mercenary",
      "loreQuote": "A vertically elongated wooden shield decorated with a white dragon. Wooden shields are light, manageable, and offer relatively high magic absorption. Skill: Parry Repel an attack at the right time to follow up with a critical hit.",
      "summary": "Medium Shield (Strike) · Req 8/0/0/0 · Scaling D/-/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 8,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 78,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 57,
        "magic": 66,
        "fire": 48,
        "lightning": 44,
        "dark": 39,
        "stability": 53,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds3/weapons/wooden-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-yhorms-great-machete",
      "name": "Yhorm's Great Machete",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Standard",
      "dlc": "Base Game",
      "area": "Soul of Yhorm the Giant",
      "loreQuote": "Great machete wielded long ago by Yhorm the Giant. Yhorm once lumbered on the frontlines with a greatshield. But one day, in place of his shield, a left-hand notch was added to his machete, enabling the smashing technique that would become the legacy of his later years. Skill: Warcry Let out a spirited warcry that temporarily boosts attack, and enables a crushing strong attack.",
      "summary": "Greataxe (Standard) · Req 38/10/0/0 · Scaling C/-/-/-",
      "weight": 19,
      "requirements": {
        "str": 38,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 185,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 55,
        "magic": 45,
        "fire": 40,
        "lightning": 40,
        "dark": 45,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/yhorms-great-machete.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-yhorms-greatshield",
      "name": "Yhorm's Greatshield",
      "game": "ds3",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Soul of Yhorm the Giant",
      "loreQuote": "Greatshield used long ago by Yhorm the Giant. Increases the user's poise. As a lord, Yhorm risked everything and fought unflinchingly as a one-man vanguard. Following the loss of the one he wished to protect, he forsook his shield. Skill: Shield Bash Without lowering your guard, strike the enemy with the shield to knock them back or stagger them. Works while equipped in either hand.",
      "summary": "Greatshield (Strike) · Req 40/0/0/0 · Scaling D/-/-/-",
      "weight": 20.5,
      "requirements": {
        "str": 40,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 132,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 100,
        "magic": 74,
        "fire": 76,
        "lightning": 63,
        "dark": 74,
        "stability": 73,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/yhorms-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-yorshkas-chime",
      "name": "Yorshka's Chime",
      "game": "ds3",
      "category": "weapon",
      "subType": "Sacred Chime",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Company Captain Yorshka",
      "loreQuote": "A sacred chime belonging to Yorshka. Her brother, the former knight captain, presented her with this medium together with another gift: her name. The ringing of the chime must have done much to soothe her loneliness. Skill: Gentle Prayer Recovers HP for a period of time, albeit extremely slowly. Works while equipped in either hand.",
      "summary": "Sacred Chime (Strike) · Req 3/0/0/30 · Scaling D/-/-/A",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "D",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 54,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 25,
        "magic": 15,
        "fire": 10,
        "lightning": 20,
        "dark": 15,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst",
        "dark-catalyst"
      ],
      "image": "./assets/ds3/weapons/yorshkas-chime.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-yorshkas-spear",
      "name": "Yorshka's Spear",
      "game": "ds3",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Strike/Thrust",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "This treasure, gifted to the Yorshka Church, is enchanted with a soporific spell, and was surreptitiously worshiped by Irithyll slaves. As a weapon, it is part spear and part hammer, the former allowing thrusting, and the latter allowing strikes. Skill: Pacify With a prayer and an offering of this spear, temporarily wear down enemy FP with each strike.",
      "summary": "Spear (Strike/Thrust) · Req 18/14/0/13 · Scaling D/D/-/D",
      "weight": 6.5,
      "requirements": {
        "str": 18,
        "dex": 14,
        "int": 0,
        "fth": 13
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 102,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 65,
        "fire": 60,
        "lightning": 60,
        "dark": 65,
        "stability": 25,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "thrust"
      ],
      "image": "./assets/ds3/weapons/yorshkas-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-wpn-zweihander",
      "name": "Zweihander",
      "game": "ds3",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Standard/Thrust",
      "dlc": "Base Game",
      "area": "Greirat",
      "loreQuote": "Ultra greatsword with a large, long blade. Wielded with two hands, yet still requiring great strength due to its weight. Execute powerful attacks that take advantage of its weight, or utilize its sharp blade in thrust attacks. Skill: Stomp Use one's weight to lunge forward with a low stance and increased poise, and follow with strong attack for an upward slash.",
      "summary": "Ultra Greatsword (Standard/Thrust) · Req 19/11/0/0 · Scaling D/D/-/-",
      "weight": 10,
      "requirements": {
        "str": 19,
        "dex": 11,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 145,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 50,
        "magic": 40,
        "fire": 35,
        "lightning": 35,
        "dark": 40,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds3/weapons/zweihander.webp",
      "isLandscape": false
    }
  ],
  "rings": [
    {
      "id": "ds3-ring-aldrichs-ruby",
      "name": "Aldrich's Ruby",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Deep Accursed - drop",
      "loreQuote": "A malformed ring left by Aldrich, Saint of the Deep. Recovers HP from critical attacks. Aldrich, infamous for his appetite for flesh, apparently had the desire to share with others his joy of imbibing the final shudders of life while luxuriating in his victim's screams.",
      "summary": "Recovers 85 HP from critical attacks.",
      "effect": "Recovers 85 HP from critical attacks.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/aldrichs-ruby.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-aldrichs-sapphire",
      "name": "Aldrich's Sapphire",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Deep Accursed - drop",
      "loreQuote": "A malformed ring left by Aldrich, Saint of the Deep. Recovers FP from critical attacks. Aldrich, infamous for his appetite for flesh, apparently had the desire to share with others his joy of imbibing the final shudders of life while luxuriating in his victim's screams.",
      "summary": "Recovers 15 FP from critical attacks.",
      "effect": "Recovers 15 FP from critical attacks.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/aldrichs-sapphire.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ashen-estus-ring",
      "name": "Ashen Estus Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "loreQuote": "Gray crystalline ring crafted from shards. Increases FP restored by Ashen Estus Flask. Once a treasure brought before Lothric's Queen, she had it enshrined in the Cemetery of Untended Graves, so that one day an Unkindled might profit from its use.",
      "summary": "Increases FP restored by Ashen Estus Flask by 20%.",
      "effect": "Increases FP restored by Ashen Estus Flask by 20%.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/ashen-estus-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-bellowing-dragoncrest-ring",
      "name": "Bellowing Dragoncrest Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "A special ring given to those who are deemed fit to undertake the journey of discovery in Vinheim, home of sorcery. Greatly boost sorceries. Apropos to the Dragon School, the seal depicts an everlasting dragon. A bellowing dragon symbolizes the true nature of the consummate sorcerer.",
      "summary": "Boosts sorceries by 20%.",
      "effect": "Boosts sorceries by 20%.",
      "weight": 1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "sorcery-boost"
      ],
      "image": "./assets/ds3/rings/bellowing-dragoncrest-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-bloodbite-ring",
      "name": "Bloodbite Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "One of the bite rings native to Carim. Increases bleed resistance. The crafting of these rings is forbidden, perhaps owing to a fear of malleable stones. Clerics, however, dabble freely in the art.",
      "summary": "Increases bleed resistance by 90.",
      "effect": "Increases bleed resistance by 90.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/bloodbite-ring.webp",
      "variants": "Base: Undead Settlement · +1: NG+ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-blue-tearstone-ring",
      "name": "Blue Tearstone Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "High Wall of Lothric (gift from Greirat)",
      "loreQuote": "A ring set with a large rare tearstone jewel. Temporarily boosts damage absorption when HP is low. This stone is said to be a tear of sorrow of the goddess Caitha, and of course, tears are always more beautiful near death.",
      "summary": "Boosts damage absorption by 20% when HP is below 20%.",
      "effect": "Boosts damage absorption by 20% when HP is below 20%.",
      "weight": 1.1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/blue-tearstone-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-calamity-ring",
      "name": "Calamity Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "A ring made from the orange eye of a calamitous dragon. Receive double damage. This ring has no useful powers, and is merely a symbol of dragon worship, a thing quietly passed down amongst its most fervent adherents, some of whom become convinced the task has been bestowed upon them as a sacred duty.",
      "summary": "Receive double damage.",
      "effect": "Receive double damage.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/calamity-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-carthus-bloodring",
      "name": "Carthus Bloodring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "loreQuote": "Ring worn by warriors of the sand kingdom, Carthus. Boosts rolling invincibility, at the cost of defense. The sword technique of Carthus allows for fluid movement with a curved sword. Masters of the technique are said to dazzle their opponents by moving as weightlessly as a grain of sand. They live for their High Lord Wolnir, conqueror of most kingdoms known to their people.",
      "summary": "Boosts rolling invincibility.",
      "effect": "Boosts rolling invincibility.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/carthus-bloodring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-carthus-milkring",
      "name": "Carthus Milkring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "loreQuote": "Ring worn by warriors of the sand kingdom, Carthus. Slightly boosts dexterity and obscures the wearer while rolling. The sword technique of Carthus allows for fluid movement with a curved sword. Masters of the technique are said to dazzle their opponents by moving as weightlessly as a grain of sand. They live for their High Lord Wolnir, conqueror of most kingdoms known to their people.",
      "summary": "Boosts dexterity by 3 and obscures the wearer while rolling.",
      "effect": "Boosts dexterity by 3 and obscures the wearer while rolling.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/carthus-milkring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-chillbite-ring",
      "name": "Chillbite Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel cathedral",
      "loreQuote": "One of the bite rings native to Carim. Increases frost resistance. This ring would never grace Friede's hand, for the painting and its frost became her home.",
      "summary": "Increases frost resistance by 140 points.",
      "effect": "Increases frost resistance by 140 points.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/chillbite-ring.webp",
      "variants": "DLC Exclusive: Ashes of Ariandel (Sister Friede gift)",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-chloranthy-ring",
      "name": "Chloranthy Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "This old ring is named for its decorative green blossom, but its luster is long since faded. Raises stamina recovery speed.",
      "summary": "Raises stamina recovery speed by 7 points per second.",
      "effect": "Raises stamina recovery speed by 7 points per second.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "stamina"
      ],
      "image": "./assets/ds3/rings/chloranthy-ring.webp",
      "variants": "Base: Undead Settlement · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-covetous-gold-serpent-ring",
      "name": "Covetous Gold Serpent Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "A gold ring depicting a snake that could have been, but never was, a dragon. Fallen foes are more likely to drop items. Snakes are known as creatures of great avarice, devouring prey even larger than themselves by swallowing them whole. If one's shackles are cause for discontent, perhaps it is time for some good old fashioned greed.",
      "summary": "Increases item discovery by 50.",
      "effect": "Increases item discovery by 50.",
      "weight": 1.2,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "utility"
      ],
      "image": "./assets/ds3/rings/covetous-gold-serpent-ring.webp",
      "variants": "Base: Profaned Capital · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-covetous-silver-serpent-ring",
      "name": "Covetous Silver Serpent Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "A silver ring depicting a snake that could have been, but never was, a dragon. Fallen foes yield more souls. Snakes are known as creatures of great avarice, devouring prey even larger than themselves by swallowing them whole. If one's shackles are cause for discontent, perhaps it is time for some old-fashioned greed.",
      "summary": "Fallen foes yield 10% more souls.",
      "effect": "Fallen foes yield 10% more souls.",
      "weight": 1.2,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "utility"
      ],
      "image": "./assets/ds3/rings/covetous-silver-serpent-ring.webp",
      "variants": "Base: Firelink Shrine · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-cursebite-ring",
      "name": "Cursebite Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "One of the bite rings native to Carim. Increases curse resistance. The crafting of these rings is forbidden, perhaps owing to a fear of malleable stone. Clerics, however, dabble freely in the art.",
      "summary": "Increases curse resistance by 90.",
      "effect": "Increases curse resistance by 90.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/cursebite-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-dark-clutch-ring",
      "name": "Dark Clutch Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Ring depicting a hand grasping a purple stone. Increases dark attack, but compromises damage absorption. An old fable in Londor claims the lure of the clutch ring reaches out to the crestfallen, who might otherwise be overcome by despair.",
      "summary": "• Increases dark attack by 15%. • Reduces damage absorption by 10.",
      "effect": "• Increases dark attack by 15%. • Reduces damage absorption by 10.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/dark-clutch-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-dark-stoneplate-ring",
      "name": "Dark Stoneplate Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Stoneplates are symbols of true knights, and dark purple stoneplates are granted to Undead knights. Increases dark damage absorption.",
      "summary": "Increases dark damage absorption by 13%.",
      "effect": "Increases dark damage absorption by 13%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/dark-stoneplate-ring.webp",
      "variants": "Base: Irithyll · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-darkmoon-ring",
      "name": "Darkmoon Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Blade of the Darkmoon",
      "loreQuote": "Ring of the moon deity Gwyndolin, youngest son of Gwyn, the First Lord. Adds many slots for attunement. Gwyndolin, also known as the Dark Sun, commands the Darkmoon Knights, and bestows this ring upon the best of them.",
      "summary": "Grants two additional attunement slots.",
      "effect": "Grants two additional attunement slots.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "miracle-boost"
      ],
      "image": "./assets/ds3/rings/darkmoon-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-deep-ring",
      "name": "Deep Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "A ring bestowed upon the Deacons of the Cathedral of the Deep. Allows attunement of additional spells. In the Cathedral slumber things most terrible, and as such, the deacons require a grand narrative, to ensure they do not falter in their duty. A philosophy, to ward away the madness beckoned by the grotesqueries at hand.",
      "summary": "Grants one additional attunement slot.",
      "effect": "Grants one additional attunement slot.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/deep-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-dragonscale-ring",
      "name": "Dragonscale Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Consumed King's Garden",
      "loreQuote": "Ring of Oceiros, former king of Lothric. Reduces damage from backstabs. In his later years, Oceiros became fascinated with dragons. After going mad, he was more commonly known as the Consumed King. Many assassins were dispatched to his domain, but none returned. The Consumed King ascribed his resilience to the divine protection of the dragon scale.",
      "summary": "Reduces damage from backstabs.",
      "effect": "Reduces damage from backstabs.",
      "weight": 1.1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/dragonscale-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-dusk-crown-ring",
      "name": "Dusk Crown Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Leaf-colored crown ring bestowed upon the princess of Oolacile, ancient land of golden sorceries. Reduces spell FP consumption, but also lowers HP. Oolacile is synonymous for its lost sorceries, of which the xanthous sorcerers are dedicated scholars. This crown ring is a rare artifact of great magic heritage.",
      "summary": "• Reduces most spells' FP consumption by between 20-25%. • Reduces HP by 15%.",
      "effect": "• Reduces most spells' FP consumption by between 20-25%. • Reduces HP by 15%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "sorcery-boost"
      ],
      "image": "./assets/ds3/rings/dusk-crown-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-estus-ring",
      "name": "Estus Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "A green ring crafted from shards. Increases HP restored by Estus Flask. This ring was entrusted to a certain Fire Keeper, but in the end she never met her champion, and the ensuing tragic farce became a favorite tale of the masses.",
      "summary": "Increases HP restored by the Estus Flask by 20%.",
      "effect": "Increases HP restored by the Estus Flask by 20%.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/estus-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-farron-ring",
      "name": "Farron Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (gift/drop from Hawkwood)",
      "loreQuote": "A ring given to Undead Legion of Farron. Reduces Skill FP consumption. The Abyss Watchers, for their hunting, required a sword technique that went beyond any existing art. Wolf's blood provided just that, and this ring further extends the effect.",
      "summary": "Reduces skill FP consumption by 25%.",
      "effect": "Reduces skill FP consumption by 25%.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/farron-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-fire-clutch-ring",
      "name": "Fire Clutch Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Ring depicting a hand grasping a red stone. Increases fire attack, but compromises damage absorption. An old fable in Londor claims that the lure of the clutch ring reaches out to the crestfallen, who might otherwise be overcome by despair",
      "summary": "• Increases fire attack by 15%. • Reduces damage absorption by 10.",
      "effect": "• Increases fire attack by 15%. • Reduces damage absorption by 10.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/fire-clutch-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-flame-stoneplate-ring",
      "name": "Flame Stoneplate Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Stoneplates are symbols of true knights, and red stoneplates are granted to those who valiantly face Chaos. Increases fire damage absorption.",
      "summary": "Increases fire damage absorption by 13%.",
      "effect": "Increases fire damage absorption by 13%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/flame-stoneplate-ring.webp",
      "variants": "Base: Undead Settlement · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-fleshbite-ring",
      "name": "Fleshbite Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "One of the bite rings native to Carim. Raises poison, bleed, frost and curse resist. The crafting of these rings is forbidden, perhaps owing to a fear of malleable stone. Clerics, however, dabble freely in the art.",
      "summary": "Raises poison, bleed, frost and curse resistance by 40.",
      "effect": "Raises poison, bleed, frost and curse resistance by 40.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/fleshbite-ring.webp",
      "variants": "Base: Grand Archives · +1: NG+ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-flynns-ring",
      "name": "Flynn's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Ring of Flynn, the eulogized thief. Lowering equip load increases attack power. Flynn fought with the wind on his side, and was a hero among the weak and poor, yet even his admirers knew that it was little more than an idyllic fable.",
      "summary": "Lowering equip load increases attack power.",
      "effect": "Lowering equip load increases attack power.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense",
        "equip-load"
      ],
      "image": "./assets/ds3/rings/flynns-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-great-swamp-ring",
      "name": "Great Swamp Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Road of Sacrifices (drop from Great Crab)",
      "loreQuote": "Ring said to be chiseled from the bone of a flame salamander by blighted Pyromancers living in the Great Swamp. Boosts pyromancies. It is believed that salamanders are the descendants of demons, born of the Chaos Flame, from which Pyromancy is also said to have originated.",
      "summary": "Boosts pyromancies by 12%.",
      "effect": "Boosts pyromancies by 12%.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "pyro-boost"
      ],
      "image": "./assets/ds3/rings/great-swamp-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-havels-ring",
      "name": "Havel's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Transposed from the Soul of a Stray Demon.",
      "loreQuote": "A ring for warriors keen on heavy accoutrements. Increases maximum equip load. This ring was named after Havel the Rock, the battlefield compatriot of Gwyn, the First Lord. The art of war has been a constant since ages past, and those who follow in Havel's footsteps are no fewer now than in his own day.",
      "summary": "Increases maximum equip load by 15%.",
      "effect": "Increases maximum equip load by 15%.",
      "weight": 1.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "equip-load"
      ],
      "image": "./assets/ds3/rings/havels-ring.webp",
      "variants": "Base: Soul of a Stray Demon · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-hawk-ring",
      "name": "Hawk Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "loreQuote": "Ring associated with Hawkeye Gough, one of the Four Knights of Gwyn, the First Lord. Extends the range of arrows. In his later years, the giant Gough was blinded, but this did not prevent him from striking down a calamitous dragon with his Greatbow.",
      "summary": "Extends firing range of arrows.",
      "effect": "Extends firing range of arrows.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/hawk-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-hornet-ring",
      "name": "Hornet Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "loreQuote": "Ring associated with the Lord's Blade Ciaran, one of the Four Knights of Gwyn, the First Lord. Boosts critical attacks. The masked Ciaran was the only woman to serve in Gwyn's Four Knights, and her curved sword granted a swift death to any and all enemies of the throne.",
      "summary": "Boosts critical attacks",
      "effect": "Boosts critical attacks",
      "weight": 1.1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/hornet-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-horsehoof-ring",
      "name": "Horsehoof Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold or dropped by Patches)",
      "loreQuote": "An old ring with a seal depicting a horse's hoof. Boosts kick effect. Unbreakable Patches adored this ring and the feeling that it gave him when he kicked his marks into the depths of treacherous traps, but suffered no shortage of ridicule from his associates for relying so heavily on the tired old trick. But who is the sorrier? The horse who knows only to kick, or the fool who approaches the old beast without thought?.",
      "summary": "Enemies lose 30% more stamina when kicked.",
      "effect": "Enemies lose 30% more stamina when kicked.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "stamina"
      ],
      "image": "./assets/ds3/rings/horsehoof-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-hunters-ring",
      "name": "Hunter's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "Ring engraved with a portrait of a hunter. Increases dexterity. The hunters serve Lothric on the fringes and in the shadows. For generations, rulers of Lothric have relied especially upon the Black Hand hunters to punish enemies in ways that the king's Three Pillars cannot.",
      "summary": "Increases dexterity by 5.",
      "effect": "Increases dexterity by 5.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/hunters-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-knight-slayers-ring",
      "name": "Knight Slayer's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus (dropped by Tsorig)",
      "loreQuote": "Ring of the savage Tsorig, more commonly known as the Knight Slayer. Enemies lose more stamina when guarding attacks. Long ago, Tsorig engaged the guardians of an ancient city in a bloody confrontation, and returned with their rings as his prize, still frozen on their dismembered fingers.",
      "summary": "Enemies lose 20% more stamina when guarding attacks.",
      "effect": "Enemies lose 20% more stamina when guarding attacks.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "stamina"
      ],
      "image": "./assets/ds3/rings/knight-slayers-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-knights-ring",
      "name": "Knight's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Ring engraved with a portrait of a knight. Increases strength. In Lothric, the Knight has long been considered one of the Three Pillars of the king's rule, and were thus allowed to rear dragons.",
      "summary": "Increases strength by 5.",
      "effect": "Increases strength by 5.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/knights-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-leo-ring",
      "name": "Leo Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Ring associated with Dragon Slayer Ornstein, one of the Four Knights of Gwyn, the First Lord. Strengthens thrust weapon counter attacks. Ornstein was the first knight of the sun's eldest born, and his cross spear is said to have pierced scales made of stone.",
      "summary": "Strengthens thrust weapon counter attacks by 15%.",
      "effect": "Strengthens thrust weapon counter attacks by 15%.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/leo-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-life-ring",
      "name": "Life Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Burial Gift / Firelink Shrine (Shrine Handmaid)",
      "loreQuote": "A generations-old ring set with a small red jewel. Raises maximum HP. Rings have unique powers, and their discovery will do much to ease a wearisome journey.",
      "summary": "Raises maximum HP by 7%.",
      "effect": "Raises maximum HP by 7%.",
      "weight": 0.3,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/life-ring.webp",
      "variants": "Base: Starting Gift / Firelink · +1/+2/+3: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-lightning-clutch-ring",
      "name": "Lightning Clutch Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Ring depicting a hand grasping a yellow stone. Increases lightning attack, but compromises damage absorption. An old fable in Londor claims that the lure of the clutch ring reaches out to the crestfallen, who might otherwise be overcome by despair.",
      "summary": "• Increases lightning attack by 15%. • Reduces damage absorption by 10.",
      "effect": "• Increases lightning attack by 15%. • Reduces damage absorption by 10.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/lightning-clutch-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-lingering-dragoncrest-ring",
      "name": "Lingering Dragoncrest Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Farron Keep (dropped by Great Crab)",
      "loreQuote": "A special ring given to those who are deemed fit to undertake the journey of discovery in Vinheim, home of sorcery. Extends length of spell effect. Apropos to the Dragon School, the seal depicts an everlasting dragon. A lingering dragon symbolizes the true nature of the consummate sorcerer.",
      "summary": "Extends length of spell effects by 30%.",
      "effect": "Extends length of spell effects by 30%.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "sorcery-boost"
      ],
      "image": "./assets/ds3/rings/lingering-dragoncrest-ring.webp",
      "variants": "Base: Farron Keep · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-lloyds-shield-ring",
      "name": "Lloyd's Shield Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold by the Shrine Handmaid)",
      "loreQuote": "Ring given to knights of the Way of White. Depicts Allfather Lloyd's Shield of Caste. Boosts damage absorption when HP is full. Much time has passed since the worship of Lloyd was common in the Way of White. The clerics of Carim had always strongly asserted that Lloyd was a derivative fraud, and that the Allfather title was self-proclaimed.",
      "summary": "Boosts damage absorption by 25% when HP is full.",
      "effect": "Boosts damage absorption by 25% when HP is full.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "cast-speed"
      ],
      "image": "./assets/ds3/rings/lloyds-shield-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-lloyds-sword-ring",
      "name": "Lloyd's Sword Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Ring given to knights of the Way of White. Depicts Allfather Lloyd's Sword of Law. Boosts attack power when HP is full. Much time has passed since the worship of Lloyd was common in the Way of White. The clerics of Carim had always strongly asserted that Lloyd was a derivative fraud, and that the Allfather title was self-proclaimed.",
      "summary": "Boosts attack power by 12.5% when HP is full.",
      "effect": "Boosts attack power by 12.5% when HP is full.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "offense"
      ],
      "image": "./assets/ds3/rings/lloyds-sword-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-magic-clutch-ring",
      "name": "Magic Clutch Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Ring depicting a hand grasping a blue stone. Increases magic attack, but compromises damage absorption. An old fable in Londor claims that the lure of the clutch ring reaches out to the crestfallen, who might otherwise be overcome by despair.",
      "summary": "• Increases magic attack by 15%. • Reduces damage absorption by 10.",
      "effect": "• Increases magic attack by 15%. • Reduces damage absorption by 10.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/magic-clutch-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-magic-stoneplate-ring",
      "name": "Magic Stoneplate Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Consumed King's Garden (dropped by a Consumed King's Knight)",
      "loreQuote": "Stoneplates are symbols of true knights, and blue stoneplates are granted to royal palace guards. Increases magic damage absorption.",
      "summary": "Increases Magic damage absorption by 13%.",
      "effect": "Increases Magic damage absorption by 13%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/magic-stoneplate-ring.webp",
      "variants": "Base: Consumed King’s Garden · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-mornes-ring",
      "name": "Morne's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "A malformed ring given to knights of Carim. Boosts miracles. Morne served the goddess Caitha and later became an apostle of the Archbishop. They labored together to provide comfort to the suffering.",
      "summary": "Boosts miracles by 12%.",
      "effect": "Boosts miracles by 12%.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "miracle-boost"
      ],
      "image": "./assets/ds3/rings/mornes-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-obscuring-ring",
      "name": "Obscuring Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep - gift from Rosaria",
      "loreQuote": "Ring bestowed upon the Fingers of Rosaria, invaders who seek tongues for their goddess. Hides the presence of the wearer when far away. It is said that Rosaria, the mother of rebirth, was robbed of her tongue by her firstborn, and has been waiting for their return ever since.",
      "summary": "Hides the presence of the wearer when far away.",
      "effect": "Hides the presence of the wearer when far away.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/obscuring-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-poisonbite-ring",
      "name": "Poisonbite Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "One of the bite rings native to Carim. Increases poison resistance. The crafting of these rings is forbidden, perhaps owing to a fear of malleable stone. Clerics, however, dabble freely in the art.",
      "summary": "Increases poison resistance by 90.",
      "effect": "Increases poison resistance by 90.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/poisonbite-ring.webp",
      "variants": "Base: Cathedral of the Deep · +1: NG+ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-pontiffs-left-eye",
      "name": "Pontiff's Left Eye",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Transposed from the Soul of Boreal Valley Vordt.",
      "loreQuote": "Bewitched ring that Pontiff Sulyvahn bestowed upon his knights. Recovers HP with successive attacks. Knights who peer into the black orb are lured into battles of death, transformed into frenzied beasts. No wonder the Pontiff only provides these rings to those dispatched to foreign lands.",
      "summary": "Recovers 30 HP with successive attacks.",
      "effect": "Recovers 30 HP with successive attacks.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "offense"
      ],
      "image": "./assets/ds3/rings/pontiffs-left-eye.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-pontiffs-right-eye",
      "name": "Pontiff's Right Eye",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Bewitched ring that Pontiff Sulyvahn bestowed upon his knights. Boosts attacks, as long as attacking persists. Knights who peer into the black orb are lured into battles of death, transformed into frenzied beasts. No wonder the Pontiff only provides these rings to those dispatched to foreign lands.",
      "summary": "Boosts attacks to a maximum of +10%, as long as attacking persists.",
      "effect": "Boosts attacks to a maximum of +10%, as long as attacking persists.",
      "weight": 1.4,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/pontiffs-right-eye.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-priestess-ring",
      "name": "Priestess Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Dark Firelink Shrine (sold by the Shrine Handmaid)",
      "loreQuote": "A ring engraved with a portrait of the High Priestess. Increases faith. In Lothric, the High Priestess has long been considered one of the Three Pillars of the king's rule. The High Priestess also served as the prince's wet nurse.",
      "summary": "Increases faith",
      "effect": "Increases faith",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/priestess-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-prisoners-chain",
      "name": "Prisoner's Chain",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Transpose the Soul of Champion Gundyr.",
      "loreQuote": "Portion of a steel chain used to restrain Gundyr. Gain vigor, endurance, and vitality, but take extra damage. A prisoner is one who has staked everything on a belief, a proclivity most apparent in the greatest of champions.",
      "summary": "Gain vigor, endurance, and vitality by 5, but take 4% extra damage.",
      "effect": "Gain vigor, endurance, and vitality by 5, but take 4% extra damage.",
      "weight": 0.8,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "stamina"
      ],
      "image": "./assets/ds3/rings/prisoners-chain.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-red-tearstone-ring",
      "name": "Red Tearstone Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "A ring set with a large rare tearstone jewel. Temporarily boosts attack when HP is low. This stone is said to be a tear of mourning of the goddess Caitha, and of course, tears are always more beautiful near death.",
      "summary": "Temporarily boosts attack by 20% when HP is below 20%.",
      "effect": "Temporarily boosts attack by 20% when HP is below 20%.",
      "weight": 1.4,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "offense"
      ],
      "image": "./assets/ds3/rings/red-tearstone-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-reversal-ring",
      "name": "Reversal Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "A divine ring granted to the Darkmoon Gwyndolin in his youth. Causes males to perform female actions, and vice-versa. Gwyndolin was raised like a daughter through the aura of the moon, and was said to behave like a sullen brooding goddess.",
      "summary": "Causes males to perform female actions, and vice-versa.",
      "effect": "Causes males to perform female actions, and vice-versa.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "miracle-boost"
      ],
      "image": "./assets/ds3/rings/reversal-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ring-of-favor",
      "name": "Ring of Favor",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "A ring symbolizing the favor of the Goddess Fina, whose \"fateful beauty\" is mentioned in legend. True to the fickle nature of Fina's favor, her ring increases max HP, stamina, and maximum equip load.",
      "summary": "Increases max HP by 3%, stamina by 9%, and maximum equip load by 5%.",
      "effect": "Increases max HP by 3%, stamina by 9%, and maximum equip load by 5%.",
      "weight": 1.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "stamina",
        "equip-load"
      ],
      "image": "./assets/ds3/rings/ring-of-favor.webp",
      "variants": "Base: Irithyll of the Boreal Valley · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ring-of-sacrifice",
      "name": "Ring of Sacrifice",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Various locations",
      "loreQuote": "This mystical ring was created in a sacrificial rite of Velka, the Goddess of Sin. Its wearer will lose nothing upon death, but the ring itself breaks. A sacrifice is only worth as much as the life it spares.",
      "summary": "Wearer will lose no souls upon death, but the ring itself breaks afterward.",
      "effect": "Wearer will lose no souls upon death, but the ring itself breaks afterward.",
      "weight": 1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "utility"
      ],
      "image": "./assets/ds3/rings/ring-of-sacrifice.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ring-of-steel-protection",
      "name": "Ring of Steel Protection",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Ring of the Knight King of ancient legend. Increases physical damage absorption. The Knight King was said to be lined with steel on the inside, such that even the talons of mighty dragons did him little harm.",
      "summary": "Increases physical damage absorption by 10%.",
      "effect": "Increases physical damage absorption by 10%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/ring-of-steel-protection.webp",
      "variants": "Base: Archdragon Peak · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ring-of-the-evil-eye",
      "name": "Ring of the Evil Eye",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus (gift from Anri)",
      "loreQuote": "This ring captured the foul spirit of an evil eye, a creature that ravaged Astora. Absorb HP from each defeated foe. The horrid spirit nearly destroyed Astora, but was eventually defeated by \"the sword of one most noble.\"",
      "summary": "Absorb 30 HP from each defeated foe.",
      "effect": "Absorb 30 HP from each defeated foe.",
      "weight": 1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/ring-of-the-evil-eye.webp",
      "variants": "Base: Catacombs of Carthus (Anri) · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-ring-of-the-suns-first-born",
      "name": "Ring of the Sun's First Born",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Ring of the Sun's first born, who inherited the light of Gwyn, the first lord. Greatly boosts miracles. The Sun's first born was once a god of war, until he was stripped of his stature as punishment for his foolishness. No wonder his very name has slipped from the annals of history.",
      "summary": "Boosts miracles by 20%.",
      "effect": "Boosts miracles by 20%.",
      "weight": 1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "miracle-boost"
      ],
      "image": "./assets/ds3/rings/ring-of-the-suns-first-born.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-sage-ring",
      "name": "Sage Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "A ring given to Farron's Undead Legion by one of the preacher twins, known more commonly as the Crystal Sages. Shortens spell casting time. The sorcerers of Farron's Abyss Watchers were known to be lonesome warriors who would only rely upon more pragmatic spells.",
      "summary": "Shortens spell casting time by increasing virtual Dexterity by 30.",
      "effect": "Shortens spell casting time by increasing virtual Dexterity by 30.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "sorcery-boost",
        "cast-speed"
      ],
      "image": "./assets/ds3/rings/sage-ring.webp",
      "variants": "Base: Road of Sacrifices · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-saints-ring",
      "name": "Saint's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold by Irina)",
      "loreQuote": "A ring bestowed upon a Carim Saint. Allows attunement of additional spells. In Carim, the saints give voice to the ancient tales. They memorize countless cumbersome sacred books and read them in sonorous tones, a function for which they are widely renowned.",
      "summary": "Grants one extra attunement slot.",
      "effect": "Grants one extra attunement slot.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "miracle-boost"
      ],
      "image": "./assets/ds3/rings/saints-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-scholar-ring",
      "name": "Scholar Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "Ring engraved with a portrait of a scholar. Increases intelligence. In Lothric, the Scholar has long been considered one of the Three Pillars of the king's rule, and is therefore master of the Grand Archives.",
      "summary": "Increases Intelligence by 5.",
      "effect": "Increases Intelligence by 5.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/scholar-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-silvercat-ring",
      "name": "Silvercat Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (gift from Sirris)",
      "loreQuote": "Silver ring depicting a leaping feline. Prevents damage from falling. In the Age of Gods, or possibly just following it, an old cat was said to speak a human tongue, with the voice of an old woman, and the form of a fanciful immortal.",
      "summary": "Prevents damage from falling.",
      "effect": "Prevents damage from falling.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/silvercat-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-skull-ring",
      "name": "Skull Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (dropped by Ludleth)",
      "loreQuote": "One of Courland's transposed wonders. Derived from the soul of a Soulfeeder. Easier to be detected by enemies. The Soulfeeder was a beast that insatiably absorbed souls to feed its own power. Even after its accursed corpse was burned, it is said that the pungent stench of souls left the air permanently stained.",
      "summary": "Wearer is easier to be detected by enemies.",
      "effect": "Wearer is easier to be detected by enemies.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "utility"
      ],
      "image": "./assets/ds3/rings/skull-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-slumbering-dragoncrest-ring",
      "name": "Slumbering Dragoncrest Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (gift from Orbeck)",
      "loreQuote": "Ring of a clandestine guild of sorcerers based in Vinheim, home of sorcery. Masks the sound of its wearer. The Dragon School held effective sovereignty over Vinheim, with a great many adept assassins at its disposal.",
      "summary": "Silences all sounds made by its wearer.",
      "effect": "Silences all sounds made by its wearer.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "sorcery-boost"
      ],
      "image": "./assets/ds3/rings/slumbering-dragoncrest-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-speckled-stoneplate-ring",
      "name": "Speckled Stoneplate Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Stoneplates are symbols of true knights, and speckled stoneplates are granted to those who face an endless journey. Slightly increases magic, fire, lightning, and dark damage absorption.",
      "summary": "Increases magic, fire, lightning, and dark damage absorption by 5%.",
      "effect": "Increases magic, fire, lightning, and dark damage absorption by 5%.",
      "weight": 0.9,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/speckled-stoneplate-ring.webp",
      "variants": "Base: Smouldering Lake · +1: NG+ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-sun-princess-ring",
      "name": "Sun Princess Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "loreQuote": "Ring associated with Gwynevere, princess of sunlight and eldest daughter of Gwyn, the First Lord. The ring is vaguely warm, like a beam of sunlight, and gradually restores HP. Gwynevere left her home with a great many other deities, and became a wife and a mother, raising several heavenly children.",
      "summary": "Restores 2 HP per second.",
      "effect": "Restores 2 HP per second.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/sun-princess-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-thunder-stoneplate-ring",
      "name": "Thunder Stoneplate Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "Stoneplates are symbols of true knights, and yellow stoneplates are granted to those who would become dragons. Increases lightning damage absorption.",
      "summary": "Increases lightning damage absorption by 13%.",
      "effect": "Increases lightning damage absorption by 13%.",
      "weight": 0.6,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense"
      ],
      "image": "./assets/ds3/rings/thunder-stoneplate-ring.webp",
      "variants": "Base: Archdragon Peak · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-untrue-dark-ring",
      "name": "Untrue Dark Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold by Yuria)",
      "loreQuote": "One of the illusory rings worn by the Hollows of Londor. Retain human appearance while Hollow. The Hollows of Londor are wretchedly aged, fraught with deceit, and dubiously secretive. It is no wonder that they are deeply detested.",
      "summary": "Retain human appearance while Hollow.",
      "effect": "Retain human appearance while Hollow.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/untrue-dark-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-untrue-white-ring",
      "name": "Untrue White Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold by Yuria of Londor)",
      "loreQuote": "One of the illusory rings worn by the Hollows of Londor. Take the appearance of a phantom. The Hollows of Londor are wretchedly aged, fraught with deceit, and dubiously secretive. It is no wonder that they are deeply detested.",
      "summary": "Take the appearance of a phantom.",
      "effect": "Take the appearance of a phantom.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/untrue-white-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-witchs-ring",
      "name": "Witch's Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "loreQuote": "The Witch of Izalith and her daughters, scorched by the Flame of Chaos, taught humans the art of pyromancy and offered them this ring. Greatly boosts pyromancies. Every pyromancer is familiar with the parable that tells of the witches espousing the need to fear the flame, and teaching the art of pyromancy to men in hopes that they might learn to control it.",
      "summary": "Boosts pyromancies by 20%.",
      "effect": "Boosts pyromancies by 20%.",
      "weight": 1,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "pyro-boost"
      ],
      "image": "./assets/ds3/rings/witchs-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-wolf-ring",
      "name": "Wolf Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Farron Keep (reward)",
      "loreQuote": "Ring associated with Abysswalker Artorias, one of the Four Knights of Gwyn, the First Lord. Increase Poise. Artorias had an unbendable will of steel, and was unmatched with a greatsword.",
      "summary": "Increases poise by 4.",
      "effect": "Increases poise by 4.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring"
      ],
      "image": "./assets/ds3/rings/wolf-ring.webp",
      "variants": "Base: Watchdogs of Farron (Rank 2) · +1/+2: NG+/NG++ Base Game · +3: The Ringed City",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-wood-grain-ring",
      "name": "Wood Grain Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (sold by the Shrine Handmaid)",
      "loreQuote": "This special ring crafted in an Eastern land is made of metal, but with a wood grain crest on its surface. Slows equipment degradation. Wielders of swords originating in the same region follow a practice of inscribing special words on the blades of their swords, and are naturally drawn to this ring.",
      "summary": "Slows equipment degradation by 20%.",
      "effect": "Slows equipment degradation by 20%.",
      "weight": 0.5,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "offense"
      ],
      "image": "./assets/ds3/rings/wood-grain-ring.webp",
      "variants": "Base: Firelink Shrine · +1/+2: NG+/NG++ Base Game",
      "isLandscape": false
    },
    {
      "id": "ds3-ring-young-dragon-ring",
      "name": "Young Dragon Ring",
      "game": "ds3",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Firelink Shrine (gift from Orbeck)",
      "loreQuote": "Ring given in Vinheim, home of sorcery, when newly ordained as a sorcerer. Boosts sorceries. Apropos to the Dragon School, the seal depicts an everlasting dragon. A young dragon presages the great length of the journey to mastery.",
      "summary": "Boosts sorceries by 12%.",
      "effect": "Boosts sorceries by 12%.",
      "weight": 0.7,
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "ring",
        "defense",
        "sorcery-boost"
      ],
      "image": "./assets/ds3/rings/young-dragon-ring.webp",
      "isLandscape": false
    }
  ],
  "spells": [
    {
      "id": "ds3-spl-acid-surge",
      "name": "Acid Surge",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Pyromancy of Carthus of the Sands. Emits an acid which corrodes weapons and armor. Carthus' swordsmen attached great value to victory, and would not shun the use of such pyromancies. For where is the honor in death and scoured bones?",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 13",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 13
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/acid-surge.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-affinity",
      "name": "Affinity",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "A forbidden dark sorcery. Casts a dark manifestation of humanity. It appears to be an expression of envy, or perhaps love towards another, that will tenaciously pursue its target. Even if, like so many human desires, it amounts to nothing but misfortune.",
      "summary": "Dark Sorcery · 1 slot · Req INT 32 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 32,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/affinity.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-atonement",
      "name": "Atonement",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "Miracle given to those cast out from the Sable Church of Londor. Attracts more attention from foes. This is the only tale known by exiles, who believe it carries words of forgiveness. Cursed journeys, too, must come to an end.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/atonement.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-aural-decoy",
      "name": "Aural Decoy",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery developed by a certain surreptitious sorcerer at Vinheim Dragon School. Distracts foes with a distant sound. The sound carries with it a strangely infectious resonance that may cause one to stray from their post and expose their back.",
      "summary": "Sorcery · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/aural-decoy.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-black-fire-orb",
      "name": "Black Fire Orb",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Pyromancy",
      "school": "Dark Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Pyromancy discovered by grave wardens after High Lord Wolnir fell to the Abyss. Hurls a black fireball. The black flame inflicts dark damage, striking targets with weighty force.",
      "summary": "Dark Pyromancy · 1 slot · Req INT 20 / FTH 20",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 20,
        "fth": 20
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/black-fire-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-black-flame",
      "name": "Black Flame",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Pyromancy",
      "school": "Dark Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Pyromancy discovered by grave wardens after High Lord Wolnir fell to the Abyss. Creates a giant, black flame in hand. Black flames born from the Abyss bear no shadow. They are said to be the impenetrable fires of humanity.",
      "summary": "Dark Pyromancy · 1 slot · Req INT 15 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark pyromancy",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/black-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-black-serpent",
      "name": "Black Serpent",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Pyromancy",
      "school": "Dark Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of High Lord Wolnir",
      "loreQuote": "Pyromancy discovered from the Abyss by High Lord Wolnir that inspired the black arts of the grave wardens. Releases undulating black flames that trace the ground. Be it sorcery or pyromancy, all techniques that infringe on humanity lead to the same place. That is to say, they all seek a will of their own.",
      "summary": "Dark Pyromancy · 1 slot · Req INT 15 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/black-serpent.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-blessed-weapon",
      "name": "Blessed Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught to Lothric Knights. Blesses right weapon, increasing attack power, as well as gradually restoring HP. The Knight is one of the Three Pillars of Lothric, said to have strengthened ties with the High Priestess after the Scholars acquired the Grand Archives.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "buff",
        "dark",
        "aoe"
      ],
      "image": "./assets/ds3/spells/blessed-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-boulder-heave",
      "name": "Boulder Heave",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of a Stray Demon",
      "loreQuote": "Art of a stray demon of stifled flame. Spews a boulder from one's mouth. The boulder is heavy, but shatters easily.",
      "summary": "Pyromancy · 1 slot · Req INT 8 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 8,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/boulder-heave.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-bountiful-light",
      "name": "Bountiful Light",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught to knights of Gertrude, holy maiden to the Queen. Gradually restores a large amount of HP. The Heavenly Daughter is said to be the Queen's child.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds3/spells/bountiful-light.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-bountiful-sunlight",
      "name": "Bountiful Sunlight",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Soul of Rosaria",
      "loreQuote": "Special Miracle granted by the Princess of Sunlight. Gradually restores a large amount of HP for self and those in the vicinity. The miracles of Gwynevere, loved as both mother and wife, bestow their blessing on a great many warriors.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 35",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 35
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/bountiful-sunlight.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-bursting-fireball",
      "name": "Bursting Fireball",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Pyromancy of old restored by Cornyx. One of the Great Swamp's more advanced spells. Hurls an exploding fireball. A rare technique that undergoes change after leaving the caster's hand, making this a spell renowned for its difficulty.",
      "summary": "Pyromancy · 1 slot · Req INT 18 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/bursting-fireball.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-caressing-tears",
      "name": "Caressing Tears",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught by Morne, the Archbishop's apostle. Cures bleed, poison, and frost for self and those in the vicinity. Caressing Tears is a tale of the many deaths surrounding the goddess Caitha, of whom Morne was a known follower.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark"
      ],
      "image": "./assets/ds3/spells/caressing-tears.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-carthus-beacon",
      "name": "Carthus Beacon",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "The most obscure pyromancy developed in Carthus of the Sands. Damage increases with consecutive attacks. Carthus's aggression has been likened to an uncontrollable fire, and since ancient times its beacon has been used as a signal for war.",
      "summary": "Pyromancy · 2 slots · Req INT 12 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 12,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/carthus-beacon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-carthus-flame-arc",
      "name": "Carthus Flame Arc",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Pyromancy of Carthus of the Sands. Reinforces right weapon with flame. Warriors of Carthus favored supplemental pyromancies such as this, which was used to enhance the curved blades of its swordsmen.",
      "summary": "Pyromancy · 1 slot · Req INT 10 / FTH 10",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/carthus-flame-arc.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-cast-light",
      "name": "Cast Light",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden Sorceries. Casts a light to illuminate surroundings. This light producing magic is elementary, but nonetheless demonstrates the pure nature of golden sorceries; the likes of which have not been developed even at the Dragon School.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/cast-light.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-chameleon",
      "name": "Chameleon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden sorceries. Transforms into something inconspicuous. Far from formally developed, this magic was instead born from the mischief of a young girl who sought relief from the solitude of the woods at dusk.",
      "summary": "Sorcery · 1 slot · Req INT 12 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/chameleon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-chaos-bed-vestiges",
      "name": "Chaos Bed Vestiges",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Soul of the Old Demon King",
      "loreQuote": "Traces of the tumultuous seedbed that birthed the beings known as Demons. Hurls chaos flame that scorches vicinity. Demons born from fire bore its smoldering essence and perished soon after. Man shares this rapport with the flames to this day.",
      "summary": "Pyromancy · 2 slots · Req INT 20 / FTH 10",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 20,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/chaos-bed-vestiges.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-chaos-storm",
      "name": "Chaos Storm",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Art of the Flame of Chaos, from Ancient Izalith. Erects multiple chaos fire pillars in vicinity. Chaotic flame melts even great boulders, and creates a brief surge of molten lava on impact. The all-engulfing Chaos Flame eventually formed a tumultuous seedbed, which birthed the twisted things known as Demons.",
      "summary": "Pyromancy · 2 slots · Req INT 0 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds3/spells/chaos-storm.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-crystal-hail",
      "name": "Crystal Hail",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of a Crystal Sage",
      "loreQuote": "Unique sorcery developed by extraordinary preacher twins known as the Crystal Sages. Casts a cascade of small crystal soulmasses from above. Crystal soulmasses have piercing qualities. In a pact said to have been formed long ago, one of the Sages allied with the Undead Legion in order to train the sorcerers of Farron.",
      "summary": "Sorcery · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/crystal-hail.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-crystal-magic-weapon",
      "name": "Crystal Magic Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Further sharpens Magic Weapon via crystallization. Reinforces right weapon with crystal. After much experimentation, Logan found the crystal medium facilitated a strong bond between weapon and soul.",
      "summary": "Sorcery · 1 slot · Req INT 30 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 30,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/crystal-magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-crystal-soul-spear",
      "name": "Crystal Soul Spear",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Further sharpens Soul Spear via crystallization. Fires a piercing crystal soul spear. According to the Crystal Sages, old Big Hat achieved enlightment within the Regal Archives, where he came to find the quintessence of sorcery in the facets of a certain crystal.",
      "summary": "Sorcery · 1 slot · Req INT 48 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 48,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/crystal-soul-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-dark-blade",
      "name": "Dark Blade",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle of the Sable Church of Londor. Reinforces weapons with dark. The third daughter Liliane, one of the founders of the Sable Church, is said to recount tales that portray the suffering and conflict of Hollows.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "heal",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/dark-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-dark-edge",
      "name": "Dark Edge",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "A forbidden dark sorcery. Strikes with blade formed of humanity's darkness. Passed from mother to daughter, this blade was intended for both protection and as a means of taking one's own life. The young girl never swung it more than once.",
      "summary": "Dark Sorcery · 1 slot · Req INT 30 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 30,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/dark-edge.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-darkmoon-blade",
      "name": "Darkmoon Blade",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Blade of the Darkmoon",
      "loreQuote": "Miracle of those who devoted themselves to the Darkmoon covenant. Reinforces right weapon with Darkmoon light. Miracles of the Darkmoon are tales of revenge, but Captain Yorshka recites only for the sake of remembering her brother, without knowledge of its meaning.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/darkmoon-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-dead-again",
      "name": "Dead Again",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Sacrilegious miracle of the Sable Church of Londor Bless corpses, transforming them into traps. Londor, the Hollow Realm, is a society of undead, comprised of the corpses and shades of those who led unsavory lives. Is such blessing really something one must ponder?",
      "summary": "Dark Miracle · 1 slot · Req INT 15 / FTH 23",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 23
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "dark"
      ],
      "image": "./assets/ds3/spells/dead-again.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-deep-protection",
      "name": "Deep Protection",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught to inaugurated deacons of the Cathedral of the Deep Slightly boosts attack, damage absorption, and resistance, while also increasing stamina and recovery speed. The deep was originally a peaceful and sacred place, but became the final rest for many abhorrent things. This tale of the Deep offers protection for those who worship amidst those horrors.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 20",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 20
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "buff",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/deep-protection.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-deep-soul",
      "name": "Deep Soul",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of the Deacons of the Deep",
      "loreQuote": "Sorcery of Archdeacon Royce and his deacons, said to have been imparted to them by McDonnell of the Boreal Valley. Fires dark soul dregs. Souls which swell from the deep pursue their target, drawn towards life.",
      "summary": "Dark Sorcery · 1 slot · Req INT 12 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/deep-soul.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-divine-pillars-of-light",
      "name": "Divine Pillars of Light",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "Miracle of Gertrude, the Heavenly Daughter. Brings down multiple pillars of light in the vicinity. The Queen's holy maiden Gertrude was visited by an angel, who revealed this tale to her.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "aoe"
      ],
      "image": "./assets/ds3/spells/divine-pillars-of-light.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-dorhys-gnawing",
      "name": "Dorhys' Gnawing",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Evangelist",
      "loreQuote": "Miracle of Dorhys the deranged evangelist. Summons great insect swarm to feast on foes. Those who linger too long on the brink of the Deep will often slip. Dorhys is sure to have wallowed in this darkness, intoxicated by its peril.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/dorhys-gnawing.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-emit-force",
      "name": "Emit Force",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Siegward of Catarina",
      "loreQuote": "Traditional miracle of Catarina. Releases a shockwave in front. The people of lands known for festivity and drink are typically outspoken. One can be sure that they will not bottle their emotions, instead venting anger and the like with confidence.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "aoe"
      ],
      "image": "./assets/ds3/spells/emit-force.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-farron-dart",
      "name": "Farron Dart",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Variation of Soul Arrow developed by sorcerers of the Undead Legion of Farron. Fire a soul dart. Well known among the Farron sorceries, it is learned far and wide due to its ease of use.",
      "summary": "Sorcery · 1 slot · Req INT 8 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 8,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/farron-dart.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-farron-flashsword",
      "name": "Farron Flashsword",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Alteration of Soul Greatsword developed by sorcerers of the Undead Legion of Farron. The legion has a tendency to emphasize speed over power, and this practical alteration of an existing sorcery is no exception.",
      "summary": "Sorcery · 1 slot · Req INT 23 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 23,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/farron-flashsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-farron-hail",
      "name": "Farron Hail",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery which improves upon Farron Dart. Fires a cascade of soul darts. Entrusted to the leader of the Legion's acolytes, and apparently a sorcery of his daughter, Heysel, that was refined by a Crystal Sage.",
      "summary": "Sorcery · 1 slot · Req INT 28 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 28,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/farron-hail.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-fire-orb",
      "name": "Fire Orb",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "The signature flame-manipulating spell common to pyromancers. Hurls a giant fire orb. The blazing fire orb explodes on impact, dealing fire damage to the surrounding area. They say that once a pyromancer learns this spell, their understanding of the flame deepens, together with a yearning for it.",
      "summary": "Pyromancy · 1 slot · Req INT 8 / FTH 8",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 8,
        "fth": 8
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/fire-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-fire-surge",
      "name": "Fire Surge",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Pyromancy of Cornyx of the Great Swamp. Emits a constant stream of fire. Cornyx is a venerable pyromancer of an older mold, said to have restored a number of spells lost to the past, amongst which this is the most well-known.",
      "summary": "Pyromancy · 1 slot · Req INT 6 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 6,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/fire-surge.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-fire-whip",
      "name": "Fire Whip",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Primal pyromancy taught by Quelana, daughter of the Witch of Izalith. Sweeps foes with a fire whip. The caster manipulates the flames at will, making this an extremely difficult spell to use. Pyromancy is at once the knowledge of controlling flame, and the knowledge that control is impossible.",
      "summary": "Pyromancy · 1 slot · Req INT 13 / FTH 8",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 13,
        "fth": 8
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/fire-whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-fireball",
      "name": "Fireball",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Pyromancer",
      "loreQuote": "Elementary pyromancy that is often the first learned. Hurls a fireball. To use pyromancies, equip a pyromancy flame and attune a pyromancy at a bonfire.",
      "summary": "Pyromancy · 1 slot · Req INT 6 / FTH 6",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 6,
        "fth": 6
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/fireball.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-firestorm",
      "name": "Firestorm",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Primal pyromancy taught by Quelana, a daughter of the Witch of Izalith. Surrounds the caster with multiple pillars of flame. The raging storm is indiscriminate; such is the intrinsic horror of the flame.",
      "summary": "Pyromancy · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds3/spells/firestorm.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-flame-fan",
      "name": "Flame Fan",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "Desert Pyromancer Zoey",
      "loreQuote": "Pyromancy of Zoey, descendant of the desert pyromancers. Use repeatedly to brush the fan left and right. Zoey possessed true beauty, as did all the desert pyromancers, but hers did not poison, and so she became the unassuming queen of the feeble ones.",
      "summary": "Pyromancy · 1 slot · Req INT 15 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/flame-fan.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-flash-sweat",
      "name": "Flash Sweat",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Unique pyromancy of the Great Swamp associated with Carmina. Intense sweating increases fire damage absorption. An influential pyromancy that internalizes flame, likely forming the foundation for many subsequent spells.",
      "summary": "Pyromancy · 1 slot · Req INT 6 / FTH 6",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 6,
        "fth": 6
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/flash-sweat.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-floating-chaos",
      "name": "Floating Chaos",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Ashes of Ariandel",
      "area": "Livid Pyromancer Dunnel",
      "loreQuote": "Pyromancer Dunnel was fascinated by this ceremonial art employed by the clerics of the Smouldering Lake. Summons a fire-spitting chaos orb. Chaos burns away in the blink of an eye, but was the primordial life born in the Bed of Chaos, and a grievous symbol of Izalith's sin.",
      "summary": "Pyromancy · 1 slot · Req INT 16 / FTH 16",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
        "fth": 16
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/floating-chaos.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-force",
      "name": "Force",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cleric",
      "loreQuote": "Elementary miracle among clerics. Creates a shockwave. While it inflicts no direct damage, this miracle propels foes back, staggering them. Can also defend against incoming arrows.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/force.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-frozen-weapon",
      "name": "Frozen Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Ashes of Ariandel",
      "area": "Giant Flies",
      "loreQuote": "One of the spells left behind by the young sorcerer Sulyvahn before leaving the Painted World. Imbues right-hand weapon with frost. Sulyvahn was born and raised inside the painting yet had little use for his frigid homeland, since he had not yet experienced loss.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/frozen-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-gnaw",
      "name": "Gnaw",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Dark miracle taught in the Cathedral of the Deep. Summons insect swarm to feast on foes. These insects which lurk in the Deep have tiny jaws lined with fangs to tear open the skin and burrow into the flesh in the blink of an eye, causing intense bleeding.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/gnaw.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-chaos-fire-orb",
      "name": "Great Chaos Fire Orb",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Art of the Flame of Chaos, from Ancient Izalith. Hurls a great chaos fire orb. Chaotic flame melts even great boulders, and creates a brief surge of molten lava on impact. The Witch of Izalith and her daughters birthed the Flame of Chaos, but it devoured them along with their home.",
      "summary": "Pyromancy · 2 slots · Req INT 0 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/great-chaos-fire-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-combustion",
      "name": "Great Combustion",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Pyromancy which improves upon Combustion. Creates a powerful, giant flame in hand. A very powerful, yet simple spell to use. Pyromancy is to at once know fear and longing, the resultant power of which depends on both the caster's intelligence and faith.",
      "summary": "Pyromancy · 1 slot · Req INT 10 / FTH 10",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/great-combustion.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-deep-soul",
      "name": "Great Deep Soul",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Aldrich Faithful",
      "loreQuote": "Sorcery which improves upon Deep Soul. Fires powerful darkened soul dregs. Archdeacon McDonnell, a sorcerer himself, delighted in the cathedral's stagnating souls. For him, they represented the glorious bedrock of this world.",
      "summary": "Dark Sorcery · 1 slot · Req INT 20 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 20,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-deep-soul.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-farron-dart",
      "name": "Great Farron Dart",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery which improves upon Farron Dart. Fires a more powerful soul dart. Entrusted to the leader of the Legion's acolytes, and apparently a sorcery of his daughter, Heysel, that was refined by a Crystal Sage.",
      "summary": "Sorcery · 1 slot · Req INT 23 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 23,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-farron-dart.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-heal",
      "name": "Great Heal",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Glorious miracle used by high-ranking clerics. Restores a large amount of HP for self and those in the vicinity. Only a select few have learned to recite the epic tale in its entirety, but those who do are amply rewarded.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds3/spells/great-heal.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-heavy-soul-arrow",
      "name": "Great Heavy Soul Arrow",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery which improves upon Heavy Soul Arrow. Fires a more powerful heavy soul arrow Sorceries are a logical discipline; their strength influenced by the caster's intelligence.",
      "summary": "Sorcery · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-heavy-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-lightning-spear",
      "name": "Great Lightning Spear",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Warrior of Sunlight",
      "loreQuote": "Primal account of Lightning Spear, which tells of an ancestral dragonslayer. Hurls a giant lightning spear. Gwyn, the First Lord, slew dragons with his sunlight spear, a tradition upheld by his firstborn and the greatspear he wielded.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/great-lightning-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-magic-barrier",
      "name": "Great Magic Barrier",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "loreQuote": "The tale which was later interpreted as Magic Barrier. Greatly increases the magic damage absorption by covering the body in a strong white protective coating. Said to be a tale of Havel the Rock, arch enemy of Seath the Scaleless. Havel despised magic, and was never complacent in preparing means to counter it.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/great-magic-barrier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-magic-shield",
      "name": "Great Magic Shield",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Corpse Grub",
      "loreQuote": "Sorcery which improves upon Magic Shield. Greatly reinforces left shield with magic. Only sorcerer-swordsmen with special duties are permitted the use of this spell, which temporarily grants even the smallest of shields fortitude more akin to that of a greatshield.",
      "summary": "Sorcery · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-magic-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-magic-weapon",
      "name": "Great Magic Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "Sorcery which improves upon Magic Weapon. Greatly reinforces right weapon with magic. Only sorcerer-swordsmen with special duties are permitted use of this spell. The azure blade is said to cut down heavily armored knights with ease.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "buff",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-soul-arrow",
      "name": "Great Soul Arrow",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery which improves upon Soul Arrow. Fires a more powerful soul arrow. Many sorceries inflict magic damage, making them effective against iron armor, tough scales, and other physically resilient materials.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-great-soul-dregs",
      "name": "Great Soul Dregs",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "A sorcery that fires great dark soul dregs that have stewed for ages, far within the deep. This sorcery is the highest form of Deep Soul. Some of the murkmen who rise from the depths are possessed by soul dregs, which have a grave likeness to the human form.",
      "summary": "Dark Sorcery · 1 slot · Req INT 40 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 40,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/great-soul-dregs.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-heal",
      "name": "Heal",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cleric",
      "loreQuote": "Elementary miracle cast by clerics. Restores HP for self and those in the vicinity. To use miracles, equip a talisman or sacred chime and attune a miracle at a bonfire.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/heal.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-heal-aid",
      "name": "Heal Aid",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Herald",
      "loreQuote": "Miracle imparted as charity to those of little faith. Slightly restores HP. To use miracles, equip a talisman or sacred chime and attune a miracle at a bonfire.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 8",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 8
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/heal-aid.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-heavy-soul-arrow",
      "name": "Heavy Soul Arrow",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Sorcerer class",
      "loreQuote": "Elementary, yet practical sorcery from long ago. Fires a heavy soul arrow. Offers greater power but slower casting time, entailing a vulnerability that makes this sorcery trickier to handle.",
      "summary": "Sorcery · 1 slot · Req INT 13 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 13,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/heavy-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-hidden-body",
      "name": "Hidden Body",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden sorceries. Turns body nigh on invisible. Although perfect invisibility is unachievable due to the risk of dissipation, the caster need only stand still for a moment to blend in to environs with astounding camouflage.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/hidden-body.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-hidden-weapon",
      "name": "Hidden Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden sorceries. Turns right weapon invisible. The weapon itself undergoes no inherent changes. Effective use of this, like any tool, perhaps, is reliant upon the ingenuity of its caster.",
      "summary": "Sorcery · 1 slot · Req INT 12 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/hidden-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-homeward",
      "name": "Homeward",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught to traveling clerics. Returns caster to the last bonfire used for resting, or to the bonfire in the shrine. It would normally link to one's homeland, only the curse of the Undead has twisted its power, redirecting casters to a bonfire. Perhaps for the Undead, the bonfire serves as home.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/homeward.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-homing-crystal-soulmass",
      "name": "Homing Crystal Soulmass",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sharpens Homing Soulmass via crystallization. Releases homing crystal soulmass. Crystal soulmass has piercing qualities. According to the Crystal Sages, old Big Hat achieved enlightment within the Regal Archives where he came to find the quintessence of sorcery in the facets of a certain crystal.",
      "summary": "Sorcery · 1 slot · Req INT 30 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 30,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/homing-crystal-soulmass.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-homing-soulmass",
      "name": "Homing Soulmass",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery developed by Big Hat Logan, the great sorcerer who left the Dragon School in an age long past. Releases homing soulmass. This sorcery may offer a clue as to what Logan sought, but further investigation suggests its attraction to living things mirrors the nature of the dark.",
      "summary": "Sorcery · 1 slot · Req INT 20 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 20,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/homing-soulmass.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-iron-flesh",
      "name": "Iron Flesh",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "poisonous",
      "loreQuote": "Pyromancy that internalizes flame. Iron flesh boosts damage absorption and resistance, but significantly increases weight. Not advisable for walking in marshlands, perhaps resulting in its obsolescence in the Great Swamp.",
      "summary": "Pyromancy · 1 slot · Req INT 8 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 8,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/iron-flesh.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lifehunt-scythe",
      "name": "Lifehunt Scythe",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of Aldrich",
      "loreQuote": "Miracle of Aldrich, Devourer of Gods. Steals HP of foes using an illusory scythe. Aldrich dreamt as he slowly devoured the God of the Darkmoon. In this dream, he perceived the form of a young, pale girl in hiding.",
      "summary": "Dark Miracle · 1 slot · Req INT 0 / FTH 22",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 22
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds3/spells/lifehunt-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lightning-arrow",
      "name": "Lightning Arrow",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "The few female knights who served in the age of the gods used this miracle for dragonslaying. Draw lightning bow to fire a lightning arrow. The lightning arrows offer a great improvement to the range of the spears, and were said to have been used to pierce the eyes of the dragons from afar. But remember, beautiful stories are always marked by embellishment.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 35",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 35
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "fire",
        "lightning"
      ],
      "image": "./assets/ds3/spells/lightning-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lightning-blade",
      "name": "Lightning Blade",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Miracle allegedly wielded by a certain dragonslayer knight in the Age of Gods. Reinforces right weapon with lightning. Tales of dragonslayers are now a rare thing, told only in fragments and whispers in remote regions.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/lightning-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lightning-spear",
      "name": "Lightning Spear",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "Miracle allegedly used by Warriors of Sunlight. Hurls a lightning Spear. The spears inflict lightning damage, providing an effective counter to magic or fire. Especially powerful against metal armor and dragons.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 20",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 20
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "fire",
        "lightning"
      ],
      "image": "./assets/ds3/spells/lightning-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lightning-stake",
      "name": "Lightning Stake",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Carthus Sand Worm",
      "loreQuote": "A lost dragonslaying miracle. Strikes with a stake of lightning. This tale describes the lost practices of ancient dragonslayers, who found that in order to pierce dragonscale, lightning should not be hurled as a bolt, but rather be thrust as a stake directly into the dragon's hide, to be truly effective.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 35",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 35
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/lightning-stake.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-lightning-storm",
      "name": "Lightning Storm",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Soul of the Nameless King",
      "loreQuote": "Miracle of the Nameless King, ally to the ancient dragons. Calls forth furious bolts of lightning. Once a slayer of dragons, the former king and wargod tamed a Stormdrake, on which he led a lifetime of battle. This miracle is likely a tale of their bond.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 45",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 45
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "fire",
        "lightning",
        "aoe"
      ],
      "image": "./assets/ds3/spells/lightning-storm.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-magic-barrier",
      "name": "Magic Barrier",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle of clerics who wield weapons. Increases magic damage absorption by covering the body in a white protective coating. There was a short period in history where clerics and sorcerers opposed one another. Thus it became necessary for even simple clerics to have some means of opposing magic.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/magic-barrier.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-magic-shield",
      "name": "Magic Shield",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Yoel of Londor",
      "loreQuote": "Sorcery for casters who wield swords. Reinforces left shield with magic. Shields augmented by magic have higher stability and damage absorption. Even the smallest of shields can be toughened considerably with the use of this spell.",
      "summary": "Sorcery · 1 slot · Req INT 10 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/magic-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-magic-weapon",
      "name": "Magic Weapon",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Yoel of Londor",
      "loreQuote": "Sorcery for casters who wield swords. Reinforces right weapon with magic. The power of the sorcerer-swordsmen of Vinheim is predicated upon this and Magic Shield Many warriors learnt sorcery just for this enchantment.",
      "summary": "Sorcery · 1 slot · Req INT 10 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-med-heal",
      "name": "Med Heal",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle superior to Heal. Restores moderate HP for self and those in the vicinity. Miracles are fruit of the study of divine tales, a blessing received from the gods, through acts of prayer. Miracle strength depends on the caster's faith.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds3/spells/med-heal.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-old-moonlight",
      "name": "Old Moonlight",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "Soul of Darkeater Midir",
      "loreQuote": "A memory of an old sword found deep within Midir. This sorcery uses souls to grant form to the thought, and attack with it. Attacks are coupled with lightwaves, and sustaining the stance before attacking increases their speed and potency. The sword is named after moonlight, but it is slightly different than the one fashioned of the paledrake Seath. Perhaps it is rooted in an older memory, from not long after the Beginning.",
      "summary": "Sorcery · 1 slot · Req INT 25 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 25,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/old-moonlight.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-pestilent-mist",
      "name": "Pestilent Mist",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Sorcery",
      "school": "Dark Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Highly dangerous sorcery employed by Dragon School spooks. Only taught to trusted members. Releases dense mist that eats away at HP. Beware, as the caster is not immune to its effect. A body caught in the silent mist cloud lies still, while the face twists in a tortured scream. The names of these learned sorcerers became feared for this gruesome spectacle.",
      "summary": "Dark Sorcery · 1 slot · Req INT 30 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 30,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark sorcery",
        "dark",
        "magic",
        "aoe"
      ],
      "image": "./assets/ds3/spells/pestilent-mist.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-poison-mist",
      "name": "Poison Mist",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Unique pyromancy crafted by Eingyi, a heretic inhabiting the Great Swamp long ago. Creates a poison mist. Eingyi was driven from the Great Swamp, however his pyromancy continues to succeed him. Perhaps dwellers of the Great Swamp were reminded that their very existence is one rooted in heresy.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 10",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark"
      ],
      "image": "./assets/ds3/spells/poison-mist.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-power-within",
      "name": "Power Within",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Grand Archives",
      "loreQuote": "Forbidden pyromancy amongst those who internalize flame. Temporarily boost attack, but gradually lose HP. A pyromancer fears the flame. However, this fear subsides once it is accepted as a substitute for strength.",
      "summary": "Pyromancy · 1 slot · Req INT 10 / FTH 10",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/power-within.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-profaned-flame",
      "name": "Profaned Flame",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Pyromancy deriving from the Profaned Flame. Engulfs foes at range and burns them to ashes. The Profaned Capital was consumed by fire after Yhorm the Giant became a Lord of Cinder. The fire, born of the sky, is said to have incinerated naught but human flesh.",
      "summary": "Pyromancy · 1 slot · Req INT 25 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 25,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/profaned-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-profuse-sweat",
      "name": "Profuse Sweat",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cornyx of the Great Swamp",
      "loreQuote": "Advanced pyromancy that internalizes flame, associated with Carmina. Profuse sweating temporarily boosts resistance to bleeding, poison, frost and curses. The yellowish sweat cures all kinds of ailments.",
      "summary": "Pyromancy · 1 slot · Req INT 6 / FTH 6",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 6,
        "fth": 6
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/profuse-sweat.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-projected-heal",
      "name": "Projected Heal",
      "game": "ds3",
      "category": "spell",
      "subType": "miracle",
      "school": "miracle",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "A miracle discovered in the last days of Lothric. Toss a light that heals those near the point of impact. Even those who had forgotten the caress and bounty of the Princess of Sunlight did their best to recall her image. The stories spun about her were most certainly childish, and yet gravely sincere.",
      "summary": "miracle · 1 slot · Req INT 0 / FTH 28",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 28
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "fire",
        "lightning",
        "aoe"
      ],
      "image": "./assets/ds3/spells/projected-heal.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-rapport",
      "name": "Rapport",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Advanced pyromancy of Quelana, a daughter of the Witch of Izalith. Charms the enemy, making them temporary ally. The living are lured by flame, and this tendency is elemental to the art of pyromancy.",
      "summary": "Pyromancy · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/rapport.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-repair",
      "name": "Repair",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden sorceries. Repairs equipped weapons and armor. Includes weapons with exhausted durability. While the effects of this spell are rather subtle, its foundations are a well-guarded secret. Light is time, and the reversal of its effects is a forbidden art.",
      "summary": "Sorcery · 1 slot · Req INT 15 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 15,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/repair.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-replenishment",
      "name": "Replenishment",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle once cherished by cleric knights. Gradually restores HP. Replenishment is a relic of the old Lloyd faith, whose cleric knights were unfaltering in battle.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds3/spells/replenishment.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-sacred-flame",
      "name": "Sacred Flame",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Pyromancy taught among savages. Flame burrows inside foes and ignites. Originally used in a ceremony for cleansing sacrificial impurities, thereby lending the spell its name. As barbaric as it seems, this may in fact be quite fitting for the savage pyromancers who consider themselves servants of the divine.",
      "summary": "Pyromancy · 1 slot · Req INT 8 / FTH 8",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 8,
        "fth": 8
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/sacred-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-sacred-oath",
      "name": "Sacred Oath",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Warrior of Sunlight",
      "loreQuote": "Miracle of those chosen by the Sunlight covenant. Temporarily boosts attack and damage absorption for self and those in the vicinity. This is the tale of the Sun's firstborn, his faithful first knight, and the brave dragonslayer who served them both.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 28",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 28
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/sacred-oath.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-seek-guidance",
      "name": "Seek Guidance",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Miracle of stray souls. Displays more help from other worlds and reveals summon signs without using an ember. Faith serves as a guide for clerics, meaning they should have no need for secondhand wisdom. Be that as it may, this miracle has been passed down from soul to soul, providing a tiny ray of hope for the lost.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 12",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 12
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/seek-guidance.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-seething-chaos",
      "name": "Seething Chaos",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "The Ringed City",
      "area": "Soul of the Demon Prince",
      "loreQuote": "The last flame lit by the demon prince. This pyromancy hurls a clump of chaos. Upon impact, this clump of chaos seethes wildly, condenses briefly, then explodes violently.",
      "summary": "Pyromancy · 1 slot · Req INT 18 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/seething-chaos.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-snap-freeze",
      "name": "Snap Freeze",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Ashes of Ariandel",
      "area": "Depth of the Painting",
      "loreQuote": "One of the spells left behind by the young sorcerer Sulyvahn before leaving the Painted World. Creates a cloud of near-freezing mist. Sulyvahn was born and raised inside the painting, yet had little use for his frigid homeland, since he had not yet experienced loss.",
      "summary": "Sorcery · 1 slot · Req INT 18 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 18,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "buff",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/snap-freeze.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-soothing-sunlight",
      "name": "Soothing Sunlight",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of the Dancer",
      "loreQuote": "Special miracle granted to the maidens of the Princess of Sunlight. Restores a large amount of HP for self and those in the general area. The miracles of Gwynevere, the princess cherished by all, bestow their blessing on a great many warriors.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 45",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 45
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "heal",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds3/spells/soothing-sunlight.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-soul-arrow",
      "name": "Soul Arrow",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Sorcerer class",
      "loreQuote": "Elementary sorcery. Fires a soul arrow. To use sorceries, equip a staff and attune a sorcery at a bonfire.",
      "summary": "Sorcery · 1 slot · Req INT 10 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-soul-greatsword",
      "name": "Soul Greatsword",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Yoel of Londor",
      "loreQuote": "Sorcery developed for sorcerer-swordsman. Attacks with a greatsword formed from souls. The ephemeral blade only exists as an extension of the caster, but its power is said to rival that of physical greatswords. Even the most obstinate magic purists may resort to this spell in times of crisis.",
      "summary": "Sorcery · 1 slot · Req INT 22 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 22,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "heal",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/soul-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-soul-spear",
      "name": "Soul Spear",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Sorcery developed by Big Hat Logan, the great sorcerer who left the Dragon School in an age long past. Fires a soul spear. The spear boasts superior penetrating power, and is testament to Logan's strength in battle.",
      "summary": "Sorcery · 1 slot · Req INT 32 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 32,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/soul-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-soul-stream",
      "name": "Soul Stream",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Boreal Outrider Knight",
      "loreQuote": "Sorcery imparted by the first of the Scholars, when Lothric and the Grand Archives were but young. Fires a torrential volley of souls. The first of the Scholars doubted the linking of the fire, and was alleged to be a private mentor to the Royal Prince.",
      "summary": "Sorcery · 2 slots · Req INT 45 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 45,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/soul-stream.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-spook",
      "name": "Spook",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Assassin",
      "loreQuote": "Sorcery developed by a certain surreptitious sorcerer at Vinheim Dragon School. Masks noises of the caster and prevents fall damage. Their mastery of this sorcery alone allows Vinheim spooks to demand handsome payment for their services.",
      "summary": "Sorcery · 1 slot · Req INT 10 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/spook.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-sunlight-spear",
      "name": "Sunlight Spear",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of the Lords",
      "loreQuote": "Miracle of Gwyn, the First Lord. Hurls a sunlight spear. The tales of Gwyn's Archdragon hunts describe the inception of the Age of Fire.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 40",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 40
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "fire",
        "lightning"
      ],
      "image": "./assets/ds3/spells/sunlight-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-tears-of-denial",
      "name": "Tears of Denial",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Irina of Carim",
      "loreQuote": "Miracle taught by Morne, the Archbishop's apostle. Grants one chance to endure when HP reaches 0. Intended to grant the dying a few moments for a final farewell. Tears are shed for the sake of the living, more so than the deceased.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/tears-of-denial.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-toxic-mist",
      "name": "Toxic Mist",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "loreQuote": "Unique pyromancy of Eingyi that never gained currency in the Great Swamp. Creates an intense poison mist. Driven from the Great Swamp, they say that at the end of his journey, Eingyi happened upon a virulent poison and a young lady.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 15",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 15
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "heal",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/toxic-mist.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-twisted-wall-of-light",
      "name": "Twisted Wall of Light",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Orbeck of Vinheim",
      "loreQuote": "Lost sorcery from Oolacile, land of ancient golden sorceries. Distorts light in order to deflect magic. A closely-guarded light manipulation spell that contorts the very fabric of fundamental laws, negating magic by denying its claim to physicality.",
      "summary": "Sorcery · 1 slot · Req INT 27 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 27,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds3/spells/twisted-wall-of-light.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-vow-of-silence",
      "name": "Vow of Silence",
      "game": "ds3",
      "category": "spell",
      "subType": "Dark Miracle",
      "school": "Dark Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Irina",
      "loreQuote": "Miracle of the Sable Church of Londor. Prevents spells in the vicinity, including one's own. Members of the Sable Church are all trained swordsmen, each sworn only to their weapons as they bear the leaden silence of Londor.",
      "summary": "Dark Miracle · 2 slots · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dark miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds3/spells/vow-of-silence.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-warmth",
      "name": "Warmth",
      "game": "ds3",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Mound-makers",
      "loreQuote": "Peculiar pyromancy of the Mound-makers. Creates a gentle flame that restores HP on touch. They feared separation from the gods and sought a familial bond, perhaps leading to the creation of this flame of harmony.",
      "summary": "Pyromancy · 2 slots · Req INT 0 / FTH 25",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 25
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "pyromancy",
        "heal",
        "dark",
        "fire"
      ],
      "image": "./assets/ds3/spells/warmth.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-way-of-white-corona",
      "name": "Way of White Corona",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Ashes of Ariandel",
      "area": "Corvian Settlement",
      "loreQuote": "A lost Way of White miracle. Launches a white discus which slices into foes and returns to the conjurer. Long ago, when the imprints left by the gods were still deep, miracles of the Way of White existed alongside aureoles. Those who yearned for the long-lost aureoles fully believed that they would return, one day.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 18",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark"
      ],
      "image": "./assets/ds3/spells/way-of-white-corona.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-white-dragon-breath",
      "name": "White Dragon Breath",
      "game": "ds3",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Soul of Consumed Oceiros",
      "loreQuote": "Sorcery of the deluded Consumed King Oceiros. Emits crystal breath of Seath the Scaleless. Crystal breath has piercing qualities. Seath's research seemed to strike a chord with old Big Hat who, in his mad, disrobed state, made divine works such as this, his own. Oceiros was no doubt edified by this.",
      "summary": "Sorcery · 1 slot · Req INT 50 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 50,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
        "lightning": 0,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds3/spells/white-dragon-breath.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-spl-wrath-of-the-gods",
      "name": "Wrath of the Gods",
      "game": "ds3",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "Primal form of Force. Creates a powerful shockwave. Wrath of the Gods is an epic tale, while Force is but a woefully incomplete version of that yarn. This primal account of profound fury emits a shockwave that also inflicts damage.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 30",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 100,
        "dark": 100,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "miracle",
        "dark",
        "lightning",
        "aoe"
      ],
      "image": "./assets/ds3/spells/wrath-of-the-gods.webp",
      "isLandscape": false
    }
  ],
  "armor": [
    {
      "id": "ds3-arm-alva-set",
      "name": "Alva Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Karla",
      "loreQuote": "Protection of Alva, seeker of the spurned. This steel body armor was trimmed to reduce weight. To this day, troubadours sing of tales of the wandering knight Alva and his travels, and of his involvement with the saint and the witch. Needless to say, the songs traditionally end in tragedy.",
      "summary": "Medium Armor · Poise 22.03 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Alva Helm (DSIII).png",
        "Alva Helm (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 24.612,
        "magic": 19.2,
        "fire": 22.699,
        "lightning": 19.2,
        "dark": 21.771,
        "stability": 0,
        "poise": 22.03
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/alva-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-antiquated-plain-set",
      "name": "Antiquated Plain Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "Ordinary garb from an ancient land of sorcery. The gold embellishments betray a faint residue of magic, but this clothing was never intended for battle. When a mission visited the Ringed City long ago, one of its younger missionaries elected to stay behind. It was he who became the last recorded Spear of the Church.",
      "summary": "Light Armor · Poise 1.59 · Weight 6",
      "weight": 6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Category:The Ringed City: Armor",
        "Category:The Ringed City: Armor Sets"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 6.669,
        "magic": 21.839,
        "fire": 19.13,
        "lightning": 20.888,
        "dark": 21.145,
        "stability": 0,
        "poise": 1.59
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/antiquated-plain-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-antiquated-set",
      "name": "Antiquated Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Crown of Dusk",
      "loreQuote": "Dress sewn in long-lost fashion. The elaborately embroidered, ivory-colored silk is imbued with ancient magic power. No protection is offered by this garment, as it was never intended for battle.",
      "summary": "Light Armor · Poise 2.19 · Weight 7.3",
      "weight": 7.3,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Antiquated Gloves (Dark Souls III)",
        "Antiquated Skirt (Dark Souls III)",
        "File:Crown of Dusk (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 6.361,
        "magic": -2.861,
        "fire": 26.372,
        "lightning": 22.484,
        "dark": 24.672,
        "stability": 0,
        "poise": 2.19
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/antiquated-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-archdeacon-set",
      "name": "Archdeacon Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "White crown/Holy garb/Skirt worn by an Archdeacon of the Cathedral of the Deep. (Crown) Presented solely to delegates of the gods. Of the three Archdeacons of the Deep, one cast off his white crown and left the cathedral to stand by Aldrich. (Garb) A sign of the Way of White's highest rank. Of the three Archdeacons of the Deep, one stood over Aldrich's casket, with hope that he would return one day.",
      "summary": "Light Armor · Poise 7.51 · Weight 8.6",
      "weight": 8.6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Archdeacon White Crown.png",
        "Archdeacon White Crown",
        "File:Archdeacon Skirt.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 7.515,
        "magic": 23.188,
        "fire": 21.65,
        "lightning": 23.188,
        "dark": 25.3,
        "stability": 0,
        "poise": 7.51
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/archdeacon-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-assassins-set",
      "name": "Assassin's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Assassin",
      "loreQuote": "Soft leather armor worn by assassins who lurk in the shadows. The thick leather offers reasonable absorption without creating any undesired noise. A well-crafted piece of protection.",
      "summary": "Light Armor · Poise 8.1 · Weight 15",
      "weight": 15,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Assassin Hood.png",
        "Assassin Hood",
        "File:Assassin Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 16.699,
        "magic": 21.179,
        "fire": 23.192,
        "lightning": 19.423,
        "dark": 16.364,
        "stability": 0,
        "poise": 8.1
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/assassins-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-hand-set",
      "name": "Black Hand Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Attire of hunters known as the King's Black Hands. A black cape covers leather armor, shrouding the wearer in darkness. Black Hand was a title established to honor hunters who served successive kings. To date, no more than three such individuals have borne this distinction.",
      "summary": "Light Armor · Poise 8.29 · Weight 16.6",
      "weight": 16.6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Black Hand Hat.png",
        "Black Hand Hat",
        "File:Black Hand Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 17.655,
        "magic": 23.83,
        "fire": 24.484,
        "lightning": 19.423,
        "dark": 16.535,
        "stability": 0,
        "poise": 8.29
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-hand-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-iron-set",
      "name": "Black Iron Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Chest piece made of black iron, from the set of armor for which Knightslayer Tsorig was infamously known. Offers extensive and particularly effective protection from fire.",
      "summary": "Heavy Armor · Poise 39.49 · Weight 36.9",
      "weight": 36.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Black Iron Helm (DSIII).png",
        "Black Iron Helm (Dark Souls III)",
        "File:Black Iron Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 34.836,
        "magic": 24.848,
        "fire": 30.867,
        "lightning": 23.437,
        "dark": 25.08,
        "stability": 0,
        "poise": 39.49
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-iron-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-knight-set",
      "name": "Black Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Black Knights",
      "loreQuote": "Armor of the Black Knights who roam the lands. The Knights served the First Lord Gwyn, and followed him into the flame upon its linking. They became ash, but still wander the realms to this day.",
      "summary": "Medium Armor · Poise 29.99 · Weight 30.9",
      "weight": 30.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Black Knight Helm (DSIII).png",
        "Black Knight Helm (Dark Souls III)",
        "File:Black Knight Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 30.196,
        "magic": 21.868,
        "fire": 27.641,
        "lightning": 20.767,
        "dark": 23.717,
        "stability": 0,
        "poise": 29.99
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-leather-set",
      "name": "Black Leather Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Black dyed leather armor. Enables its wearer to hide in the shadows with silent finesse. The wearer of this fine attire was admired by friends and enemies alike, for his skills were unmatched, and his heart was true as gold. As their new owner, you have quite the shoes to fill.",
      "summary": "Light Armor · Poise 9.5 · Weight 13.9",
      "weight": 13.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Thief Mask (DaSIII).png",
        "Thief Mask (Dark Souls III)",
        "File:Black Leather Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 16.865,
        "magic": 16.689,
        "fire": 15.605,
        "lightning": 20.17,
        "dark": 16.056,
        "stability": 0,
        "poise": 9.5
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-set",
      "name": "Black Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Attire of the three mentors of the Sable Church of Londor. These maidens of a Primordial Serpent were renowned as founders of the Sable Church, which offered salvation for Hollows. It is apparent that the women in black were highly skilled fencers, capable of founding the Sable Church between just the three of them.",
      "summary": "Medium Armor · Poise 9.17 · Weight 18.2",
      "weight": 18.2,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Billed Mask.png",
        "Billed Mask"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 18.688,
        "magic": 19.664,
        "fire": 25.352,
        "lightning": 20.837,
        "dark": 24.608,
        "stability": 0,
        "poise": 9.17
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-black-witch-set",
      "name": "Black Witch Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "The Ringed City",
      "area": "hat",
      "loreQuote": "The purple garb of the witch Zullie, who intended to seduce Alva the Wayfarer, but eventually became his closest supporter, spending her entire life with him. It is said that Zullie the witch, who was never loved, nor loved another, experienced all manner of misfortune, and yet in the end, found her purpose in life.",
      "summary": "Medium Armor · Poise 1.29 · Weight 9.2",
      "weight": 9.2,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Black Witch Hat (Dark Souls III)",
        "Blindfold Mask",
        "File:Black Witch Hat (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.728,
        "magic": 27.225,
        "fire": 26.66,
        "lightning": 26.66,
        "dark": 27.787,
        "stability": 0,
        "poise": 1.29
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/black-witch-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-brass-set",
      "name": "Brass Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Armor of a knight once known as the Darkmoon. It is said this brass armor hides something hideous within. Something about its silhouette suggests femininity.",
      "summary": "Medium Armor · Poise 20.16 · Weight 25.3",
      "weight": 25.3,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Brass Helm (DSIII).png",
        "Brass Helm (Dark Souls III)",
        "File:Brass Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 26.486,
        "magic": 27.054,
        "fire": 20.483,
        "lightning": 14.517,
        "dark": 20.483,
        "stability": 0,
        "poise": 20.16
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/brass-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-brigand-set",
      "name": "Brigand Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Armor from a foreign land. Probably belonged to a brigand who met his match. In foreign lands, undead were banished to send a message to populace, and when the message was not heard, they banished the living, too.",
      "summary": "Light Armor · Poise 8.16 · Weight 14.9",
      "weight": 14.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Brigand Hood (DSIII).png",
        "Brigand Hood (Dark Souls III)",
        "File:Brigand Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 19.518,
        "magic": 14.492,
        "fire": 16.547,
        "lightning": 18.128,
        "dark": 14.492,
        "stability": 0,
        "poise": 8.16
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/brigand-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-catarina-set",
      "name": "Catarina Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Siegward of Catarina",
      "loreQuote": "Distinctively shaped armor worn by the Knights of Catarina. Often ridiculed for its onion-like shape, infuriating the country's proud knights, but the masterfully forged curved design makes it very effective for deflecting blows.",
      "summary": "Heavy Armor · Poise 43.81 · Weight 40.7",
      "weight": 40.7,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Catarina Helm (DSIII).png",
        "Catarina Helm (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 35.194,
        "magic": 23.609,
        "fire": 25.268,
        "lightning": 29.133,
        "dark": 26.003,
        "stability": 0,
        "poise": 43.81
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/catarina-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-cathedral-knight-set",
      "name": "Cathedral Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Cathedral Knight",
      "loreQuote": "Massive iron armor worn by knights serving the Cathedral of the Deep. Repulsive creatures of the deep are sure to attract the foolish, but the cathedral knights are prepared to meet such intruders head on with their more than ample might.",
      "summary": "Heavy Armor · Poise 41.96 · Weight 39.2",
      "weight": 39.2,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Cathedral Knight Helm.png",
        "Cathedral Knight Helm",
        "File:Cathedral Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 32.636,
        "magic": 27.903,
        "fire": 25.872,
        "lightning": 27.179,
        "dark": 23.904,
        "stability": 0,
        "poise": 41.96
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/cathedral-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-chain-set",
      "name": "Chain Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of thin interlinking rings of steel. Popular due to its ease of crafting, respectable damage absorption, and light weight. Knights may favor imposing armor, but for warriors on the battlefield, that which keep them alive is armor enough.",
      "summary": "Medium Armor · Poise 14.01 · Weight 20.3",
      "weight": 20.3,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Chain Helm (DSIII).png",
        "Chain Helm (Dark Souls III)",
        "File:Chain Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 21.964,
        "magic": 18.297,
        "fire": 14.86,
        "lightning": 11.129,
        "dark": 19.596,
        "stability": 0,
        "poise": 14.01
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/chain-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-cleric-set",
      "name": "Cleric Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Starting equipment",
      "loreQuote": "Garb worn by a cleric turned undead. Unmistakable vibrant blue robes. It is said that they were entrusted with a duty, still its nature is yet to be revealed. They bore large covers on their backs to ensure they would not become seedbeds for spreading darkness.",
      "summary": "Light Armor · Poise 3.07 · Weight 11",
      "weight": 11,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Starting Armor Sets (Dark Souls III)",
        "File:Cleric Hat.png",
        "Cleric Hat"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 9.948,
        "magic": 25.035,
        "fire": 21.534,
        "lightning": 25.221,
        "dark": 25.536,
        "stability": 0,
        "poise": 3.07
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/cleric-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-conjurator-set",
      "name": "Conjurator Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Great Swamp Pyromancy Tome",
      "loreQuote": "Attire of traveling conjurators. Conjurators were the predecessors to pyromancers, and spent their lives roaming the lands. No wonder their attire was designed to protect them from fire, poison, and other threats of nature.",
      "summary": "Light Armor · Poise 2.77 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Conjurator Hood.png",
        "Conjurator Hood",
        "File:Conjurator Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.163,
        "magic": 23.614,
        "fire": 27.059,
        "lightning": 26.493,
        "dark": 24.605,
        "stability": 0,
        "poise": 2.77
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/conjurator-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-cornyxs-set",
      "name": "Cornyx's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "loreQuote": "Attire of Cornyx, pyromancer of the Great Swamp. In the Great Swamp, it was customary to adorn oneself with articles of nature. Cornyx favored the use of raven feathers. Ravens are said to have once been Firelink messengers, guiding the undead to the land of ancient gods.",
      "summary": "Light Armor · Poise 6.98 · Weight 8.4",
      "weight": 8.4,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Cornyx's Skirt",
        "File:Cornyx's Skirt.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 7.326,
        "magic": 25.042,
        "fire": 25.961,
        "lightning": 24.236,
        "dark": 25.296,
        "stability": 0,
        "poise": 6.98
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/cornyxs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-court-sorcerer-set",
      "name": "Court Sorcerer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "loreQuote": "Robe worn by court sorcerers of the Profaned Capital. The formal gold stitching suggests they may have also been oracles. There are many sorcerers who claim heirship to the great sage \"Big Hat\" Logan, and the Profaned Capital houses one of two leading schools.",
      "summary": "Light Armor · Poise 3.27 · Weight 8.9",
      "weight": 8.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Court Sorcerer Hood.png",
        "Court Sorcerer Hood",
        "File:Court Sorcerer Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 7.504,
        "magic": 24.612,
        "fire": 23.04,
        "lightning": 26.737,
        "dark": 26.25,
        "stability": 0,
        "poise": 3.27
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/court-sorcerer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-dancers-set",
      "name": "Dancer's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor worn by the Dancer of the Boreal Valley. The black eyes of the Pontiff eventually transformed the Dancer into a beastly creature, her armor fusing with her own hide.",
      "summary": "Light Armor · Poise 12.91 · Weight 16.9",
      "weight": 16.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Dancer's Crown.png",
        "Dancer's Crown",
        "File:Dancer's Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 20.924,
        "magic": 16.84,
        "fire": 12.703,
        "lightning": 17.565,
        "dark": 18.96,
        "stability": 0,
        "poise": 12.91
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/dancers-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-dark-set",
      "name": "Dark Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Darkwraiths",
      "loreQuote": "Armor of the Darkwraiths, relics of a small country that fell to the dark long ago. Looks as if it may crumble to dust at any moment. The Darkwraiths were the oldest of the Red Eye Invaders, and rumored to have served a Primordial Serpent.",
      "summary": "Medium Armor · Poise 18.85 · Weight 22.4",
      "weight": 22.4,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Dark Mask (DSIII).png",
        "Dark Mask (Dark Souls III)",
        "File:Dark Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.743,
        "magic": 19.873,
        "fire": 16.652,
        "lightning": 9.662,
        "dark": 19.53,
        "stability": 0,
        "poise": 18.85
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/dark-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-deacon-set",
      "name": "Deacon Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Deacon",
      "loreQuote": "Robe worn by deacons of the Cathedral of the Deep. The deep red pigment denotes the blessing of fire. In time, those dedicated to sealing away the horrors of the Deep succumbed to their very power. It seems that neither tending to the flame, nor the faith, could save them.",
      "summary": "Light Armor · Poise 2.09 · Weight 5.8",
      "weight": 5.8,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Deacon Robe.png",
        "Deacon Robe",
        "File:Deacon Skirt.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 4.66,
        "magic": 18.45,
        "fire": 18.724,
        "lightning": 17.169,
        "dark": 19.45,
        "stability": 0,
        "poise": 2.09
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/deacon-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-desert-pyromancer-set",
      "name": "Desert Pyromancer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "loreQuote": "Garb of the desert pyromancers, who once walked the halls of the Earthen Peak. It is said that the thin, burgundy cloth breathes with magic. Desert pyromancers, most of them female, were known for their great fans of flame, and enchanting looks. But what is enchanting can also be deadly, especially when clothed in such alluring garb.",
      "summary": "Light Armor · Poise 2.68 · Weight 7",
      "weight": 7,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Desert Pyromancer Hood.png",
        "Desert Pyromancer Hood",
        "File:Desert Pyromancer Gloves.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 9.839,
        "magic": 21.499,
        "fire": 23.502,
        "lightning": 24.946,
        "dark": 24.337,
        "stability": 0,
        "poise": 2.68
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/desert-pyromancer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-deserter-set",
      "name": "Deserter Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Deserter Armor",
      "loreQuote": "Common soldier's armor. Its insignia is worn beyond recognition. This musty, rusted hunk of metal befits one reduced to thievery.",
      "summary": "Light Armor · Poise 13.38 · Weight 16.3",
      "weight": 16.3,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Deserter Armor",
        "Deserter Trousers",
        "File:Steel Soldier Helm.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 19.131,
        "magic": 13.843,
        "fire": 14.673,
        "lightning": 11.655,
        "dark": 19.755,
        "stability": 0,
        "poise": 13.38
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/deserter-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-dragonscale-set",
      "name": "Dragonscale Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of a nameless king who was ally to the ancient dragons. The golden crown, buried amidst long strands of bristling ash, is said to closely resemble that of the First Lord.",
      "summary": "Medium Armor · Poise 24.78 · Weight 23.7",
      "weight": 23.7,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Golden Crown.png",
        "Golden Crown",
        "File:Dragonscale Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.084,
        "magic": 19.263,
        "fire": 25.19,
        "lightning": 14.102,
        "dark": 19.263,
        "stability": 0,
        "poise": 24.78
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/dragonscale-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-dragonslayer-set",
      "name": "Dragonslayer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "The Nameless King",
      "loreQuote": "Golden lion armor associated with Dragonslayer Ornstein, from the age of gods, and imbued with the strength of lightning. In the dragonless age, this knight, who long guarded the ruined cathedral, left the land in search of the nameless king.",
      "summary": "Heavy Armor · Poise 34.3 · Weight 31.6",
      "weight": 31.6,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Dragonslayer Helm (DSIII).png",
        "Dragonslayer Helm"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 29.041,
        "magic": 24.001,
        "fire": 25.886,
        "lightning": 25.886,
        "dark": 19.683,
        "stability": 0,
        "poise": 34.3
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/dragonslayer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-drakeblood-set",
      "name": "Drakeblood Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Consumed King's Garden",
      "loreQuote": "Armor of the Drakeblood Knights, worshippers of the blood of dragons. The red cloth is said to symbolize their yearning for blood. Dragon worship has captured the hearts and minds of warriors across the lands for many ages. Perhaps such warriors are attracted to doctrines of few words.",
      "summary": "Heavy Armor · Poise 31.59 · Weight 32.9",
      "weight": 32.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Drakeblood Helm (DSIII).png",
        "Drakeblood Helm (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.709,
        "magic": 25.693,
        "fire": 24.625,
        "lightning": 22.791,
        "dark": 22.791,
        "stability": 0,
        "poise": 31.59
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/drakeblood-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-drang-set",
      "name": "Drang Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Armor of the Drang Knights, proclaimed descendants of the land known for the legend of the Linking of the Fire. Fine protection that is both light and strong, having been reinforced with rare geisteel. The Drang knights were once feared sellswords, until treason meant descending into the abyss, and they were separated forever.",
      "summary": "Light Armor · Poise 2.38 · Weight 11",
      "weight": 11,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Drang Armor.png",
        "Drang Armor",
        "File:Drang Gauntlets.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 15.378,
        "magic": 17.081,
        "fire": 13.355,
        "lightning": 19.043,
        "dark": 17.081,
        "stability": 0,
        "poise": 2.38
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/drang-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-eastern-armor-set",
      "name": "Eastern Armor Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Distinctive armor made in an Eastern land. The exquisite craftsmanship and artistic design made these prized pieces in the collection of any nobleman. Offers excellent damage absorption, particularly from slashing attacks from katanas, which are commonly encountered threats in battles fought in the East.",
      "summary": "Medium Armor · Poise 21.22 · Weight 22.6",
      "weight": 22.6,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Eastern Helm (DSIII).png",
        "Eastern Helm (Dark Souls III)",
        "File:Eastern Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 22.685,
        "magic": 15.536,
        "fire": 23.124,
        "lightning": 13.922,
        "dark": 14.714,
        "stability": 0,
        "poise": 21.22
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/eastern-armor-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-elite-knight-set",
      "name": "Elite Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor said to have been given to elite knights of fallen Astora. The mere mention of Astora invoked wistful pangs, and perhaps it was such a dream that drew Anri to this faraway home known only by name.",
      "summary": "Medium Armor · Poise 21.03 · Weight 24.3",
      "weight": 24.3,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Elite Knight Helm (DSIII).png",
        "Elite Knight Helm (Dark Souls III)",
        "File:Elite Knight Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.952,
        "magic": 20.789,
        "fire": 23.072,
        "lightning": 16.712,
        "dark": 19.59,
        "stability": 0,
        "poise": 21.03
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/elite-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-evangelist-set",
      "name": "Evangelist Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Evangelist",
      "loreQuote": "Robe of an evangelist sent from the cathedral. These teachers, all women, came to enlighten inhabitants of the Undead Settlement and sent carriers on the path of sacrifice.",
      "summary": "Medium Armor · Poise 18.19 · Weight 22.4",
      "weight": 22.4,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Evangelist Hat.png",
        "Evangelist Hat",
        "File:Evangelist Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 22.717,
        "magic": 22.283,
        "fire": 24.785,
        "lightning": 23.152,
        "dark": 15.696,
        "stability": 0,
        "poise": 18.19
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/evangelist-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-executioner-set",
      "name": "Executioner Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Steel armor of Horace the Hushed, who took a liking to its cold, bulky insides. The original owner was said to be a corrupt executioner, who was killed and stripped of his armor. Horace is one of only two children to escape Aldrich's clutches.",
      "summary": "Heavy Armor · Poise 39.98 · Weight 38",
      "weight": 38,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Executioner Helm (DSIII).png",
        "Executioner Helm (Dark Souls III)",
        "File:Executioner Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 34.989,
        "magic": 26.737,
        "fire": 28.041,
        "lightning": 22.699,
        "dark": 26.174,
        "stability": 0,
        "poise": 39.98
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/executioner-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-exile-set",
      "name": "Exile Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of the watchdogs of Farron's Keep. After the Legion's Watchers became Lords of Cinder, the wolf blood dried up, and Farron was consumed by a festering wood. Within the wood, an emaciated old wolf commands watchdogs to defend the sanctity of sleeping warriors.",
      "summary": "Heavy Armor · Poise 43.17 · Weight 40.3",
      "weight": 40.3,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Exile Mask.png",
        "Exile Mask"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 35.052,
        "magic": 25.011,
        "fire": 28.262,
        "lightning": 24.637,
        "dark": 25.83,
        "stability": 0,
        "poise": 43.17
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/exile-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-fallen-knight-set",
      "name": "Fallen Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "loreQuote": "Armor of an order of fallen knights who disbanded and fled, but met untimely deaths. The drab, tattered cloth conceals tough, black metal which provides dependable protection from fire. It is just possible to make out the majestic gold engravings on its surface.",
      "summary": "Medium Armor · Poise 17.97 · Weight 22.2",
      "weight": 22.2,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Fallen Knight Helm.png",
        "Fallen Knight Helm"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.343,
        "magic": 17.612,
        "fire": 25.573,
        "lightning": 21.414,
        "dark": 18.084,
        "stability": 0,
        "poise": 17.97
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/fallen-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-faraam-set",
      "name": "Faraam Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor named after a god of war. The armor of the Forossa Lion Knights was preserved even after the destruction of their homeland, and is mentioned in numerous legends, alongside the names of those who are said to have gone beyond death.",
      "summary": "Heavy Armor · Poise 32.57 · Weight 30.4",
      "weight": 30.4,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Faraam Helm (DSIII).png",
        "Faraam Helm (Dark Souls III)",
        "File:Faraam Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.289,
        "magic": 21.664,
        "fire": 24.028,
        "lightning": 22.264,
        "dark": 22.264,
        "stability": 0,
        "poise": 32.57
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/faraam-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-fire-keeper-set",
      "name": "Fire Keeper Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Fire Keeper Soul",
      "loreQuote": "Robe worn by the guardian of the shrine. The Fire Keepers were robbed of light, to better serve as vessels for souls. Only those who cherish the writhing, searing darkness were given the keepers' black attire.",
      "summary": "Light Armor · Poise 2.59 · Weight 8.5",
      "weight": 8.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Fire Keeper Robe.png",
        "Fire Keeper Robe",
        "File:Fire Keeper Gloves.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.232,
        "magic": 16.371,
        "fire": 21.282,
        "lightning": 17.467,
        "dark": 22.563,
        "stability": 0,
        "poise": 2.59
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/fire-keeper-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-fire-witch-set",
      "name": "Fire Witch Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Fire Witch",
      "loreQuote": "Armor of witches who bore the Profaned Flame, now harrowed spirits of Irithyll. The witches who lead the Pontiff's Knights were originally ordained as holy knights. It was not long however, before their hearts were swallowed by the Profaned Flame.",
      "summary": "Medium Armor · Poise 18.39 · Weight 22.9",
      "weight": 22.9,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Fire Witch Helm.png",
        "Fire Witch Helm",
        "File:Fire Witch Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.546,
        "magic": 23.075,
        "fire": 24.216,
        "lightning": 16.078,
        "dark": 21.543,
        "stability": 0,
        "poise": 18.39
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/fire-witch-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-firelink-set",
      "name": "Firelink Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of the Soul of Cinder, a deific manifestation of the Lords of Cinder, who linked the First Flame. It resembles a knight's armor, but bears hideous burns and contortions. It exists as a symbol of the great Lords and the noble act of linking the fire, though it is no more than an empty husk.",
      "summary": "Medium Armor · Poise 16.96 · Weight 20.2",
      "weight": 20.2,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Firelink Helm.png",
        "Firelink Helm",
        "File:Firelink Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 22.483,
        "magic": 17.319,
        "fire": 23.473,
        "lightning": 16.372,
        "dark": 14.24,
        "stability": 0,
        "poise": 16.96
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/firelink-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-follower-set",
      "name": "Follower Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Ashes of Ariandel",
      "area": "Farron Follower",
      "loreQuote": "Armor worn by the Farron Followers. When a warrior of Farron fell to the Abyss, the tall, lean Followers, with their hollowed eyes, quietly appeared in groups to hunt them down. Farron and its Watchers fell to ruin, but the Followers survived as a wandering pack of Hollows.",
      "summary": "Light Armor · Poise 7.69 · Weight 14.3",
      "weight": 14.3,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Follower Helm.png",
        "Follower Helm",
        "File:Follower Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 16.014,
        "magic": 20.327,
        "fire": 17.809,
        "lightning": 20.714,
        "dark": 17.554,
        "stability": 0,
        "poise": 7.69
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/follower-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-grave-warden-set",
      "name": "Grave Warden Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Grave Wardens",
      "loreQuote": "Rotting, tattered robe. Attire of grave wardens at the Cathedral of the Deep. Grave wardens were tasked with disposing of the ever rising corpses that plagued the cathedral. Their clothes are utterly putrid, drenched in the blood and mucilage of their undertaking.",
      "summary": "Light Armor · Poise 1.79 · Weight 8.5",
      "weight": 8.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Grave Warden Hood.png",
        "Grave Warden Hood",
        "File:Grave Warden Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.168,
        "magic": 17.819,
        "fire": 17.819,
        "lightning": 21.782,
        "dark": 7.126,
        "stability": 0,
        "poise": 1.79
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/grave-warden-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-gundyrs-set",
      "name": "Gundyr's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Ancient chest piece of a set of cast iron armor, belonging to Champion Gundyr. Gundyr, or the Belated Champion, was bested by an unknown warrior. He then became sheath to a coiled sword in the hopes that someday, the first flame would be linked once more.",
      "summary": "Heavy Armor · Poise 44.37 · Weight 40",
      "weight": 40,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Gundyr's Helm.png",
        "Gundyr's Helm",
        "File:Gundyr's Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 31.972,
        "magic": 25.532,
        "fire": 26.431,
        "lightning": 25.28,
        "dark": 25.532,
        "stability": 0,
        "poise": 44.37
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/gundyrs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-harald-legion-set",
      "name": "Harald Legion Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "The Ringed City",
      "area": "Harald Legion Knight",
      "loreQuote": "Armor worn by the Harald Legion, who sought the dark soul. The armor sank into the dark with the legion, where their cavities bloated in grotesque displays, never again to fit any ordinarily-shaped body.",
      "summary": "Heavy Armor · Poise 31.28 · Weight 29.9",
      "weight": 29.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Harald Legion Armor.png",
        "Harald Legion Armor",
        "File:Harald Legion Gauntlets.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 28.669,
        "magic": 20.615,
        "fire": 20.792,
        "lightning": 20.319,
        "dark": 22.504,
        "stability": 0,
        "poise": 31.28
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/harald-legion-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-hard-leather-set",
      "name": "Hard Leather Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Greirat of the Undead Settlement",
      "loreQuote": "Armor made of thick, layered leather. Used by warriors of old, but one can still expect sound defense.",
      "summary": "Medium Armor · Poise 12.47 · Weight 18.7",
      "weight": 18.7,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Hard Leather Helm (DSIII).png",
        "Standard Helm (Dark Souls III)",
        "File:Hard Leather Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 19.746,
        "magic": 16.344,
        "fire": 17.841,
        "lightning": 12.656,
        "dark": 16.344,
        "stability": 0,
        "poise": 12.47
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/hard-leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-havels-set",
      "name": "Havel's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Stray Demon",
      "loreQuote": "Armor as if hewn from a giant boulder. Highly protective, but excessively heavy. The warriors who followed Havel the Rock never flinched, nor retreated from battle, crushing any foe that stood in their way.",
      "summary": "Heavy Armor · Poise 50.15 · Weight 56.9",
      "weight": 56.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Havel's Helm (DSIII).png",
        "Havel's Helm (Dark Souls III)",
        "File:Havel's Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 35.288,
        "magic": 27.63,
        "fire": 31.266,
        "lightning": 25.352,
        "dark": 27.63,
        "stability": 0,
        "poise": 50.15
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/havels-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-herald-set",
      "name": "Herald Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Herald",
      "loreQuote": "Steel armor with a pure white cape, the signature of Heralds of the Way of White. Protection made of steel has excellent physical absorption, but is found lacking against blunt strikes and lightning damage.",
      "summary": "Medium Armor · Poise 18.36 · Weight 20.5",
      "weight": 20.5,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Herald Gloves",
        "Herald Leggings",
        "File:Herald Helm.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 24.454,
        "magic": 17.83,
        "fire": 17.186,
        "lightning": 7.694,
        "dark": 16.242,
        "stability": 0,
        "poise": 18.36
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/herald-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-iron-dragonslayer-set",
      "name": "Iron Dragonslayer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "The Ringed City",
      "area": "Iron Dragonslayer",
      "loreQuote": "Stark melted iron body armor of the ancient Dragonslayer Armour. The Armour, defeated by the Champion of Ash in Lothric, was left ages to rust, until it slipped into an abyssal swamp, where it was possessed once again by the memory of the hunt.",
      "summary": "Heavy Armor · Poise 38.1 · Weight 35.7",
      "weight": 35.7,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Iron Dragonslayer Helm.png",
        "Iron Dragonslayer Helm",
        "File:Iron Dragonslayer Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 31.013,
        "magic": 20.484,
        "fire": 23.611,
        "lightning": 27.618,
        "dark": 26.49,
        "stability": 0,
        "poise": 38.1
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/iron-dragonslayer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-iron-set",
      "name": "Iron Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Pickle Pee",
      "loreQuote": "Chainmail armor and white coat featuring a large rendition of the holy symbol of the sun. The choice attire of a singular Knight of Sunlight from a previous age. The symbol was painted by the knight himself, but the armor never bore any special power, sacred or otherwise.",
      "summary": "Medium Armor · Poise 24.16 · Weight 22.3",
      "weight": 22.3,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Iron Helm (Dark Souls III)",
        "Iron Leggings (Dark Souls III)",
        "File:Iron Helm (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 22.441,
        "magic": 21.254,
        "fire": 21.254,
        "lightning": 20.055,
        "dark": 21.254,
        "stability": 0,
        "poise": 24.16
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/iron-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-jailer-set",
      "name": "Jailer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Jailer",
      "loreQuote": "Robe worn by the jailers of Irithyll Dungeon. Originally ritualistic formal wear. The jailers were among the few survivors inhabiting the Profaned Capital, later serving under Pontiff Sulyvahn. Perhaps the screams emanating from the cells help them forget their old home.",
      "summary": "Light Armor · Poise 9.85 · Weight 14.9",
      "weight": 14.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Aristocrat's Mask.png",
        "Aristocrat's Mask",
        "File:Jailer Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 18.738,
        "magic": 24.855,
        "fire": 24.426,
        "lightning": 20.331,
        "dark": 24.699,
        "stability": 0,
        "poise": 9.85
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/jailer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-karlas-set",
      "name": "Karla's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Coat of the dark witch Karla. This stained coat is torn and odorous, telling of a long journey and even longer imprisonment. It would be madness to wear such a thing.",
      "summary": "Light Armor · Poise 3.07 · Weight 9.1",
      "weight": 9.1,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Karla's Pointed Hat.png",
        "Karla's Pointed Hat",
        "File:Karla's Coat.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.633,
        "magic": 27.787,
        "fire": 26.254,
        "lightning": 27.225,
        "dark": 27.225,
        "stability": 0,
        "poise": 3.07
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/karlas-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-knight-set",
      "name": "Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Knight",
      "loreQuote": "Armor of a lowly knight, fashioned from solid iron. This iron armor might be on the heftier side compared to others of its ilk, but as such offers great physical absorption in exchange for its imposing weight. Do not think to wear it without the necessary Vitality.",
      "summary": "Medium Armor · Poise 24.88 · Weight 25.8",
      "weight": 25.8,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Knight Helm (DSIII).png",
        "Knight Helm (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.914,
        "magic": 18.047,
        "fire": 22.181,
        "lightning": 15.036,
        "dark": 18.216,
        "stability": 0,
        "poise": 24.88
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-lapps-set",
      "name": "Lapp's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "The Ringed City",
      "area": "Amnesiac Lapp",
      "loreQuote": "Steel armor of the amnesiac Lapp. This plate-armor body, that covers the torso cleanly without even slight gaps, provides heavy defense. Quite fit to conceal a hollowed body, and indeed, one's very identity.",
      "summary": "Heavy Armor · Poise 39.11 · Weight 36.9",
      "weight": 36.9,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Lapp's Helm.png",
        "Lapp's Helm"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 35.124,
        "magic": 24.765,
        "fire": 25.505,
        "lightning": 22.769,
        "dark": 24.765,
        "stability": 0,
        "poise": 39.11
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/lapps-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-leather-set",
      "name": "Leather Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "armor",
      "loreQuote": "Armor made of smooth leather. Even lighter and more flexible than most leather armors.",
      "summary": "Light Armor · Poise 7.42 · Weight 12.5",
      "weight": 12.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Leather Armor (Dark Souls III)",
        "Leather Gloves (Dark Souls III)",
        "Leather Boots (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 14.341,
        "magic": 18.05,
        "fire": 19.437,
        "lightning": 20.724,
        "dark": 18.05,
        "stability": 0,
        "poise": 7.42
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-leonhards-set",
      "name": "Leonhard's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Ringfinger Leonhard",
      "loreQuote": "Garb of Ringfinger Leonhard. Leonhard was born into royalty, which is believed to be the reason for his skill in both sorcery and swordsmanship. Indeed, this dingy garb is in fact embroidered with gold thread, betraying its purpose as military wear designed for a noble.",
      "summary": "Light Armor · Poise 11.62 · Weight 16.6",
      "weight": 16.6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Silver Mask.png",
        "Silver Mask",
        "File:Leonhard's Gauntlets.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 18.613,
        "magic": 23.228,
        "fire": 24.461,
        "lightning": 19.204,
        "dark": 16.226,
        "stability": 0,
        "poise": 11.62
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/leonhards-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-lorians-set",
      "name": "Lorian's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of Prince Lothric's older brother Lorian. This black-dyed brass armor was passed down to him from the royal family. Lorian, raised as a knight, is said to have been left mute and crippled by his younger brother's curse. It is also said that Lorian, in fact, wished it so.",
      "summary": "Heavy Armor · Poise 28.37 · Weight 30.1",
      "weight": 30.1,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Medium Armor Sets (Dark Souls III)",
        "File:Lorian's Helm.png",
        "Lorian's Helm"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 29.891,
        "magic": 25.786,
        "fire": 20.065,
        "lightning": 20.065,
        "dark": 26.123,
        "stability": 0,
        "poise": 28.37
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/lorians-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-lothric-knight-set",
      "name": "Lothric Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "The Ringed City",
      "area": "Lothric Knight",
      "loreQuote": "Armor of a celebrated Lothric knight. The coat of distinction is all but fallen apart. The Knight has served as one of the Three Pillars since ancient times, and shares place alongside the wyverns as a symbol of Lothric. Only those possessing a knight's resolve are fit to wear this garment.",
      "summary": "Heavy Armor · Poise 37.7 · Weight 34.5",
      "weight": 34.5,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Lothric Knight Helm.png",
        "Lothric Knight Helm",
        "File:Lothric Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 30.135,
        "magic": 24.627,
        "fire": 26.679,
        "lightning": 19.576,
        "dark": 22.976,
        "stability": 0,
        "poise": 37.7
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/lothric-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-maiden-set",
      "name": "Maiden Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "White robe worn by traveling maidens. Part of their formal attire, regardless of rank. It is soft and well-made, but ill-suited for use in battle.",
      "summary": "Light Armor · Poise 1.1 · Weight 8.5",
      "weight": 8.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Maiden Hood (DSIII).png",
        "Maiden Hood (Dark Souls III)",
        "File:Maiden Robe (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 6.934,
        "magic": 26.51,
        "fire": 24.952,
        "lightning": 25.36,
        "dark": 26.51,
        "stability": 0,
        "poise": 1.1
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/maiden-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-masters-set",
      "name": "Master's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Sword Master",
      "loreQuote": "A terribly worn shirt. Men are fond of weaving tales to explain the raggedness of their garb. My sixth sense warned me of danger, and I danced between flurries of blades, unscathed, but alas, my clothes went to tatters.",
      "summary": "Light Armor · Poise 0.8 · Weight 4.1",
      "weight": 4.1,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Ragged Mask.png",
        "Ragged Mask",
        "File:Master's Gloves.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 5.976,
        "magic": 19.191,
        "fire": 16.215,
        "lightning": 17.801,
        "dark": 19.191,
        "stability": 0,
        "poise": 0.8
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/masters-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-millwood-knight-set",
      "name": "Millwood Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Ashes of Ariandel",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor worn by knights of Millwood. The charbronze breastplate and the thick black cape are adorned with the symbol of the Ethereal Oak. When the fabled Millwood forest was discovered it was a vacant ruin. The only thing left was the Ethereal Oak, stood rotting. No corpses were discovered, yet their belongings lay neatly on the ground.",
      "summary": "Heavy Armor · Poise 38.12 · Weight 37.3",
      "weight": 37.3,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Millwood Knight Helm.png",
        "Millwood Knight Helm",
        "File:Millwood Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 34.989,
        "magic": 25.603,
        "fire": 24.944,
        "lightning": 25.603,
        "dark": 24.944,
        "stability": 0,
        "poise": 38.12
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/millwood-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-mirrah-chain-set",
      "name": "Mirrah Chain Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "loreQuote": "Formal attire of the honorable knights of Mirrah, featuring their heraldry, a stag set against a blue field. Oddly, it was a dishonorable deserter who wore this attire most religiously.",
      "summary": "Medium Armor · Poise 23.91 · Weight 25.3",
      "weight": 25.3,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Creighton's Steel Mask (DSIII).png",
        "Creighton's Steel Mask (Dark Souls III)",
        "File:Mirrah Chain Gloves.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 24.542,
        "magic": 22.056,
        "fire": 21.859,
        "lightning": 13.824,
        "dark": 18.325,
        "stability": 0,
        "poise": 23.91
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/mirrah-chain-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-mirrah-set",
      "name": "Mirrah Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Lucatiel's Mask",
      "loreQuote": "Garb worn by Mirrah Knights sent on journeys. This hard leather vest is bestowed only upon proven knights. Knights travel afar to fulfill their sacred duties, but few are ever able to deliver on their vows.",
      "summary": "Light Armor · Poise 7.05 · Weight 15.9",
      "weight": 15.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Lucatiel's Mask (Dark Souls III)",
        "File:Lucatiel's Mask (DSIII).png",
        "File:Mirrah Gloves (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 20.091,
        "magic": 20.016,
        "fire": 18.717,
        "lightning": 24.241,
        "dark": 18.717,
        "stability": 0,
        "poise": 7.05
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/mirrah-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-mornes-set",
      "name": "Morne's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Black armor bestowed upon knights of Carim. Modeled on Morne, the Archbishop's apostle, cast from a unique mineral resembling stone. A Carim knight will dedicate an entire career to attending a single maiden, just as Morne once served one goddess alone.",
      "summary": "Heavy Armor · Poise 38.91 · Weight 37.3",
      "weight": 37.3,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Morne's Helm.png",
        "Morne's Helm",
        "File:Morne's Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 33.2,
        "magic": 27.544,
        "fire": 27.056,
        "lightning": 26.493,
        "dark": 18.859,
        "stability": 0,
        "poise": 38.91
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/mornes-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-nameless-knight-set",
      "name": "Nameless Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "loreQuote": "Armor of a nameless knight. Crafted with thin metal greatly reinforced by a grooved finish.",
      "summary": "Medium Armor · Poise 17.91 · Weight 21.5",
      "weight": 21.5,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Nameless Knight Helm.png",
        "Nameless Knight Helm",
        "File:Nameless Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 23.371,
        "magic": 15.779,
        "fire": 22.44,
        "lightning": 17.371,
        "dark": 15.779,
        "stability": 0,
        "poise": 17.91
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/nameless-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-northern-set",
      "name": "Northern Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Warrior",
      "loreQuote": "Iron armor of a stalwart northern warrior. Supported by interwoven chainmail. Iron defensive wear grants superior absorption. Being from the north, it should also offer resistance to the cold.",
      "summary": "Medium Armor · Poise 17.51 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Northern Helm.png",
        "Northern Helm",
        "File:Northern Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 23.59,
        "magic": 13.672,
        "fire": 22.609,
        "lightning": 13.242,
        "dark": 12.561,
        "stability": 0,
        "poise": 17.51
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/northern-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-old-sorcerer-set",
      "name": "Old Sorcerer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Irithyll Dungeon",
      "loreQuote": "Traditional attire worn by sorcerers of the Vinheim Dragon School. Long ago, sorcerers were said to always dress properly, even while on distant journeys of discovery, even before such journeys were established curriculum.",
      "summary": "Light Armor · Poise 2.68 · Weight 8.5",
      "weight": 8.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Old Sorcerer Hat.png",
        "Old Sorcerer Hat",
        "File:Old Sorcerer Coat.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 7.877,
        "magic": 25.501,
        "fire": 23.358,
        "lightning": 24.352,
        "dark": 25.501,
        "stability": 0,
        "poise": 2.68
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/old-sorcerer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-ordained-set",
      "name": "Ordained Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Ashes of Ariandel",
      "area": "Shrine Handmaid",
      "loreQuote": "Garb of Friede, Sister of the Painted World. A light blue dress sewn with thin fabric. After renouncing everything, Friede discovered a people that she wished to protect, and assumed the precise form that they yearned for.",
      "summary": "Light Armor · Poise 4.64 · Weight 9.1",
      "weight": 9.1,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Ordained Hood.png",
        "Ordained Hood",
        "File:Ordained Trousers.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 10.543,
        "magic": 25.673,
        "fire": 20.473,
        "lightning": 22.624,
        "dark": 22.543,
        "stability": 0,
        "poise": 4.64
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/ordained-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-outrider-knight-set",
      "name": "Outrider Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Boreal Outrider Knight",
      "loreQuote": "Armor of an Irithyll outrider knight. Enveloped in a dimly cool air. The knights were given the eyes of the Pontiff, but the eyes transformed them into savage, raving warriors who only knew how to serve as mindless guards.",
      "summary": "Medium Armor · Poise 23.2 · Weight 25.5",
      "weight": 25.5,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Outrider Knight Helm.png",
        "Outrider Knight Helm",
        "File:Outrider Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.194,
        "magic": 18.974,
        "fire": 22.302,
        "lightning": 18.63,
        "dark": 13.312,
        "stability": 0,
        "poise": 23.2
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/outrider-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-painting-guardian-set",
      "name": "Painting Guardian Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Prison Tower",
      "loreQuote": "Attire of the Painting Guardians, whose forms are described in the mythology of heretics. A smooth pale gown that deters magic. The hunchbacked teller of ancient tales describes unwanted souls who are unwelcome across the lands, and are eventually drawn into a cold, painted world.",
      "summary": "Medium Armor · Poise 5.44 · Weight 10.6",
      "weight": 10.6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Painting Guardian Hood (DSIII).png",
        "Painting Guardian Hood (Dark Souls III)",
        "File:Painting Guardian Gloves (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 10.223,
        "magic": 22.441,
        "fire": 11.897,
        "lightning": 11.243,
        "dark": 9.665,
        "stability": 0,
        "poise": 5.44
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/painting-guardian-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-pale-shade-set",
      "name": "Pale Shade Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Firelink Shrine",
      "loreQuote": "Attire worn by those who kill in the name of the Sable Church of Londor. The Pale Shades of the Sable Church are all undying Hollows, giving rise to much fear and contempt. Their fight is one of neither honor nor exaltation, yielding nothing but withered moans.",
      "summary": "Light Armor · Poise 3.66 · Weight 8.9",
      "weight": 8.9,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Sneering Mask.png",
        "Sneering Mask",
        "File:Pale Shade Robe.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.263,
        "magic": 25.156,
        "fire": 24.553,
        "lightning": 21.674,
        "dark": 21.811,
        "stability": 0,
        "poise": 3.66
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/pale-shade-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-pontiff-knight-set",
      "name": "Pontiff Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Pontiff Knight",
      "loreQuote": "Armor of the Pontiff's Knights, now harrowed spirits of Irithyll. This blue-gray armor, shrouded in a thinly cold air, is light and brittle.",
      "summary": "Light Armor · Poise 11.09 · Weight 16.5",
      "weight": 16.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Pontiff Knight Crown.png",
        "Pontiff Knight Crown",
        "File:Pontiff Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 18.093,
        "magic": 26.063,
        "fire": 19.272,
        "lightning": 24.178,
        "dark": 26.869,
        "stability": 0,
        "poise": 11.09
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/pontiff-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-prayer-set",
      "name": "Prayer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "The prince, destined to be a Lord of Cinder, was cherished by the royal family, despite being born into illness, a frail and shriveled child. His swaddling clothes were made of aged, coarse cloth used in ancient prayer, and are all that he has ever worn.",
      "summary": "Light Armor · Poise 1.5 · Weight 6.7",
      "weight": 6.7,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Hood of Prayer.png",
        "File:Robe of Prayer.png",
        "File:Skirt of Prayer.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 5.901,
        "magic": 22.609,
        "fire": 21.76,
        "lightning": 21.922,
        "dark": 24.562,
        "stability": 0,
        "poise": 1.5
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/prayer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-pyromancer-set",
      "name": "Pyromancer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Pyromancer Class",
      "loreQuote": "Attire of pyromancers of the Great Swamp. Comprised of bronze ornamentation and animal pelt. In the Great Swamp, bronze was used ritualistically to ward off evil spirits and keep darkness at bay.",
      "summary": "Light Armor · Poise 2.87 · Weight 9.4",
      "weight": 9.4,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Pyromancer Crown.png",
        "Pyromancer Crown",
        "File:Pyromancer Trousers.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 8.925,
        "magic": 24.423,
        "fire": 26.709,
        "lightning": 24.277,
        "dark": 26.705,
        "stability": 0,
        "poise": 2.87
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/pyromancer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-ringed-knight-set",
      "name": "Ringed Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "The Ringed City",
      "area": "Ringed Knights",
      "loreQuote": "Malformed black armor of the Ringed Knights. The armor of early men was forged in the Abyss, and betrays a smidgen of life. For this reason the gods cast a seal of fire upon such armor, and those who possessed them.",
      "summary": "Medium Armor · Poise 25.35 · Weight 26.5",
      "weight": 26.5,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Ringed Knight Hood.png",
        "Ringed Knight Hood",
        "File:Ringed Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.67,
        "magic": 22.183,
        "fire": 25.689,
        "lightning": 24.11,
        "dark": 19.961,
        "stability": 0,
        "poise": 25.35
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/ringed-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-ruin-set",
      "name": "Ruin Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "Armor of the company of knights who were sent to the Ringed City on an old king's orders. The knights sought the dark soul, but were so soundly crushed, they had little choice but to swear themselves to the Judicator Giant. The ill-fated company was later immortalized in a dark fable, inspiring the aspect of certain golems in whom their name lived on.",
      "summary": "Heavy Armor · Poise 33.58 · Weight 30.5",
      "weight": 30.5,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Ruin Helm (DSIII).png",
        "Ruin Helm (Dark Souls III)",
        "File:Ruin Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 26.507,
        "magic": 24.871,
        "fire": 22.625,
        "lightning": 23.713,
        "dark": 20.504,
        "stability": 0,
        "poise": 33.58
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/ruin-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-sellsword-set",
      "name": "Sellsword Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Mercenary",
      "loreQuote": "Metal armor interwoven with coarse cloth. Able to endure the hardships of battle and prolonged travel. It is light considering the build, striking a fine balance between absorption and substance.",
      "summary": "Medium Armor · Poise 17.75 · Weight 18.7",
      "weight": 18.7,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Sellsword Helm.png",
        "Sellsword Helm",
        "File:Sellsword Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 20.056,
        "magic": 15.997,
        "fire": 15.508,
        "lightning": 12.582,
        "dark": 15.43,
        "stability": 0,
        "poise": 17.75
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/sellsword-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-set-of-favor",
      "name": "Set of Favor",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of the pitiable Embraced knight. Depicts the affection of the goddess Fina. The face is crafted to depict the goddess's embrace, quite ignoring the fact that her love is in fact as fickle as the weather.",
      "summary": "Heavy Armor · Poise 33.87 · Weight 30",
      "weight": 30,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Helm of Favor (DSIII).png",
        "File:Embraced Armor of Favor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 26.167,
        "magic": 22.355,
        "fire": 23.279,
        "lightning": 17.194,
        "dark": 23.279,
        "stability": 0,
        "poise": 33.87
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/set-of-favor.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-set-of-thorns",
      "name": "Set of Thorns",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "loreQuote": "Armor of Kirk, the notorious knight of Thorns. A dense patch of thorns grows from its surface. A fitting item for the murderous Kirk, for even the simple act of rolling can damage enemies when wearing this attire.",
      "summary": "Medium Armor · Poise 14.89 · Weight 20.5",
      "weight": 20.5,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Light Armor Sets (Dark Souls III)",
        "File:Helm of Thorns (DSIII).png",
        "File:Armor of Thorns (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 21.691,
        "magic": 14.529,
        "fire": 14.529,
        "lightning": 14.529,
        "dark": 11.8,
        "stability": 0,
        "poise": 14.89
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/set-of-thorns.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-shadow-set",
      "name": "Shadow Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Consumed King's Garden",
      "loreQuote": "Black cloth mask worn by spooks from an Eastern land. Sacrifices defense for greater mobility. The late King Oceiros was obsessed by dragons, to the extent that he would later be known as the Consumed King. Countless assassins were sent to end his reign, but none returned.",
      "summary": "Light Armor · Poise 5.69 · Weight 8.8",
      "weight": 8.8,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Worker Gloves",
        "Worker Trousers",
        "Shadow Gauntlets (Dark Souls III)"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 14.339,
        "magic": 10.482,
        "fire": 11.786,
        "lightning": 14.51,
        "dark": 9.66,
        "stability": 0,
        "poise": 5.69
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/shadow-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-shiras-set",
      "name": "Shira's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "loreQuote": "Armor of Shira, knight in service to Filianore. A rare women's piece from ancient times. With a spun gold shawl draped over the silver breastplate and a green woven skirt, this armor offers a subdued yet refined elegance, apropos to both a handmaiden of the Princess and one whose veins course with royal blood.",
      "summary": "Light Armor · Poise 6 · Weight 13.6",
      "weight": 13.6,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Shira's Crown.png",
        "Shira's Crown",
        "File:Shira's Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 13.775,
        "magic": 22.599,
        "fire": 23.366,
        "lightning": 22.356,
        "dark": 17.883,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/shiras-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-silver-knight-set",
      "name": "Silver Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Silver Knights",
      "loreQuote": "Armor of the Silver Knights allegiant to the royals of old. It is said that even after the family's passing, the knights continued to watch over their manor, and the ruined cathedral.",
      "summary": "Heavy Armor · Poise 36.08 · Weight 33.7",
      "weight": 33.7,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Silver Knight Helm (DSIII).png",
        "Silver Knight Helm (Dark Souls III)",
        "File:Silver Knight Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.792,
        "magic": 26.006,
        "fire": 25.285,
        "lightning": 23.461,
        "dark": 23.461,
        "stability": 0,
        "poise": 36.08
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/silver-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-slave-knight-set",
      "name": "Slave Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "Armor issued to slave knights. The fine craftsmanship made this a symbol of honor. Long ago, only the Undead served as slave knights, warriors used as fodder in the bleakest of battles. They grew decrepit, their skin charred black and their bones twisted. Eventually they went outright mad, but were never relieved from duty.",
      "summary": "Medium Armor · Poise 18.34 · Weight 20.9",
      "weight": 20.9,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Slave Knight Hood.png",
        "Slave Knight Hood",
        "File:Slave Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 26.501,
        "magic": 11.796,
        "fire": 16.223,
        "lightning": 11.796,
        "dark": 14.524,
        "stability": 0,
        "poise": 18.34
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/slave-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-smoughs-set",
      "name": "Smough's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Grotesque armor associated with Smough, the last knight to stand in defense of the ruined cathedral. Boasts extremely high defense and can be donned by humans, but not without great difficulty.",
      "summary": "Heavy Armor · Poise 49.43 · Weight 60",
      "weight": 60,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Smough's Helm (DSIII).png",
        "Smough's Helm (Dark Souls III)",
        "File:Smough's Armor (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 35.807,
        "magic": 26.174,
        "fire": 25.603,
        "lightning": 27.067,
        "dark": 26.312,
        "stability": 0,
        "poise": 49.43
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/smoughs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-sorcerer-set",
      "name": "Sorcerer Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Sorcerer class",
      "loreQuote": "Attire of a sorcerer from the Vinheim Dragon School. Long, ash-colored robes. Underneath is a deep blue sorcerer's coat; conventional uniform of the academy.",
      "summary": "Light Armor · Poise 3.66 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Sorcerer Hood (DSII).png",
        "Sorcerer Hood",
        "File:Sorcerer Robe (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 9.857,
        "magic": 24.641,
        "fire": 24.778,
        "lightning": 25.265,
        "dark": 25.281,
        "stability": 0,
        "poise": 3.66
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/sorcerer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-sunless-set",
      "name": "Sunless Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Attire of a knight from the Sunless Realms, known for their resistance to both magic and the dark. Metal plating and chainmail, treated with silver. Sunless Knights serve the nameless moon, and perhaps it is for this reason the attire casts a feminine silhouette.",
      "summary": "Medium Armor · Poise 14.88 · Weight 20.2",
      "weight": 20.2,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Sunless Armor.png",
        "Sunless Armor"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 20.699,
        "magic": 22.844,
        "fire": 20.218,
        "lightning": 14.324,
        "dark": 23.604,
        "stability": 0,
        "poise": 14.88
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/sunless-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-sunset-armor-set",
      "name": "Sunset Armor Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Pit of Hollows",
      "loreQuote": "Armor of Hodrick, holy knight of Sunless Realms. This light gold armor, named for its sunset hues, is now faded and wrapped in tainted rags. The sorry fool was known to wander the battlefield as a crazed ghoul, lashing out at friend and foe alike.",
      "summary": "Heavy Armor · Poise 27.06 · Weight 29.5",
      "weight": 29.5,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "Hyper Armor",
        "File:Sunset Helm.png",
        "Sunset Helm"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 27.773,
        "magic": 18.869,
        "fire": 22.135,
        "lightning": 16.44,
        "dark": 21.281,
        "stability": 0,
        "poise": 27.06
      },
      "tags": [
        "heavy-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/sunset-armor-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-undead-legion-set",
      "name": "Undead Legion Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Attire of the Abyss Watchers, the Undead Legion of Farron. These undead warriors vowed to partake of wolf blood. They acted in the dark, seeking out any sign of the Abyss, fighting a constant war with its abominations.",
      "summary": "Medium Armor · Poise 10.23 · Weight 18.6",
      "weight": 18.6,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Undead Legion Helm.png",
        "Undead Legion Helm",
        "File:Undead Legion Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 20.503,
        "magic": 24.704,
        "fire": 25.365,
        "lightning": 25.695,
        "dark": 20.834,
        "stability": 0,
        "poise": 10.23
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/undead-legion-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-vilhelms-set",
      "name": "Vilhelm's Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "loreQuote": "The black armor of Vilhelm, Knight of Londor, and a nice fit for any lean Hollow. This hollow knight, who served the three sisters who founded the Sable Church, was particularly loyal to the eldest, and was known as a cold-blooded hangman.",
      "summary": "Medium Armor · Poise 25.7 · Weight 26.1",
      "weight": 26.1,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Vilhelm's Helm.png",
        "Vilhelm's Helm",
        "File:Vilhelm's Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 25.518,
        "magic": 19.2,
        "fire": 24.612,
        "lightning": 11.796,
        "dark": 22.699,
        "stability": 0,
        "poise": 25.7
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/vilhelms-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-winged-knight-set",
      "name": "Winged Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "loreQuote": "Armor of the Winged Knights, named for their appearance, who swore themselves to the Angels. Worship of the divine messengers was viewed as heresy in Lothric and unrecognized by any of the Three Pillars of rule.",
      "summary": "Heavy Armor · Poise 43.24 · Weight 41.7",
      "weight": 41.7,
      "pieces": [
        "Heavy Armor Sets (Dark Souls III)",
        "File:Winged Knight Helm.png",
        "Winged Knight Helm",
        "File:Winged Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 34.123,
        "magic": 26.554,
        "fire": 27.137,
        "lightning": 27.996,
        "dark": 31.284,
        "stability": 0,
        "poise": 43.24
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds3/armor/winged-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-wolf-knight-set",
      "name": "Wolf Knight Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Shrine Handmaid",
      "loreQuote": "Armor of a knight tainted by the dark of the Abyss. The twilight blue cape is damp, and will ever remain so. A vanquished knight left behind only wolf's blood, and his legacy of duty. The Undead Legion of Farron was formed to bear his torch, and the armor of these Abyss Watchers suggests their own eventual end.",
      "summary": "Medium Armor · Poise 16.14 · Weight 21.4",
      "weight": 21.4,
      "pieces": [
        "Medium Armor Sets (Dark Souls III)",
        "File:Wolf Knight Helm.png",
        "Wolf Knight Helm",
        "File:Wolf Knight Armor.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 23.766,
        "magic": 16.036,
        "fire": 22.843,
        "lightning": 11.424,
        "dark": 20.475,
        "stability": 0,
        "poise": 16.14
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/wolf-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-worker-set",
      "name": "Worker Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Peasant Hollow",
      "loreQuote": "Garb worn by inhabitants of the Undead Settlement. Official attire for the dissection and burial of undead. Naturally the ceremonial significance of such work is long forgotten. Indeed, no one could continue to entertain such horrors.",
      "summary": "Light Armor · Poise 5.68 · Weight 10.8",
      "weight": 10.8,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "File:Worker Hat.png",
        "Worker Hat",
        "File:Worker Gloves.png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 9.756,
        "magic": 14.517,
        "fire": 11.791,
        "lightning": 11.791,
        "dark": 22.686,
        "stability": 0,
        "poise": 5.68
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/worker-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds3-arm-xanthous-set",
      "name": "Xanthous Set",
      "game": "ds3",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "crown",
      "loreQuote": "Yellowish overcoat covering a band of brass medallions. Xanthous clothing is the mark of a researcher of lost sorceries, and the number of medallions denotes their success. A point of prided for the researchers, even if its signficance is lost on others.",
      "summary": "Light Armor · Poise 10.98 · Weight 17.5",
      "weight": 17.5,
      "pieces": [
        "Light Armor Sets (Dark Souls III)",
        "Xanthous Crown (Dark Souls III)",
        "File:Xanthous Crown (DSIII).png",
        "File:Xanthous Overcoat (DSIII).png"
      ],
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 17.548,
        "magic": 23.774,
        "fire": 11.793,
        "lightning": 22.961,
        "dark": 23.449,
        "stability": 0,
        "poise": 10.98
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds3/armor/xanthous-set.webp",
      "isLandscape": false
    }
  ],
  "bosses": [
    {
      "id": "ds3-boss-abyss-watchers",
      "name": "Abyss Watchers",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Farron Keep",
      "stage": "Early",
      "loreQuote": "Undead Legion of Farron bound by wolf’s blood, locked in endless civil war as the Abyss seeps through their keep—until one rises bearing the combined Flame.",
      "summary": "HP 3,096 (1,548 × 2 Phases) · Weak: Lightning, Backstab, Parry · Parryable",
      "hp": 3096,
      "hpPlus": 3142,
      "souls": 18000,
      "weaknesses": [
        "Lightning",
        "Backstab",
        "Parry"
      ],
      "resistances": [
        "Dark",
        "Bleed"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Fire"
      ],
      "parryable": true,
      "poiseClass": "Light",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "light",
        "parryable",
        "multi-phase-or-duo"
      ],
      "image": "./assets/ds3/bosses/abyss-watchers.webp",
      "hpDisplay": "3,096 (1,548 × 2 Phases)",
      "hpPlusDisplay": "3,142 (1,571 × 2 Phases)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-aldrich-devourer-of-gods",
      "name": "Aldrich, Devourer of Gods",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "stage": "Mid",
      "loreQuote": "When Aldrich ruminated on the fading of the fire, it inspired visions of a coming age of the deep sea. He knew the path would be arduous, but he had no fear. He would devour the gods himself.",
      "summary": "HP 4.727 · Weak: Fire, Lightning, Thrust · Unparryable",
      "hp": 4727,
      "hpPlus": 6126,
      "souls": 50000,
      "weaknesses": [
        "Fire",
        "Lightning",
        "Thrust"
      ],
      "resistances": [
        "Magic",
        "Dark"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Magic",
        "Fire",
        "Dark"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "medium"
      ],
      "image": "./assets/ds3/bosses/aldrich-devourer-of-gods.webp",
      "hpDisplay": "4.727",
      "hpPlusDisplay": "6.126",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-ancient-wyvern",
      "name": "Ancient Wyvern",
      "game": "ds3",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "stage": "Late",
      "loreQuote": "Colossal guardian wyvern perched atop Archdragon Peak, vulnerable to a single decisive plunging strike upon its crown.",
      "summary": "HP 7.873 · Weak: Plunge Attack, Lightning, Frost · Unparryable",
      "hp": 7873,
      "hpPlus": 7951,
      "souls": 70000,
      "weaknesses": [
        "Plunge Attack",
        "Lightning",
        "Frost"
      ],
      "resistances": [
        "Fire"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Fire"
      ],
      "parryable": false,
      "poiseClass": "Colossal",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "late",
        "colossal",
        "dragon"
      ],
      "image": "./assets/ds3/bosses/ancient-wyvern.webp",
      "hpDisplay": "7.873",
      "hpPlusDisplay": "7.951",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-champion-gundyr",
      "name": "Champion Gundyr",
      "game": "ds3",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Untended Graves",
      "stage": "Late",
      "loreQuote": "Once, a champion came late to the festivities, and was greeted by a shrine without fire, and a bell that would not toll.",
      "summary": "HP 4.956 · Weak: Lightning, Frost, Parry · Parryable",
      "hp": 4956,
      "hpPlus": 6265,
      "souls": 60000,
      "weaknesses": [
        "Lightning",
        "Frost",
        "Parry"
      ],
      "resistances": [
        "Dark"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical"
      ],
      "parryable": true,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "late",
        "heavy",
        "parryable",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/champion-gundyr.webp",
      "hpDisplay": "4.956",
      "hpPlusDisplay": "6.265",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-champions-gravetender",
      "name": "Champion's Gravetender & Greatwolf",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "stage": "DLC",
      "loreQuote": "Keeper of the Undead Match graves in the Painted World of Ariandel, fighting alongside his towering Greatwolf companion.",
      "summary": "HP 6,632 (2,791 + 3,841 Duo) · Weak: Fire, Lightning, Bleed, Parry · Unparryable",
      "hp": 6632,
      "hpPlus": 6731,
      "souls": 60000,
      "weaknesses": [
        "Fire",
        "Lightning",
        "Bleed",
        "Parry"
      ],
      "resistances": [
        "Poison",
        "Frost"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Magic",
        "Frost"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "medium"
      ],
      "image": "./assets/ds3/bosses/champions-gravetender.webp",
      "hpDisplay": "6,632 (2,791 + 3,841 Duo)",
      "hpPlusDisplay": "6,731 (Duo)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-crystal-sage",
      "name": "Crystal Sage",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Road of Sacrifices",
      "stage": "Early",
      "loreQuote": "The twin Crystal Sages once served as spiritual guides to the scholars of the Grand Archives, and one went on to ally with the Undead Legion.",
      "summary": "HP 2.723 · Weak: Physical, Lightning, Poison, Parry · Parryable",
      "hp": 2723,
      "hpPlus": 6413,
      "souls": 8000,
      "weaknesses": [
        "Physical",
        "Lightning",
        "Poison",
        "Parry"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [],
      "elementsDealt": [
        "Magic",
        "Physical"
      ],
      "parryable": true,
      "poiseClass": "Light",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "light",
        "parryable"
      ],
      "image": "./assets/ds3/bosses/crystal-sage.webp",
      "hpDisplay": "2.723",
      "hpPlusDisplay": "6.413",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-curse-rotted-greatwood",
      "name": "Curse-rotted Greatwood",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Undead Settlement",
      "stage": "Early",
      "loreQuote": "Ever since its establishment, all manner of curses have managed to seep into the Undead Settlement. The worst of them were sealed away inside a spirit tree, but eventually the curses took their toll.",
      "summary": "HP 5.405 · Weak: Fire, Slash, Thrust · Unparryable",
      "hp": 5405,
      "hpPlus": 15320,
      "souls": 7000,
      "weaknesses": [
        "Fire",
        "Slash",
        "Thrust"
      ],
      "resistances": [
        "Magic",
        "Dark"
      ],
      "immunities": [
        "Bleed",
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Poison"
      ],
      "parryable": false,
      "poiseClass": "Colossal",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "colossal"
      ],
      "image": "./assets/ds3/bosses/curse-rotted-greatwood.webp",
      "hpDisplay": "5.405",
      "hpPlusDisplay": "15.320",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-dancer-of-the-boreal-valley",
      "name": "Dancer of the Boreal Valley",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "stage": "Mid",
      "loreQuote": "The Pontiff Sulyvahn bestowed a double-slashing sword upon a distant daughter of the formal royal family, ordering her to serve first as a dancer, and then as an outrider knight, the equivalent to exile.",
      "summary": "HP 5.111 · Weak: Dark, Lightning, Bleed · Unparryable",
      "hp": 5111,
      "hpPlus": 6625,
      "souls": 60000,
      "weaknesses": [
        "Dark",
        "Lightning",
        "Bleed"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Magic"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "medium",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/dancer-of-the-boreal-valley.webp",
      "hpDisplay": "5.111",
      "hpPlusDisplay": "6.625",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-darkeater-midir",
      "name": "Darkeater Midir",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "stage": "DLC",
      "loreQuote": "Midir, descendant of Archdragons, was raised by the gods, and owing to his immortality was given a duty to eternally battle the dark, a duty that he would never forget, even after the gods perished.",
      "summary": "HP 15.860 · Weak: Lightning, Thrust · Unparryable",
      "hp": 15860,
      "hpPlus": 16098,
      "souls": 150000,
      "weaknesses": [
        "Lightning",
        "Thrust"
      ],
      "resistances": [
        "Magic",
        "Fire",
        "Dark"
      ],
      "immunities": [
        "Bleed",
        "Poison",
        "Toxic",
        "Frost"
      ],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Dark"
      ],
      "parryable": false,
      "poiseClass": "Colossal",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "colossal",
        "dragon"
      ],
      "image": "./assets/ds3/bosses/darkeater-midir.webp",
      "hpDisplay": "15.860",
      "hpPlusDisplay": "16.098",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-deacons-of-the-deep",
      "name": "Deacons of the Deep",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Cathedral of the Deep",
      "stage": "Early",
      "loreQuote": "After Aldrich left for the Boreal valley, Archdeacon Royce remained in the cathedral with the high priests, to keep eternal watch over their master's coffin.",
      "summary": "HP 4.099 · Weak: Physical, Slash, Alluring Skull · Parryable",
      "hp": 4099,
      "hpPlus": 8796,
      "souls": 13000,
      "weaknesses": [
        "Physical",
        "Slash",
        "Alluring Skull"
      ],
      "resistances": [
        "Magic",
        "Dark"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Dark",
        "Curse"
      ],
      "parryable": true,
      "poiseClass": "Light",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "light",
        "parryable",
        "multi-phase-or-duo"
      ],
      "image": "./assets/ds3/bosses/deacons-of-the-deep.webp",
      "hpDisplay": "4.099",
      "hpPlusDisplay": "8.796",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-demon-in-pain",
      "name": "Demon Prince",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "The Ringed City",
      "area": "The Dreg Heap",
      "stage": "DLC",
      "loreQuote": "The Demon Prince, after his defeat to Lorian, retreated beneath the earth and lost the memory of the flame that burned within him, marking the end of demonkind.",
      "summary": "HP 24,179 (2 × 7,045 + 10,089) · Weak: Dark, Bleed, Physical · Unparryable",
      "hp": 24179,
      "hpPlus": 24542,
      "souls": 25000,
      "weaknesses": [
        "Dark",
        "Bleed",
        "Physical"
      ],
      "resistances": [
        "Fire"
      ],
      "immunities": [
        "Poison",
        "Frost"
      ],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Toxic"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "medium",
        "demon"
      ],
      "image": "./assets/ds3/bosses/demon-in-pain.webp",
      "hpDisplay": "24,179 (2 × 7,045 + 10,089)",
      "hpPlusDisplay": "24,542 (2 Phases)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-dragonslayer-armour",
      "name": "Dragonslayer Armour",
      "game": "ds3",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Lothric Castle",
      "stage": "Late",
      "loreQuote": "The Dragonslayer Armour, controlled by the Pilgrim Butterfly, lost its master long ago, but still remembers their sporting hunts.",
      "summary": "HP 4.581 · Weak: Frost, Fire, Strike · Unparryable",
      "hp": 4581,
      "hpPlus": 5456,
      "souls": 64000,
      "weaknesses": [
        "Frost",
        "Fire",
        "Strike"
      ],
      "resistances": [
        "Lightning",
        "Dark"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Lightning"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "late",
        "heavy",
        "dragon"
      ],
      "image": "./assets/ds3/bosses/dragonslayer-armour.webp",
      "hpDisplay": "4.581",
      "hpPlusDisplay": "5.456",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-halflight-spear-of-the-church",
      "name": "Halflight, Spear of the Church",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "stage": "DLC",
      "loreQuote": "...Spear of the Church, sworn defender of our Princess Filianore! Harken to the call that summons thee! Make haste!",
      "summary": "HP 3.379 · Weak: Fire, Dark, Frost, Physical · Unparryable",
      "hp": 3379,
      "hpPlus": 3430,
      "souls": 80000,
      "weaknesses": [
        "Fire",
        "Dark",
        "Frost",
        "Physical"
      ],
      "resistances": [
        "Bleed",
        "Poison"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Magic",
        "Lightning"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "medium"
      ],
      "image": "./assets/ds3/bosses/halflight-spear-of-the-church.webp",
      "hpDisplay": "3.379",
      "hpPlusDisplay": "3.430",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-high-lord-wolnir",
      "name": "High Lord Wolnir",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Catacombs of Carthus",
      "stage": "Mid",
      "loreQuote": "Lord Wolnir of Carthus sentenced countless souls to gruesome deaths, keen to outlive them all.",
      "summary": "HP 15.041 · Weak: Strike, Blessed · Unparryable",
      "hp": 15041,
      "hpPlus": 27752,
      "souls": 22000,
      "weaknesses": [
        "Strike",
        "Blessed"
      ],
      "resistances": [
        "Dark"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Dark"
      ],
      "parryable": false,
      "poiseClass": "Colossal",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "colossal"
      ],
      "image": "./assets/ds3/bosses/high-lord-wolnir.webp",
      "hpDisplay": "15.041",
      "hpPlusDisplay": "27.752",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-iudex-gundyr",
      "name": "Iudex Gundyr",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Cemetery of Ash",
      "stage": "Early",
      "loreQuote": "Judge of Ash awaiting Unkindled at the Cemetery of Ash, testing their worth before the Pus of Man erupts from within.",
      "summary": "HP 1.037 · Weak: Fire, Lightning, Parry · Parryable",
      "hp": 1037,
      "hpPlus": 3561,
      "souls": 3000,
      "weaknesses": [
        "Fire",
        "Lightning",
        "Parry"
      ],
      "resistances": [
        "Dark"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical"
      ],
      "parryable": true,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "medium",
        "parryable",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/iudex-gundyr.webp",
      "hpDisplay": "1.037",
      "hpPlusDisplay": "3.561",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-lorian-elder-prince",
      "name": "Lorian & Lothric, Younger Prince",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Grand Archives",
      "stage": "Late",
      "loreQuote": "The two princes rejected their duty to become Lords of Cinder, and settled down far, far away to watch the fire fade from a distance. A curse makes their souls nearly inseparable.",
      "summary": "HP 10,011+ (Lorian + Lothric) · Weak: Magic, Lightning, Frost · Unparryable",
      "hp": 10011,
      "hpPlus": 10161,
      "souls": 25000,
      "weaknesses": [
        "Magic",
        "Lightning",
        "Frost"
      ],
      "resistances": [
        "Dark"
      ],
      "immunities": [
        "Poison"
      ],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Magic"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "medium",
        "multi-phase-or-duo"
      ],
      "image": "./assets/ds3/bosses/lorian-elder-prince.webp",
      "hpDisplay": "10,011+ (Lorian + Lothric)",
      "hpPlusDisplay": "10,161+ (2 Phases)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-oceiros-the-consumed-king",
      "name": "Oceiros, the Consumed King",
      "game": "ds3",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Consumed King's Garden",
      "stage": "Late",
      "loreQuote": "Ahh, you ignorant slaves. Finally taken notice, have you? Of the power of my beloved Ocelotte, child of dragons. Well, I will not give him up. For he is all that I have.",
      "summary": "HP 8.087 · Weak: Lightning, Frost · Unparryable",
      "hp": 8087,
      "hpPlus": 9632,
      "souls": 58000,
      "weaknesses": [
        "Lightning",
        "Frost"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Magic"
      ],
      "parryable": false,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "late",
        "medium"
      ],
      "image": "./assets/ds3/bosses/oceiros-the-consumed-king.webp",
      "hpDisplay": "8.087",
      "hpPlusDisplay": "9.632",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-old-demon-king",
      "name": "Old Demon King",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Smouldering Lake",
      "stage": "Mid",
      "loreQuote": "The shriveled Old Demon King is now like a clump of burnt ash, but he is the last living witness of the Chaos of Izalith.",
      "summary": "HP 5.301 · Weak: Dark, Poison, Toxic · Unparryable",
      "hp": 5301,
      "hpPlus": 7745,
      "souls": 25000,
      "weaknesses": [
        "Dark",
        "Poison",
        "Toxic"
      ],
      "resistances": [
        "Fire"
      ],
      "immunities": [
        "Frost"
      ],
      "elementsDealt": [
        "Physical",
        "Fire"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "heavy",
        "demon"
      ],
      "image": "./assets/ds3/bosses/old-demon-king.webp",
      "hpDisplay": "5.301",
      "hpPlusDisplay": "7.745",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-pontiff-sulyvahn",
      "name": "Pontiff Sulyvahn",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Irithyll of the Boreal Valley",
      "stage": "Mid",
      "loreQuote": "Long ago, when Sulyvahn was yet a young sorcerer, he discovered the Profaned Capital and an unfading flame below a distant tundra of Irithyll, and a burning ambition took root within him.",
      "summary": "HP 5.106 · Weak: Fire, Lightning, Parry, Thrust · Parryable",
      "hp": 5106,
      "hpPlus": 7777,
      "souls": 28000,
      "weaknesses": [
        "Fire",
        "Lightning",
        "Parry",
        "Thrust"
      ],
      "resistances": [],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Magic"
      ],
      "parryable": true,
      "poiseClass": "Medium",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "medium",
        "parryable",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/pontiff-sulyvahn.webp",
      "hpDisplay": "5.106",
      "hpPlusDisplay": "7.777",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-sister-friede",
      "name": "Sister Friede",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Ashes of Ariandel",
      "area": "Painted World of Ariandel",
      "stage": "DLC",
      "loreQuote": "Please, avert thine eyes. I will snuff out these ashes for good.",
      "summary": "HP 18,896 (3 Phases) · Weak: Lightning, Dark, Strike, Backstab · Parryable",
      "hp": 18896,
      "hpPlus": 19179,
      "souls": 72000,
      "weaknesses": [
        "Lightning",
        "Dark",
        "Strike",
        "Backstab"
      ],
      "resistances": [
        "Frost"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Frost",
        "Fire",
        "Dark"
      ],
      "parryable": true,
      "poiseClass": "Light",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "light",
        "parryable",
        "multi-phase-or-duo",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/sister-friede.webp",
      "hpDisplay": "18,896 (3 Phases)",
      "hpPlusDisplay": "19,179 (3 Phases)",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-slave-knight-gael",
      "name": "Slave Knight Gael",
      "game": "ds3",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "The Ringed City",
      "area": "The Ringed City",
      "stage": "DLC",
      "loreQuote": "The red-hooded, wandering slave knight Gael sought the blood of the dark soul as pigment for the Painted World. But Gael knew he was no Champion, that the dark soul would likely ruin him and that he had little hope of a safe return.",
      "summary": "HP 15,037 (3 Phases) · Weak: Frost, Strike, Poison · Unparryable",
      "hp": 15037,
      "hpPlus": 15263,
      "souls": 120000,
      "weaknesses": [
        "Frost",
        "Strike",
        "Poison"
      ],
      "resistances": [
        "Dark",
        "Slash"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Dark",
        "Lightning"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "dlc",
        "heavy",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/slave-knight-gael.webp",
      "hpDisplay": "15,037 (3 Phases)",
      "hpPlusDisplay": "15,263 (3 Phases)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-soul-of-cinder",
      "name": "Soul of Cinder",
      "game": "ds3",
      "category": "boss",
      "subType": "Endgame Boss",
      "dlc": "Base Game",
      "area": "Kiln of the First Flame",
      "stage": "Endgame",
      "loreQuote": "The Soul of Cinder is the manifestation of all Lords of Cinder that have pledged to defend the First Flame by linking it.",
      "summary": "HP 10,766 (6,557 P1 + 4,209 P2) · Weak: Lightning, Dark · Unparryable",
      "hp": 10766,
      "hpPlus": 10927,
      "souls": 100000,
      "weaknesses": [
        "Lightning",
        "Dark"
      ],
      "resistances": [
        "Fire"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Magic",
        "Lightning"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "endgame",
        "heavy"
      ],
      "image": "./assets/ds3/bosses/soul-of-cinder.webp",
      "hpDisplay": "10,766 (6,557 P1 + 4,209 P2)",
      "hpPlusDisplay": "10,927 (2 Phases)",
      "isLandscape": false
    },
    {
      "id": "ds3-boss-the-nameless-king",
      "name": "The Nameless King",
      "game": "ds3",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Archdragon Peak",
      "stage": "Late",
      "loreQuote": "The Nameless King was once a dragon-slaying god of war, before he sacrificed everything to ally himself with the ancient dragons.",
      "summary": "HP 11,677 (4,577 P1 + 7,100 P2) · Weak: Lightning (P1), Fire (P2), Dark (P2) · Unparryable",
      "hp": 11677,
      "hpPlus": 11852,
      "souls": 80000,
      "weaknesses": [
        "Lightning (P1)",
        "Fire (P2)",
        "Dark (P2)"
      ],
      "resistances": [
        "Lightning (P2)"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Lightning",
        "Fire"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "late",
        "heavy",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds3/bosses/the-nameless-king.webp",
      "hpDisplay": "11,677 (4,577 P1 + 7,100 P2)",
      "hpPlusDisplay": "11,852 (2 Phases)",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-vordt-of-the-boreal-valley",
      "name": "Vordt of the Boreal Valley",
      "game": "ds3",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "High Wall of Lothric",
      "stage": "Early",
      "loreQuote": "Vordt served as an outrider knight, never far from the fleeting dancer.",
      "summary": "HP 1.328 · Weak: Dark, Fire, Strike · Unparryable",
      "hp": 1328,
      "hpPlus": 4146,
      "souls": 3000,
      "weaknesses": [
        "Dark",
        "Fire",
        "Strike"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Frost",
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Frost"
      ],
      "parryable": false,
      "poiseClass": "Heavy",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "early",
        "heavy"
      ],
      "image": "./assets/ds3/bosses/vordt-of-the-boreal-valley.webp",
      "hpDisplay": "1.328",
      "hpPlusDisplay": "4.146",
      "isLandscape": true
    },
    {
      "id": "ds3-boss-yhorm-the-giant",
      "name": "Yhorm the Giant",
      "game": "ds3",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Profaned Capital",
      "stage": "Mid",
      "loreQuote": "Yhorm is the descendant of an ancient conqueror, but was asked by the very people once subjugated to lead them, serving as both a weighty blade and a stone-hard shield.",
      "summary": "HP 27.822 · Weak: Storm Ruler, Lightning, Dark · Unparryable",
      "hp": 27822,
      "hpPlus": 41149,
      "souls": 36000,
      "weaknesses": [
        "Storm Ruler",
        "Lightning",
        "Dark"
      ],
      "resistances": [
        "Slash"
      ],
      "immunities": [
        "Fire",
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Fire"
      ],
      "parryable": false,
      "poiseClass": "Colossal",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "aux": {}
      },
      "defenses": {
        "physical": 0,
        "magic": 0,
        "fire": 0,
        "lightning": 0,
        "dark": 0,
        "stability": 0,
        "poise": 0
      },
      "tags": [
        "mid",
        "colossal"
      ],
      "image": "./assets/ds3/bosses/yhorm-the-giant.webp",
      "hpDisplay": "27.822",
      "hpPlusDisplay": "41.149",
      "isLandscape": true
    }
  ]
};
})(window);
