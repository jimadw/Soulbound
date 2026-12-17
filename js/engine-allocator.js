(function (global) {
  'use strict';

  var SCALE_RANK = { S: 6, A: 5, B: 4, C: 3, D: 2, E: 1, '-': 0 };

  // Exact FromSoftware Soul Cost table for SL 2..12 + cubic formula for SL 13+
  var LOW_SL_COSTS = { 2: 673, 3: 690, 4: 707, 5: 724, 6: 741, 7: 758, 8: 775, 9: 793, 10: 811, 11: 829, 12: 847 };

  function soulCostForNextLevel(nextSl) {
    if (nextSl <= 1) return 0;
    if (LOW_SL_COSTS[nextSl]) return LOW_SL_COSTS[nextSl];
    return Math.max(850, Math.round(0.02 * Math.pow(nextSl, 3) + 3.06 * Math.pow(nextSl, 2) + 105.6 * nextSl - 895));
  }

  function calcTotalSouls(fromSl, toSl) {
    if (toSl <= fromSl) return 0;
    var total = 0;
    for (var lv = fromSl + 1; lv <= toSl; lv++) {
      total += soulCostForNextLevel(lv);
    }
    return total;
  }

  var GAME_SPECS = {
    ds1: {
      presets: [50, 85, 120, 150],
      defaultLevel: 120,
      minSlider: 10,
      maxSlider: 200,
      statOrder: ['vit', 'att', 'end', 'str', 'dex', 'res', 'int', 'fth'],
      statMeta: {
        vit: { name: 'Vitality', short: 'VIT', firstCap: 30, majorCap: 50, color: 'rose', note: 'Governs HP. Soft caps at 30 (1,100 HP) and 50 (1,500 HP).' },
        att: { name: 'Attunement', short: 'ATT', firstCap: 16, majorCap: 23, color: 'sky', note: 'Unlocks Spell Slots at 10 (1), 12 (2), 14 (3), 16 (4), 19 (5), 23 (6).' },
        end: { name: 'Endurance', short: 'END', firstCap: 25, majorCap: 40, color: 'emerald', note: 'Governs both Stamina (hard caps at 40 = 160) and Equip Load.' },
        str: { name: 'Strength', short: 'STR', firstCap: 27, majorCap: 40, color: 'brass', note: '27 STR reaches 40 effective two-handed; 1H scaling soft caps at 40.' },
        dex: { name: 'Dexterity', short: 'DEX', firstCap: 25, majorCap: 40, color: 'brass', note: 'Weapon scaling soft caps at 40; spell cast speed caps at 45.' },
        res: { name: 'Resistance', short: 'RES', firstCap: 12, majorCap: 12, color: 'ash', note: 'Keep at base — offers negligible defense compared to VIT or END.' },
        int: { name: 'Intelligence', short: 'INT', firstCap: 32, majorCap: 44, color: 'brass', note: 'Soft caps at 40/50; 44 unlocks Crystal Soul Spear.' },
        fth: { name: 'Faith', short: 'FTH', firstCap: 30, majorCap: 50, color: 'brass', note: '30 unlocks Sunlight/Darkmoon Blade; 50 unlocks Sunlight Spear.' }
      },
      attBreakpoints: [
        [10, 1], [12, 2], [14, 3], [16, 4], [19, 5], [23, 6], [28, 7], [34, 8], [41, 9], [50, 10]
      ],
      classes: [
        { name: 'Warrior', level: 4, stats: { vit: 11, att: 8, end: 12, str: 13, dex: 13, res: 11, int: 9, fth: 9 } },
        { name: 'Knight', level: 5, stats: { vit: 14, att: 10, end: 10, str: 11, dex: 11, res: 10, int: 9, fth: 11 } },
        { name: 'Wanderer', level: 3, stats: { vit: 10, att: 11, end: 10, str: 10, dex: 14, res: 12, int: 11, fth: 8 } },
        { name: 'Thief', level: 5, stats: { vit: 9, att: 11, end: 9, str: 9, dex: 15, res: 10, int: 12, fth: 11 } },
        { name: 'Bandit', level: 4, stats: { vit: 12, att: 8, end: 14, str: 14, dex: 9, res: 11, int: 8, fth: 10 } },
        { name: 'Hunter', level: 4, stats: { vit: 11, att: 9, end: 11, str: 12, dex: 14, res: 11, int: 9, fth: 9 } },
        { name: 'Sorcerer', level: 3, stats: { vit: 8, att: 15, end: 8, str: 9, dex: 11, res: 8, int: 15, fth: 8 } },
        { name: 'Pyromancer', level: 1, stats: { vit: 10, att: 12, end: 11, str: 12, dex: 9, res: 12, int: 10, fth: 8 } },
        { name: 'Cleric', level: 2, stats: { vit: 11, att: 11, end: 9, str: 12, dex: 8, res: 11, int: 8, fth: 14 } },
        { name: 'Deprived', level: 6, stats: { vit: 11, att: 11, end: 11, str: 11, dex: 11, res: 11, int: 11, fth: 11 } }
      ]
    },
    ds2: {
      presets: [75, 110, 150, 200],
      defaultLevel: 150,
      minSlider: 15,
      maxSlider: 250,
      statOrder: ['vgr', 'end', 'vit', 'atn', 'str', 'dex', 'adp', 'int', 'fth'],
      statMeta: {
        vgr: { name: 'Vigor', short: 'VGR', firstCap: 20, majorCap: 50, color: 'rose', note: 'Soft caps at 20 (+30 HP/lvl) and 50 (+20 HP/lvl).' },
        end: { name: 'Endurance', short: 'END', firstCap: 20, majorCap: 40, color: 'emerald', note: 'Soft caps sharply at 20 (+2 Stam/lvl); +1 Stam/lvl thereafter.' },
        vit: { name: 'Vitality', short: 'VIT', firstCap: 14, majorCap: 29, color: 'ash', note: 'Equip Load (+1.5/lvl up to 29). Keep <=14 (or 10 w/ Third Dragon) for Flynn’s Ring.' },
        atn: { name: 'Attunement', short: 'ATN', firstCap: 20, majorCap: 30, color: 'sky', note: 'Grants spell slots (10/13/16/20/25/30) and minor Agility (+0.25/pt).' },
        str: { name: 'Strength', short: 'STR', firstCap: 20, majorCap: 40, color: 'brass', note: 'Weapon scaling soft caps at 40 and 50 (1.5x reqs for Powerstance).' },
        dex: { name: 'Dexterity', short: 'DEX', firstCap: 20, majorCap: 40, color: 'brass', note: 'Weapon scaling soft caps at 40; Poison/Bleed scaling continues.' },
        adp: { name: 'Adaptability', short: 'ADP', firstCap: 20, majorCap: 32, color: 'emerald', note: 'Primary Agility stat (+0.75/pt). Hit 96, 99, or 105 AGL for crisp roll i-frames.' },
        int: { name: 'Intelligence', short: 'INT', firstCap: 30, majorCap: 50, color: 'brass', note: 'Sorcery soft caps at 40/50; Dark/Hexes scale off the lower of INT & FTH (30/30).' },
        fth: { name: 'Faith', short: 'FTH', firstCap: 30, majorCap: 50, color: 'brass', note: 'Miracle/Lightning soft caps at 40/50; Dark/Hexes scale off lower of INT & FTH (30/30).' }
      },
      attBreakpoints: [
        [10, 1], [13, 2], [16, 3], [20, 4], [25, 5], [30, 6], [40, 7], [50, 8], [60, 9], [75, 10]
      ],
      classes: [
        { name: 'Warrior', level: 12, stats: { vgr: 7, end: 6, vit: 6, atn: 5, str: 15, dex: 11, adp: 5, int: 5, fth: 5 } },
        { name: 'Knight', level: 13, stats: { vgr: 12, end: 6, vit: 7, atn: 4, str: 11, dex: 8, adp: 9, int: 3, fth: 6 } },
        { name: 'Swordsman', level: 12, stats: { vgr: 4, end: 8, vit: 4, atn: 6, str: 9, dex: 16, adp: 6, int: 7, fth: 5 } },
        { name: 'Bandit', level: 11, stats: { vgr: 9, end: 7, vit: 11, atn: 2, str: 9, dex: 14, adp: 3, int: 1, fth: 8 } },
        { name: 'Cleric', level: 14, stats: { vgr: 10, end: 3, vit: 8, atn: 10, str: 11, dex: 5, adp: 4, int: 4, fth: 12 } },
        { name: 'Sorcerer', level: 11, stats: { vgr: 5, end: 6, vit: 5, atn: 12, str: 3, dex: 7, adp: 8, int: 14, fth: 4 } },
        { name: 'Explorer', level: 10, stats: { vgr: 7, end: 6, vit: 9, atn: 7, str: 6, dex: 6, adp: 12, int: 5, fth: 5 } },
        { name: 'Deprived', level: 1, stats: { vgr: 6, end: 6, vit: 6, atn: 6, str: 6, dex: 6, adp: 6, int: 6, fth: 6 } }
      ]
    },
    ds3: {
      presets: [60, 90, 120, 150],
      defaultLevel: 120,
      minSlider: 15,
      maxSlider: 220,
      statOrder: ['vgr', 'att', 'end', 'vit', 'str', 'dex', 'int', 'fth', 'lck'],
      statMeta: {
        vgr: { name: 'Vigor', short: 'VGR', firstCap: 27, majorCap: 40, color: 'rose', note: '27 VGR yields 1,000 unembered HP; soft caps sharply at 40–44.' },
        att: { name: 'Attunement', short: 'ATT', firstCap: 18, majorCap: 30, color: 'sky', note: 'Unlocks slots at 10 (1), 14 (2), 18 (3), 24 (4), 30 (5), 40 (6).' },
        end: { name: 'Endurance', short: 'END', firstCap: 26, majorCap: 40, color: 'emerald', note: 'Stamina gains soft cap cleanly at 40 (160 Stamina).' },
        vit: { name: 'Vitality', short: 'VIT', firstCap: 15, majorCap: 30, color: 'ash', note: 'Governs Equip Load (+1.0/lvl) and Physical Defense.' },
        str: { name: 'Strength', short: 'STR', firstCap: 27, majorCap: 40, color: 'brass', note: '27 STR reaches 40 effective two-handed; Heavy builds push 40–66 STR.' },
        dex: { name: 'Dexterity', short: 'DEX', firstCap: 40, majorCap: 60, color: 'brass', note: 'Sharp scaling soft caps at 40 and continues strongly through 60–70.' },
        int: { name: 'Intelligence', short: 'INT', firstCap: 40, majorCap: 60, color: 'brass', note: 'Crystal/Simple caps at 40; pure Sorcery catalysts scale to 60.' },
        fth: { name: 'Faith', short: 'FTH', firstCap: 40, majorCap: 60, color: 'brass', note: 'Lightning/Blessed caps at 40; pure Miracle catalysts scale to 60.' },
        lck: { name: 'Luck', short: 'LCK', firstCap: 30, majorCap: 40, color: 'ash', note: 'Invest only for Hollow/Bleed/Poison or Anri’s Straight Sword builds.' }
      },
      attBreakpoints: [
        [10, 1], [14, 2], [18, 3], [24, 4], [30, 5], [40, 6], [50, 7], [60, 8]
      ],
      classes: [
        { name: 'Knight', level: 9, stats: { vgr: 12, att: 10, end: 11, vit: 15, str: 13, dex: 12, int: 9, fth: 9, lck: 7 } },
        { name: 'Mercenary', level: 8, stats: { vgr: 11, att: 12, end: 11, vit: 10, str: 10, dex: 16, int: 10, fth: 8, lck: 9 } },
        { name: 'Warrior', level: 7, stats: { vgr: 14, att: 6, end: 12, vit: 11, str: 16, dex: 9, int: 8, fth: 9, lck: 11 } },
        { name: 'Herald', level: 9, stats: { vgr: 12, att: 10, end: 9, vit: 12, str: 12, dex: 11, int: 8, fth: 13, lck: 11 } },
        { name: 'Thief', level: 5, stats: { vgr: 10, att: 11, end: 10, vit: 9, str: 9, dex: 13, int: 10, fth: 8, lck: 14 } },
        { name: 'Assassin', level: 10, stats: { vgr: 10, att: 14, end: 11, vit: 10, str: 10, dex: 14, int: 11, fth: 9, lck: 10 } },
        { name: 'Sorcerer', level: 6, stats: { vgr: 9, att: 16, end: 9, vit: 7, str: 7, dex: 12, int: 16, fth: 7, lck: 12 } },
        { name: 'Pyromancer', level: 8, stats: { vgr: 11, att: 12, end: 10, vit: 8, str: 12, dex: 9, int: 14, fth: 14, lck: 7 } },
        { name: 'Cleric', level: 7, stats: { vgr: 10, att: 14, end: 9, vit: 7, str: 12, dex: 8, int: 7, fth: 16, lck: 13 } },
        { name: 'Deprived', level: 1, stats: { vgr: 10, att: 10, end: 10, vit: 10, str: 10, dex: 10, int: 10, fth: 10, lck: 10 } }
      ]
    }
  };

  function getAttunementForSlots(gameKey, slotsNeeded) {
    if (slotsNeeded <= 0) return 0;
    var bps = GAME_SPECS[gameKey].attBreakpoints;
    for (var i = 0; i < bps.length; i++) {
      if (bps[i][1] >= slotsNeeded) return bps[i][0];
    }
    return bps[bps.length - 1][0];
  }

  function countSlotsFromAtt(gameKey, attVal) {
    var bps = GAME_SPECS[gameKey].attBreakpoints;
    var count = 0;
    for (var i = 0; i < bps.length; i++) {
      if (attVal >= bps[i][0]) count = bps[i][1];
    }
    return count;
  }

  // Exact DS2 Agility formula: floor(80 + (ATN + 3*ADP)/4) up to 120, then floor(110 + (x - 120)/28)
  function calcDs2Agility(atn, adp) {
    var x = atn + 3 * adp;
    if (x <= 120) return Math.floor(80 + x / 4);
    return Math.min(120, Math.floor(110 + (x - 120) / 28));
  }

  function agilityIFrames(agl) {
    if (agl >= 116) return 16;
    if (agl >= 114) return 15;
    if (agl >= 111) return 14;
    if (agl >= 105) return 13;
    if (agl >= 99) return 12;
    if (agl >= 96) return 11;
    if (agl >= 92) return 10;
    if (agl >= 88) return 9;
    return 8;
  }

  function calcVitals(gameKey, stats) {
    if (gameKey === 'ds1') {
      var vit = stats.vit;
      var hp = vit <= 30 ? Math.round(400 + (vit - 8) * 31.8)
        : vit <= 50 ? Math.round(1100 + (vit - 30) * 20)
        : Math.round(1500 + (vit - 50) * 8);
      var end = stats.end;
      var stam = end <= 40 ? Math.round(80 + (end - 8) * 2.5) : 160;
      var load = Number((40 + end).toFixed(1));
      return { hp: hp, stam: stam, load: load, slots: countSlotsFromAtt('ds1', stats.att) };
    }
    if (gameKey === 'ds2') {
      var vgr = stats.vgr;
      var hp2 = 500 + Math.min(20, vgr) * 30 + Math.max(0, Math.min(50, vgr) - 20) * 20 + Math.max(0, vgr - 50) * 5;
      var end2 = stats.end;
      var stam2 = 80 + Math.min(20, end2) * 2 + Math.max(0, end2 - 20);
      var load2 = Number((38.5 + stats.vit * 1.5).toFixed(1));
      var agl = calcDs2Agility(stats.atn, stats.adp);
      return { hp: hp2, stam: stam2, load: load2, agl: agl, iframes: agilityIFrames(agl), slots: countSlotsFromAtt('ds2', stats.atn) };
    }
    // ds3
    var vgr3 = stats.vgr;
    var hp3 = vgr3 <= 27 ? Math.round(403 + (vgr3 - 10) * 35.1)
      : vgr3 <= 40 ? Math.round(1000 + (vgr3 - 27) * 16.4)
      : Math.round(1213 + (vgr3 - 40) * 4.5);
    var att3 = stats.att;
    var fp3 = att3 <= 35 ? Math.round(50 + (att3 - 6) * 7.8) : Math.round(276 + (att3 - 35) * 3.1);
    var end3 = stats.end;
    var stam3 = end3 <= 40 ? Math.round(88 + (end3 - 8) * 2.25) : Math.round(160 + (end3 - 40) * 0.4);
    var load3 = Number((40 + stats.vit).toFixed(1));
    return { hp: hp3, fp: fp3, stam: stam3, load: load3, slots: countSlotsFromAtt('ds3', stats.att) };
  }

  function analyzeLoadoutFocus(gameKey, handItems, spells, rings) {
    var req = { str: 0, dex: 0, int: 0, fth: 0 };
    var scaleScore = { str: 0, dex: 0, int: 0, fth: 0, lck: 0 };
    var slotsNeeded = 0;
    var totalWeight = 0;
    var hasFlynns = false;
    var needsLuck = false;

    handItems.forEach(function (it) {
      if (!it) return;
      totalWeight += it.weight || 0;
      var r = it.requirements || {};
      req.str = Math.max(req.str, r.str || 0);
      req.dex = Math.max(req.dex, r.dex || 0);
      req.int = Math.max(req.int, r.int || 0);
      req.fth = Math.max(req.fth, r.fth || 0);
      var sc = it.scaling || {};
      scaleScore.str += SCALE_RANK[sc.str] || 0;
      scaleScore.dex += SCALE_RANK[sc.dex] || 0;
      scaleScore.int += SCALE_RANK[sc.int] || 0;
      scaleScore.fth += SCALE_RANK[sc.fth] || 0;
      if (gameKey === 'ds3' && /anri|man-grub/i.test(it.name)) {
        needsLuck = true;
        scaleScore.lck += 14;
      } else if (gameKey === 'ds3' && /hollow|warden|bandit's knife|carthus/i.test(it.name)) {
        needsLuck = true;
        scaleScore.lck += 7;
      }
    });

    var hasSorcery = false;
    var hasMiracle = false;
    var hasPyro = false;
    var hasHexOrDark = false;

    spells.forEach(function (sp) {
      if (!sp) return;
      slotsNeeded += sp.slots || 1;
      var r = sp.requirements || {};
      req.int = Math.max(req.int, r.int || 0);
      req.fth = Math.max(req.fth, r.fth || 0);
      var sch = String(sp.school || sp.subType || '').toLowerCase();
      var spSorcery = sch.indexOf('sorcer') !== -1;
      var spMiracle = sch.indexOf('miracle') !== -1;
      var spPyro = sch.indexOf('pyro') !== -1;
      var spDark = sch.indexOf('hex') !== -1 || (sp.tags || []).indexOf('dark') !== -1;
      if (spSorcery) { hasSorcery = true; scaleScore.int += 3; }
      if (spMiracle) { hasMiracle = true; scaleScore.fth += 3; }
      if (spPyro) hasPyro = true;
      if (spDark) hasHexOrDark = true;
      if (spDark || (spPyro && gameKey !== 'ds1')) {
        scaleScore.int += 2;
        scaleScore.fth += 2;
      }
    });

    rings.forEach(function (r) {
      if (r && /flynn/i.test(r.name)) hasFlynns = true;
    });

    var ranked = ['str', 'dex', 'int', 'fth', 'lck'].sort(function (a, b) {
      return scaleScore[b] - scaleScore[a];
    });
    var primary = scaleScore[ranked[0]] > 0 ? ranked[0] : 'str';
    var secondary = (scaleScore[ranked[1]] >= 2 && ranked[1] !== primary) ? ranked[1] : null;
    if ((hasHexOrDark || (hasPyro && gameKey === 'ds3')) && !secondary) {
      secondary = primary === 'int' ? 'fth' : 'int';
    }

    return {
      req: req,
      slotsNeeded: slotsNeeded,
      totalWeight: totalWeight,
      hasFlynns: hasFlynns,
      needsLuck: needsLuck,
      primary: primary,
      secondary: secondary,
      isCaster: spells.length >= 2 || primary === 'int' || primary === 'fth'
    };
  }

  function pickOptimalClass(gameKey, classes, reqs, attNeeded, primary, secondary, needsLuck) {
    var attKey = gameKey === 'ds2' ? 'atn' : 'att';
    var best = classes[0];
    var bestCost = 9999;

    classes.forEach(function (cls) {
      var st = cls.stats;
      var needed = cls.level;
      ['str', 'dex', 'int', 'fth'].forEach(function (k) {
        if (reqs[k] > st[k]) needed += reqs[k] - st[k];
      });
      if (attNeeded > st[attKey]) needed += attNeeded - st[attKey];

      // Penalize dead stats (RES in DS1, unused INT/FTH, or unused LCK in DS3)
      var waste = 0;
      if (gameKey === 'ds1') waste += st.res * 0.6;
      if (primary !== 'int' && secondary !== 'int' && reqs.int === 0) waste += st.int * 0.4;
      if (primary !== 'fth' && secondary !== 'fth' && reqs.fth === 0) waste += st.fth * 0.4;
      if (gameKey === 'ds3' && !needsLuck) waste += st.lck * 0.5;

      var score = needed + waste * 0.25;
      if (score < bestCost) {
        bestCost = score;
        best = cls;
      }
    });
    return best;
  }

  function allocate(params) {
    var gameKey = params.gameKey || 'ds3';
    var spec = GAME_SPECS[gameKey];
    var targetLevel = Math.max(spec.minSlider, Math.min(spec.maxSlider, Math.round(Number(params.targetLevel) || spec.defaultLevel)));
    var twoHanded = Boolean(params.twoHanded);

    var focus = analyzeLoadoutFocus(gameKey, params.handItems || [], params.spells || [], params.rings || []);
    var reqs = Object.assign({}, focus.req);
    if (twoHanded && reqs.str > 0) {
      reqs.str = gameKey === 'ds2' ? Math.ceil(reqs.str / 2) : Math.ceil(reqs.str / 1.5);
    }

    var attKey = gameKey === 'ds2' ? 'atn' : 'att';
    var attNeeded = getAttunementForSlots(gameKey, focus.slotsNeeded);

    var chosenClass = params.className
      ? (spec.classes.find(function (c) { return c.name === params.className; }) || null)
      : null;
    if (!chosenClass) {
      chosenClass = pickOptimalClass(gameKey, spec.classes, reqs, attNeeded, focus.primary, focus.secondary, focus.needsLuck);
    }

    var stats = Object.assign({}, chosenClass.stats);

    // 1. Meet hard requirements first
    ['str', 'dex', 'int', 'fth'].forEach(function (k) {
      if (reqs[k] > stats[k]) stats[k] = Math.min(99, reqs[k]);
    });
    if (attNeeded > stats[attKey]) {
      stats[attKey] = Math.min(99, attNeeded);
    }

    function currentSL() {
      var sl = chosenClass.level;
      spec.statOrder.forEach(function (k) {
        sl += (stats[k] - chosenClass.stats[k]);
      });
      return sl;
    }

    var minSL = currentSL();
    var remaining = Math.max(0, targetLevel - minSL);

    function invest(statKey, cap) {
      if (remaining <= 0) return;
      var target = Math.min(99, Math.max(stats[statKey], Math.round(cap)));
      if (stats[statKey] >= target) return;
      var add = Math.min(remaining, target - stats[statKey]);
      stats[statKey] += add;
      remaining -= add;
    }

    // 2. Game-specific softcap & breakpoint allocation
    if (gameKey === 'ds1') {
      var vitTarget1 = targetLevel >= 110 ? 45 : targetLevel >= 80 ? 35 : 30;
      var endTarget1 = targetLevel >= 100 ? 40 : targetLevel >= 70 ? 30 : 22;
      var priCap1 = (focus.primary === 'str' && twoHanded) ? 27 : 40;

      invest('vit', 30);
      invest('end', Math.min(30, endTarget1));
      invest(focus.primary, priCap1);
      invest('vit', vitTarget1);
      invest('end', endTarget1);
      if (focus.secondary) invest(focus.secondary, (focus.secondary === 'str' && twoHanded) ? 27 : 40);
      if (focus.primary === 'str' && twoHanded) invest('str', 40);
      if (focus.primary === 'int') invest('int', 44);
      if (focus.primary === 'fth') invest('fth', 50);
      if (focus.isCaster) invest('att', 23);
      invest('vit', 50);
      invest('end', 40);
      invest(focus.primary, 50);
      // Overflow past softcaps — NEVER touch RES unless all other 7 stats hit 99
      ['vit', 'end', focus.primary, focus.secondary || 'str', 'dex', 'int', 'fth', 'att', 'res'].forEach(function (k) {
        invest(k, 99);
      });
    } else if (gameKey === 'ds2') {
      var aglTarget = targetLevel >= 130 ? 105 : targetLevel >= 85 ? 99 : 96;
      var neededX = (aglTarget - 80) * 4;
      var adpForAgl = Math.max(stats.adp, Math.ceil((neededX - stats.atn) / 3));
      var vitCap2 = focus.hasFlynns ? 14 : (targetLevel >= 140 ? 22 : 15);

      invest('vgr', 20);
      invest('adp', Math.min(24, adpForAgl));
      invest('end', 20);
      invest('adp', adpForAgl);
      invest(focus.primary, (focus.primary === 'int' || focus.primary === 'fth') && focus.secondary ? 30 : 40);
      if (focus.secondary) invest(focus.secondary, 30);
      invest('vgr', targetLevel >= 130 ? 50 : 35);
      invest('vit', vitCap2);
      invest(focus.primary, 50);
      if (focus.secondary) invest(focus.secondary, 40);
      if (focus.isCaster) invest('atn', 30);
      invest('end', 35);
      invest('vgr', 50);
      [focus.primary, focus.secondary || 'str', 'end', 'vgr', 'atn', 'adp', focus.hasFlynns ? null : 'vit'].filter(Boolean).forEach(function (k) {
        invest(k, 99);
      });
      if (remaining > 0) invest('vit', 99);
    } else {
      // DS3
      var vgrTarget3 = targetLevel >= 115 ? 40 : targetLevel >= 80 ? 35 : 27;
      var endTarget3 = targetLevel >= 115 ? 35 : targetLevel >= 80 ? 28 : 22;
      var priCap3 = (focus.primary === 'str' && twoHanded) ? 40 : (focus.primary === 'int' || focus.primary === 'fth') ? (focus.secondary ? 40 : 60) : 40;

      invest('vgr', 27);
      invest('end', Math.min(26, endTarget3));
      invest(focus.primary, 40);
      invest('vgr', vgrTarget3);
      invest('end', endTarget3);
      if (focus.secondary) invest(focus.secondary, 40);
      if (focus.needsLuck) invest('lck', 40);
      invest('vit', Math.min(25, Math.max(stats.vit, Math.round(12 + focus.totalWeight * 0.55))));
      invest(focus.primary, priCap3);
      if (focus.primary === 'str' && !twoHanded) invest('str', 66);
      if (focus.primary === 'dex') invest('dex', 60);
      if (focus.isCaster) invest('att', 30);
      invest('vgr', 44);
      invest('end', 40);
      [focus.primary, focus.secondary || 'dex', 'vgr', 'end', 'vit', 'att', focus.needsLuck ? 'lck' : null].filter(Boolean).forEach(function (k) {
        invest(k, 99);
      });
      if (remaining > 0) invest('lck', 99);
    }

    var actualLevel = currentSL();
    var vitals = calcVitals(gameKey, stats);
    var soulsNeeded = calcTotalSouls(chosenClass.level, actualLevel);

    var notes = [];
    if (minSL > targetLevel) {
      notes.push({
        level: 'warn',
        text: 'Equipped gear/spell requirements push minimum Soul Level to SL ' + minSL + ' (+' + (minSL - targetLevel) + ' above target SL ' + targetLevel + ').'
      });
    }

    if (gameKey === 'ds1') {
      notes.push({ level: 'good', text: 'Resistance kept at base (' + stats.res + ') — RES grants negligible defense compared to VIT or END.' });
      if (stats.vit >= 50) notes.push({ level: 'good', text: 'Vitality hits the 50 soft cap (' + vitals.hp.toLocaleString() + ' HP).' });
      else if (stats.vit >= 30) notes.push({ level: 'good', text: 'Vitality reaches the 30 major soft cap (' + vitals.hp.toLocaleString() + ' HP).' });
      if (stats.end >= 40) notes.push({ level: 'good', text: 'Endurance reaches the 40 Stamina hard cap (160 Stamina).' });
    } else if (gameKey === 'ds2') {
      notes.push({
        level: vitals.agl >= 96 ? 'good' : 'warn',
        text: 'Agility reaches ' + vitals.agl + ' AGL (' + vitals.iframes + ' rolling i-frames; Estus speed caps at 100 AGL).'
      });
      if (focus.hasFlynns) {
        notes.push({ level: 'tip', text: 'Flynn’s Ring equipped — Vitality capped at ' + stats.vit + ' (keep max Equip Load <= 60.0 for full +50 AR).' });
      }
      if (stats.vgr >= 50) notes.push({ level: 'good', text: 'Vigor reaches the 50 major HP soft cap (' + vitals.hp.toLocaleString() + ' HP).' });
    } else {
      if (stats.vgr >= 40) notes.push({ level: 'good', text: 'Vigor hits the 40 endgame soft cap (' + vitals.hp.toLocaleString() + ' unembered HP).' });
      else if (stats.vgr >= 27) notes.push({ level: 'good', text: 'Vigor reaches the 27 milestone (1,000 unembered HP).' });
      if (!focus.needsLuck) {
        notes.push({ level: 'tip', text: 'Luck kept at base (' + stats.lck + ') — invest in LCK only for Hollow or Anri’s Straight Sword setups.' });
      }
    }

    if (twoHanded && stats.str > 0) {
      var effStr = gameKey === 'ds2' ? stats.str * 2 : Math.floor(stats.str * 1.5);
      notes.push({ level: 'tip', text: 'Two-handing raises effective Strength from ' + stats.str + ' to ' + effStr + '.' });
    }

    return {
      gameKey: gameKey,
      spec: spec,
      recommendedClass: chosenClass,
      targetLevel: targetLevel,
      actualLevel: actualLevel,
      minRequiredLevel: minSL,
      soulsNeeded: soulsNeeded,
      stats: stats,
      primaryStat: focus.primary,
      secondaryStat: focus.secondary,
      vitals: vitals,
      notes: notes
    };
  }

  function getStatCapStatus(gameKey, statKey, val) {
    var meta = GAME_SPECS[gameKey].statMeta[statKey];
    if (gameKey === 'ds1' && statKey === 'res') {
      return val > 15
        ? { tier: 'diminishing', label: 'Wasted RES' }
        : { tier: 'base', label: 'Keep Base' };
    }
    if (gameKey === 'ds3' && statKey === 'lck' && val <= 16) {
      return { tier: 'base', label: 'Base / Hollow' };
    }
    if (val > meta.majorCap + 10) {
      return { tier: 'diminishing', label: 'Over Cap (>' + meta.majorCap + ')' };
    }
    if (val >= meta.majorCap) {
      return { tier: 'softcap', label: 'Soft Cap (' + meta.majorCap + ')' };
    }
    if (val >= meta.firstCap) {
      return { tier: 'growing', label: 'Strong (' + meta.firstCap + '+)' };
    }
    return { tier: 'base', label: 'Below ' + meta.firstCap };
  }

  function evaluateDirectStats(params) {
    var gameKey = params.gameKey || 'ds3';
    var spec = GAME_SPECS[gameKey];
    var twoHanded = Boolean(params.twoHanded);
    var focus = analyzeLoadoutFocus(gameKey, params.handItems || [], params.spells || [], params.rings || []);
    var reqs = Object.assign({}, focus.req);
    if (twoHanded && reqs.str > 0) {
      reqs.str = gameKey === 'ds2' ? Math.ceil(reqs.str / 2) : Math.ceil(reqs.str / 1.5);
    }
    var attKey = gameKey === 'ds2' ? 'atn' : 'att';
    var attNeeded = getAttunementForSlots(gameKey, focus.slotsNeeded);

    var chosenClass = params.className
      ? (spec.classes.find(function (c) { return c.name === params.className; }) || null)
      : null;
    if (!chosenClass) {
      chosenClass = pickOptimalClass(gameKey, spec.classes, reqs, attNeeded, focus.primary, focus.secondary, focus.needsLuck);
    }

    var stats = {};
    var actualLevel = chosenClass.level;
    spec.statOrder.forEach(function (k) {
      var baseVal = chosenClass.stats[k];
      var rawVal = params.stats && params.stats[k] != null ? Number(params.stats[k]) : baseVal;
      var clamped = Math.max(baseVal, Math.min(99, Math.round(isNaN(rawVal) ? baseVal : rawVal)));
      stats[k] = clamped;
      actualLevel += (clamped - baseVal);
    });

    var vitals = calcVitals(gameKey, stats);
    var soulsNeeded = calcTotalSouls(chosenClass.level, actualLevel);

    var notes = [];
    if (gameKey === 'ds1') {
      if (stats.res > chosenClass.stats.res) {
        notes.push({ level: 'warn', text: 'Resistance is at ' + stats.res + ' (+' + (stats.res - chosenClass.stats.res) + ' above base) — move those points into VIT or END.' });
      } else {
        notes.push({ level: 'good', text: 'Resistance kept at base (' + stats.res + ') — RES grants negligible defense compared to VIT or END.' });
      }
      if (stats.vit >= 50) notes.push({ level: 'good', text: 'Vitality hits the 50 soft cap (' + vitals.hp.toLocaleString() + ' HP).' });
      else if (stats.vit >= 30) notes.push({ level: 'good', text: 'Vitality reaches the 30 major soft cap (' + vitals.hp.toLocaleString() + ' HP).' });
      if (stats.end >= 40) notes.push({ level: 'good', text: 'Endurance reaches the 40 Stamina hard cap (160 Stamina).' });
    } else if (gameKey === 'ds2') {
      notes.push({
        level: vitals.agl >= 96 ? 'good' : 'warn',
        text: 'Agility is ' + vitals.agl + ' AGL (' + vitals.iframes + ' rolling i-frames; Estus speed caps at 100 AGL).'
      });
      if (focus.hasFlynns && stats.vit > 14) {
        notes.push({ level: 'warn', text: 'Flynn’s Ring equipped with ' + stats.vit + ' VIT — drop VIT to <= 14 for full +50 AR.' });
      } else if (focus.hasFlynns) {
        notes.push({ level: 'good', text: 'Flynn’s Ring optimal: Vitality at ' + stats.vit + ' (<= 14).' });
      }
    } else {
      if (stats.vgr >= 40) notes.push({ level: 'good', text: 'Vigor hits the 40 endgame soft cap (' + vitals.hp.toLocaleString() + ' unembered HP).' });
      else if (stats.vgr >= 27) notes.push({ level: 'good', text: 'Vigor reaches the 27 milestone (1,000 unembered HP).' });
      if (!focus.needsLuck && stats.lck > chosenClass.stats.lck + 3) {
        notes.push({ level: 'warn', text: 'Luck is ' + stats.lck + ' without a Hollow/Anri weapon — reallocate into VGR or primary scaling.' });
      }
    }

    if (twoHanded && stats.str > 0) {
      var effStr = gameKey === 'ds2' ? stats.str * 2 : Math.floor(stats.str * 1.5);
      notes.push({ level: 'tip', text: 'Two-handing raises effective Strength from ' + stats.str + ' to ' + effStr + '.' });
    }

    return {
      gameKey: gameKey,
      spec: spec,
      recommendedClass: chosenClass,
      targetLevel: params.targetLevel || actualLevel,
      actualLevel: actualLevel,
      minRequiredLevel: actualLevel,
      soulsNeeded: soulsNeeded,
      stats: stats,
      primaryStat: focus.primary,
      secondaryStat: focus.secondary,
      focus: focus,
      vitals: vitals,
      notes: notes
    };
  }

  function suggestFix(params) {
    var current = evaluateDirectStats(params);
    var gameKey = current.gameKey;
    var spec = current.spec;
    var twoHanded = Boolean(params.twoHanded);
    var baseStats = current.recommendedClass.stats;
    var focus = current.focus || analyzeLoadoutFocus(gameKey, params.handItems || [], params.spells || [], params.rings || []);

    var nextStats = Object.assign({}, current.stats);
    var pool = 0;

    function trimStatTo(k, ceiling) {
      var minAllowed = baseStats[k];
      var target = Math.max(minAllowed, Math.min(99, Math.round(ceiling)));
      if (nextStats[k] > target) {
        pool += (nextStats[k] - target);
        nextStats[k] = target;
      }
    }

    function raiseStatTo(k, targetVal) {
      var target = Math.min(99, Math.max(baseStats[k], Math.round(targetVal)));
      if (nextStats[k] < target) {
        var need = target - nextStats[k];
        if (pool > 0) {
          pool = Math.max(0, pool - need);
        }
        nextStats[k] = target;
      }
    }

    function investFromPool(k, cap) {
      if (pool <= 0) return;
      var target = Math.min(99, Math.max(nextStats[k], Math.round(cap)));
      if (nextStats[k] >= target) return;
      var add = Math.min(pool, target - nextStats[k]);
      nextStats[k] += add;
      pool -= add;
    }

    // 1. Reclaim only genuine waste or broken caps — never strip reasonable secondary weapon variety (e.g. DEX for bows)
    if (gameKey === 'ds1') {
      trimStatTo('res', baseStats.res);
    } else if (gameKey === 'ds2' && focus.hasFlynns) {
      trimStatTo('vit', 14);
    } else if (gameKey === 'ds3' && !focus.needsLuck && nextStats.lck > baseStats.lck + 3) {
      trimStatTo('lck', baseStats.lck);
    }

    // Trim only severe diminishing-return over-investment beyond practical caps
    var overCaps = gameKey === 'ds1'
      ? { vit: 50, end: 40, str: 50, dex: 50, int: 50, fth: 50, att: 34 }
      : gameKey === 'ds2'
        ? { vgr: 50, end: 40, vit: 49, atn: 40, str: 50, dex: 50, adp: 39, int: 55, fth: 55 }
        : { vgr: 44, end: 40, vit: 40, att: 35, str: 66, dex: 65, int: 60, fth: 60, lck: 50 };

    spec.statOrder.forEach(function (k) {
      if (overCaps[k] && nextStats[k] > overCaps[k]) {
        trimStatTo(k, overCaps[k]);
      }
    });

    // 2. Fix real blockers first: item/spell requirements (accounting for 2H effective STR) & Attunement slots
    var req = focus.req || { str: 0, dex: 0, int: 0, fth: 0 };
    var minStrNeed = req.str || 0;
    if (twoHanded && minStrNeed > 0) {
      minStrNeed = gameKey === 'ds2' ? Math.ceil(minStrNeed / 2) : Math.ceil(minStrNeed / 1.5);
    }
    raiseStatTo('str', minStrNeed);
    raiseStatTo('dex', req.dex || 0);
    raiseStatTo('int', req.int || 0);
    raiseStatTo('fth', req.fth || 0);

    var attKey = gameKey === 'ds2' ? 'atn' : 'att';
    var attNeeded = getAttunementForSlots(gameKey, focus.slotsNeeded || 0);
    if (attNeeded > 0) {
      raiseStatTo(attKey, attNeeded);
    }

    // 3. Fix critical game fundamentals
    if (gameKey === 'ds2') {
      // Hit 96 AGL minimum (11 rolling i-frames), or 99 AGL if reclaimed pool allows
      var curAgl = calcDs2Agility(nextStats.atn, nextStats.adp);
      if (curAgl < 96) {
        var x96 = (96 - 80) * 4;
        var adp96 = Math.ceil((x96 - nextStats.atn) / 3);
        raiseStatTo('adp', adp96);
      }
    }

    var hpKey = gameKey === 'ds1' ? 'vit' : 'vgr';
    var hpFloor = gameKey === 'ds2' ? 20 : 27;
    if (current.actualLevel >= 60 && nextStats[hpKey] < hpFloor) {
      raiseStatTo(hpKey, hpFloor);
    }

    // 4. Reinvest any remaining reclaimed points into survival, endurance, and primary scaling
    if (pool > 0) {
      var hpTarget = gameKey === 'ds1' ? 40 : gameKey === 'ds2' ? 40 : 38;
      var endKey = 'end';
      var endTarget = gameKey === 'ds2' ? 20 : 30;
      investFromPool(hpKey, hpTarget);
      if (gameKey === 'ds2') {
        var x99 = (99 - 80) * 4;
        var adp99 = Math.ceil((x99 - nextStats.atn) / 3);
        investFromPool('adp', adp99);
      }
      investFromPool(endKey, endTarget);
      if (focus.primary && !(gameKey === 'ds2' && focus.hasFlynns && focus.primary === 'vit')) {
        investFromPool(focus.primary, spec.statMeta[focus.primary].majorCap);
      }
      if (focus.secondary) {
        investFromPool(focus.secondary, spec.statMeta[focus.secondary].majorCap);
      }
      investFromPool(hpKey, spec.statMeta[hpKey].majorCap);
      investFromPool(endKey, gameKey === 'ds2' ? 35 : 40);
      if (focus.primary) investFromPool(focus.primary, 60);
    }

    var newLevel = current.recommendedClass.level;
    var changes = [];
    spec.statOrder.forEach(function (k) {
      var fromVal = current.stats[k];
      var toVal = nextStats[k];
      newLevel += (toVal - baseStats[k]);
      if (fromVal !== toVal) {
        changes.push({
          stat: k,
          short: spec.statMeta[k].short,
          from: fromVal,
          to: toVal,
          delta: toVal - fromVal
        });
      }
    });

    var summary = changes.length === 0
      ? 'No blockers or wasted points detected — your build already meets requirements with sensible stat variety.'
      : 'Applied practical fixes (' +
        changes.map(function (c) { return c.short + ' ' + (c.delta > 0 ? '+' : '') + c.delta; }).join(', ') +
        ') at SL ' + newLevel + '.';

    return {
      fixedStats: nextStats,
      newLevel: newLevel,
      changes: changes,
      summary: summary
    };
  }

  global.SBAllocator = {
    GAME_SPECS: GAME_SPECS,
    allocate: allocate,
    evaluateDirectStats: evaluateDirectStats,
    suggestFix: suggestFix,
    getStatCapStatus: getStatCapStatus,
    calcDs2Agility: calcDs2Agility,
    calcVitals: calcVitals,
    calcTotalSouls: calcTotalSouls
  };
})(window);
