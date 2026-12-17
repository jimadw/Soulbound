(function (global) {
  'use strict';
  global.SOULBOUND_DATA = global.SOULBOUND_DATA || {};
  global.SOULBOUND_DATA["ds1"] = {
  "meta": {
    "game": "ds1",
    "label": "Dark Souls",
    "shortLabel": "DS I",
    "edition": "Remastered / Prepare to Die (Base + Artorias of the Abyss)",
    "ringSlots": 2,
    "supportsDark": false
  },
  "weapons": [
    {
      "id": "ds1-wpn-abyss-greatsword",
      "name": "Abyss Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Artorias of the Abyss",
      "area": "Giant Blacksmith - ascend",
      "loreQuote": "This greatsword belonged to Lord Gwyn's Knight Artorias, who fell to the abyss. Swallowed by the Dark with its master, this sword is tainted by the abyss, and now its strength reflects its wielder's humanity.",
      "summary": "Greatsword (Regular) · Req 22/18/18/18 · Scaling C/C/-/-",
      "weight": 9,
      "requirements": {
        "str": 22,
        "dex": 18,
        "int": 18,
        "fth": 18
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 160,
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
        "magic": 50,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/abyss-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-astoras-straight-sword",
      "name": "Astora's Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Valley of the Drakes - corpse",
      "loreQuote": "Straight sword of an unknown knight, likely one of Astora's superiors. High-quality sword imbued with a powerful blessing.",
      "summary": "Straight Sword (Regular / Thrust) · Req 10/10/0/14 · Scaling C/C/-/C",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 80,
        "magic": 80,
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "magic"
      ],
      "image": "./assets/ds1/weapons/astoras-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-avelyn",
      "name": "Avelyn",
      "game": "ds1",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "The Duke's Archives - chest",
      "loreQuote": "Repeating crossbow cherished by the weapon craftsman Eidas. Its elaborate design makes it closer to a work of art than a weapon. Intricate mechanism makes heavy damage possible through triple-shot firing of bolts, but in fact each bolt inflicts less damage.",
      "summary": "Crossbow (None) · Req 16/14/0/0 · Scaling -/-/-/-",
      "weight": 6,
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
        "physical": 37,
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
      "image": "./assets/ds1/weapons/avelyn.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-balder-shield",
      "name": "Balder Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Crestfallen Merchant - purchase Balder Knight - drop",
      "loreQuote": "Shield of the knights of the ancient kingdom of Balder. Tweaked for improved stability. Balder was the home of the Knight King Rendal, but the kingdom was reduced to ruins after a widespread outbreak of Undead.",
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
        "physical": 66,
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
        "magic": 20,
        "fire": 60,
        "lightning": 50,
        "dark": 0,
        "stability": 63,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/balder-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-balder-side-sword",
      "name": "Balder Side Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Balder Knight (sword) - drop",
      "loreQuote": "The knights of the ancient kingdom of Balder wielded these rock-solid, long swords which are excellent for thrust attacks. Balder was the home of Knight King Rendal, but the kingdom was reduced to ruins after a widespread outbreak of Undead.",
      "summary": "Straight Sword (Regular / Thrust) · Req 10/14/0/0 · Scaling E/B/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 14,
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/balder-side-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-bandits-knife",
      "name": "Bandit's Knife",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Thief - Starting weapon Hollow Thief - Drop",
      "loreQuote": "This wide single-edged shortsword is the favorite of lowly thieves and bandits. Primarily a slicing weapon, but highly effective when used for critical hits, such as after parrying or from behind.",
      "summary": "Dagger (Slash) · Req 5/12/0/0 · Scaling E/B/-/-",
      "weight": 1,
      "requirements": {
        "str": 5,
        "dex": 12,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/bandits-knife.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-barbed-straight-sword",
      "name": "Barbed Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Kirk",
      "loreQuote": "The choice weapon of the infamous Darkwraith Kirk, also known as the Knight of Thorns for the gnarly spikes on his favorite weapon. This frightful sword deals only thrust attacks, and causes heavy bleeding.",
      "summary": "Straight Sword (Regular / Thrust) · Req 10/10/0/0 · Scaling D/D/-/-",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/barbed-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-bastard-sword",
      "name": "Bastard Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Andre of Astora - Purchase",
      "loreQuote": "The standard greatsword is normally wielded with two hands due to its great weight. Usually swung in arcs and effective against multiple foes. Far from ideal when fighting in tight quarters.",
      "summary": "Greatsword (Regular) · Req 16/10/0/0 · Scaling C/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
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
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/bastard-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-battle-axe",
      "name": "Battle Axe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Bandit - starting weapon Andre of Astora - purchase Hollow Warrior - drop",
      "loreQuote": "Standard battle axe. Inflicts regular damage, making it effective in various situations. Powerful attack due to its weight, but one wrong swing leaves the wielder open, so timing and proximity to the enemy must be judged carefully.",
      "summary": "Axe (Regular) · Req 12/8/0/0 · Scaling C/D/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 8,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/battle-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-beatrices-catalyst",
      "name": "Beatrice's Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Valley of Drakes - corpse",
      "loreQuote": "Catalyst belonging to Beatrice, the rogue witch. Contrasts with Vinheim catalysts. This ancient catalyst shows signs of being used for age-old sorceries. It has passed the hands of many generations to get here.",
      "summary": "Catalyst (Strike) · Req 6/0/10/0 · Scaling E/-/A/-",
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
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 40,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/beatrices-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-bow-of-pharis",
      "name": "Black Bow of Pharis",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Forest Hunter Archer - drop",
      "loreQuote": "The preferred black bow of the heroic archer Pharis. Has a longer range than standard bows, but is more difficult to use. Without proper abilities, results will be underwhelming.",
      "summary": "Bow (None) · Req 9/18/0/0 · Scaling E/S/-/-",
      "weight": 1,
      "requirements": {
        "str": 9,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "S",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 34,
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
      "image": "./assets/ds1/weapons/black-bow-of-pharis.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-iron-greatshield",
      "name": "Black Iron Greatshield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Anor Londo - Corpse",
      "loreQuote": "Greatshield of the mighty knight Tarkus. Built of special black iron and even heavier than Knight Berenike's tower shield. Especially resistant to fire attacks and effective for shield bashing.",
      "summary": "Greatshield (Strike) · Req 34/0/0/0 · Scaling D/-/-/-",
      "weight": 16,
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
        "magic": 40,
        "fire": 90,
        "lightning": 50,
        "dark": 0,
        "stability": 71,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/black-iron-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-knight-greataxe",
      "name": "Black Knight Greataxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Black Knight (greataxe) - drop",
      "loreQuote": "Greataxe of the black knights who wander Lordran. Used to face chaos demons. The large motion that puts the weight of the body into the attack reflects the great size of their adversaries long ago.",
      "summary": "Greataxe (Regular) · Req 36/18/0/0 · Scaling B/E/-/-",
      "weight": 16,
      "requirements": {
        "str": 36,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 229,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/black-knight-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-knight-greatsword",
      "name": "Black Knight Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Black Knight (greatsword) - drop",
      "loreQuote": "Greatsword of the black knights who wander Lordran. Used to face chaos demons. The large motion that puts the weight of the body into the attack reflects the great size of their adversaries long ago.",
      "summary": "Ultra Greatsword (Regular / Thrust) · Req 32/18/0/0 · Scaling B/E/-/-",
      "weight": 14,
      "requirements": {
        "str": 32,
        "dex": 18,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 220,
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
        "magic": 10,
        "fire": 50,
        "lightning": 50,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/black-knight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-knight-halberd",
      "name": "Black Knight Halberd",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Listed: Slash Actual: Thrust",
      "dlc": "Base Game",
      "area": "Black Knight (halberd) - drop",
      "loreQuote": "Halberd of the black knights who wander Lordran. Used to face chaos demons. The large motion that puts the weight of the body into the attack reflects the great size of their adversaries long ago.",
      "summary": "Halberd (Listed: Slash Actual: Thrust) · Req 32/18/0/0 · Scaling D/E/-/-",
      "weight": 14,
      "requirements": {
        "str": 32,
        "dex": 18,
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
        "physical": 245,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/black-knight-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-knight-shield",
      "name": "Black Knight Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Black Knight - drop",
      "loreQuote": "Shield of the Black Knights that wander Lordan. A flowing canal is chiseled deeply into its face. Long ago, the black knights faced the chaos demons, and were charred black, but their shields became highly resistant to fire.",
      "summary": "Medium Shield (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 6,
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
        "physical": 100,
        "magic": 25,
        "fire": 95,
        "lightning": 65,
        "dark": 0,
        "stability": 62,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/black-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-black-knight-sword",
      "name": "Black Knight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Black Knight (sword) - drop",
      "loreQuote": "Greatsword of the black knights who wander Lordran. Used to face chaos demons. The large motion that puts the weight of the body into the attack reflects the great size of their adversaries long ago.",
      "summary": "Greatsword (Regular / Thrust) · Req 20/18/0/0 · Scaling C/E/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
        "dex": 18,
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
        "physical": 220,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/black-knight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-blacksmith-giant-hammer",
      "name": "Blacksmith Giant Hammer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Giant Blacksmith - Drop",
      "loreQuote": "Wooden hammer of the giant blacksmith in Anor Londo who handles lightning weapons. The giant blacksmith forges with this wooden hammer, as it would be hazardous to handle lightning weapons with metals.",
      "summary": "Hammer (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 6,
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
        "physical": 120,
        "magic": 0,
        "fire": 0,
        "lightning": 200,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "lightning"
      ],
      "image": "./assets/ds1/weapons/blacksmith-giant-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-blacksmith-hammer",
      "name": "Blacksmith Hammer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Andre of Astora - drop",
      "loreQuote": "Metal hammer of Andre of Astora, blacksmith at the Old Church. Can be used as a strike weapon, but better left in the hands of its talented owner.",
      "summary": "Hammer (Strike) · Req 14/0/0/0 · Scaling C/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/blacksmith-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-bloodshield",
      "name": "Bloodshield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis - corpse",
      "loreQuote": "The Bloodshield spoken of in the lost legends. The red of blood is slightly enchanted, and boosts various resistances.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 30,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 53,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/bloodshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-bonewheel-shield",
      "name": "Bonewheel Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Bonewheel Skeleton - drop",
      "loreQuote": "Giant wooden wheel encircled by spikes. Half-melded to a strange skeleton. Can be used as a greatshield, only for the great gaps. But at least the spikes turn into weapons with a good spin. Strange indeed!",
      "summary": "Greatshield (Strike) · Req 30/0/0/0 · Scaling D/-/-/-",
      "weight": 12,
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
        "physical": 90,
        "magic": 30,
        "fire": 30,
        "lightning": 51,
        "dark": 0,
        "stability": 66,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/bonewheel-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-broadsword",
      "name": "Broadsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Knight - starting weapon Andre of Astora - purchase",
      "loreQuote": "An accessible sword which inflicts consistent regular damage and high slash damage, making it applicable to a variety of situations. The horizontal sweeping motion makes this sword effective against multiple enemies.",
      "summary": "Straight Sword (Regular) · Req 10/10/0/0 · Scaling C/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds1/weapons/broadsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-broken-straight-sword",
      "name": "Broken Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Hollow (sword) - drop Infested Ghoul (sword) - drop",
      "loreQuote": "Half of the blade of this straight sword is broken off. Only the completely Hollowed would even consider using this as a weapon.",
      "summary": "Straight Sword (Regular / Thrust) · Req 8/8/0/0 · Scaling D/D/-/-",
      "weight": 2,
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
        "physical": 40,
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
        "physical": 20,
        "magic": 5,
        "fire": 15,
        "lightning": 15,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/broken-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-buckler",
      "name": "Buckler",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Male Merchant - purchase Balder Knight - drop",
      "loreQuote": "Very small round metal shield. Parry attacks with large center protrusion. Small shields are always less stable, but landing critical hits after parry is easier. This shield is specialized for parrying.",
      "summary": "Small Shield (Strike) · Req 7/13/0/0 · Scaling D/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 13,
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
        "physical": 55,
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
        "physical": 76,
        "magic": 32,
        "fire": 65,
        "lightning": 53,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/buckler.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-butcher-knife",
      "name": "Butcher Knife",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Maneater Mildred - drop",
      "loreQuote": "Giant butcher knife wielded by the Undead man-eating cook lurking in the Depths. More a tool for subduing and preparing live catches than an actual weapon. Those who have faced this deadly blade have a deeper sense of how helpless prey must feel.",
      "summary": "Axe (Regular) · Req 24/0/0/0 · Scaling B/-/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/butcher-knife.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-caduceus-kite-shield",
      "name": "Caduceus Kite Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Crystal Soldier - drop Andre of Astora - purchase",
      "loreQuote": "Medium metal shield. Decorated by an ancient blue Caduceus. A standard, widely-used shield.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 30,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 58,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/caduceus-kite-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-caduceus-round-shield",
      "name": "Caduceus Round Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Firelink Shrine - Corpse",
      "loreQuote": "Round wooden shield crafted in Lordran. Decorated by an ancient blue Caduceus. The giant trees in Lordran are distant offspring of the great stone archtrees. This shield inherits their properites, and the wood greatly reduces magic damage.",
      "summary": "Small Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 50,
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
        "magic": 65,
        "fire": 30,
        "lightning": 65,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/caduceus-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-caestus",
      "name": "Caestus",
      "game": "ds1",
      "category": "weapon",
      "subType": "Gauntlet",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Andre of Astora - Purchase",
      "loreQuote": "The weapon augments one's bare hands with thick, studded leather. The Caestus has a short reach, but quickly cools down. Amount of damage inflicted is dependent on its wearer's strength.",
      "summary": "Gauntlet (Strike) · Req 5/8/0/0 · Scaling C/C/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 8,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 66,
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
        "strike"
      ],
      "image": "./assets/ds1/weapons/caestus.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-canvas-talisman",
      "name": "Canvas Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cleric - Starting item Patches - Purchase",
      "loreQuote": "Medium for casting miracles of the Gods. Canvas Talisman is for clerics on pilgrimage. Equip talisman to cast miracles. Attune miracles from a scroll at a bonfire. Most miracles have a limited no. of uses.",
      "summary": "Talisman (Strike) · Req 4/0/0/14 · Scaling -/-/-/A",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/canvas-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-channelers-trident",
      "name": "Channeler's Trident",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Channeler - Drop",
      "loreQuote": "Trident of the Six-eyed Channelers, sorcerers who serve Seath the Scaleless in collecting human specimens. Thrusted in circular motions in a unique martial arts dance that stirs nearby allies into a bloodthirsty frenzy.",
      "summary": "Spear (Thrust) · Req 16/16/24/0 · Scaling E/C/B/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 16,
        "int": 24,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 70,
        "magic": 115,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "magic"
      ],
      "image": "./assets/ds1/weapons/channelers-trident.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-chaos-blade",
      "name": "Chaos Blade",
      "game": "ds1",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "A curved sword born from the soul of Quelaag, daughter of the Witch of Izalith, who was transformed into a chaos demon. This blade inherits only the chaotic nature of Quelaag, and has a unique speckled design. Blade wielder erodes along with opponents.",
      "summary": "Katana (Slash) · Req 16/14/0/0 · Scaling -/B/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "B",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 133,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/chaos-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-claw",
      "name": "Claw",
      "game": "ds1",
      "category": "weapon",
      "subType": "Gauntlet",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Shiva of the East - Purchase",
      "loreQuote": "A weapon formed by three sharped claws. Attacks cause bleeding, and the wounds inflicted are not easily mended. Preferred weapon of the spooks of an Eastern land.",
      "summary": "Gauntlet (Slash) · Req 6/14/0/0 · Scaling E/B/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
        "dex": 14,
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
        "slash"
      ],
      "image": "./assets/ds1/weapons/claw.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-claymore",
      "name": "Claymore",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Undead Burg - corpse",
      "loreQuote": "This larger type of greatsword is normally wielded with two hands due to its weight. This highly flexible greatsword can be used to attack in swings or thrusts.",
      "summary": "Greatsword (Regular / Thrust) · Req 16/10/0/0 · Scaling C/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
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
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/claymore.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-cleansing-greatshield",
      "name": "Cleansing Greatshield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Artorias of the Abyss",
      "area": "Chasm of the Abyss - Sif",
      "loreQuote": "The steel greatshield used by Knight Artorias, who succumbed to the Abyss. Artorias, deeply scarred by the Abyss, used this to form a barrier to protect his compatriot Sif. Although this drained the shield, its magic defense remains high.",
      "summary": "Greatshield (Strike) · Req 31/0/0/0 · Scaling D/-/-/-",
      "weight": 14.5,
      "requirements": {
        "str": 31,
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
        "physical": 75,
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
        "magic": 80,
        "fire": 80,
        "lightning": 70,
        "dark": 0,
        "stability": 77,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/cleansing-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-club",
      "name": "Club",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Deprived - starting weapon Undead Male Merchant - purchase",
      "loreQuote": "A simple wooden club. This simple bladeless strike weapon is effective against most foes, is easily handled, and can break the guard of a shield. However, a single miss makes one wide open, so timing and proximities are crucial.",
      "summary": "Hammer (Strike) · Req 10/0/0/0 · Scaling A/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/club.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-composite-bow",
      "name": "Composite Bow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "New Londo Ruins - corpse",
      "loreQuote": "Composite bow emphasizing power. Requires more strength than standard bows. However, its range is shorter, making it unfit for sniping.",
      "summary": "Bow (None) · Req 11/12/0/0 · Scaling C/C/-/-",
      "weight": 1,
      "requirements": {
        "str": 11,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 55,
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
      "image": "./assets/ds1/weapons/composite-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-cracked-round-shield",
      "name": "Cracked Round Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Pyromancer class - Initial Hollow Warrior - Drop",
      "loreQuote": "Round wooden shield. Cracked and nearly broken. Wood shields are lighter than metal shields, but this one has lower physical damage reduction stability, partly due to cracking.",
      "summary": "Small Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 46,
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
        "magic": 55,
        "fire": 10,
        "lightning": 45,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/cracked-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crescent-axe",
      "name": "Crescent Axe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Patches - purchase Patches - drop",
      "loreQuote": "Well-used old bronze battle axe with a long hilt and a crescent-shaped blade. One of the blessed weapons of the Way of White. The Crescent Axe is bequeathed to cleric warriors who have proven their faith.",
      "summary": "Axe (Regular) · Req 18/12/0/16 · Scaling D/D/-/B",
      "weight": 7,
      "requirements": {
        "str": 18,
        "dex": 12,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 115,
        "magic": 115,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon",
        "magic"
      ],
      "image": "./assets/ds1/weapons/crescent-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crest-shield",
      "name": "Crest Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Oscar",
      "loreQuote": "Shield of a nameless knight, likely a high-ranked knight of Astora. One of the enchanted blue shields. The Crest Shield greatly reduces magic damage.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 80,
        "fire": 55,
        "lightning": 45,
        "dark": 0,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crystal-greatsword",
      "name": "Crystal Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Domhnall of Zena - Purchase",
      "loreQuote": "A fully crystallized straight sword. How such a weapon was created is entirely unknown. The crystallization boosts its attack, but makes the blade brittle. The sword cannot be used for long, as it cannot be repaired.",
      "summary": "Greatsword (Regular) · Req 20/10/0/0 · Scaling C/C/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 190,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/crystal-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crystal-ring-shield",
      "name": "Crystal Ring Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Weapon born from the mystical creature of the Darkroot Garden, the Moonlight Butterfly. Imbued with a powerful crystal power, like the butterfly created by Seath the Scaleless. Can emit crystal light rings.",
      "summary": "Small Shield (Strike) · Req 10/0/0/0 · Scaling -/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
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
        "magic": 100,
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
        "magic": 90,
        "fire": 70,
        "lightning": 40,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast",
        "magic"
      ],
      "image": "./assets/ds1/weapons/crystal-ring-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crystal-shield",
      "name": "Crystal Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Domhnall of Zena - purchase",
      "loreQuote": "A fully crystallized straight shield. How such a weapon was created is entirely unknown. The crystallization boosts its defense, but makes the shield brittle. The shield cannot be used for long, as it cannot be repaired.",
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
        "physical": 100,
        "magic": 60,
        "fire": 80,
        "lightning": 80,
        "dark": 0,
        "stability": 60,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/crystal-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-crystal-straight-sword",
      "name": "Crystal Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Domhnall of Zena - purchase Undead Crystal Soldier (sword) - drop",
      "loreQuote": "A fully crystallized straight sword. How such a weapon was created is entirely unknown. The crystallization boosts its attack, but makes the blade brittle. The sword cannot be used for long, as it cannot be repaired.",
      "summary": "Straight Sword (Regular / Thrust) · Req 16/10/0/0 · Scaling C/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/crystal-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dagger",
      "name": "Dagger",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Base Game",
      "area": "Sorcerer - Starting weapon Undead Male Merchant - Purchase",
      "loreQuote": "This standard small dagger has only a modest attack but can be jabbed in rapid succession, and is effective in critical hits such as after a parry or when stabbing in the back. With both slash and thrust attacks this dagger is useful in various situations.",
      "summary": "Dagger (Slash / Thrust) · Req 5/8/0/0 · Scaling E/B/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 8,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dark-hand",
      "name": "Dark Hand",
      "game": "ds1",
      "category": "weapon",
      "subType": "Gauntlet",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Given upon joining Darkwraith covenant Darkwraith - drop",
      "loreQuote": "The Darkwraiths, incited by Kaathe, use the power of the dark soul to absorb humanity, an art shared by this weapon, which also acts as a special shield. The ancients, particularly, could sap the humanity of even a replete saint in the blink of an eye.",
      "summary": "Gauntlet (Strike) · Req 0/0/0/0 · Scaling -/-/-/-",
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
        "physical": 80,
        "magic": 80,
        "fire": 80,
        "lightning": 80,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/dark-hand.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dark-silver-tracer",
      "name": "Dark Silver Tracer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Artorias of the Abyss",
      "area": "Lord's Blade Ciaran - Drop or Trade",
      "loreQuote": "A dark silver dagger used by the Lord's Blade Ciaran, of Gwyn's Four Knights. The victim is first distracted by dazzling streaks of the Gold Tracer, then stung by the vicious poison of this dagger.",
      "summary": "Dagger (Slash / Thrust) · Req 6/25/0/0 · Scaling E/S/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
        "dex": 25,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "S",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 75,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/dark-silver-tracer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-darkmoon-bow",
      "name": "Darkmoon Bow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Bow born from the soul of the Dark Sun Gwyndolin, Darkmoon deity who watches over the abandoned city of Gods, Anor Londo. This golden bow is imbued with powerful magic and is most impressive with Moonlight Arrows.",
      "summary": "Bow (None) · Req 7/16/0/16 · Scaling E/D/-/D",
      "weight": 1,
      "requirements": {
        "str": 7,
        "dex": 16,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "-",
        "fth": "D"
      },
      "damage": {
        "physical": 85,
        "magic": 85,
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
      "image": "./assets/ds1/weapons/darkmoon-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-darkmoon-talisman",
      "name": "Darkmoon Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Dark Sun Gwyndolin - Gift",
      "loreQuote": "Medium for casting miracles of the Gods. Granted to Darkmoon Blade knights, adherents to the Covenant of the Dark Sun Gwyndolin. This talisman demands dutiful faith from its owner, but has very high miracle adjustment.",
      "summary": "Talisman (Strike) · Req 4/0/0/24 · Scaling -/-/-/A",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 24
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/darkmoon-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-darksword",
      "name": "Darksword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Darkwraith covenant - Rank 2",
      "loreQuote": "The sword of the knights of the Four Kings of New Londo. Its blade is wide and thick, and it is wielded in an unusual manner. When the Four Kings were seduced by evil, their knights became Darkwraiths, servants of the Dark who wielded these darkswords.",
      "summary": "Straight Sword (Regular) · Req 16/16/0/0 · Scaling C/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds1/weapons/darksword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-demon-great-machete",
      "name": "Demon Great Machete",
      "game": "ds1",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Capra Demon - Drop Shiva of the East - Purchase",
      "loreQuote": "The lesser Capra demons use these greatswords in pairs. The blade is cast iron and hooked. The sword is imbued with no particular magic, but for those who have the strength, its great weight will smash foes mercilessly.",
      "summary": "Ultra Greatsword (Regular) · Req 40/0/0/0 · Scaling B/-/-/-",
      "weight": 18,
      "requirements": {
        "str": 40,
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
        "physical": 133,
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
        "magic": 10,
        "fire": 50,
        "lightning": 50,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/demon-great-machete.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-demons-catalyst",
      "name": "Demon's Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Thrust / Fire",
      "dlc": "Artorias of the Abyss",
      "area": "Demon Firesage - drop",
      "loreQuote": "Demon catalyst formed from Izalith molten rock. Can be used as fire weapon. The Demon Firesage was the first demon, and the last master of the original fire arts before the Witch of Izalith was engulfed by Chaos, creating pyromancy.",
      "summary": "Catalyst (Thrust / Fire) · Req 12/10/10/0 · Scaling D/D/B/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 10,
        "int": 10,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 110,
        "magic": 0,
        "fire": 170,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "thrust",
        "fire",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/demons-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-demons-great-hammer",
      "name": "Demon's Great Hammer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Asylum Demon - drop Snuggly the Crow - trade",
      "loreQuote": "Demon weapon built from the stone archtrees. Used by lesser demons at North Undead Asylum. This hammer is imbued with no special power, but can merrily beat foes to a pulp, providing you have the strength to wield it.",
      "summary": "Great Hammer (Strike) · Req 46/0/0/0 · Scaling B/-/-/-",
      "weight": 22,
      "requirements": {
        "str": 46,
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/demons-great-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-demons-greataxe",
      "name": "Demon's Greataxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Taurus Demon - drop Shiva of the East - purchase",
      "loreQuote": "Carved from the bones of fellow demons. Wielded by the lesser Taurus demons. This axe is imbued with no special power, but can merrily beat foes to a pulp, providing you have the strength to wield it.",
      "summary": "Greataxe (Regular) · Req 46/0/0/0 · Scaling A/-/-/-",
      "weight": 22,
      "requirements": {
        "str": 46,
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
        "physical": 114,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/demons-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-demons-spear",
      "name": "Demon's Spear",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Batwing Demon - Drop Shiva of the East - Purchase",
      "loreQuote": "Carved from the bones of fellow demons. Wielded by the slim lesser Batwing demons. The weapon of these chaos demons wandering Anor Londo are different from those of other chaos demons, and are imbued with lightning.",
      "summary": "Spear (Thrust) · Req 12/10/0/0 · Scaling C/C/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 100,
        "magic": 0,
        "fire": 0,
        "lightning": 120,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "lightning"
      ],
      "image": "./assets/ds1/weapons/demons-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragon-bone-fist",
      "name": "Dragon Bone Fist",
      "game": "ds1",
      "category": "weapon",
      "subType": "Gauntlet",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "A weapon from the soul of the Iron Golem, guardian of Sen's Fortress who repelled countless heroes who sought Anor Londo. The Gods fused the power of the soul with the great bones of the dragons, forming an appropriate core for the giant golem.",
      "summary": "Gauntlet (Strike) · Req 20/0/0/0 · Scaling A/-/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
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
        "strike"
      ],
      "image": "./assets/ds1/weapons/dragon-bone-fist.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragon-crest-shield",
      "name": "Dragon Crest Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Valley of Drakes - corpse",
      "loreQuote": "Shield of a nameless knight, likely a high-ranked knight of Astora. One of the enchanted blue shields. The dragon crest shield greatly reduces fire damage.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 20,
        "fire": 85,
        "lightning": 45,
        "dark": 0,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/dragon-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragon-greatsword",
      "name": "Dragon Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Stone Dragon - sever tail",
      "loreQuote": "This sword, one of the rare dragon weapons, came from the tail of the stone dragon of Ash Lake, descendant of the ancient dragons. Its great mystical power will be unleashed when wielded with two hands.",
      "summary": "Ultra Greatsword (Regular) · Req 50/10/0/0 · Scaling -/-/-/-",
      "weight": 24,
      "requirements": {
        "str": 50,
        "dex": 10,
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
        "physical": 390,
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
        "magic": 10,
        "fire": 50,
        "lightning": 50,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/dragon-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragon-king-greataxe",
      "name": "Dragon King Greataxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Gaping Dragon - sever tail",
      "loreQuote": "This axe, one of the rare dragon weapons, is formed by the tail of the Gaping Dragon, a distant, deformed descendant of the everlasting dragons. The axe is imbued with a mystical power, to be released when held with both hands.",
      "summary": "Greataxe (Regular) · Req 50/8/0/0 · Scaling -/-/-/-",
      "weight": 24,
      "requirements": {
        "str": 50,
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
        "physical": 380,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/dragon-king-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragon-tooth",
      "name": "Dragon Tooth",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Anor Londo - chest",
      "loreQuote": "Created from an everlasting dragon tooth. Legendary great hammer of Havel the Rock. The dragon tooth will never break as it is harder than stone, and it grants its wielder resistance to magic and flame.",
      "summary": "Great Hammer (Strike) · Req 40/0/0/0 · Scaling D/-/-/-",
      "weight": 18,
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
        "physical": 290,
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/dragon-tooth.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragonslayer-greatbow",
      "name": "Dragonslayer Greatbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Anor Londo - Corpse",
      "loreQuote": "Bow of the Dragonslayers, led by Hawkeye Gough, one of Gwyn's Four Knights. This bow's unusual size requires that it be anchored to the ground when fired. Only uses specialized great arrows.",
      "summary": "Bow (None) · Req 20/20/0/0 · Scaling C/C/-/-",
      "weight": 10,
      "requirements": {
        "str": 20,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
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
      "image": "./assets/ds1/weapons/dragonslayer-greatbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-dragonslayer-spear",
      "name": "Dragonslayer Spear",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Cross spear born from the soul of Ornstein, a Dragonslayer guarding Anor Londo cathedral. Inflicts lightning damage; effective against dragons. Two-handed thrust relies on cross and buries spear deep within a dragon's hide, and sends human foes flying.",
      "summary": "Spear (Thrust) · Req 24/24/0/0 · Scaling C/B/-/B",
      "weight": 10,
      "requirements": {
        "str": 24,
        "dex": 24,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "B",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 95,
        "magic": 0,
        "fire": 0,
        "lightning": 65,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "lightning"
      ],
      "image": "./assets/ds1/weapons/dragonslayer-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-drake-sword",
      "name": "Drake Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Hellkite Drake - Sever tail",
      "loreQuote": "This Sword, one of the rare dragon weapons, is formed by a drake's tail. Drakes are seen as undeveloped imitators of the dragons, but they are likely their distant kin. The sword is imbued with a mystical power, to be released when held with both hands.",
      "summary": "Straight Sword (Regular) · Req 16/10/0/0 · Scaling -/-/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 10,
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds1/weapons/drake-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-eagle-shield",
      "name": "Eagle Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Blighttown - corpse",
      "loreQuote": "Greatshield with an eagle design. Lightest and easiest greatshield to handle. Greatshields are very stable, and deflect attacks. But one cannot parry, and instead bashes with the shield.",
      "summary": "Greatshield (Strike) · Req 16/0/0/0 · Scaling D/-/-/-",
      "weight": 6,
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
        "physical": 95,
        "magic": 55,
        "fire": 45,
        "lightning": 75,
        "dark": 0,
        "stability": 70,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/eagle-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-east-west-shield",
      "name": "East-West Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cleric class - initial Undead Male Merchant - purchase",
      "loreQuote": "A wooden kite shaped shield. It is decorated with the ancient symbol of a double-headed eagle, painted yellow. Wooden shields are lighter than metal shields, but with lower physical damage reduction, and reduced shield stability.",
      "summary": "Medium Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 88,
        "magic": 40,
        "fire": 30,
        "lightning": 65,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/east-west-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-effigy-shield",
      "name": "Effigy Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Tomb of the Giants - corpse",
      "loreQuote": "Frightful occult shield. Defends against divine weapons and lightning. In an ill-fated plot to destroy the very gods, the followers of the occult once attempted to steal the power of Gravelord Nito, the first of the dead.",
      "summary": "Small Shield (Strike) · Req 10/0/0/16 · Scaling -/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "-",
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
        "physical": 90,
        "magic": 40,
        "fire": 70,
        "lightning": 90,
        "dark": 0,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/effigy-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-estoc",
      "name": "Estoc",
      "game": "ds1",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "New Londo Ruins - corpse",
      "loreQuote": "The largest of the thrusting swords. Can pierce an armored knight in one thrust. The blade is also sharp, allowing slicing as well.",
      "summary": "Thrusting Sword (Regular / Thrust) · Req 10/12/0/0 · Scaling D/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 12,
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
        "physical": 75,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/estoc.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-falchion",
      "name": "Falchion",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Blighttown - corpse Skeleton (sword only) - drop",
      "loreQuote": "Small curved sword. Each hit inflicts little damage, but fluid chain attacks are deadly. The falchion's sharp slashing attacks are effective against cloth and flesh, but not against metal armor or tough scales.",
      "summary": "Curved Sword (Slash) · Req 9/13/0/0 · Scaling E/B/-/-",
      "weight": 2.5,
      "requirements": {
        "str": 9,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/falchion.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-flamberge",
      "name": "Flamberge",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Serpent Mage - drop Shiva of the East - purchase",
      "loreQuote": "This greatsword with an undulating blade is the choice weapon of the slithering serpent men of Sen's Fortress. This weapon is designed to flay the skin and causes heavy bleeding.",
      "summary": "Greatsword (Slash) · Req 16/14/0/0 · Scaling D/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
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
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/flamberge.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-four-pronged-plow",
      "name": "Four-Pronged Plow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Wooden Scarecrow - drop",
      "loreQuote": "Four-pronged Plow wielded by the wooden scarecrows, serfs of the forest Sanctuary. The scarecrow serfs would not normally use these four pronged plows as weapons, but their sharpness makes them very deadly.",
      "summary": "Spear (Thrust) · Req 15/12/0/0 · Scaling D/C/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 15,
        "dex": 12,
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
        "physical": 75,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/four-pronged-plow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-gargoyle-tail-axe",
      "name": "Gargoyle Tail Axe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Bell Gargoyles - Sever Tail",
      "loreQuote": "Sliced tail of the gargoyle guarding the Bell of Awakening in the Undead Church or patrolling Anor Londo. Can be used as a bronze battle axe. Bends dramatically during large attacks, owing to its nature as a tail.",
      "summary": "Axe (Regular) · Req 14/14/0/0 · Scaling D/C/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/gargoyle-tail-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-gargoyles-halberd",
      "name": "Gargoyle's Halberd",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Listed: Regular Actual: Thrust",
      "dlc": "Base Game",
      "area": "Bell Gargoyles - Drop",
      "loreQuote": "Halberd of the gargoyle guarding the Bell of Awakening in the Undead Church. Perfectly standard bronze halberd without any special power.",
      "summary": "Halberd (Listed: Regular Actual: Thrust) · Req 16/12/0/0 · Scaling D/D/-/-",
      "weight": 6,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/gargoyles-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-gargoyles-shield",
      "name": "Gargoyle's Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Bell Gargoyles - Drop",
      "loreQuote": "Bronze shield of the gargoyle guarding the Bell of Awakening in the Undead Church. The gargoyle's skin is tough by itself, and perhaps its shield may have been a prop, for it is a rare example of a metal shield that does not reduce physical damage 100%.",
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
        "physical": 85,
        "magic": 40,
        "fire": 75,
        "lightning": 70,
        "dark": 0,
        "stability": 56,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/gargoyles-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-ghost-blade",
      "name": "Ghost Blade",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Banshee - drop",
      "loreQuote": "The ghosts of New Londo clutch this wickedly sharp dagger with their bony hands and make mincemeat of the living. One of the cursed weapons which can inflict damage upon ghosts.",
      "summary": "Dagger (Slash) · Req 5/8/0/0 · Scaling E/-/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 8,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/ghost-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-giant-shield",
      "name": "Giant Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Giant Blacksmith - Purchase Royal Sentinel - Drop Sentinel - Drop",
      "loreQuote": "Greatshield made of bronze and marcasite. Used by the giant sentinels of Anor Londo. Marcasite, or white iron, is effective against non-physical damage, but as the shield is designed for the giant sentineles, its weight is unbearable.",
      "summary": "Greatshield (Strike) · Req 36/0/0/0 · Scaling D/-/-/-",
      "weight": 18,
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
        "magic": 60,
        "fire": 75,
        "lightning": 75,
        "dark": 0,
        "stability": 68,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/giant-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-giants-halberd",
      "name": "Giant's Halberd",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Sentinels - Drop Giant Blacksmith - Purchase",
      "loreQuote": "Large halberd made of old brass, used by the giant sentinels of Anor Londo. Brass contains traces of lightning, but as the halberd is designed for the giant sentinels, its weight is unbearable.",
      "summary": "Halberd (Regular / Thrust) · Req 36/12/0/0 · Scaling D/D/-/-",
      "weight": 16,
      "requirements": {
        "str": 36,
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
        "physical": 140,
        "magic": 0,
        "fire": 0,
        "lightning": 135,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "lightning"
      ],
      "image": "./assets/ds1/weapons/giants-halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-gold-tracer",
      "name": "Gold Tracer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Artorias of the Abyss",
      "area": "Lord's Blade Ciaran - Drop or Trade",
      "loreQuote": "Curved sword used by the Lord's Blade Ciaran, one of Gwyn's Four Knights. Ciaran brandishes her sword in a mesmerizing dance, etching the darkness with dire streaks of gold.",
      "summary": "Curved Sword (Slash) · Req 9/25/0/0 · Scaling E/A/-/-",
      "weight": 2,
      "requirements": {
        "str": 9,
        "dex": 25,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/gold-tracer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-golem-axe",
      "name": "Golem Axe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "An Axe born from the soul of the Iron Golem, guardian of Sen's Fortress who repelled countless heroes who sought Anor Londo. Its powerful one-handed attack imitates the golem's blade of wind, but the heavy iron blade makes it quite unwieldy.",
      "summary": "Axe (Regular) · Req 36/8/0/0 · Scaling C/E/-/-",
      "weight": 16,
      "requirements": {
        "str": 36,
        "dex": 8,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/golem-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-goughs-greatbow",
      "name": "Gough's Greatbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Artorias of the Abyss",
      "area": "Hawkeye Gough - Gift or Drop",
      "loreQuote": "Greatbow used by Hawkeye Gough, of Lord Gwyn's Four Knights, for dragon slaying. This bow is larger than even those used by the famed Dragonslayers. Only their leader, Gough, had the strength to handle it.",
      "summary": "Bow (None) · Req 27/20/0/0 · Scaling B/C/-/-",
      "weight": 13,
      "requirements": {
        "str": 27,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "C",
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
      "image": "./assets/ds1/weapons/goughs-greatbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-grant",
      "name": "Grant",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Paladin Leeroy - Drop",
      "loreQuote": "A legendary weapon of the Way of White, granted to an Undead paladin long ago. This mass of iron can only be lifted by those with inhuman strength, but it is blessed, and very effective against agents of Dark.",
      "summary": "Great Hammer (Strike) · Req 50/0/0/30 · Scaling B/-/-/A",
      "weight": 24,
      "requirements": {
        "str": 50,
        "dex": 0,
        "int": 0,
        "fth": 30
      },
      "scaling": {
        "str": "B",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 130,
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds1/weapons/grant.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-grass-crest-shield",
      "name": "Grass Crest Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Darkroot Basin - corpse",
      "loreQuote": "Old medium metal shield of unknown origin. The grass crest is lightly imbued with magic, which slightly speeds stamina recovery.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 95,
        "magic": 42,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 51,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/grass-crest-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-gravelord-sword",
      "name": "Gravelord Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Base Game",
      "area": "Gravelord Servant - Join",
      "loreQuote": "Sword wielded only by servants of Gravelord Nito, the first of the dead. Crafted from the bones of the fallen. The miasma of death exudes from the sword, a veritable toxin to any living being.",
      "summary": "Curved Greatsword (Slash / Thrust) · Req 24/13/0/0 · Scaling E/E/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
        "dex": 13,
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
        "physical": 265,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds1/weapons/gravelord-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-great-club",
      "name": "Great Club",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Blighttown - Corpse",
      "loreQuote": "Giant tree branch serves as a wooden club. Smashes enemies from upside the head. The leaping attack is a trademark of clubs, and this giant club is no exception.",
      "summary": "Great Hammer (Strike) · Req 28/0/0/0 · Scaling B/-/-/-",
      "weight": 12,
      "requirements": {
        "str": 28,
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/great-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-great-lord-greatsword",
      "name": "Great Lord Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Greatsword born from the soul of Gwyn, Lord of Cinder. As bearer of the ultimate soul, Gwyn wielded the bolts of the sun, but before linking the fire, divided that power amongst his children, and set off with only this great sword as his companion.",
      "summary": "Greatsword (Regular) · Req 20/10/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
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
        "physical": 256,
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
        "magic": 10,
        "fire": 10,
        "lightning": 10,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/great-lord-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-great-scythe",
      "name": "Great Scythe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "The Catacombs - corpse",
      "loreQuote": "Weapon with a long curved blade. Converted from a wheat-harvesting tool. The magnificent sharp curved blade instills fear in opponents. Perhaps it is their survival instinct at work.",
      "summary": "Halberd (Slash) · Req 14/14/0/0 · Scaling E/B/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 14,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds1/weapons/great-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-greataxe",
      "name": "Greataxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Depths - corpse Crestfallen Merchant - purchase Berenike Knight - drop",
      "loreQuote": "This greataxe is a veritable mass of iron. Its weight sends foes flying, but it makes it difficult to handle without inhuman strength. Any miss makes one very vulnerable, as each swing requires the full force of the body.",
      "summary": "Greataxe (Regular) · Req 32/8/0/0 · Scaling C/E/-/-",
      "weight": 14,
      "requirements": {
        "str": 32,
        "dex": 8,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-greatshield-of-artorias",
      "name": "Greatshield of Artorias",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Giant Blacksmith - Ascension",
      "loreQuote": "Shield born from the soul of the great grey wolf Sif, guardian of the grave of the Abysswalker Knight Artorias. Boasts consistent defense and divine protection against various status effects.",
      "summary": "Greatshield (Strike) · Req 34/0/0/0 · Scaling D/-/-/-",
      "weight": 16,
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
        "fire": 80,
        "lightning": 40,
        "dark": 0,
        "stability": 88,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/greatshield-of-artorias.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-greatsword",
      "name": "Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Anor Londo - corpse Crestfallen Merchant - purchase Berenike Knight - drop",
      "loreQuote": "One of the gigantic straight greatswords. Very few have what it takes to wield this incredibly heavy, damage-dealing monster. A favorite of the Knights Berenike, known for their heavy armor, and Black Iron Tarkus.",
      "summary": "Ultra Greatsword (Regular / Thrust) · Req 28/10/0/0 · Scaling C/D/-/-",
      "weight": 12,
      "requirements": {
        "str": 28,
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
        "physical": 70,
        "magic": 10,
        "fire": 50,
        "lightning": 50,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-greatsword-of-artorias",
      "name": "Greatsword of Artorias",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Giant Blacksmith - Ascend",
      "loreQuote": "Sword born from the soul of the great grey wolf Sif, guardian of the grave of the Abysswalker Knight Artorias. Sir Artorias hunted the Darkwraiths, and his sword strikes harder against dark servants.",
      "summary": "Greatsword (Regular / Thrust) · Req 24/18/20/20 · Scaling C/C/B/B",
      "weight": 10,
      "requirements": {
        "str": 24,
        "dex": 18,
        "int": 20,
        "fth": 20
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "B",
        "fth": "B"
      },
      "damage": {
        "physical": 120,
        "magic": 85,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds1/weapons/greatsword-of-artorias.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-guardian-tail",
      "name": "Guardian Tail",
      "game": "ds1",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Artorias of the Abyss",
      "area": "Sanctuary Guardian - Sever tail",
      "loreQuote": "Sliced tail of the Sanctuary Guardian. This flexible, spiked and highly poisonous tail would make a rather obnoxious weapon.",
      "summary": "Whip (Regular) · Req 15/10/0/0 · Scaling -/C/-/-",
      "weight": 5,
      "requirements": {
        "str": 15,
        "dex": 10,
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
        "physical": 30,
        "magic": 10,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/guardian-tail.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-halberd",
      "name": "Halberd",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Undead Parish - corpse",
      "loreQuote": "Long-hilted weapon mixing spear and axe is difficult to handle, requiring both strength and dexterity. The Halberd has two elementary attacks: spear-like thrusting and large sweeping swings. However, one false swing and the wielder is left wide open.",
      "summary": "Halberd (Regular / Thrust) · Req 16/12/0/0 · Scaling D/D/-/-",
      "weight": 6,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/halberd.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-hammer-of-vamos",
      "name": "Hammer of Vamos",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Vamos - Drop",
      "loreQuote": "Metal hammer of Vamos, a skeleton blacksmith deep within the Catacombs who rarely speaks. Can be used as a strike weapon, but better left in the hands of its talented owner.",
      "summary": "Hammer (Strike) · Req 14/0/0/0 · Scaling C/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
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
        "physical": 115,
        "magic": 0,
        "fire": 64,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fire"
      ],
      "image": "./assets/ds1/weapons/hammer-of-vamos.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-hand-axe",
      "name": "Hand Axe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Axe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Pyromancer - Starting weapon Undead Male Merchant - Purchase",
      "loreQuote": "Small hand axe. Appears identical to a lumberjack's tool, but has ideal weight and strength, and is easy to handle. One wrong swing leaves the wielder wide open, so timing and proximity to the enemy must be judged carefully.",
      "summary": "Axe (Regular) · Req 8/8/0/0 · Scaling C/D/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 8,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/hand-axe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-havels-greatshield",
      "name": "Havel's Greatshield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Anor Londo - chest",
      "loreQuote": "Greatshield of the legendary Havel the Rock. Cut straight from a great slab of stone. This greatshield is imbued with the magic of Havel, proves a strong defense, and is incredibly heavy. A true divine heirloom on par with the Dragon tooth.",
      "summary": "Greatshield (Strike) · Req 50/0/0/0 · Scaling D/-/-/-",
      "weight": 26,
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
        "physical": 100,
        "magic": 90,
        "fire": 80,
        "lightning": 80,
        "dark": 0,
        "stability": 84,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/havels-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-heater-shield",
      "name": "Heater Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Warrior - Starting shield Undead Male Merchant - Purchase",
      "loreQuote": "Small metal shield. A standard, widely-used shield. This shield is easy to use, and is one of the smallest shields that offers 100% physical damage reduction.",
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
        "physical": 100,
        "magic": 30,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/heater-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-heavy-crossbow",
      "name": "Heavy Crossbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Depths - corpse",
      "loreQuote": "Powerful large crossbow. While bows require both hands, a crossbow is held in one, but arming each bolt takes time. Equip bolts to use. Press L2/R2 to change type of bolt.",
      "summary": "Crossbow (None) · Req 14/8/0/0 · Scaling -/-/-/-",
      "weight": 5,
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
        "physical": 55,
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
      "image": "./assets/ds1/weapons/heavy-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-hollow-soldier-shield",
      "name": "Hollow Soldier Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Hollow Soldier - drop",
      "loreQuote": "Metal shield wielded by Hollow soldiers. Heavily rusted but sturdy, providing a strong defense.",
      "summary": "Medium Shield (Strike) · Req 11/0/0/0 · Scaling D/-/-/-",
      "weight": 3.5,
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
        "physical": 66,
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
        "magic": 30,
        "fire": 65,
        "lightning": 50,
        "dark": 0,
        "stability": 56,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/hollow-soldier-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-iaito",
      "name": "Iaito",
      "game": "ds1",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Blighttown - Corpse",
      "loreQuote": "Katana forged in an Eastern land. The Katana is drawn from the scabbard at lightning speed, using an Iaijutsu technique. Iaijutsu allows the wielder to charge forward to swiftly cut down distant foes.",
      "summary": "Katana (Slash) · Req 14/20/0/0 · Scaling -/B/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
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
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/iaito.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-iron-round-shield",
      "name": "Iron Round Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Shiva of the East - Drop",
      "loreQuote": "Thick iron shield of Shiva of the East. Heaviest of the standard shields. Deflects enemy attacks. A famous specimen from Shiva's collection, but none who have faced it have lived to tell the tale.",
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
        "physical": 100,
        "magic": 30,
        "fire": 72,
        "lightning": 46,
        "dark": 0,
        "stability": 55,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/iron-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-ivory-talisman",
      "name": "Ivory Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Reah of Thorolund - Drop Petrus of Thorolund - Drop",
      "loreQuote": "Medium for casting miracles of the Gods. Ivory Talismans are granted only to female clerics, and their value is affected dramatically by their owner's faith.",
      "summary": "Talisman (Strike) · Req 4/0/0/16 · Scaling -/-/-/A",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/ivory-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-izalith-catalyst",
      "name": "Izalith Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Daughter of Chaos - drop",
      "loreQuote": "Catalyst of the Witch of Izalith of long ago, when her daughters were still flame witches, before they were engulfed by the Chaos Flame. Before the birth of pyromancy, their wands were mediums for sorcery, but knowledge of this flame sorcery has long since vanished.",
      "summary": "Catalyst (Strike) · Req 6/0/14/0 · Scaling E/-/A/-",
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
        "physical": 40,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/izalith-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-jagged-ghost-blade",
      "name": "Jagged Ghost Blade",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Base Game",
      "area": "Ghost - drop",
      "loreQuote": "Jagged blade wielded by New Londo ghosts. Violent thrust attack. One of the cursed weapons. Inflicts damage to ghosts.",
      "summary": "Curved Sword (Slash / Thrust) · Req 7/0/0/0 · Scaling E/-/-/-",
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/jagged-ghost-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-knight-shield",
      "name": "Knight Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Parish - Corpse",
      "loreQuote": "This medium metal shield is elegantly carved and painted. Although it is thought to have been used by ancient knights of nobility, its defense and capabilities are similar to other shields.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 5.5,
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
        "physical": 100,
        "magic": 30,
        "fire": 60,
        "lightning": 40,
        "dark": 0,
        "stability": 56,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-large-club",
      "name": "Large Club",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Infested Barbarian - drop",
      "loreQuote": "Large wooden club. The giant Undead of Blighttown wield these clubs, which became poisonous from the influence of their surroundings.",
      "summary": "Great Hammer (Strike) · Req 26/0/0/0 · Scaling A/-/-/-",
      "weight": 11,
      "requirements": {
        "str": 26,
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
        "physical": 55,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/large-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-large-leather-shield",
      "name": "Large Leather Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Hunter class - initial Andre of Astora - purchase Phalanx - drop",
      "loreQuote": "Large, leather-covered round shield. Choice shield for hunters. Wood shields are lighter than metal shields, but with lower physical damage reductions, and reduced shield stability.",
      "summary": "Medium Shield (Strike) · Req 7/0/0/0 · Scaling D/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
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
        "physical": 46,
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
        "physical": 91,
        "magic": 35,
        "fire": 60,
        "lightning": 60,
        "dark": 0,
        "stability": 52,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/large-leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-leather-shield",
      "name": "Leather Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Wanderer class - initial Undead Male Merchant - purchase",
      "loreQuote": "Round leather-covered shield. A standard, widely-used shield. Small shields are always less stable, but landing critical hits after parry is easier.",
      "summary": "Small Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 42,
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
        "magic": 35,
        "fire": 60,
        "lightning": 60,
        "dark": 0,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-lifehunt-scythe",
      "name": "Lifehunt Scythe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Scythe born from the soul of Priscilla, the stark white crossbreed trapped inside the Painted World of Ariamis. Even the Gods feared Priscilla's lifehunt ability, and in the hands of a mortal, its power will turn upon its wielder.",
      "summary": "Halberd (Slash) · Req 16/14/0/0 · Scaling E/B/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 14,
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
        "physical": 180,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds1/weapons/lifehunt-scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-light-crossbow",
      "name": "Light Crossbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Hollow Soldier (crossbow) - Drop Balder Knight (crossbow) - drop Undead Burg - c",
      "loreQuote": "Standard crossbow issued to soldiers. While bows require both hands, a crossbow is held in one, but arming each bolt takes time.",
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
        "physical": 50,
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
      "image": "./assets/ds1/weapons/light-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-logans-catalyst",
      "name": "Logan's Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "The Duke's Archives - Chest",
      "loreQuote": "Catalyst of Big Hat Logan, the great sorcerer and seeker of knowledge. Originally the same catalyst employed by the Vinheim sorcerers, only terribly strengthened over time due to Logan's use. Very powerful when used by one of superior intelligence.",
      "summary": "Catalyst (Strike) · Req 6/0/24/0 · Scaling E/-/S/-",
      "weight": 2,
      "requirements": {
        "str": 6,
        "dex": 0,
        "int": 24,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "S",
        "fth": "-"
      },
      "damage": {
        "physical": 46,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/logans-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-longbow",
      "name": "Longbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Darkroot Basin - corpse Undead Crystal Soldier (archer) - drop Giant Skeleton (a",
      "loreQuote": "Large bow. Projectile weapon for experienced hunters. Equip arrows to use. Hold bow and press L1/RB to aim. Aim for heads of humanoid foes. Press L2/R2 to change type of arrows.",
      "summary": "Bow (None) · Req 9/14/0/0 · Scaling D/A/-/-",
      "weight": 1,
      "requirements": {
        "str": 9,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "A",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 36,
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
      "image": "./assets/ds1/weapons/longbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-longsword",
      "name": "Longsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Warrior - starting weapon Andre of Astora - purchase Undead Soldier (sword) - dr",
      "loreQuote": "Widely-used standard straight sword, only matched in ubiquity by the Shortsword. An accessible sword which inflicts consistent regular damage and high slash damage, making it applicable to a variety of situations.",
      "summary": "Straight Sword (Regular / Thrust) · Req 10/10/0/0 · Scaling C/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/longsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-lucerne",
      "name": "Lucerne",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "The Catacombs - Corpse",
      "loreQuote": "Halberd with a large, hard beak-like protrusion. Inflicts thrust damage. Instead of thrusting like a spear, the wielder of the Lucerne aims to club the head with its hard beak.",
      "summary": "Halberd (Thrust) · Req 15/12/0/0 · Scaling D/D/-/-",
      "weight": 5.5,
      "requirements": {
        "str": 15,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/lucerne.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-mace",
      "name": "Mace",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Cleric - starting weapon Patches - purchase The Catacombs - corpse",
      "loreQuote": "Iron hammer with a protrusive pommel. Standard weapon for clerics. This simple bladeless strike weapon is effective against most foes, and can break the guard of a shield. However, one miss leaves one wide open.",
      "summary": "Hammer (Strike) · Req 12/0/0/0 · Scaling B/-/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/mace.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-mail-breaker",
      "name": "Mail Breaker",
      "game": "ds1",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Undead Burg - Corpse",
      "loreQuote": "Standard small thrusting sword. Unsharpened but pointed solid shaft can pierce tough armor. Can be thrust using one's body, and is very effective for critical attacks.",
      "summary": "Thrusting Sword (Thrust) · Req 5/12/0/0 · Scaling D/C/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 12,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/mail-breaker.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-man-serpent-greatsword",
      "name": "Man-serpent Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Serpent Soldier - Drop",
      "loreQuote": "This single-bladed blood-stained greatsword is the choice weapon of the slithering serpent men of Sen's Fortress. An ordinary human will have great difficulty swinging this heavy beast effectively.",
      "summary": "Greatsword (Regular) · Req 24/0/0/0 · Scaling B/-/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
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
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/man-serpent-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-manus-catalyst",
      "name": "Manus Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Artorias of the Abyss",
      "area": "Ascension only",
      "loreQuote": "A sorcery catalyst born from the soul of Manus, Father of the Abyss. A rough, old wooden catalyst large enough to be used as a strike weapon. Similar to the Tin Crystallization Catalyst, it boosts the strength of sorceries, but limits the number of castings.",
      "summary": "Catalyst (Strike) · Req 14/0/13/0 · Scaling B/-/S/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 0,
        "int": 13,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "-",
        "int": "S",
        "fth": "-"
      },
      "damage": {
        "physical": 190,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/manus-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-moonlight-butterfly-horn",
      "name": "Moonlight Butterfly Horn",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Weapon born from the mystical creature of Darkroot Garden, the Moonlight Butterfly. The horns of the butterfly, a being created by Seath, are imbued with a pure magic power.",
      "summary": "Spear (Thrust) · Req 12/0/14/0 · Scaling -/-/B/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 0,
        "int": 14,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 120,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "magic"
      ],
      "image": "./assets/ds1/weapons/moonlight-butterfly-horn.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-moonlight-greatsword",
      "name": "Moonlight Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Seath the Scaleless - sever tail",
      "loreQuote": "This sword, one of the rare dragon weapons, came from the tail of Seath the Scaleless, the pale white dragon who betrayed his own. Seath is the grandfather of sorcery, and this sword is imbued with his magic, which shall be unleashed as a wave of moonlight.",
      "summary": "Greatsword (Regular) · Req 16/10/28/0 · Scaling -/-/A/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 10,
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
        "magic": 132,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds1/weapons/moonlight-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-morning-star",
      "name": "Morning Star",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Firelink Shrine - Chest",
      "loreQuote": "Hammer with a sharp spike on its pommel. One of the more barbaric cleric weapons. The effect of these spikes makes this strike-based weapon also cause bleeding.",
      "summary": "Hammer (Strike) · Req 11/0/0/0 · Scaling C/-/-/-",
      "weight": 4,
      "requirements": {
        "str": 11,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/morning-star.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-murakumo",
      "name": "Murakumo",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Giant Skeleton - Drop Shiva of the East - Drop",
      "loreQuote": "Giant curved sword forged using special methods in an Eastern land. This unparalleled weapon cuts like a Katana but is heavier than a Nata machete. Requires extreme strength, dexterity, and stamina to wield.",
      "summary": "Curved Greatsword (Slash) · Req 28/13/0/0 · Scaling E/B/-/-",
      "weight": 12,
      "requirements": {
        "str": 28,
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
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds1/weapons/murakumo.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-notched-whip",
      "name": "Notched Whip",
      "game": "ds1",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Xanthous King",
      "loreQuote": "Whip with sharp spikes. Only slightly effective against armor and tough scales, but quite formidable against enemies with exposed skin. Also causes heavy bleeding.",
      "summary": "Whip (Regular) · Req 8/16/0/0 · Scaling -/B/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 16,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "B",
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
        "physical": 30,
        "magic": 10,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/notched-whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-obsidian-greatsword",
      "name": "Obsidian Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Artorias of the Abyss",
      "area": "Black Dragon Kalameet - sever tail",
      "loreQuote": "This greatsword, one of the rare dragon weapons, is formed by the tail of the one-eyed black dragon Kalameet, the last of the ancient dragons. The mystical power of its obsidian blade will be released when held with both hands.",
      "summary": "Greatsword (Regular) · Req 20/16/0/0 · Scaling -/-/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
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
        "physical": 320,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/obsidian-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-oolacile-catalyst",
      "name": "Oolacile Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Artorias of the Abyss",
      "area": "Bloathead Sorcerer - Drop",
      "loreQuote": "Everyday Oolacile sorcery catalyst formed by several enchanted branches. Boosts sorcery adjustment, but lost land sorceries are not offensive, and attacks are not affected by intelligence.",
      "summary": "Catalyst (Strike) · Req 6/0/10/0 · Scaling E/-/C/-",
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
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 40,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/oolacile-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-oolacile-ivory-catalyst",
      "name": "Oolacile Ivory Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile - purchase Elizabeth - purchase",
      "loreQuote": "Sorcery catalyst of the lost land of Oolacile. Formed by enchanted whitebark branches. The whitebark boosts sorcery adjustment, but the sorceries of this lost land are gentle and not affected by intelligence.",
      "summary": "Catalyst (Strike) · Req 3/0/12/0 · Scaling E/-/C/-",
      "weight": 0.5,
      "requirements": {
        "str": 3,
        "dex": 0,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "C",
        "fth": "-"
      },
      "damage": {
        "physical": 24,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/oolacile-ivory-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-painting-guardian-sword",
      "name": "Painting Guardian Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Painting Guardian - drop",
      "loreQuote": "Curved sword of Anor Londo painting guards. Unique shape with flat tip. The guardians, who strike down those who dare threaten the painting, attack in a continuous, circular dancing motion, a technique passed down through generations.",
      "summary": "Curved Sword (Slash) · Req 7/20/0/0 · Scaling E/A/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 20,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/painting-guardian-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-parrying-dagger",
      "name": "Parrying Dagger",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash/Thrust",
      "dlc": "Base Game",
      "area": "New Londo Ruins - corpse",
      "loreQuote": "This dagger is useful after parrying and is normally equipped in the left hand. A favorite of the knights of Carim, who are famous for fighting without a shield.",
      "summary": "Dagger (Slash/Thrust) · Req 5/14/0/0 · Scaling E/B/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 5,
        "dex": 14,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/parrying-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-partizan",
      "name": "Partizan",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust / Regular",
      "dlc": "Base Game",
      "area": "Darkroot Garden - corpse",
      "loreQuote": "Spear with a blade attached to a broad point. Boasts long reach, and can slice. The wide range of this spear makes it adaptable to many situations. Its strength lies in its length, but in cramped quarters, this backfires, and slices ricochet off walls.",
      "summary": "Spear (Thrust / Regular) · Req 13/12/0/0 · Scaling D/C/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 13,
        "dex": 12,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/partizan.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-pickaxe",
      "name": "Pickaxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Infested Barbarian - Drop",
      "loreQuote": "Traditionally a mining tool, but the hard cone of the pommel is effective in battle. A downward swing of the Pickaxe can crush stone; a human head would be an afterthought.",
      "summary": "Hammer (Thrust) · Req 14/0/0/0 · Scaling B/-/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/pickaxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-pierce-shield",
      "name": "Pierce Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Siegmeyer of Catarina - gift",
      "loreQuote": "Shield of certain knights of Catarina, used in attacks with a large protrusion in the center. Can be used as a thrust weapon.",
      "summary": "Medium Shield (Thrust) · Req 11/14/0/0 · Scaling D/C/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 11,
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
        "physical": 95,
        "magic": 30,
        "fire": 70,
        "lightning": 34,
        "dark": 0,
        "stability": 49,
        "poise": 0
      },
      "tags": [
        "shield",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/pierce-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-pike",
      "name": "Pike",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Andre of Astora - purchase",
      "loreQuote": "Long spear with a very long red hilt. Traditionally used by groups of soldiers. Specially designed for distance thrusting. Has the longest range of all non-projectile weapons, but its very length makes it somewhat difficult to handle.",
      "summary": "Spear (Thrust) · Req 24/10/0/0 · Scaling D/C/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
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
        "physical": 86,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/pike.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-plank-shield",
      "name": "Plank Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Deprived - Starting shield Blighttown - Corpse",
      "loreQuote": "Makeshift shield built from wood planks. Provides minimal protection, but at a cost of moderate humiliation.",
      "summary": "Small Shield (Strike) · Req 7/0/0/0 · Scaling D/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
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
        "physical": 75,
        "magic": 40,
        "fire": 20,
        "lightning": 55,
        "dark": 0,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/plank-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-priscillas-dagger",
      "name": "Priscilla's Dagger",
      "game": "ds1",
      "category": "weapon",
      "subType": "Dagger",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Crossbreed Priscilla - sever tail",
      "loreQuote": "This sword, one of the rare dragon weapons, came from the tail of Priscilla, the Dragon Crossbreed in the painted world of Ariamis. Possessing the power of lifehunt, it dances about when wielded, in a fashion reminiscent of the white-robed painting guardians.",
      "summary": "Dagger (Slash) · Req 6/20/0/0 · Scaling -/A/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
        "dex": 20,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "A",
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/priscillas-dagger.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-pyromancy-flame",
      "name": "Pyromancy Flame",
      "game": "ds1",
      "category": "weapon",
      "subType": "Pyromancy Flame",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "pyromancer",
      "loreQuote": "Flame medium used by Great Swamp pyromancers. Pyromancers arouse this flame to produce various fire arts. Equip pyromancer flame to produce pyromancy. Attune pyromancies from a scroll at bonfire. Most pyromancies have a limited no. of uses.",
      "summary": "Pyromancy Flame (Strike) · Req 4/0/0/0 · Scaling -/-/E/-",
      "weight": 0,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "E",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
        "magic": 0,
        "fire": 40,
        "lightning": 0,
        "dark": 0,
        "aux": {
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "fire",
        "pyro-catalyst"
      ],
      "image": "./assets/ds1/weapons/pyromancy-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-quelaags-furysword",
      "name": "Quelaag's Furysword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "A curved sword born from the soul of Quelaag, daughter of the Witch of Izalith, who was transformed into a chaos demon. Like Quelaag's body, the sword features shells, spikes, and a coating of chaos fire. Power affected by wielder's humanity.",
      "summary": "Curved Sword (Slash) · Req 11/13/0/0 · Scaling E/B/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 11,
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
        "physical": 60,
        "magic": 0,
        "fire": 170,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast",
        "fire"
      ],
      "image": "./assets/ds1/weapons/quelaags-furysword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-rapier",
      "name": "Rapier",
      "game": "ds1",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Balder Knight (Rapier) - Drop Undead Male Merchant - Purchase",
      "loreQuote": "Standard thrusting sword. Regular one-handed attack can be delivered with shield held up. Can parry with use of left hand. Thrusting attacks pierce and are effective against foes with hard exteriors, but the wielder is left open to damage after a swing.",
      "summary": "Thrusting Sword (Thrust) · Req 5/12/0/0 · Scaling D/C/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 5,
        "dex": 12,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-red-white-round-shield",
      "name": "Red & White Round Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Skeleton - drop",
      "loreQuote": "Round wooden shield crafted in Lordran featuring an impressive red and white design. The giant trees in Lordran are distant offspring of the great stone archtrees. This shield inherits their properties, and the wood greatly reduces magic damage.",
      "summary": "Small Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 50,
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
        "magic": 65,
        "fire": 30,
        "lightning": 65,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/red-white-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-reinforced-club",
      "name": "Reinforced Club",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Male Merchant - purchase",
      "loreQuote": "A club with leather nailed to the pommel. The burg Undead merchant proudly peddles this club, but its reinforcement is shoddy. Indeed, its attack is stronger, but the club is no longer dependably sturdy.",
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike"
      ],
      "image": "./assets/ds1/weapons/reinforced-club.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-ricards-rapier",
      "name": "Ricard's Rapier",
      "game": "ds1",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Undead Prince Ricard - Drop",
      "loreQuote": "A rapier with intricate decorations. Chosen weapon of the infamous Undead Prince Ricard. Ricard's exploits are told in a monomyth. He was born into royalty, but wandered the lands in a fateful ill-conceived journey. He became Undead, and disappeared up North.",
      "summary": "Thrusting Sword (Thrust) · Req 8/20/0/0 · Scaling E/B/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 20,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/ricards-rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sanctus",
      "name": "Sanctus",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Paladin Leeroy - drop",
      "loreQuote": "A legendary weapon of the Way of White, granted to an Undead paladin long ago. Once blessed with the protection of a white flame, but its power has all but faded, so that it provides only slight HP recovery.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/18 · Scaling D/-/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 0,
        "int": 0,
        "fth": 18
      },
      "scaling": {
        "str": "D",
        "dex": "-",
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
        "physical": 95,
        "magic": 40,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 51,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/sanctus.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-scimitar",
      "name": "Scimitar",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Wanderer - starting weapon Undead Male Merchant - purchase Skeleton (sword and s",
      "loreQuote": "Small curved sword. Each hit inflicts little damage, but fluid chain attacks are deadly. The scimitar's sharp slashing attacks are effective against cloth and flesh, but not against metal armor or tough scales.",
      "summary": "Curved Sword (Slash) · Req 7/13/0/0 · Scaling E/B/-/-",
      "weight": 1.5,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/scimitar.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-scythe",
      "name": "Scythe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Sen's Fortress - Corpse",
      "loreQuote": "Halberd with a large blade. Scythe adjusted for battle. Designed especially for slicing. However, one false swing leaves one wide open.",
      "summary": "Halberd (Slash) · Req 14/12/0/0 · Scaling E/C/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash"
      ],
      "image": "./assets/ds1/weapons/scythe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-server",
      "name": "Server",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Greatsword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Blighttown - corpse",
      "loreQuote": "A curved greatsword used in a mysterious ancient rite. Imbued with a frightful occult energy which restores HP with each hit.",
      "summary": "Curved Greatsword (Slash) · Req 24/13/0/0 · Scaling E/C/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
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
        "physical": 60,
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 36,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "heavy",
        "fast"
      ],
      "image": "./assets/ds1/weapons/server.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-short-bow",
      "name": "Short Bow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Bow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Hunter - starting weapon Undead Male Merchant - purchase",
      "loreQuote": "Small bow. Standard projectile weapon. Equip arrows to use. Hold bow and press L1 to aim. Aim for heads of humanoid foes. Press L2/R2 to change type of arrows.",
      "summary": "Bow (None) · Req 7/12/0/0 · Scaling D/A/-/-",
      "weight": 0.5,
      "requirements": {
        "str": 7,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "A",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 31,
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
      "image": "./assets/ds1/weapons/short-bow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-shortsword",
      "name": "Shortsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Hunter - Starting weapon Undead Merchant (Male) - Purchase Hollow Warrior - Drop",
      "loreQuote": "This small straight sword is widely used, to an extent only matched by the longsword. An accessible sword which inflicts consistent regular damage and high slash damage, making it applicable to a variety of situations.",
      "summary": "Straight Sword (Regular / Thrust) · Req 8/10/0/0 · Scaling C/C/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/shortsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-shotel",
      "name": "Shotel",
      "game": "ds1",
      "category": "weapon",
      "subType": "Curved Sword",
      "slotGroup": "weapon",
      "atkType": "Slash",
      "dlc": "Base Game",
      "area": "Sen's Fortress - corpse Shiva of the East - purchase",
      "loreQuote": "Curved sword with sharply curved blade. Created by Arstor, Earl of Carim. Requires great skill to wield, but evades shield defense to sneak in damage.",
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "fast"
      ],
      "image": "./assets/ds1/weapons/shotel.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-silver-knight-shield",
      "name": "Silver Knight Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Silver Knight - Drop",
      "loreQuote": "Shield of the Silver Knights of Anor Londo. A flowing canal is carved deep into its face. The Silver Knights stayed behind in Anor Londo to defend the illusory goddess, and their shields are blessed with her divine protection.",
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
        "physical": 66,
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
        "magic": 40,
        "fire": 75,
        "lightning": 65,
        "dark": 0,
        "stability": 64,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/silver-knight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-silver-knight-spear",
      "name": "Silver Knight Spear",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust/Regular",
      "dlc": "Base Game",
      "area": "Silver Knight (Spear) - Drop",
      "loreQuote": "The silver knights of Anor Londo guard the city using this beautifully slender weapon. The spear can be wielded by both hands in a focused thrust that uses one's body weight, or swung in a large sweeping motion.",
      "summary": "Spear (Thrust/Regular) · Req 16/22/0/0 · Scaling E/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 22,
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
        "physical": 163,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/silver-knight-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-silver-knight-straight-sword",
      "name": "Silver Knight Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Silver Knight - drop",
      "loreQuote": "The silver knights of Anor Londo guard the city using this beautifully slender weapon. Its chain attacks, in which the wielder takes great advancing steps and makes use of his bodyweight, are deadly even in single hits.",
      "summary": "Straight Sword (Regular) · Req 16/22/0/0 · Scaling E/C/-/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 22,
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
        "physical": 175,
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "fast"
      ],
      "image": "./assets/ds1/weapons/silver-knight-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-skull-lantern",
      "name": "Skull Lantern",
      "game": "ds1",
      "category": "weapon",
      "subType": "Lantern",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Tomb of the Giants - corpse Necromancer - drop",
      "loreQuote": "Skull Lantern of the Catacombs necromancer. Drops from his long beard locks. This lantern alights the Tomb of the Giants, Nito's light-devouring domain of death. Also serves as a fire damage strike weapon.",
      "summary": "Lantern (Strike) · Req 5/0/0/0 · Scaling E/-/-/-",
      "weight": 0.5,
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
        "physical": 30,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "fire"
      ],
      "image": "./assets/ds1/weapons/skull-lantern.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-small-leather-shield",
      "name": "Small Leather Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Sorcerer class - initial Undead Male Merchant - purchase",
      "loreQuote": "Small, leather-covered round shield, reinforced in critical spots with metal. Small shields are always less stable, but landing critical hits after parry is easier.",
      "summary": "Small Shield (Strike) · Req 5/0/0/0 · Scaling D/-/-/-",
      "weight": 0.5,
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
        "physical": 40,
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
        "magic": 35,
        "fire": 60,
        "lightning": 60,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/small-leather-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-smoughs-hammer",
      "name": "Smough's Hammer",
      "game": "ds1",
      "category": "weapon",
      "subType": "Great Hammer",
      "slotGroup": "weapon",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Ascension only",
      "loreQuote": "Great hammer from the soul of executioner Smough, who guards the cathedral in the forsaken city of Anor Londo. Smough loved his work, and ground the bones of his victims into his own feed, ruining his hopes of being ranked with the Four Knights.",
      "summary": "Great Hammer (Strike) · Req 58/0/0/0 · Scaling D/-/-/-",
      "weight": 28,
      "requirements": {
        "str": 58,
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
        "physical": 300,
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
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/smoughs-hammer.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sniper-crossbow",
      "name": "Sniper Crossbow",
      "game": "ds1",
      "category": "weapon",
      "subType": "Crossbow",
      "slotGroup": "weapon",
      "atkType": "None",
      "dlc": "Base Game",
      "area": "Sen's Fortress - corpse",
      "loreQuote": "Large crossbow with long distance used by Carim snipers. Often used with sniper bolts. But while crossbows are normally easy to use, the Sniper Crossbow requires dexterity.",
      "summary": "Crossbow (None) · Req 20/16/0/0 · Scaling -/-/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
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
      "image": "./assets/ds1/weapons/sniper-crossbow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sorcerers-catalyst",
      "name": "Sorcerer's Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Sorcerer class - starting equipment Griggs - purchase Rickert - purchase Lower U",
      "loreQuote": "Sorcery catalyst used by sorcerers of Vinheim Dragon School. Equip catalyst to use sorceries. Attune sorceries from a scroll at a bonfire. Most sorceries have a limited no. of uses.",
      "summary": "Catalyst (Strike) · Req 6/0/10/0 · Scaling E/-/A/-",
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
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 40,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/sorcerers-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-spear",
      "name": "Spear",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Undead Soldier (spear) - drop Undead Male Merchant - purchase Phalanx - drop Inf",
      "loreQuote": "Standard spear used commonly by soldiers. Long reach, and can be used with shield up. Effective against hard exteriors, and can hit for high damage at the right moment of an enemy's swing. But the hit radius is small, and it is easily blocked by shields.",
      "summary": "Spear (Thrust) · Req 11/10/0/0 · Scaling D/C/-/-",
      "weight": 3.5,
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
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-spider-shield",
      "name": "Spider Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Bandit - Starting shield Valley of Drakes - Corpse Depths - Corpse",
      "loreQuote": "Shield of the savage mountain bandits. Uniquely-shaped with a large black spider etched upon it. Has resistance to poison.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 30,
        "fire": 72,
        "lightning": 48,
        "dark": 0,
        "stability": 56,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/spider-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-spiked-shield",
      "name": "Spiked Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Kirk",
      "loreQuote": "Shield of the infamous Darkwraith Kirk, Knight of Thorns. Covered with spikes. Can be used as a weapon. Sharp spikes cause heavy bleeding.",
      "summary": "Medium Shield (Strike) · Req 10/12/0/0 · Scaling D/C/-/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 12,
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
        "physical": 90,
        "magic": 28,
        "fire": 69,
        "lightning": 40,
        "dark": 0,
        "stability": 48,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/spiked-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-stone-greataxe",
      "name": "Stone Greataxe",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greataxe",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Artorias of the Abyss",
      "area": "Guardian - Drop",
      "loreQuote": "Greataxe borne by the stone knights who guard the forest Sanctuary. This greataxe, requiring inhuman strength to wield and more fitted to manual labor than battle, is nevertheless completely lethal.",
      "summary": "Greataxe (Regular) · Req 48/10/0/0 · Scaling B/E/-/-",
      "weight": 24,
      "requirements": {
        "str": 48,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "B",
        "dex": "E",
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 190,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/stone-greataxe.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-stone-greatshield",
      "name": "Stone Greatshield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Stone Knight - drop",
      "loreQuote": "Mossy round greatshield used by the guardian of the Darkroot garden, the Stone Knight. The Stone Knight is a creation of ancient magic, and this shield is imbued with the same power, but is also extremely heavy.",
      "summary": "Greatshield (Strike) · Req 38/0/0/0 · Scaling D/-/-/-",
      "weight": 20,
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
        "magic": 80,
        "fire": 75,
        "lightning": 65,
        "dark": 0,
        "stability": 80,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/stone-greatshield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-stone-greatsword",
      "name": "Stone Greatsword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Stone Knight - Drop Shiva of the East - Purchase",
      "loreQuote": "The Stone Knights who guard the Darkroot Garden wield this moss-covered greatsword. The same magic which created the Stone Knights is imbued in the sword. Unleash this power by wielding the sword with two hands.",
      "summary": "Greatsword (Regular) · Req 40/10/0/0 · Scaling C/C/E/-",
      "weight": 18,
      "requirements": {
        "str": 40,
        "dex": 10,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
        "int": "E",
        "fth": "-"
      },
      "damage": {
        "physical": 148,
        "magic": 100,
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
        "magic": 10,
        "fire": 40,
        "lightning": 40,
        "dark": 0,
        "stability": 38,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy",
        "magic"
      ],
      "image": "./assets/ds1/weapons/stone-greatsword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-straight-sword-hilt",
      "name": "Straight Sword Hilt",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Starting weapon",
      "loreQuote": "The hilt of this lost sword was found discarded in the Undead Asylum. Only slightly better than one's bare hands, and not recommended for extensive use. Be certain to find a replacement quickly.",
      "summary": "Straight Sword (Regular / Thrust) · Req 6/6/0/0 · Scaling E/E/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
        "dex": 6,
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
        "physical": 20,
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
        "physical": 20,
        "magic": 5,
        "fire": 15,
        "lightning": 15,
        "dark": 0,
        "stability": 10,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/straight-sword-hilt.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sunlight-shield",
      "name": "Sunlight Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Solaire of Astora - drop",
      "loreQuote": "Shield of Solaire of Astora, Knight of Sunlight. Decorated with a holy symbol, but Solaire illustrated it himself, and it has no divine powers of its own. As it turns out, Solaire's incredible prowess is a product of his own training, and nothing else.",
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
        "physical": 100,
        "magic": 30,
        "fire": 75,
        "lightning": 50,
        "dark": 0,
        "stability": 57,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/sunlight-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sunlight-straight-sword",
      "name": "Sunlight Straight Sword",
      "game": "ds1",
      "category": "weapon",
      "subType": "Straight Sword",
      "slotGroup": "weapon",
      "atkType": "Regular / Thrust",
      "dlc": "Base Game",
      "area": "Solaire of Astora - Drop",
      "loreQuote": "This standard longsword, belonging to Solaire of Astora, is of high quality, is well-forged, and has been kept in good repair. Easy to use and dependable, but unlikely to live up to its grandiose name.",
      "summary": "Straight Sword (Regular / Thrust) · Req 12/12/0/0 · Scaling C/C/-/-",
      "weight": 4,
      "requirements": {
        "str": 12,
        "dex": 12,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "C",
        "dex": "C",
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
        "physical": 50,
        "magic": 10,
        "fire": 35,
        "lightning": 35,
        "dark": 0,
        "stability": 32,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/sunlight-straight-sword.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-sunlight-talisman",
      "name": "Sunlight Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Solaire of Astora - Drop",
      "loreQuote": "Medium for casting miracles of the Gods. The talisman of Solaire of Astora, the Knight of Sunlight, is decorated with a holy symbol, illustrated by Solaire himself. This talisman is a projection of Solaire's upstanding, unwavering faith.",
      "summary": "Talisman (Strike) · Req 4/0/0/14 · Scaling -/-/-/A",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/sunlight-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-talisman",
      "name": "Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Firelink Shrine Petrus of Thorolund - Purchase Reah of Thorolund - Purchase",
      "loreQuote": "Medium for casting miracles of the Gods. Standard talisman issued to common believers. Equip talisman to cast miracles. Attune miracles from a scroll at a bonfire. Most miracles have a limited no. of uses.",
      "summary": "Talisman (Strike) · Req 4/0/0/10 · Scaling -/-/-/B",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "B"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-target-shield",
      "name": "Target Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Thief class - Initial Hollow Thief - Drop Lower Undead Burg - Corpse",
      "loreQuote": "Small round metal shield. Four protrusions used to parry attacks. Small shields are always less stable, but landing critical hits after parry is easier. This shield is specialized for parrying.",
      "summary": "Small Shield (Strike) · Req 8/11/0/0 · Scaling D/-/-/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 11,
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
        "physical": 78,
        "magic": 30,
        "fire": 65,
        "lightning": 50,
        "dark": 0,
        "stability": 45,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/target-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-thorolund-talisman",
      "name": "Thorolund Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Petrus of Thorolund - Purchase Patches - Purchase",
      "loreQuote": "Medium for casting miracles of the Gods.This talisman is only granted to high ranking Thorolund clerics. Has high miracle adjustment which, thanks to divine protection, is not depended upon faith.",
      "summary": "Talisman (Strike) · Req 4/0/0/10 · Scaling -/-/-/C",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 10
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "C"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/thorolund-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-tin-banishment-catalyst",
      "name": "Tin Banishment Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Blighttown - Corpse",
      "loreQuote": "Catalyst of the banishment sorcerers who flooded New Londo to seal off away the Darkwraiths and the Kings who fell to Dark. In contrast to other catalysts, the metal catalyst qualifies as a weapon, as it inflicts physical damage, however small.",
      "summary": "Catalyst (Thrust) · Req 10/10/12/0 · Scaling E/D/A/-",
      "weight": 3,
      "requirements": {
        "str": 10,
        "dex": 10,
        "int": 12,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "D",
        "int": "A",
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "thrust",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/tin-banishment-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-tin-crystallization-catalyst",
      "name": "Tin Crystallization Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Big Hat Logan - Drop",
      "loreQuote": "Catalyst imbued in terrifying crystal magic. Used by Logan after his fixation on Seath. Makes all sorceries incredibly powerful, but demands extremely high intelligence from its wielder, and halves sorcery usages.",
      "summary": "Catalyst (Thrust) · Req 7/0/32/0 · Scaling E/-/S/-",
      "weight": 2.5,
      "requirements": {
        "str": 7,
        "dex": 0,
        "int": 32,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "S",
        "fth": "-"
      },
      "damage": {
        "physical": 240,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "thrust",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/tin-crystallization-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-tin-darkmoon-catalyst",
      "name": "Tin Darkmoon Catalyst",
      "game": "ds1",
      "category": "weapon",
      "subType": "Catalyst",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Ascended with Soul of Gwyndolin",
      "loreQuote": "Catalyst born from the soul of the Dark Sun Gwyndolin, Darkmoon deity who watches over the abandoned city of Gods, Anor Londo. Gwyndolin is Gwyn's last born and a legitimate god, but he is also a Moon sorcerer, and this wand is boosted by faith, not intelligence.",
      "summary": "Catalyst (Strike) · Req 4/0/0/16 · Scaling E/-/-/A",
      "weight": 1,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 0,
        "fth": 16
      },
      "scaling": {
        "str": "E",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 44,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "sorcery-catalyst"
      ],
      "image": "./assets/ds1/weapons/tin-darkmoon-catalyst.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-titanite-catch-pole",
      "name": "Titanite Catch Pole",
      "game": "ds1",
      "category": "weapon",
      "subType": "Halberd",
      "slotGroup": "weapon",
      "atkType": "Thrust/Magic",
      "dlc": "Base Game",
      "area": "Titanite Demon - Drop",
      "loreQuote": "Weapon of the titanite demon, a faceless stone monster born from titanite slab. One of the enchanted weapons, perhaps from residual power of the titanite slab. Known for its leaping attack which comes smashing down on foes from above.",
      "summary": "Halberd (Thrust/Magic) · Req 16/14/0/0 · Scaling D/D/D/-",
      "weight": 6,
      "requirements": {
        "str": 16,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "D",
        "dex": "D",
        "int": "D",
        "fth": "-"
      },
      "damage": {
        "physical": 125,
        "magic": 145,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "magic"
      ],
      "image": "./assets/ds1/weapons/titanite-catch-pole.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-tower-kite-shield",
      "name": "Tower Kite Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Knight class - Initial Andre of Astora - Purchase",
      "loreQuote": "Medium metal shield. Decorated with a tower, the symbol of protection. A standard, widely-used shield.",
      "summary": "Medium Shield (Strike) · Req 10/0/0/0 · Scaling D/-/-/-",
      "weight": 3,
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
        "physical": 100,
        "magic": 30,
        "fire": 70,
        "lightning": 50,
        "dark": 0,
        "stability": 58,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/tower-kite-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-tower-shield",
      "name": "Tower Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Greatshield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Berenike Knight - drop Crestfallen Merchant - purchase",
      "loreQuote": "Metal Greatshield. Used by the Knight Berenike, known for his heavy armor. This thick plate of iron is heavily defensive but ultra heavy. Greatshields are very stable, and deflect attacks. However, one cannot parry, and instead bashes with the shield.",
      "summary": "Greatshield (Strike) · Req 30/0/0/0 · Scaling D/-/-/-",
      "weight": 13,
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
        "magic": 40,
        "fire": 75,
        "lightning": 50,
        "dark": 0,
        "stability": 72,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/tower-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-uchigatana",
      "name": "Uchigatana",
      "game": "ds1",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Base Game",
      "area": "Undead Male Merchant - drop Shiva of the East - purchase",
      "loreQuote": "Katana forged in an Eastern land. Known for its brisk slashing motions. The Uchigatana cuts beautifully and causes bleeding, but its blade is easily nicked.",
      "summary": "Katana (Slash / Thrust) · Req 14/14/0/0 · Scaling -/B/-/-",
      "weight": 5,
      "requirements": {
        "str": 14,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/uchigatana.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-unknown-catch-pole",
      "name": "Unknown Catch Pole",
      "game": "ds1",
      "category": "weapon",
      "subType": "None",
      "slotGroup": "weapon",
      "atkType": "-",
      "dlc": "Base Game",
      "area": "Can only be obtained by modifying the player's save file",
      "loreQuote": "The , unofficially referred to as the Spiky Catch Pole, is a weapon, presumably a Halberd, which was removed from the final release of Dark Souls.",
      "summary": "None (-) · Req 0/0/0/0 · Scaling -/-/-/-",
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
        "int": "-",
        "fth": "-"
      },
      "damage": {
        "physical": 0,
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
        "weapon"
      ],
      "image": "./assets/ds1/weapons/unknown-catch-pole.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-wpn-velkas-rapier",
      "name": "Velka's Rapier",
      "game": "ds1",
      "category": "weapon",
      "subType": "Thrusting Sword",
      "slotGroup": "weapon",
      "atkType": "Regular/Thrust",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis - corpse",
      "loreQuote": "A symbolic, powerful thrusting sword used by the pardoner serving Velka, Goddess of Sin. It is no mere symbol to be sure; the pardoner is an inhuman swordsman, and wields this enchanted blade with special sword technique.",
      "summary": "Thrusting Sword (Regular/Thrust) · Req 8/16/16/0 · Scaling E/C/B/-",
      "weight": 2,
      "requirements": {
        "str": 8,
        "dex": 16,
        "int": 16,
        "fth": 0
      },
      "scaling": {
        "str": "E",
        "dex": "C",
        "int": "B",
        "fth": "-"
      },
      "damage": {
        "physical": 62,
        "magic": 104,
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
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 22,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust",
        "fast",
        "magic"
      ],
      "image": "./assets/ds1/weapons/velkas-rapier.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-velkas-talisman",
      "name": "Velka's Talisman",
      "game": "ds1",
      "category": "weapon",
      "subType": "Talisman",
      "slotGroup": "catalyst",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Oswald of Carim - Purchase",
      "loreQuote": "Medium for casting miracles of the Gods. This black tuft of hair that serves as a talisman belongs to Velka, Goddess of Sin. It casts miracles not by drawing upon faith, but intelligence.",
      "summary": "Talisman (Strike) · Req 4/0/16/0 · Scaling -/-/A/-",
      "weight": 0.3,
      "requirements": {
        "str": 4,
        "dex": 0,
        "int": 16,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "A",
        "fth": "-"
      },
      "damage": {
        "physical": 14,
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
        "physical": 26,
        "magic": 8,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "catalyst",
        "strike",
        "miracle-catalyst"
      ],
      "image": "./assets/ds1/weapons/velkas-talisman.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-warpick",
      "name": "Warpick",
      "game": "ds1",
      "category": "weapon",
      "subType": "Hammer",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Andre of Astora - Purchase",
      "loreQuote": "Hammer with a large beak-shaped pommel. Originally a pickaxe; redesigned for battle. This simple but deadly weapon hits heavily with thrust damage, such that it easily cracks metal armor.",
      "summary": "Hammer (Thrust) · Req 11/10/0/0 · Scaling C/D/-/-",
      "weight": 3.5,
      "requirements": {
        "str": 11,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/warpick.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-warriors-round-shield",
      "name": "Warrior's Round Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Small Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Male Merchant - purchase",
      "loreQuote": "Round wooden shield crafted in Lordran. Decorated with the ancient Labrys axe. The giant trees in Lordran are distant offspring of the great stone archtrees. This shield inherits their properties, and the wood reduces magic damage.",
      "summary": "Small Shield (Strike) · Req 6/0/0/0 · Scaling D/-/-/-",
      "weight": 1,
      "requirements": {
        "str": 6,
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
        "physical": 50,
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
        "magic": 65,
        "fire": 30,
        "lightning": 65,
        "dark": 0,
        "stability": 40,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike",
        "fast"
      ],
      "image": "./assets/ds1/weapons/warriors-round-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-washing-pole",
      "name": "Washing Pole",
      "game": "ds1",
      "category": "weapon",
      "subType": "Katana",
      "slotGroup": "weapon",
      "atkType": "Slash / Thrust",
      "dlc": "Base Game",
      "area": "Shiva of the East - purchase",
      "loreQuote": "Katana forged in an Eastern land. Very unusual specimen with a long blade. The blade is extremely long, but as a result, quite easily broken.",
      "summary": "Katana (Slash / Thrust) · Req 20/16/0/0 · Scaling D/D/-/-",
      "weight": 8,
      "requirements": {
        "str": 20,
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
        "physical": 45,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 30,
        "poise": 0
      },
      "tags": [
        "weapon",
        "slash",
        "thrust",
        "fast"
      ],
      "image": "./assets/ds1/weapons/washing-pole.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-whip",
      "name": "Whip",
      "game": "ds1",
      "category": "weapon",
      "subType": "Whip",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Blighttown - corpse",
      "loreQuote": "Leather Whip. Not intended for battle. Virtually ineffective against armor and tough scale, but quite formidable against enemies with exposed skin.",
      "summary": "Whip (Regular) · Req 7/14/0/0 · Scaling -/B/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
        "dex": 14,
        "int": 0,
        "fth": 0
      },
      "scaling": {
        "str": "-",
        "dex": "B",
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
        "physical": 30,
        "magic": 10,
        "fire": 20,
        "lightning": 20,
        "dark": 0,
        "stability": 16,
        "poise": 0
      },
      "tags": [
        "weapon"
      ],
      "image": "./assets/ds1/weapons/whip.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-winged-spear",
      "name": "Winged Spear",
      "game": "ds1",
      "category": "weapon",
      "subType": "Spear",
      "slotGroup": "weapon",
      "atkType": "Thrust",
      "dlc": "Base Game",
      "area": "Firelink Shrine - Corpse",
      "loreQuote": "A long-hilted spear with a barbed point. Long reach, and can be used with shield up. Effective against hard exteriors, and hits for high damage at the right moment of an enemy's swing. But the hit radius is small, and it is easily blocked by shields.",
      "summary": "Spear (Thrust) · Req 13/15/0/0 · Scaling E/C/-/-",
      "weight": 4.5,
      "requirements": {
        "str": 13,
        "dex": 15,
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
          "bleed": 0,
          "poison": 0,
          "frost": 0
        }
      },
      "defenses": {
        "physical": 40,
        "magic": 10,
        "fire": 30,
        "lightning": 30,
        "dark": 0,
        "stability": 26,
        "poise": 0
      },
      "tags": [
        "weapon",
        "thrust"
      ],
      "image": "./assets/ds1/weapons/winged-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-wooden-shield",
      "name": "Wooden Shield",
      "game": "ds1",
      "category": "weapon",
      "subType": "Medium Shield",
      "slotGroup": "shield",
      "atkType": "Strike",
      "dlc": "Base Game",
      "area": "Undead Burg - Corpse",
      "loreQuote": "Vertically elongated wooden shield. Decorated with a white dragon. Wood shields are lighter then metal shields, but with lower physical damage reduction, and reduced shield stability.",
      "summary": "Medium Shield (Strike) · Req 7/0/0/0 · Scaling D/-/-/-",
      "weight": 1.5,
      "requirements": {
        "str": 7,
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
        "physical": 93,
        "magic": 40,
        "fire": 30,
        "lightning": 65,
        "dark": 0,
        "stability": 52,
        "poise": 0
      },
      "tags": [
        "shield",
        "strike"
      ],
      "image": "./assets/ds1/weapons/wooden-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-wpn-zweihander",
      "name": "Zweihander",
      "game": "ds1",
      "category": "weapon",
      "subType": "Ultra Greatsword",
      "slotGroup": "weapon",
      "atkType": "Regular",
      "dlc": "Base Game",
      "area": "Firelink Shrine - corpse",
      "loreQuote": "One of the gigantic straight greatswords. As the name suggests, the Zweihander is held with two hands, but its wielder must still be inhumanly strong. It is this great weight that sends foes flying when hit solidly.",
      "summary": "Ultra Greatsword (Regular) · Req 24/10/0/0 · Scaling C/D/-/-",
      "weight": 10,
      "requirements": {
        "str": 24,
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
        "physical": 70,
        "magic": 10,
        "fire": 50,
        "lightning": 50,
        "dark": 0,
        "stability": 44,
        "poise": 0
      },
      "tags": [
        "weapon",
        "heavy"
      ],
      "image": "./assets/ds1/weapons/zweihander.webp",
      "isLandscape": false
    }
  ],
  "rings": [
    {
      "id": "ds1-ring-bellowing-dragoncrest-ring",
      "name": "Bellowing Dragoncrest Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Purchase from Griggs of Vinheim - 20",
      "loreQuote": "A special ring granted to only the most accomplished sorcerers at the Vinheim Dragon School. The ring is engraved with an everlasting dragon, and boosts the strength of sorceries.",
      "summary": "Boosts sorcery strength.",
      "effect": "Boosts sorcery strength.",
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
      "image": "./assets/ds1/rings/bellowing-dragoncrest-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-bloodbite-ring",
      "name": "Bloodbite Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sold by Oswald of Carim - 10",
      "loreQuote": "One of the infamous bite rings commissioned by Sir Arstor of Carim. Despite the dreadful rumors surrounding its creation, this ring is an unmistakable asset, in its ability to help prevent bleeding.",
      "summary": "Boosts bleeding resistance.",
      "effect": "Boosts bleeding resistance.",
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
      "image": "./assets/ds1/rings/bloodbite-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-blue-tearstone-ring",
      "name": "Blue Tearstone Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Burg",
      "loreQuote": "The rare gem called tearstone has the uncanny ability to sense imminent death. This blue tearstone from Catarina boosts the defence of its wearer when in danger.",
      "summary": "Boosts DEF when HP is low",
      "effect": "Boosts DEF when HP is low",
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
      "image": "./assets/ds1/rings/blue-tearstone-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-calamity-ring",
      "name": "Calamity Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Artorias of the Abyss",
      "area": "Royal Wood (dropped by Black Dragon Kalameet)",
      "loreQuote": "A ring enchanted by the orange eye of Kalameet, the bringer of calamity. Doubles damage received by its wearer. A useless ring befitting of no finger. Best left unknown, or at least well hidden.",
      "summary": "Wearing it will double the damage received.",
      "effect": "Wearing it will double the damage received.",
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
      "image": "./assets/ds1/rings/calamity-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-cat-covenant-ring",
      "name": "Cat Covenant Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Join Forest Hunter covenant",
      "loreQuote": "Ring granted to those bound by the Forest Hunter covenant. Answer Alvina's summoning. The white cat Alvina speaks a human tongue and has lived since the early Age of Fire. Alvina was a trusted friend of Knight Artorias and the Great Wolf Sif.",
      "summary": "Answer Alvina's summoning",
      "effect": "Answer Alvina's summoning",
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
      "image": "./assets/ds1/rings/cat-covenant-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-cloranthy-ring",
      "name": "Cloranthy Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "The Great Hollow",
      "loreQuote": "This ancient ring, engraved with a large green flower, is of unknown origin. Hastens the regeneration of stamina.",
      "summary": "Increases stamina regeneration",
      "effect": "Increases stamina regeneration",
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
      "image": "./assets/ds1/rings/cloranthy-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-covenant-of-artorias",
      "name": "Covenant of Artorias",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Great Grey Wolf Sif - drop",
      "loreQuote": "This ring symbolizes Knight Artorias' covenant with the beasts of the Abyss. Its wearer, like Artorias himself, can traverse the abyss.",
      "summary": "Traverse abyss",
      "effect": "Traverse abyss",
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
      "image": "./assets/ds1/rings/covenant-of-artorias.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-covetous-gold-serpent-ring",
      "name": "Covetous Gold Serpent Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sen's Fortress",
      "loreQuote": "The serpent is an imperfect dragon and symbol of the Undead. Its habit of devouring prey even larger than itself has led to an association with gluttony. This gold ring, engraved with the serpent, boosts its wearer's item discovery, so that more items can be amassed.",
      "summary": "Boosts item discovery",
      "effect": "Boosts item discovery",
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
      "image": "./assets/ds1/rings/covetous-gold-serpent-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-covetous-silver-serpent-ring",
      "name": "Covetous Silver Serpent Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Tomb of the Giants",
      "loreQuote": "The serpent is an imperfect dragon and symbol of the Undead. Its habit of devouring prey even larger than itself has led to an association with gluttony. This silver ring, engraved with the serpent, rewards its wearer with additional souls for each kill.",
      "summary": "Increases amount of souls gained from enemies",
      "effect": "Increases amount of souls gained from enemies",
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
      "image": "./assets/ds1/rings/covetous-silver-serpent-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-cursebite-ring",
      "name": "Cursebite Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "New Londo Ruins",
      "loreQuote": "One of the infamous bite rings commissioned by Sir Arstor of Carim. Despite the dreadful rumors surrounding its creation, this ring is an unmistakable asset, in its ability to help prevent curses.",
      "summary": "Boosts curse resistance.",
      "effect": "Boosts curse resistance.",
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
      "image": "./assets/ds1/rings/cursebite-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-dark-wood-grain-ring",
      "name": "Dark Wood Grain Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Shiva's Bodyguard - drop",
      "loreQuote": "This special ring crafted in an Eastern land is made of gold, but with a wood grain crest on its surface. Agents of subterfuge in this faraway land are particularly fond of the dark gold wood grain, which greatly alters the player's rolling motion.",
      "summary": "Changes rolling action",
      "effect": "Changes rolling action",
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
      "image": "./assets/ds1/rings/dark-wood-grain-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-darkmoon-blade-covenant-ring",
      "name": "Darkmoon Blade Covenant Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Given upon joining Blade of the Darkmoon Covenant",
      "loreQuote": "Ring granted to those bound by the Darkmoon Blade Covenant. Answer Dark Sun Gwyndolin's summoning. Gwyndolin, all too aware of his repulsive, frail appearance, created the illusion of a sister Gwynevere, who helps him guard over Anor Londo. An unmasking of these deities would be tantamount to blasphemy.",
      "summary": "Answer Dark Sun Gwyndolin's summoning.",
      "effect": "Answer Dark Sun Gwyndolin's summoning.",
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
        "miracle-boost",
        "offense"
      ],
      "image": "./assets/ds1/rings/darkmoon-blade-covenant-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-darkmoon-seance-ring",
      "name": "Darkmoon Seance Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "The Catacombs",
      "loreQuote": "This ring is granted to adherents of Gwyndolin, Darkmoon deity and last born of Gwyn, Lord of Sunlight. Grants additional magic and attunement slots. The Dark Sun Gwyndolin is the only remaining deity in Anor Londo. His followers are few, but their tasks are of vital importance.",
      "summary": "Grants additional attunement slots",
      "effect": "Grants additional attunement slots",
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
      "image": "./assets/ds1/rings/darkmoon-seance-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-dusk-crown-ring",
      "name": "Dusk Crown Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Darkroot Basin (Golden Crystal Golem / Dusk questline)",
      "loreQuote": "This magic crown-shaped ring was granted to Princess Dusk of Oolacile upon her birth. The ringstone allows its wearer to cast additional sorceries, but at the cost of one-half of HP.",
      "summary": "Grants extra sorcery casting, but halves HP.",
      "effect": "Grants extra sorcery casting, but halves HP.",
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
        "sorcery-boost",
        "cast-speed"
      ],
      "image": "./assets/ds1/rings/dusk-crown-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-east-wood-grain-ring",
      "name": "East Wood Grain Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Shiva of the East - purchase",
      "loreQuote": "This special ring crafted in an Eastern land is made of gold, but with a wood grain crest on its surface. The ring slows the loss of weapon durability and is particularly useful to bearers of delicate swords crafted in the East.",
      "summary": "Slows loss of weapon durability.",
      "effect": "Slows loss of weapon durability.",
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
      "image": "./assets/ds1/rings/east-wood-grain-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-flame-stoneplate-ring",
      "name": "Flame Stoneplate Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sen's Fortress",
      "loreQuote": "Stoneplates, the symbol of a true knight, grant the strength to face various hardships. The red stoneplate symbolizes fire, and boosts defense against flame.",
      "summary": "Boosts fire resistance.",
      "effect": "Boosts fire resistance.",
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
      "image": "./assets/ds1/rings/flame-stoneplate-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-havels-ring",
      "name": "Havel's Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Havel the Rock - Drop",
      "loreQuote": "This ring was named after Havel the Rock, Lord Gwyn's old battlefield compatriot. Havel's men wore the ring to express faith in their leader and to carry a heavier load.",
      "summary": "Boosts maximum equipment load",
      "effect": "Boosts maximum equipment load",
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
      "image": "./assets/ds1/rings/havels-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-hawk-ring",
      "name": "Hawk Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "loreQuote": "One of the special rings granted to the four knights of Gwyn, The Hawk Ring belongs to Hawkeye Gough, who led the Greatarchers. Boosts bow range, so that arrows fly like they were shot by Gough's great bow, which took down high-flying dragons.",
      "summary": "Extends bow range.",
      "effect": "Extends bow range.",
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
      "image": "./assets/ds1/rings/hawk-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-hornet-ring",
      "name": "Hornet Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Darkroot Garden (behind Artorias’s tombstone)",
      "loreQuote": "One of the special rings granted to the four knights of Gwyn. The Hornet Ring belonged to the Lord's Blade Ciaran. By boosting critical attacks, its wearer can annihilate foes, as Ciaran's dagger laid waste to Lord Gwyn's enemies.",
      "summary": "Boosts critical attacks.",
      "effect": "Boosts critical attacks.",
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
      "image": "./assets/ds1/rings/hornet-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-leo-ring",
      "name": "Leo Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Dragonslayer Ornstein - drop",
      "loreQuote": "One of the special rings granted to the four knights of Gwyn. The Leo Ring belonged to Ornstein the Dragonslayer. This ring strengthens counters with pierce weapons. His lugged spear is said to have sliced a boulder in two.",
      "summary": "Boosts counter attacks of thrust weapons.",
      "effect": "Boosts counter attacks of thrust weapons.",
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
      "image": "./assets/ds1/rings/leo-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-lingering-dragoncrest-ring",
      "name": "Lingering Dragoncrest Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Purchase from Griggs of Vinheim - 20",
      "loreQuote": "A special ring granted to only the most accomplished sorcerers at Vinheim Dragon School. The ring is engraved with a lingering dragon, and boosts the length of the effects of sorceries.",
      "summary": "Boosts length of sorcery effects",
      "effect": "Boosts length of sorcery effects",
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
      "image": "./assets/ds1/rings/lingering-dragoncrest-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-old-witchs-ring",
      "name": "Old Witch's Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Starting gift Trade with Snuggly the Crow - Sunlight Maggot",
      "loreQuote": "Old ring from an old witch. Engraved minutely with indecipherable script, but seemingly useless.",
      "summary": "Allows communication with Quelaag's Sister.",
      "effect": "Allows communication with Quelaag's Sister.",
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
      "image": "./assets/ds1/rings/old-witchs-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-orange-charred-ring",
      "name": "Orange Charred Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Centipede Demon - drop",
      "loreQuote": "An orange ring enchanted by a witch. Reduces lava damage. Since his sores were inflamed by lava from birth, his witch sisters gave him this special ring. But fool that he is, he readily dropped it, and from that spot, a terrible centipede demon was born.",
      "summary": "Reduces lava damage.",
      "effect": "Reduces lava damage.",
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
      "image": "./assets/ds1/rings/orange-charred-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-poisonbite-ring",
      "name": "Poisonbite Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Purchase from Oswald of Carim for 15",
      "loreQuote": "One of the infamous bite rings commissioned by Sir Arstor of Carim. Despite the dreadful rumors surrounding its creation, this ring is an unmistakable asset, in its ability to help prevent poison.",
      "summary": "Boosts Poison resistance.",
      "effect": "Boosts Poison resistance.",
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
      "image": "./assets/ds1/rings/poisonbite-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-rare-ring-of-sacrifice",
      "name": "Rare Ring of Sacrifice",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sen's Fortress New Londo Ruins Lost Izalith Trade with Snuggly the Crow - Twin H",
      "loreQuote": "This mystical ring was created in a sacrificial rite of Velka, the Goddess of Sin. The magenta-shaded ring is especially rare. Its wearer will lose nothing upon death, and will be freed from any curse whatsoever, but the ring itself breaks.",
      "summary": "Die, lose nothing, nullify curse, ring breaks",
      "effect": "Die, lose nothing, nullify curse, ring breaks",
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
      "image": "./assets/ds1/rings/rare-ring-of-sacrifice.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-red-tearstone-ring",
      "name": "Red Tearstone Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Valley of Drakes",
      "loreQuote": "The rare gem called tearstone has the uncanny ability to sense imminent death. This red tearstone from Carim boosts the attack of its wearer when in danger.",
      "summary": "Boosts ATK when HP is low.",
      "effect": "Boosts ATK when HP is low.",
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
      "image": "./assets/ds1/rings/red-tearstone-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-favor-and-protection",
      "name": "Ring of Favor and Protection",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Knight Lautrec of Carim - drop Snuggly the Crow - trade",
      "loreQuote": "A ring symbolizing the favor and protection of the goddess Fina, known in legend to possess \"fateful beauty\". This ring boosts its wearer's HP, stamina, and max equipment load, but breaks if ever removed.",
      "summary": "Boosts HP, Stamina, Equip Load. Breaks when removed",
      "effect": "Boosts HP, Stamina, Equip Load. Breaks when removed",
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
      "image": "./assets/ds1/rings/ring-of-favor-and-protection.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-fog",
      "name": "Ring of Fog",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Forest Hunter reward Trade a Skull Lantern with Snuggly the Crow",
      "loreQuote": "Those who befriend Alvina are given this mysterious ring. It resembles a pearl with its robust pure-white fog. This ring camouflages its wearer's presence, helping to prevent detection.",
      "summary": "Camouflages presence to prevent detection.",
      "effect": "Camouflages presence to prevent detection.",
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
      "image": "./assets/ds1/rings/ring-of-fog.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-sacrifice",
      "name": "Ring of Sacrifice",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sold by Oswald of Carim - 5",
      "loreQuote": "This mystical ring was created in a sacrificial rite of Velka, the Goddess of Sin. Its wearer will lose nothing upon death, but the ring itself breaks.",
      "summary": "Lose nothing upon death, but ring breaks.",
      "effect": "Lose nothing upon death, but ring breaks.",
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
      "image": "./assets/ds1/rings/ring-of-sacrifice.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-steel-protection",
      "name": "Ring of Steel Protection",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Sen's Fortress",
      "loreQuote": "This ring belonged to the Knight King Rendal. It grants its wearer protection by boosting defense against physical attacks. Of the many legends surrounding the Knight King Rendal, one of the more well-known speaks of his standing down a giant drake and slashing it to pieces.",
      "summary": "Boosts defense vs. physical attacks",
      "effect": "Boosts defense vs. physical attacks",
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
      "image": "./assets/ds1/rings/ring-of-steel-protection.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-the-evil-eye",
      "name": "Ring of the Evil Eye",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Depths",
      "loreQuote": "According to legend, this ring contains the spirit of the evil eye, a dark beast which assaulted Astora. The strength of the evil eye does not waver, and HP is absorbed from fallen enemies.",
      "summary": "Absorbs HP from fallen enemies.",
      "effect": "Absorbs HP from fallen enemies.",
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
      "image": "./assets/ds1/rings/ring-of-the-evil-eye.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-the-sun-princess",
      "name": "Ring of the Sun Princess",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Join Princess's Guard covenant",
      "loreQuote": "This ring is granted to those who enter a Covenant with Gwynevere, daughter of Lord Gwyn and the Princess of Sunlight. This slightly warm ring boosts the synergy of miracles. The Princess of Sunlight Gwynevere left Anor Londo along many other deities, and later became wife to Flame God Flann.",
      "summary": "Boosts miracle synergy",
      "effect": "Boosts miracle synergy",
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
      "image": "./assets/ds1/rings/ring-of-the-sun-princess.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-ring-of-the-suns-firstborn",
      "name": "Ring of the Sun's Firstborn",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "loreQuote": "Lord Gwyn's firstborn, who inherited the sunlight, once wore this ancient ring. Boosts the strength of miracles. Lord Gwyn's firstborn was a god of war, but his foolishness led to a loss of the annals, and rescinding of his deific status. Today, even his name is not known.",
      "summary": "Boosts miracles.",
      "effect": "Boosts miracles.",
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
      "image": "./assets/ds1/rings/ring-of-the-suns-firstborn.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-rusted-iron-ring",
      "name": "Rusted Iron Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Undead Asylum",
      "loreQuote": "This iron ring was used to shackle the guilty. It is terribly rusted, and faintly stained with blood. Those who find this strange ring to their liking will be pleased to find it easier to gain footing on poor ground such as swamps.",
      "summary": "Improves balance on poor footing",
      "effect": "Improves balance on poor footing",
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
      "image": "./assets/ds1/rings/rusted-iron-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-slumbering-dragoncrest-ring",
      "name": "Slumbering Dragoncrest Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Griggs of Vinheim - drop Sen's Fortress - corpse",
      "loreQuote": "This ring was secretly worn by a certain surreptitious sorcerer at Vinheim Dragon School. The ring is engraved with an everlasting dragon in silent slumber, and masks all sound emitting from its wearer.",
      "summary": "Wearer produces no sound whatsoever.",
      "effect": "Wearer produces no sound whatsoever.",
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
      "image": "./assets/ds1/rings/slumbering-dragoncrest-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-speckled-stoneplate-ring",
      "name": "Speckled Stoneplate Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Siegmeyer of Catarina - drop or gift",
      "loreQuote": "Stoneplates, the symbol of a true knight, grant the strength to face various hardships. The precious rare speckled stoneplate grants a small boost to defence against magic, flame and lightning.",
      "summary": "+25 for Magic, Fire, Lightning defenses",
      "effect": "+25 for Magic, Fire, Lightning defenses",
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
      "image": "./assets/ds1/rings/speckled-stoneplate-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-spell-stoneplate-ring",
      "name": "Spell Stoneplate Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Crestfallen Merchant - purchase",
      "loreQuote": "Stoneplates, the symbol of a true knight, grant the strength to face various hardships. The blue stoneplate symbolizes souls, and boost defense against magic.",
      "summary": "Boosts Magic defense.",
      "effect": "Boosts Magic defense.",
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
      "image": "./assets/ds1/rings/spell-stoneplate-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-thunder-stoneplate-ring",
      "name": "Thunder Stoneplate Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Purchase from Crestfallen Merchant - 15",
      "loreQuote": "Stoneplates, the symbol of a true knight, grant the strength to face various hardships. The yellow stoneplate symbolizes thunder, and boost defense against lightning.",
      "summary": "Boosts Lightning DEF",
      "effect": "Boosts Lightning DEF",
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
      "image": "./assets/ds1/rings/thunder-stoneplate-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-tiny-beings-ring",
      "name": "Tiny Being's Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Starting gift Siegmeyer of Catarina",
      "loreQuote": "Ring made of an ancient tiny red jewel. Grants small increase to HP. Rings grant powers large and small. Their discovery, and effective use, can make one's journey easier.",
      "summary": "Small increase of HP.",
      "effect": "Small increase of HP.",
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
      "image": "./assets/ds1/rings/tiny-beings-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-white-seance-ring",
      "name": "White Seance Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "The Duke's Archives",
      "loreQuote": "A divine ring entrusted to the head bishop of the Way of White and apostle to Allfather Lloyd, uncle to Lord Gwyn. It grants additional attunement slots. The head bishop of the Way of White is the guardian of law and caste, and one of the great royals of Thorolund.",
      "summary": "Grants additional attunement slots.",
      "effect": "Grants additional attunement slots.",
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
        "cast-speed"
      ],
      "image": "./assets/ds1/rings/white-seance-ring.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-ring-wolf-ring",
      "name": "Wolf Ring",
      "game": "ds1",
      "category": "ring",
      "subType": "Ring",
      "dlc": "Base Game",
      "area": "Darkroot Garden",
      "loreQuote": "One of the special rings granted to the four knights of Gwyn. The wolf ring belongs to Artorias the Abysswalker. Artorias had an unbendable will of steel, and was unmatched with a greatsword.",
      "summary": "Boosts poise.",
      "effect": "Boosts poise.",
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
      "image": "./assets/ds1/rings/wolf-ring.webp",
      "isLandscape": false
    }
  ],
  "spells": [
    {
      "id": "ds1-spl-acid-surge",
      "name": "Acid Surge",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Pyromancy foreign to the Great Swamp. Emit acid which corrodes weapons and armor. Not all pyromancy originates in the Great Swamp. One hears rumors of unknown pyromancers inhabiting various lands, and this spell is the work of one such outlander.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/acid-surge.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-aural-decoy",
      "name": "Aural Decoy",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery used by playful sorcerers. Lure enemies away by creating a sound originating in the distance. This spell is not the first choice for serious sorcerers, but it has a surprising amount of applications, some of them extremely effective.",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/aural-decoy.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-black-fire-orb",
      "name": "Black Fire Orb",
      "game": "ds1",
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
        "dark pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/black-fire-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-black-flame",
      "name": "Black Flame",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Chasm of the Abyss",
      "loreQuote": "A pyromancy discovered from the Dark of the Abyss by a pyromancer who wandered Oolacile. Conjure a great black flame in one's palm. Black flames are weighty, and inflict physical damage, enough to smack away the mightiest of the shields.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 0",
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
        "magic": 100,
        "fire": 100,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/black-flame.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-bountiful-sunlight",
      "name": "Bountiful Sunlight",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Pisaca",
      "loreQuote": "Special miracle granted to the maidens of Gwynevere, Princess of the Sun. Gradual HP restoration for self and vicinity. The miracles of Gwynevere, the princess cherished by all, grant their blessing to a great many warriors.",
      "summary": "Miracle · 2 slots · Req INT 0 / FTH 36",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 36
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
        "miracle",
        "heal",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds1/spells/bountiful-sunlight.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-cast-light",
      "name": "Cast Light",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile",
      "loreQuote": "Ancient sorcery of the lost land of Oolacile. Cast a bright light upon surroundings. This light-producing sorcery is elementary but nonetheless demonstrates the achievements in mysticism of Oolacile. Such magic has not been developed even in Vinheim.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/cast-light.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-chameleon",
      "name": "Chameleon",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile",
      "loreQuote": "Ancient sorcery of the lost land of Oolacile. Transform into something inconspicuous. A separate stealth spell from Hidden Body. A skilled stealth sorcerer must be aware of his or her surroundings and of which objects are prime candidates for imitation.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/chameleon.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-chaos-fire-whip",
      "name": "Chaos Fire Whip",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Lost Izalith",
      "loreQuote": "Art of the Flame of Chaos, which engulfed the Witch of Izalith and her daughters. Sweep foes with chaos fire whip. This spell was wielded by the eldest of The Daughters of Chaos.",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/chaos-fire-whip.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-chaos-storm",
      "name": "Chaos Storm",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Quelaag's Sister",
      "loreQuote": "Art of the Flame of Chaos, which engulfed the Witch of Izalith and her daughters. Erects localized chaos fire pillars. The Witch of Izalith, in an ambitious attempt to copy the First Flame, created instead the Flame of Chaos, a twisted bed of life.",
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
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds1/spells/chaos-storm.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-combustion",
      "name": "Combustion",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Laurentius of the Great Swamp",
      "loreQuote": "Elementary pyromancy. Create powerful flame in hand. One of the most basic pyromancies. For this very reason, the flame thus created is fierce.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/combustion.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-crystal-magic-weapon",
      "name": "Crystal Magic Weapon",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Big Hat Logan",
      "loreQuote": "Sorcery boosted by the knowledge Logan acquired at the Regal Archives. High magic + crystallization: right weapon. Logan's trials were successful, and the crystal medium facilitated a stronger bond between weapon and soul.",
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/crystal-magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-crystal-soul-spear",
      "name": "Crystal Soul Spear",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Big Hat Logan",
      "loreQuote": "Sorcery boosted by the knowledge Logan acquired at the Regal Archives. Fire piercing crystal soul spear. These pale magic spears, sharpened through crystallization, are on par with the armaments of the ancient lords.",
      "summary": "Sorcery · 1 slot · Req INT 44 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 44,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/crystal-soul-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-dark-bead",
      "name": "Dark Bead",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Bloathead Sorcerer",
      "loreQuote": "Abyss sorcery discovered by an Oolacile sorcerer on the brink of madness. Fire successive Dark Orbs. In contrast to standard soul sorceries, Abyss sorceries are weighty and inflict physical damage. Perhaps a human soul is closer to matter in it's humanity.",
      "summary": "Sorcery · 1 slot · Req INT 16 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/dark-bead.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-dark-fog",
      "name": "Dark Fog",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Oolacile Township",
      "loreQuote": "Abyss sorcery discovered by an Oolacile sorcerer on the brink of madness. Create a cloud of Dark Fog. Although Dark Fog is, in theory, relatively close to humanity, it also happens to be a terrible poison for humans. Perhaps it reflects man's cruelty against his own.",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/dark-fog.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-dark-orb",
      "name": "Dark Orb",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Bloathead Sorcerer",
      "loreQuote": "Abyss sorcery discovered by an Oolacile sorcerer on the brink of madness. Fire giant Dark Orb. In contrast to standard soul sorceries, Abyss sorceries are weighty and inflict physical damage. Perhaps human souls, because of their humanity, produce sorceries with a more tangible presence.",
      "summary": "Sorcery · 1 slot · Req INT 16 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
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
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/dark-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-darkmoon-blade",
      "name": "Darkmoon Blade",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Blade of the Darkmoon",
      "loreQuote": "Miracle granted to those bound by covenant to Gwyndolin, Lord Gwyn's lastborn. Boost right weapon with rays of Darkmoon. The power of the rays of the Darkmoon are manifested in vengeance, and the deeper the animus, the more devastating the attack.",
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
        "miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds1/spells/darkmoon-blade.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-emit-force",
      "name": "Emit Force",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Siegmeyer of Catarina",
      "loreQuote": "Outland miracle, foreign to the Way of White. Emit shockwave. Considered an alternate branching of Force. Emits an expanding shockwave orb.",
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
        "lightning": 100,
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
        "miracle",
        "buff",
        "dark",
        "fire",
        "lightning",
        "aoe"
      ],
      "image": "./assets/ds1/spells/emit-force.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-escape-death",
      "name": "Escape Death",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Rare Ring of Sacrifice",
      "loreQuote": "Lost miracle, foreign to the Way of White. While active, no losses incurred upon death. The Way of White recognizes death itself, but admonishes the Undead. It is for this very reason that this miracle was lost.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 0",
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
        "magic": 100,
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/escape-death.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-fall-control",
      "name": "Fall Control",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery developed by a certain surreptitious sorcerer at Vinheim Dragon School. Reduce damage and noise from fall. This sorcery, along with Hush, explains the extravagant cost of hiring Vinheim spooks.",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/fall-control.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-fire-orb",
      "name": "Fire Orb",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Laurentius of the Great Swamp",
      "loreQuote": "Pyromancy which improves upon Fireball. Hurl fire orb. The flaming fire orb explodes upon impact, causing fire splash damage in a spectacle which seems to symbolize the strength of the fire-manipulating pyromancers.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/fire-orb.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-fire-surge",
      "name": "Fire Surge",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Pyromancy foreign of the Great Swamp. Creates a surge of flame from palm to hand. Not all pyromancy originates in the Great Swamp. One hear rumors of unknown pyromancers inhabiting various lands, and this spell is the work of one such outlander.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/fire-surge.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-fire-tempest",
      "name": "Fire Tempest",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Primal pyromancy of Quelana of Izalith. Erect giant fire pillars in vicinity. The tempestuous raging flames resemble those summoned by the Daughters of Chaos when they challenged the ancient dragons and scorched the very earth.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds1/spells/fire-tempest.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-fire-whip",
      "name": "Fire Whip",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Primal pyromancy taught by Quelana of Izalith. Sweep foes with fire whip. The root pyromancy of Combustion, but much more difficult to wield.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds1/spells/fire-whip.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-fireball",
      "name": "Fireball",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Pyromancer",
      "loreQuote": "Standard pyromancy of the Great Swamp. Hurl fireball. The fire damage caused by fireballs makes them effective against corporeal beasts and Undead, who by nature fear flame.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/fireball.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-firestorm",
      "name": "Firestorm",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Primal pyromancy taught by Quelana of Izalith. Erect fire pillars in vicinity. The storm of flame is indiscriminate, and incinerates all nearby life.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire",
        "aoe"
      ],
      "image": "./assets/ds1/spells/firestorm.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-flash-sweat",
      "name": "Flash Sweat",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Laurentius of the Great Swamp",
      "loreQuote": "Pyromancy of Carmina, who harnessed the power of flame to actualize the inner-self. Intense sweating reduces flame damage. Carmina, the most accomplished pupil of Salaman the Master Pyromancer, pioneered new directions for the art of pyromancy.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "heal",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/flash-sweat.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-force",
      "name": "Force",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Petrus of Thorolund",
      "loreQuote": "Common miracle among cleric knights. Creates shockwave. This quickly-acting miracle inflicts no damage, but propels foes back and defends against arrows. Cleric knights use this miracle when charging into enemy mobs.",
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
        "miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/force.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-gravelord-greatsword-dance",
      "name": "Gravelord Greatsword Dance",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Gravelord Servant",
      "loreQuote": "Miracle known only by the servants of the first dead, Gravelord Nito. Giant Gravelord swords jut out in vicinity. Many have died, and many eyes were claimed to realize the Greatsword Dance, a Gravelord ritual known only by his closest servants.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 0",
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
        "miracle",
        "dark"
      ],
      "image": "./assets/ds1/spells/gravelord-greatsword-dance.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-gravelord-sword-dance",
      "name": "Gravelord Sword Dance",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Gravelord Servant",
      "loreQuote": "Miracle known only by the servants of the first dead, Gravelord Nito. Giant Gravelord swords jut out in vicinity. Nito sleeps deep within the Giant Catacombs, quietly overseeing all death, and waiting for his servants to usher in the Eye of Death.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 0",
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
        "miracle",
        "dark"
      ],
      "image": "./assets/ds1/spells/gravelord-sword-dance.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-great-chaos-fireball",
      "name": "Great Chaos Fireball",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Chaos Servant",
      "loreQuote": "Art of the Flame of Chaos, which engulfed the Witch of Izalith and her daughters. Hurl giant chaos fireball. The Flames of Chaos can melt stone, producing a short-lived lava glob.",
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
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/great-chaos-fireball.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-great-combustion",
      "name": "Great Combustion",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Pyromancy which improves upon Combustion. Create powerful, giant flame in hand. Great Combustion creates a powerful flame, but many sorcerers mock the simplicity of this spell.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/great-combustion.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-great-fireball",
      "name": "Great Fireball",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Ultimate fireball pyromancy. Hurl giant fireball. Salaman the Master Pyromancer, also called Great Fireball after this spell, believed pyromancy was rooted in an adoration of fire. Those who acquire this spell usually agree.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/great-fireball.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-great-heal",
      "name": "Great Heal",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Reah of Thorolund",
      "loreQuote": "Great miracle cast by advanced clerics. Restores high HP. Great Heal is a long tale, only learned by a select few. No caster will be disappointed by the bountiful life it yields.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 24",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 24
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
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds1/spells/great-heal.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-great-heal-excerpt",
      "name": "Great Heal Excerpt",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Petrus of Thorolund",
      "loreQuote": "Great miracle cast by advanced clerics. Restores high HP. Great Heal Excerpt borrows from only several verses of Great Heal. As a result, it can only be cast a stark few times.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 14",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 14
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
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds1/spells/great-heal-excerpt.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-great-heavy-soul-arrow",
      "name": "Great Heavy Soul Arrow",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery which improves upon Heavy Soul Arrow. Fire strong heavy soul arrow. As difficult to use as Heavy Soul Arrow, but powerful enough to make it well worth it. Adored by certain sorcerers.",
      "summary": "Sorcery · 1 slot · Req INT 16 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/great-heavy-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-great-lightning-spear",
      "name": "Great Lightning Spear",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Warrior of Sunlight",
      "loreQuote": "Miracle passed down by those bound to the Warrior of Sunlight covenant. Hurl giant lightning spear. The weapon of the God of War, who inherited the sunlight of Lord Gwyn, but had respect only for arms, and nothing else.",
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
        "miracle",
        "buff",
        "dark",
        "lightning"
      ],
      "image": "./assets/ds1/spells/great-lightning-spear.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-great-magic-barrier",
      "name": "Great Magic Barrier",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Ash Lake",
      "loreQuote": "Miracle of Bishop Havel the Rock. Cover body in powerful def. magic coating. Havel the Rock, an old battlefield compatriot of Lord Gwyn, was the sworn enemy of Seath the Scaleless. He despised magic, and made certain to devise means of counteraction.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 24",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 24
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
        "miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds1/spells/great-magic-barrier.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-great-magic-weapon",
      "name": "Great Magic Weapon",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Anor Londo",
      "loreQuote": "Sorcery which improves upon Magic Weapon. High magic augmentation: right weapon. At Vinheim Dragon School, only magic swordsmen on special orders are allowed to learn this spell which grants powerful augmentation to various weapons.",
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/great-magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-great-soul-arrow",
      "name": "Great Soul Arrow",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery which improves upon Soul Arrow. Fire strong soul arrow. At the Vinheim Dragon School, the acquisition of this spell marks an apprentice's coronation as a sorcerer.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/great-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-heal",
      "name": "Heal",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Cleric",
      "loreQuote": "Elementary miracle cast by clerics. Restores HP. To cast a miracle, the caster learns a tale of the Gods, and says a prayer to be blessed by its revelations. Heal is the shortest of such miraculous tales.",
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
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds1/spells/heal.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-heavy-soul-arrow",
      "name": "Heavy Soul Arrow",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Soul sorcery emphasizing power. Fire heavy soul arrow. A more powerful, but also slower sorcery. Difficult to use due to a long cool down and a limitation on the number of castings.",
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/heavy-soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-hidden-body",
      "name": "Hidden Body",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile",
      "loreQuote": "Ancient sorcery of the lost land of Oolacile. Turns body nearly invisible. Although perfect invisibility is unachievable due to the risk of dissipation, the caster need only stand still for a moment to blend in to environs with astounding camouflage.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/hidden-body.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-hidden-weapon",
      "name": "Hidden Weapon",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile",
      "loreQuote": "Ancient sorcery of the lost land of Oolacile. Turns right weapon invisible. Not a simple augmentation, making it dependent on the skill of its caster. An example of the capacity of Oolacile sorceries to control light.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/hidden-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-homeward",
      "name": "Homeward",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Petrus of Thorolund",
      "loreQuote": "Great miracle cast by advance clerics. Return to last bonfire rested at. Would normally link to one's homeland, only the curse of the Undead has distorted its power, redirecting casters to a bonfire. Or perhaps for Undead, this serves as home?",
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
        "miracle",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/homeward.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-homing-crystal-soulmass",
      "name": "Homing Crystal Soulmass",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Big Hat Logan",
      "loreQuote": "Sorcery boosted by the knowledge Logan acquired at the Regal Archives. Fire homing crystal soulmass. The mysteries of souls, crystals, and the sorceries are deeply intertwined.",
      "summary": "Sorcery · 1 slot · Req INT 24 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 24,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/homing-crystal-soulmass.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-homing-soulmass",
      "name": "Homing Soulmass",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Big Hat Logan",
      "loreQuote": "Sorcery developed by Big Hat Logan. Fire homing soulmass. Life originates in the soul; no wonder the soulmass draws toward it. This sorcery is a window into seeker Logan's methods.",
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/homing-soulmass.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-hush",
      "name": "Hush",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery developed by a certain surreptitious sorcerer at Vinheim Dragon School. Masks all noises of caster. Effectively, Vinheim is controlled by the Dragon School, and it is no wonder that the town has its share of dark secrets.",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/hush.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-iron-flesh",
      "name": "Iron Flesh",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Laurentius of the Great Swamp",
      "loreQuote": "Pyromancy of Carmina, who harnessed the power of flame to actualize the inner-self. Iron flesh boosts defense and resilience. Use of this pyromancy requires caution, as the caster becomes exceedingly heavy and unable to move freely.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/iron-flesh.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-karmic-justice",
      "name": "Karmic Justice",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Oswald of Carim",
      "loreQuote": "Miracle of the black-haired witch Velka. Temporary autocounter vs. heavy damage. For each sin there is a punishment, and it is the task of Goddess Velka to define the sin, and mete out the punishment.",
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
        "miracle",
        "buff",
        "dark"
      ],
      "image": "./assets/ds1/spells/karmic-justice.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-lightning-spear",
      "name": "Lightning Spear",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Warrior of Sunlight",
      "loreQuote": "Miracle passed down to those bound by the Warrior of Sunlight covenant. Hurl Lightning spear. Lightning spears inflict rare lightning damage, and are very effective against magic, fire, and most of all, dragons.",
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
        "miracle",
        "dark",
        "fire",
        "lightning"
      ],
      "image": "./assets/ds1/spells/lightning-spear.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-magic-barrier",
      "name": "Magic Barrier",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Reah of Thorolund",
      "loreQuote": "Miracle of Bishop Havel the Rock. Cover body in defensive magic coating. This coating greatly boosts magic defense, assisting warriors who must face the magic which Bishop Havel countered so proficiently.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 14",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 14
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/magic-barrier.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-magic-shield",
      "name": "Magic Shield",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery for casters who wield swords. Magic augmentation: left shield. Shields augmented by magic are resistant to magic attacks and have higher stability. This spell makes it possible to challenge powerful foes with a small shield.",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/magic-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-magic-weapon",
      "name": "Magic Weapon",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery for casters who wield swords. Magic augmentation: right weapon. The power of the magic swordsmen of Vinheim is predicated upon this and Magic Shield. Many warriors learn sorcery just for this.",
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/magic-weapon.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-poison-mist",
      "name": "Poison Mist",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Blighttown",
      "loreQuote": "Unique pyromancy crafted by Eingyi, considered a heretic even at the Great Swamp. Create poison mist. Eingyi became an egg-bearing Undead who serves a deformed young girl who speaks an unintelligible tongue.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/poison-mist.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-power-within",
      "name": "Power Within",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Blighttown",
      "loreQuote": "Pyromancy of Carmina, who harnessed the power of flame to actualize the inner-self. Short strength/endurance boost, but lose HP. Excessive power eats away the life-force of its caster, and like all dangerous spells, Power Within was kept secret for eons.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "heal",
        "buff",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/power-within.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-pursuers",
      "name": "Pursuers",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 2,
      "dlc": "Artorias of the Abyss",
      "area": "Soul of Manus",
      "loreQuote": "Sorcery of Manus, Father of the Abyss. Grant a fleeting will to the Dark of humanity, and volley the result. The will feels envy, or perhaps love, and despite the inevitably trite and tragic ending, the will sees no alternative, and is driven madly toward its target.",
      "summary": "Sorcery · 2 slots · Req INT 32 / FTH 0",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/pursuers.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-remedy",
      "name": "Remedy",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Blighttown",
      "loreQuote": "Sorcery of the red-robed Yulva, one of the Sealers of New Londo. Reduce bleeding and poison build-up, and undo various poisonous effects. One of the New Londo's unique healing sorceries. Perhaps she abandoned her Sealer duty to take her healing arts back to Blighttown.",
      "summary": "Sorcery · 1 slot · Req INT 16 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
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
        "sorcery",
        "heal",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/remedy.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-repair",
      "name": "Repair",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Artorias of the Abyss",
      "area": "Dusk of Oolacile",
      "loreQuote": "Ancient sorcery of the lost land of Oolacile. Repair equipped weapons and armor. This sorcery was part of everyday life in Oolacile. Its effects resembles Repair Powder, which must have found its way into the culture of this lost land.",
      "summary": "Sorcery · 1 slot · Req INT 14 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 14,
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
        "sorcery",
        "buff",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/repair.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-replenishment",
      "name": "Replenishment",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Reah of Thorolund",
      "loreQuote": "Common miracle amongst cleric knights. Gradual HP restoration. Beware of the cleric knight blessed by Replenishment, for he shall not fall easily.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 16",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 16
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
        "miracle",
        "heal",
        "dark"
      ],
      "image": "./assets/ds1/spells/replenishment.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-resist-curse",
      "name": "Resist Curse",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Ingward",
      "loreQuote": "Sorcery of the red-robed remedician. Ingward, guardian of the seal in New Londo. Sacrifice humanity to undo curse. Abhorrent curses eat away at the core of one's very existence, and cleansing oneself of curses is no easy task indeed.",
      "summary": "Sorcery · 1 slot · Req INT 16 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 16,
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
        "sorcery",
        "heal",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/resist-curse.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-seek-guidance",
      "name": "Seek Guidance",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Petrus of Thorolund",
      "loreQuote": "Miracle of Clerics on an Undead mission. Display more guidance from other worlds. Guidance facilitates communication between Undead, but their value varies greatly. A balance of faith and wisdom is required.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 12",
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
        "magic": 100,
        "fire": 100,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/seek-guidance.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-soothing-sunlight",
      "name": "Soothing Sunlight",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Pisaca",
      "loreQuote": "Special miracle granted to the maidens of Gwynevere, Princess of the Sun. Restores high HP for self and vicinity. The miracles of Gwynevere, the princess cherished by all, grant their blessing to a great many warriors.",
      "summary": "Sorcery · 2 slots · Req INT 0 / FTH 48",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 48
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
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
        "sorcery",
        "heal",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/soothing-sunlight.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-soul-arrow",
      "name": "Soul Arrow",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "sorcery",
      "loreQuote": "Elementary sorcery. Fire a soul arrow. Soul arrows inflict magic damage, making them effective against iron armor, tough scales, and other physically resilient materials.",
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/soul-arrow.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-soul-spear",
      "name": "Soul Spear",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Griggs of Vinheim",
      "loreQuote": "Sorcery developed by Big Hat Logan. Fire piercing soul spear. A symbol of Logan's strength, the soul spear is referenced repeatedly in the legends, and is said to be on par with Lord Gwyn's lightning.",
      "summary": "Sorcery · 1 slot · Req INT 36 / FTH 0",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 36,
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
        "sorcery",
        "heal",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/soul-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-strong-magic-shield",
      "name": "Strong Magic Shield",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "The Duke's Archives",
      "loreQuote": "Sorcery which improves upon Magic Shield. High magic augmentation: left shield. At Vinheim Dragon School, only magic swordsmen on special orders are allowed to learn this spell which grants temporary strength to greatshields.",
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/strong-magic-shield.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-sunlight-blade",
      "name": "Sunlight Blade",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Dark Sun Gwyndolin",
      "loreQuote": "Miracle wielded by Lord Gwyn's firstborn. Boost right weapon with rays of Sun. The power of sunlight, manifested as lightning, is very effective against dragons. When the eldest son was stripped of his deific status, he left this on his father's coffin, perhaps as a final farewell.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 30",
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
        "magic": 100,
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
        "sorcery",
        "buff",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/sunlight-blade.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-sunlight-spear",
      "name": "Sunlight Spear",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 2,
      "dlc": "Base Game",
      "area": "soul",
      "loreQuote": "Miracle born from the fading soul of Gwyn. Hurl sunlight spear. In the war that marked the dawn of the Age of Fire, Gwyn wielded these rays of sunlight, which remain fierce even as they fade.",
      "summary": "Sorcery · 2 slots · Req INT 0 / FTH 50",
      "requirements": {
        "str": 0,
        "dex": 0,
        "int": 0,
        "fth": 50
      },
      "scaling": {
        "str": "-",
        "dex": "-",
        "int": "-",
        "fth": "A"
      },
      "damage": {
        "physical": 0,
        "magic": 100,
        "fire": 100,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/sunlight-spear.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-toxic-mist",
      "name": "Toxic Mist",
      "game": "ds1",
      "category": "spell",
      "subType": "Pyromancy",
      "school": "Pyromancy",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Eingyi",
      "loreQuote": "Unique pyromancy crafted by Eingyi, considered a heretic even at the Great Swamp. Create intense poison mist. Why was Eingyi driven from the Great Swamp? One only need cast this pyromancy, a perverse diversion from the art of fire, to find out.",
      "summary": "Pyromancy · 1 slot · Req INT 0 / FTH 0",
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
        "pyromancy",
        "dark",
        "fire"
      ],
      "image": "./assets/ds1/spells/toxic-mist.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-tranquil-walk-of-peace",
      "name": "Tranquil Walk of Peace",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "The Catacombs",
      "loreQuote": "Outland miracle, foreign to the Way of White Slows all walking within effect area. This miracle is normally used to flee, as it slows walking but does not affect attacks, but nevertheless defines peace perfectly.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 18",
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
        "magic": 100,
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/tranquil-walk-of-peace.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-undead-rapport",
      "name": "Undead Rapport",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Quelana of Izalith",
      "loreQuote": "Advanced pyromancy of Quelana of Izalith. Charm Undead and gain temporary allies. The living are lured by flame, and this relationship is part and parcel to the art of pyromancy. Can be used by either gender.",
      "summary": "Sorcery · 1 slot · Req INT 0 / FTH 0",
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
        "magic": 100,
        "fire": 100,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/undead-rapport.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-vow-of-silence",
      "name": "Vow of Silence",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 2,
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Secret rite of black-haired witch Velka. Prevents casting of magic within effect area. Velka, the Goddess of Sin, is a rogue deity, but she is versed in arts both new and old, and is considered to have a great range of influence even as gods are concerned.",
      "summary": "Sorcery · 2 slots · Req INT 0 / FTH 30",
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
        "magic": 100,
        "fire": 100,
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
        "sorcery",
        "dark",
        "fire",
        "magic"
      ],
      "image": "./assets/ds1/spells/vow-of-silence.webp",
      "isLandscape": true
    },
    {
      "id": "ds1-spl-white-dragon-breath",
      "name": "White Dragon Breath",
      "game": "ds1",
      "category": "spell",
      "subType": "Sorcery",
      "school": "Sorcery",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Big Hat Logan",
      "loreQuote": "Sorcery developed by Logan during his infatuation with Seath the Scaleless. Emit crystal breath of Seath the Scaleless. Although it no longer causes curses, what madness caused old Big Hat to appropriate this frightful power of the ancient dragons?",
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
        "sorcery",
        "dark",
        "magic"
      ],
      "image": "./assets/ds1/spells/white-dragon-breath.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-spl-wrath-of-the-gods",
      "name": "Wrath of the Gods",
      "game": "ds1",
      "category": "spell",
      "subType": "Miracle",
      "school": "Miracle",
      "slots": 1,
      "dlc": "Base Game",
      "area": "Reah of Thorolund",
      "loreQuote": "Primal form of Force. Create powerful shockwave. Wrath of the Gods was an epic tale that tattered into the modern Force. This primal form of Force emits a shockwave that also emits damage.",
      "summary": "Miracle · 1 slot · Req INT 0 / FTH 28",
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
        "miracle",
        "dark",
        "aoe"
      ],
      "image": "./assets/ds1/spells/wrath-of-the-gods.webp",
      "isLandscape": false
    }
  ],
  "armor": [
    {
      "id": "ds1-arm-adventurers-set",
      "name": "Adventurer's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Armor of Domhnall of Zena, collector of rare oddities from distant lands. Distinctively horned and layered for long journeys.",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/adventurers-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-antiquated-set",
      "name": "Antiquated Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Golden Crystal Golem",
      "loreQuote": "File:Antiquated Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/antiquated-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-balder-set",
      "name": "Balder Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Balder Knight",
      "loreQuote": "Balder Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/balder-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-big-hats-set",
      "name": "Big Hat's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Big Hat",
      "loreQuote": "Robe and oversized pointed hat worn by Logan, the legendary sage of Vinheim Dragon School, who shut out distraction to focus solely on sorcery.",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Big Hat",
        "Big Hat Logan",
        "Sage Robe"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/big-hats-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-black-iron-set",
      "name": "Black Iron Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Heavy iron armor of Black Iron Tarkus, renowned for his unmatched strength and valiant stand in Anor Londo.",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/black-iron-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-black-knight-set",
      "name": "Black Knight Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Kiln of the First Flame",
      "loreQuote": "Black Knight Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/black-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-black-leather-set",
      "name": "Black Leather Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Thief",
      "loreQuote": "Black Leather Set, female (Dark Souls).jpg|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Starting Armor Set",
        "starting armor set",
        "Light Armor Sets (Dark Souls)",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/black-leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-black-set",
      "name": "Black Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Black Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/black-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-black-sorcerer-set",
      "name": "Black Sorcerer Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Sen's Fortress",
      "loreQuote": "Black Sorcerer Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/black-sorcerer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-brass-set",
      "name": "Brass Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Dark Sun Gwyndolin",
      "loreQuote": "Brass Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/brass-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-brigand-set",
      "name": "Brigand Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Bandit",
      "loreQuote": "File:Brigand Set, female (Dark Souls).jpg|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "starting armor set",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/brigand-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-catarina-set",
      "name": "Catarina Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Crestfallen Merchant",
      "loreQuote": "Catarina Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/catarina-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-chain-set",
      "name": "Chain Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Undead Male Merchant",
      "loreQuote": "Chain Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/chain-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-chesters-set",
      "name": "Chester's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Marvelous Chester",
      "loreQuote": "Long coat and mask of Marvelous Chester, a mysterious stranger pulled into Oolacile from a distant era.",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/chesters-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-cleric-set",
      "name": "Cleric Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Patches",
      "loreQuote": "Cleric Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/cleric-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-crimson-set",
      "name": "Crimson Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Blighttown",
      "loreQuote": "Crimson Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/crimson-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-crystalline-set",
      "name": "Crystalline Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "The Duke's Archives",
      "loreQuote": "Crystaline Set, female (Dark Souls).png|Male",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/crystalline-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-dark-set",
      "name": "Dark Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Darkwraith",
      "loreQuote": "Dark Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/dark-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-dingy-set",
      "name": "Dingy Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Anastacia of Astora",
      "loreQuote": "Blood-stained maiden garments of Anastacia of Astora, Fire Keeper of Firelink Shrine, worn in silent penance.",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Leather Gloves"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/dingy-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-eastern-set",
      "name": "Eastern Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Demonic Foliage",
      "loreQuote": "Eastern Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/eastern-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-elite-knight-set",
      "name": "Elite Knight Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Darkroot Garden",
      "loreQuote": "Elite Knight Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/elite-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-giant-set",
      "name": "Giant Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Giant Blacksmith",
      "loreQuote": "Giant Set, female (Dark Souls).jpg|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/giant-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-gold-hemmed-black-set",
      "name": "Gold-Hemmed Black Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Ceaseless Discharge",
      "loreQuote": "Gold-Hemmed Black Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/gold-hemmed-black-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-golem-set",
      "name": "Golem Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Golem Set, female (Dark Souls).jpg|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/golem-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-goughs-set",
      "name": "Gough's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Hawkeye Gough",
      "loreQuote": "Gough's Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/goughs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-guardian-set",
      "name": "Guardian Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Royal Wood",
      "loreQuote": "Guardian Set, female (Dark Souls).jpg|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)",
        "Guardian Leggings",
        "Guardian Gauntlets",
        "Guardian Armor"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/guardian-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-hard-leather-set",
      "name": "Hard Leather Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Warrior",
      "loreQuote": "Hard Leather Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Starting Armor Set",
        "Light Armor Sets (Dark Souls)",
        "starting armor set",
        "Standard Helm"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/hard-leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-havels-set",
      "name": "Havel's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "loreQuote": "Havel's Set, female (Dark Souls).png|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/havels-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-hollow-soldier-set",
      "name": "Hollow Soldier Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Hollow Soldier",
      "loreQuote": "Hollow Soldier Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/hollow-soldier-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-hollow-thiefs-set",
      "name": "Hollow Thief's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Hollow Thieves",
      "loreQuote": "Hollow Thief's Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Category:Dark Souls: Light Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/hollow-thiefs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-hollow-warrior-set",
      "name": "Hollow Warrior Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Hollow Warriors",
      "loreQuote": "Hollow Warrior Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/hollow-warrior-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-holy-set",
      "name": "Holy Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Starting equipment",
      "loreQuote": "Holy Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Starting Armor Sets",
        "Priest's Hat",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/holy-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-iron-set",
      "name": "Iron Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Solaire of Astora",
      "loreQuote": "Iron set female.png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/iron-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-knight-set",
      "name": "Knight Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Knight",
      "loreQuote": "Knight Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Starting Armor Set",
        "Medium Armor Sets (Dark Souls)",
        "starting armor set",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-leather-set",
      "name": "Leather Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Hunter",
      "loreQuote": "Leather Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "starting armor set",
        "Pharis's Hat",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/leather-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-lords-blade-set",
      "name": "Lord's Blade Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Lord's Blade Ciaran",
      "loreQuote": "Lord's Blade Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/lords-blade-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-mage-smith-set",
      "name": "Mage Smith Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Rickert of Vinheim",
      "loreQuote": "Mage Smith Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Category:Dark Souls: Removed Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/mage-smith-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-maiden-set",
      "name": "Maiden Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "The Duke's Archives",
      "loreQuote": "Maiden Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/maiden-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-moonlight-set",
      "name": "Moonlight Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Moonlight Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/moonlight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-ornsteins-set",
      "name": "Ornstein's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Ornstein's Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/ornsteins-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-painting-guardian-set",
      "name": "Painting Guardian Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Painting Guardian Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/painting-guardian-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-paladin-set",
      "name": "Paladin Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "red phantom",
      "loreQuote": "Paladin Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)",
        "Paladin Gauntlets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/paladin-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-set-of-artorias",
      "name": "Set of Artorias",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Artorias of the Abyss",
      "area": "Domhnall of Zena",
      "loreQuote": "Worn azure armor of Sir Artorias, the Abysswalker, corroded by the dark abyss he sought to stem in Oolacile.",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)",
        "Ornstein's Helm"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/set-of-artorias.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-set-of-favor",
      "name": "Set of Favor",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "loreQuote": "Set of Favor, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Medium Armor Sets (Dark Souls)",
        "Elite Knight Armor",
        "Category:Dark Souls: Medium Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/set-of-favor.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-set-of-the-channelers",
      "name": "Set of the Channelers",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "The Duke's Archives",
      "loreQuote": "Set of the Channelers, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)",
        "Light Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/set-of-the-channelers.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-set-of-the-great-lord",
      "name": "Set of the Great Lord",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Set of the Great Lord, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/set-of-the-great-lord.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-set-of-thorns",
      "name": "Set of Thorns",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Kirk, Knight of Thorns",
      "loreQuote": "Set of Thorns, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/set-of-thorns.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-shadow-set",
      "name": "Shadow Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Blighttown",
      "loreQuote": "Shadow Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Category:Dark Souls: Light Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/shadow-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-silver-knight-set",
      "name": "Silver Knight Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Silver Knight",
      "loreQuote": "Silver Knight Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/silver-knight-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-smoughs-set",
      "name": "Smough's Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Domhnall of Zena",
      "loreQuote": "Smough's Set, female (Dark Souls).png|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/smoughs-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-sorcerer-set",
      "name": "Sorcerer Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Sorcerer",
      "loreQuote": "Sorcerer Set, female (Dark Souls).png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Starting Armor Set",
        "starting armor set",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/sorcerer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-steel-set",
      "name": "Steel Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Medium Armor",
      "dlc": "Base Game",
      "area": "Crestfallen Merchant",
      "loreQuote": "Steel Set Female.png|Female",
      "summary": "Medium Armor · Poise 32 · Weight 22",
      "weight": 22,
      "pieces": [
        "Medium Armor Sets (Dark Souls)",
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 145,
        "magic": 88,
        "fire": 95,
        "lightning": 80,
        "dark": 0,
        "stability": 0,
        "poise": 32
      },
      "tags": [
        "medium-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/steel-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-stone-set",
      "name": "Stone Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Heavy Armor",
      "dlc": "Base Game",
      "area": "Darkroot Garden",
      "loreQuote": "Stone Set, female (Dark Souls).png|Female",
      "summary": "Heavy Armor · Poise 62 · Weight 36",
      "weight": 36,
      "pieces": [
        "Heavy Armor Sets (Dark Souls)"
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
        "physical": 220,
        "magic": 115,
        "fire": 130,
        "lightning": 105,
        "dark": 0,
        "stability": 0,
        "poise": 62
      },
      "tags": [
        "heavy-armor",
        "high-poise"
      ],
      "image": "./assets/ds1/armor/stone-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-tattered-cloth-set",
      "name": "Tattered Cloth Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Pyromancer",
      "loreQuote": "Tattered Cloth Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Starting Armor Sets",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/tattered-cloth-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-wanderer-set",
      "name": "Wanderer Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Wanderer",
      "loreQuote": "Wanderer Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Starting Armor Set",
        "starting armor set",
        "Light Armor Sets (Dark Souls)",
        "Category:Dark Souls: Starting Armor Sets"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/wanderer-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-witch-set",
      "name": "Witch Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Valley of Drakes",
      "loreQuote": "Witch Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/witch-set.webp",
      "isLandscape": false
    },
    {
      "id": "ds1-arm-xanthous-set",
      "name": "Xanthous Set",
      "game": "ds1",
      "category": "armor",
      "subType": "Light Armor",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "loreQuote": "Xanthous Set, female (Dark Souls).png|Female",
      "summary": "Light Armor · Poise 6 · Weight 10",
      "weight": 10,
      "pieces": [
        "Light Armor Sets (Dark Souls)",
        "Xanthous Crown",
        ":Category:Dark Souls: Head Armor",
        "Xanthous Waistcloth"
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
        "physical": 78,
        "magic": 105,
        "fire": 92,
        "lightning": 85,
        "dark": 0,
        "stability": 0,
        "poise": 6
      },
      "tags": [
        "light-armor",
        "low-poise"
      ],
      "image": "./assets/ds1/armor/xanthous-set.webp",
      "isLandscape": false
    }
  ],
  "bosses": [
    {
      "id": "ds1-boss-asylum-demon",
      "name": "Asylum Demon",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Undead Asylum",
      "stage": "Early",
      "loreQuote": "Lesser demon guarding the Northern Undead Asylum, wielding a massive greathammer to bar any Undead from fleeing toward Lordran.",
      "summary": "HP 813 · Weak: Fire, Bleed, Lightning · Unparryable",
      "hp": 813,
      "hpPlus": 2195,
      "souls": 2000,
      "weaknesses": [
        "Fire",
        "Bleed",
        "Lightning"
      ],
      "resistances": [],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical"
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
        "heavy",
        "demon"
      ],
      "image": "./assets/ds1/bosses/asylum-demon.webp",
      "hpDisplay": "813",
      "hpPlusDisplay": "2.195",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-bed-of-chaos",
      "name": "Bed of Chaos",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Lost Izalith",
      "stage": "Late",
      "loreQuote": "The twisted birthplace of all demons in Lost Izalith, born when the Witch of Izalith tried to recreate the First Flame from her own Lord Soul.",
      "summary": "HP 3 (2 Orbs + Core) · Weak: Physical · Unparryable",
      "hp": 3,
      "hpPlus": 3,
      "souls": 60000,
      "weaknesses": [
        "Physical"
      ],
      "resistances": [
        "Fire",
        "Magic",
        "Lightning"
      ],
      "immunities": [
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
        "late",
        "colossal"
      ],
      "image": "./assets/ds1/bosses/bed-of-chaos.webp",
      "hpDisplay": "3 (2 Orbs + Core)",
      "hpPlusDisplay": "3 (2 Orbs + Core)",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-bell-gargoyles",
      "name": "Bell Gargoyles",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Undead Parish Anor Londo",
      "stage": "Early",
      "loreQuote": "78 ( Tail HP)",
      "summary": "HP 1,479 (999 + 480 Duo) · Weak: Lightning, Fire · Unparryable",
      "hp": 1479,
      "hpPlus": 2307,
      "souls": 10000,
      "weaknesses": [
        "Lightning",
        "Fire"
      ],
      "resistances": [
        "Bleed"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Fire"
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
        "early",
        "medium",
        "multi-phase-or-duo"
      ],
      "image": "./assets/ds1/bosses/bell-gargoyles.webp",
      "hpDisplay": "1,479 (999 + 480 Duo)",
      "hpPlusDisplay": "2,307 (Duo)",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-black-dragon-kalameet",
      "name": "Black Dragon Kalameet",
      "game": "ds1",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Artorias of the Abyss",
      "area": "Royal Wood",
      "stage": "DLC",
      "loreQuote": "If thou seeketh to explore this domain, be wary of a black dragon. I fear thee no match for this terrible beast.",
      "summary": "HP 5.400 · Weak: Physical, Lightning · Unparryable",
      "hp": 5400,
      "hpPlus": 8478,
      "souls": 60000,
      "weaknesses": [
        "Physical",
        "Lightning"
      ],
      "resistances": [
        "Magic",
        "Fire"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Magic",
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
        "dlc",
        "colossal",
        "dragon"
      ],
      "image": "./assets/ds1/bosses/black-dragon-kalameet.webp",
      "hpDisplay": "5.400",
      "hpPlusDisplay": "8.478",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-capra-demon",
      "name": "Capra Demon",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Demon Ruins Undead Burg",
      "stage": "Early",
      "loreQuote": "Dual-machete demon lurking in the cramped alleys of the Undead Burg alongside loyal Undead Attack Dogs.",
      "summary": "HP 1.176 · Weak: Fire, Lightning · Unparryable",
      "hp": 1176,
      "hpPlus": 2940,
      "souls": 6000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [
        "Poison",
        "Bleed"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical"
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
        "early",
        "medium",
        "demon"
      ],
      "image": "./assets/ds1/bosses/capra-demon.webp",
      "hpDisplay": "1.176",
      "hpPlusDisplay": "2.940",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-ceaseless-discharge",
      "name": "Ceaseless Discharge",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Demon Ruins",
      "stage": "Mid",
      "loreQuote": "Below us lies the ruins of the legendary city of Izalith. There, the Molten Giant watches over the Flame of Chaos. Our Fair Lady, and Mistress Quelaag, fled from the ruins. I do not know the details...And I do not ask...",
      "summary": "HP 4.200 · Weak: Magic, Lightning · Unparryable",
      "hp": 4200,
      "hpPlus": 6720,
      "souls": 20000,
      "weaknesses": [
        "Magic",
        "Lightning"
      ],
      "resistances": [],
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
      "image": "./assets/ds1/bosses/ceaseless-discharge.webp",
      "hpDisplay": "4.200",
      "hpPlusDisplay": "6.720",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-centipede-demon",
      "name": "Centipede Demon",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Demon Ruins",
      "stage": "Late",
      "loreQuote": "Born from the Orange Charred Ring dropped carelessly into the lava of Lost Izalith, its towering limbs lash out with scorching fire.",
      "summary": "HP 3.432 · Weak: Magic, Lightning · Unparryable",
      "hp": 3432,
      "hpPlus": 5491,
      "souls": 40000,
      "weaknesses": [
        "Magic",
        "Lightning"
      ],
      "resistances": [],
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
        "demon"
      ],
      "image": "./assets/ds1/bosses/centipede-demon.webp",
      "hpDisplay": "3.432",
      "hpPlusDisplay": "5.491",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-crossbreed-priscilla",
      "name": "Crossbreed Priscilla",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Painted World of Ariamis",
      "stage": "Mid",
      "loreQuote": "Why could thou not let us be? Didst thou not see why Ariamis created this world?",
      "summary": "HP 2.300 · Weak: Fire, Lightning · Unparryable",
      "hp": 2300,
      "hpPlus": 3611,
      "souls": 30000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [
        "Bleed"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Bleed"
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
      "image": "./assets/ds1/bosses/crossbreed-priscilla.webp",
      "hpDisplay": "2.300",
      "hpPlusDisplay": "3.611",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-dark-sun-gwyndolin",
      "name": "Dark Sun Gwyndolin",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "stage": "Mid",
      "loreQuote": "If thou art a true disciple of the Dark Sun, cast aside thine ire, hear the voice of mineself, Gwyndolin, and kneel before me.",
      "summary": "HP 2.011 · Weak: Fire, Physical · Unparryable",
      "hp": 2011,
      "hpPlus": 10000,
      "souls": 40000,
      "weaknesses": [
        "Fire",
        "Physical"
      ],
      "resistances": [
        "Magic",
        "Lightning"
      ],
      "immunities": [],
      "elementsDealt": [
        "Magic",
        "Physical"
      ],
      "parryable": false,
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
        "mid",
        "light",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds1/bosses/dark-sun-gwyndolin.webp",
      "hpDisplay": "2.011",
      "hpPlusDisplay": "10.000",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-demon-firesage",
      "name": "Demon Firesage",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Demon Ruins",
      "stage": "Late",
      "loreQuote": "The first demon and last master of the original fire arts before pyromancy diverged, guarding the deeper approaches of Lost Izalith.",
      "summary": "HP 5.448 · Weak: Bleed, Lightning, Magic · Unparryable",
      "hp": 5448,
      "hpPlus": 8716,
      "souls": 20000,
      "weaknesses": [
        "Bleed",
        "Lightning",
        "Magic"
      ],
      "resistances": [
        "Fire"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Fire",
        "Magic"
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
        "demon"
      ],
      "image": "./assets/ds1/bosses/demon-firesage.webp",
      "hpDisplay": "5.448",
      "hpPlusDisplay": "8.716",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-dragon-slayer-ornstein-and-executioner-smough",
      "name": "Dragon Slayer Ornstein and Executioner Smough",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Anor Londo",
      "stage": "Mid",
      "loreQuote": "Captain of Gwyn’s Four Knights and the royal executioner who together defend the grand cathedral of Anor Londo and the illusion of Gwynevere.",
      "summary": "HP 5,626–5,736 (2 Phases) · Weak: Fire, Lightning (Smough) · Unparryable",
      "hp": 5626,
      "hpPlus": 8820,
      "souls": 50000,
      "weaknesses": [
        "Fire",
        "Lightning (Smough)"
      ],
      "resistances": [
        "Lightning (Ornstein)",
        "Bleed"
      ],
      "immunities": [
        "Poison",
        "Toxic"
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
        "mid",
        "heavy",
        "dragon",
        "multi-phase-or-duo"
      ],
      "image": "./assets/ds1/bosses/dragon-slayer-ornstein-and-executioner-smough.webp",
      "hpDisplay": "5,626–5,736 (2 Phases)",
      "hpPlusDisplay": "8,820–9,000 (2 Phases)",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-four-kings",
      "name": "Four Kings",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Abyss",
      "stage": "Late",
      "loreQuote": "Former rulers of New Londo who fell to the Darkwraiths’ temptation of Lifedrain, sealed beneath flooded ruins in the Abyss.",
      "summary": "HP 9.504 · Weak: Fire, Lightning · Unparryable",
      "hp": 9504,
      "hpPlus": 16060,
      "souls": 60000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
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
      "image": "./assets/ds1/bosses/four-kings.webp",
      "hpDisplay": "9.504",
      "hpPlusDisplay": "16.060",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-gaping-dragon",
      "name": "Gaping Dragon",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Depths",
      "stage": "Early",
      "loreQuote": "Gaping Dragon — recovered in Depths.",
      "summary": "HP 4.660 · Weak: Lightning · Unparryable",
      "hp": 4660,
      "hpPlus": 8947,
      "souls": 25000,
      "weaknesses": [
        "Lightning"
      ],
      "resistances": [
        "Magic",
        "Fire"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical"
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
        "colossal",
        "dragon"
      ],
      "image": "./assets/ds1/bosses/gaping-dragon.webp",
      "hpDisplay": "4.660",
      "hpPlusDisplay": "8.947",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-gravelord-nito",
      "name": "Gravelord Nito",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "Tomb of the Giants",
      "stage": "Late",
      "loreQuote": "First of the Dead, slumbering in the deepest Tomb of the Giants while administering death to all living things through miasma and bone.",
      "summary": "HP 4.317 · Weak: Fire, Divine · Unparryable",
      "hp": 4317,
      "hpPlus": 7080,
      "souls": 60000,
      "weaknesses": [
        "Fire",
        "Divine"
      ],
      "resistances": [
        "Magic",
        "Lightning"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Magic",
        "Toxic"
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
        "heavy"
      ],
      "image": "./assets/ds1/bosses/gravelord-nito.webp",
      "hpDisplay": "4.317",
      "hpPlusDisplay": "7.080",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-great-grey-wolf-sif",
      "name": "Great Grey Wolf Sif",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Darkroot Garden",
      "stage": "Mid",
      "loreQuote": "Loyal wolf companion of Sir Artorias who stands eternal vigil over his grave in Darkroot Garden, wielding the Greatsword of Artorias.",
      "summary": "HP 3.432 · Weak: Fire, Bleed · Unparryable",
      "hp": 3432,
      "hpPlus": 5800,
      "souls": 40000,
      "weaknesses": [
        "Fire",
        "Bleed"
      ],
      "resistances": [
        "Magic",
        "Lightning"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical"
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
      "image": "./assets/ds1/bosses/great-grey-wolf-sif.webp",
      "hpDisplay": "3.432",
      "hpPlusDisplay": "5.800",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-gwyn-lord-of-cinder",
      "name": "Gwyn, Lord of Cinder",
      "game": "ds1",
      "category": "boss",
      "subType": "Endgame Boss",
      "dlc": "Base Game",
      "area": "Kiln of the First Flame",
      "stage": "Endgame",
      "loreQuote": "Gwyn Lord of Cinder.png|Render",
      "summary": "HP 4.185 · Weak: Fire, Occult, Parry · Parryable",
      "hp": 4185,
      "hpPlus": 6745,
      "souls": 70000,
      "weaknesses": [
        "Fire",
        "Occult",
        "Parry"
      ],
      "resistances": [
        "Lightning"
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
        "endgame",
        "medium",
        "parryable",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds1/bosses/gwyn-lord-of-cinder.webp",
      "hpDisplay": "4.185",
      "hpPlusDisplay": "6.745",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-iron-golem",
      "name": "Iron Golem",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Sen's Fortress",
      "stage": "Mid",
      "loreQuote": "Towering construct forged from the bones of an ancient dragon, stationed atop Sen’s Fortress to test any Undead seeking Anor Londo.",
      "summary": "HP 2.880 · Weak: Lightning, Strike · Unparryable",
      "hp": 2880,
      "hpPlus": 5270,
      "souls": 40000,
      "weaknesses": [
        "Lightning",
        "Strike"
      ],
      "resistances": [
        "Fire",
        "Slash"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical"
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
      "image": "./assets/ds1/bosses/iron-golem.webp",
      "hpDisplay": "2.880",
      "hpPlusDisplay": "5.270",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-knight-artorias",
      "name": "Knight Artorias",
      "game": "ds1",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Artorias of the Abyss",
      "area": "Oolacile Township",
      "stage": "DLC",
      "loreQuote": "One of Gwyn’s Four Knights, swallowed by the Abyss of Oolacile after sacrificing his cleansing greatshield to save his companion Sif.",
      "summary": "HP 3.750 · Weak: Physical · Unparryable",
      "hp": 3750,
      "hpPlus": 5887,
      "souls": 50000,
      "weaknesses": [
        "Physical"
      ],
      "resistances": [
        "Magic",
        "Fire",
        "Lightning"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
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
        "dlc",
        "medium",
        "duelist",
        "fast"
      ],
      "image": "./assets/ds1/bosses/knight-artorias.webp",
      "hpDisplay": "3.750",
      "hpPlusDisplay": "5.887",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-manus-father-of-the-abyss",
      "name": "Manus, Father of the Abyss",
      "game": "ds1",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Artorias of the Abyss",
      "area": "Chasm of the Abyss",
      "stage": "DLC",
      "loreQuote": "Ancient Manus was clearly once human. But he became the Father of the Abyss after his humanity went wild, eternally seeking his precious broken pendant.",
      "summary": "HP 6.665 · Weak: Physical, Fire · Unparryable",
      "hp": 6665,
      "hpPlus": 10464,
      "souls": 60000,
      "weaknesses": [
        "Physical",
        "Fire"
      ],
      "resistances": [
        "Magic",
        "Lightning"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Magic"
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
        "heavy"
      ],
      "image": "./assets/ds1/bosses/manus-father-of-the-abyss.webp",
      "hpDisplay": "6.665",
      "hpPlusDisplay": "10.464",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-moonlight-butterfly",
      "name": "Moonlight Butterfly",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Darkroot Garden Crystal Cave",
      "stage": "Early",
      "loreQuote": "Mystical creature born of Seath the Scaleless’s sorcery experiments, gliding silently above Darkroot Garden.",
      "summary": "HP 1.506 · Weak: Fire, Lightning · Unparryable",
      "hp": 1506,
      "hpPlus": 3449,
      "souls": 10000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Magic"
      ],
      "parryable": false,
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
        "light"
      ],
      "image": "./assets/ds1/bosses/moonlight-butterfly.webp",
      "hpDisplay": "1.506",
      "hpPlusDisplay": "3.449",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-pinwheel",
      "name": "Pinwheel",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "The Catacombs",
      "stage": "Mid",
      "loreQuote": "Tragic necromancer fused with his wife and child in the Catacombs, having stolen the Rite of Kindling from Gravelord Nito.",
      "summary": "HP 1.326 · Weak: Lightning, Fire, Physical · Unparryable",
      "hp": 1326,
      "hpPlus": 2691,
      "souls": 15000,
      "weaknesses": [
        "Lightning",
        "Fire",
        "Physical"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [],
      "elementsDealt": [
        "Magic",
        "Fire"
      ],
      "parryable": false,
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
        "mid",
        "light"
      ],
      "image": "./assets/ds1/bosses/pinwheel.webp",
      "hpDisplay": "1.326",
      "hpPlusDisplay": "2.691",
      "isLandscape": false
    },
    {
      "id": "ds1-boss-sanctuary-guardian",
      "name": "Sanctuary Guardian",
      "game": "ds1",
      "category": "boss",
      "subType": "DLC Boss",
      "dlc": "Artorias of the Abyss",
      "area": "Sanctuary Garden",
      "stage": "DLC",
      "loreQuote": "Sanctuary Guardian — recovered in Sanctuary Garden.",
      "summary": "HP 2.560 · Weak: Physical, Fire · Unparryable",
      "hp": 2560,
      "hpPlus": 4019,
      "souls": 30000,
      "weaknesses": [
        "Physical",
        "Fire"
      ],
      "resistances": [
        "Magic",
        "Lightning"
      ],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical",
        "Lightning",
        "Poison"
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
      "image": "./assets/ds1/bosses/sanctuary-guardian.webp",
      "hpDisplay": "2.560",
      "hpPlusDisplay": "4.019",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-seath-the-scaleless",
      "name": "Seath the Scaleless",
      "game": "ds1",
      "category": "boss",
      "subType": "Late Boss",
      "dlc": "Base Game",
      "area": "The Duke's Archives Crystal Cave",
      "stage": "Late",
      "loreQuote": "Seath betrayed the Ancient Dragons and supported Lord Gwyn. Later, when he became part of the King's family as \"Gaiseki\" and was made Duke, he was given a fragment of his great soul.",
      "summary": "HP 5.525 · Weak: Fire, Lightning · Unparryable",
      "hp": 5525,
      "hpPlus": 8674,
      "souls": 60000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [
        "Poison",
        "Toxic",
        "Bleed"
      ],
      "elementsDealt": [
        "Physical",
        "Magic",
        "Curse"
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
        "colossal"
      ],
      "image": "./assets/ds1/bosses/seath-the-scaleless.webp",
      "hpDisplay": "5.525",
      "hpPlusDisplay": "8.674",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-stray-demon",
      "name": "Stray Demon",
      "game": "ds1",
      "category": "boss",
      "subType": "Mid Boss",
      "dlc": "Base Game",
      "area": "Northern Undead Asylum",
      "stage": "Mid",
      "loreQuote": "A greater Asylum Demon prowling the sunken cavern beneath the Northern Undead Asylum, unleashing explosive magic shockwaves.",
      "summary": "HP 5.250 · Weak: Bleed, Fire · Unparryable",
      "hp": 5250,
      "hpPlus": 8242,
      "souls": 20000,
      "weaknesses": [
        "Bleed",
        "Fire"
      ],
      "resistances": [
        "Magic"
      ],
      "immunities": [],
      "elementsDealt": [
        "Physical",
        "Magic"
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
      "image": "./assets/ds1/bosses/stray-demon.webp",
      "hpDisplay": "5.250",
      "hpPlusDisplay": "8.242",
      "isLandscape": true
    },
    {
      "id": "ds1-boss-taurus-demon",
      "name": "Taurus Demon",
      "game": "ds1",
      "category": "boss",
      "subType": "Early Boss",
      "dlc": "Base Game",
      "area": "Demon Ruins Undead Burg",
      "stage": "Early",
      "loreQuote": "Towering horned demon patrolling the Undead Burg battlements, crushing intruders with a massive Demon’s Greataxe.",
      "summary": "HP 1.215 · Weak: Fire, Lightning · Unparryable",
      "hp": 1215,
      "hpPlus": 3159,
      "souls": 3000,
      "weaknesses": [
        "Fire",
        "Lightning"
      ],
      "resistances": [],
      "immunities": [
        "Poison",
        "Toxic"
      ],
      "elementsDealt": [
        "Physical"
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
        "heavy",
        "demon"
      ],
      "image": "./assets/ds1/bosses/taurus-demon.webp",
      "hpDisplay": "1.215",
      "hpPlusDisplay": "3.159",
      "isLandscape": true
    }
  ]
};
})(window);
