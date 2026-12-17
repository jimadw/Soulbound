(function (global) {
  'use strict';

  var SCALE_WEIGHT = { S: 1.0, A: 0.84, B: 0.66, C: 0.48, D: 0.30, E: 0.16, '-': 0 };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, Math.round(val)));
  }

  function buildLookup(bundle) {
    var byId = Object.create(null);
    if (!bundle) return byId;
    ['weapons', 'rings', 'spells', 'armor', 'bosses'].forEach(function (cat) {
      (bundle[cat] || []).forEach(function (item) {
        byId[item.id] = item;
      });
    });
    return byId;
  }

  function canCastSchool(school, catalysts, gameKey) {
    var s = String(school || '').toLowerCase();
    if (!catalysts.length) return false;
    return catalysts.some(function (cat) {
      var tags = cat.tags || [];
      var sub = String(cat.subType || '').toLowerCase();
      if (s.indexOf('sorcer') !== -1) {
        return tags.indexOf('sorcery-catalyst') !== -1 || /staff|catalyst/.test(sub);
      }
      if (s.indexOf('miracle') !== -1) {
        return tags.indexOf('miracle-catalyst') !== -1 || /talisman|chime/.test(sub);
      }
      if (s.indexOf('pyromanc') !== -1) {
        return tags.indexOf('pyro-catalyst') !== -1 || /pyromancy|flame/.test(sub) || /demon's scar|parting/.test(cat.name.toLowerCase());
      }
      if (s.indexOf('hex') !== -1) {
        return tags.indexOf('hex-catalyst') !== -1 || /staff|chime/.test(sub);
      }
      return gameKey === 'ds3' && /chime|talisman|staff/.test(sub);
    });
  }

  function inferArchetype(weapons, shields, catalysts, castableSpells, stats, elemChannels) {
    if (!weapons.length && !castableSpells.length) return 'Unarmed Adventurer';
    if (castableSpells.length >= 2 && weapons.length === 0) {
      if (elemChannels.Dark) return 'Abyssal / Dark Caster';
      if (elemChannels.Fire) return 'Pyromancer Sage';
      if (elemChannels.Lightning) return 'Sunlight Cleric';
      return 'Dragon School Sorcerer';
    }
    if (castableSpells.length >= 1 && weapons.length >= 1) {
      if (elemChannels.Lightning) return 'Faith Paladin';
      if (elemChannels.Dark) return 'Hexblade / Dark Knight';
      if (elemChannels.Fire) return 'Chaos Pyroblade';
      return 'Arcane Spellblade';
    }
    if (stats.str >= 34 && stats.dex >= 34) return shields.length ? 'Quality Knight' : 'Quality Vanguard';
    if (stats.str >= 36) return 'Heavy Strength Vanguard';
    if (stats.dex >= 36) return 'Dexterity Duelist';
    return shields.length ? 'Sword & Board Sentinel' : 'Balanced Wanderer';
  }

  function evaluateBuild(gameKey, evalState, bundle) {
    var byId = buildLookup(bundle);
    var slots = evalState.slots || {};
    var ringLimit = gameKey === 'ds1' ? 2 : 4;

    var slotKeys = ['rh1', 'rh2', 'lh1', 'lh2'];
    var handItems = slotKeys.map(function (k) { return byId[slots[k]] || null; }).filter(Boolean);
    var weapons = handItems.filter(function (i) { return i.slotGroup === 'weapon'; });
    var shields = handItems.filter(function (i) { return i.slotGroup === 'shield'; });
    var catalysts = handItems.filter(function (i) { return i.slotGroup === 'catalyst'; });

    var rings = (evalState.rings || []).slice(0, ringLimit).map(function (id) { return byId[id] || null; }).filter(Boolean);
    var spells = (evalState.spells || []).map(function (id) { return byId[id] || null; }).filter(Boolean);

    var allocParams = {
      gameKey: gameKey,
      targetLevel: evalState.targetLevel,
      twoHanded: evalState.twoHanded,
      className: evalState.startingClass,
      stats: evalState.stats,
      handItems: handItems,
      spells: spells,
      rings: rings
    };

    var allocation = global.SBAllocator ? global.SBAllocator.evaluateDirectStats(allocParams) : null;
    var fix = global.SBAllocator ? global.SBAllocator.suggestFix(allocParams) : { changes: [], summary: '', fixedStats: {}, newLevel: 0 };

    var fullStats = allocation ? allocation.stats : (evalState.stats || {});
    var stats = {
      str: fullStats.str || 16,
      dex: fullStats.dex || 14,
      int: fullStats.int || 10,
      fth: fullStats.fth || 10
    };

    var twoHanded = Boolean(evalState.twoHanded);
    var effStr = twoHanded ? (gameKey === 'ds2' ? stats.str * 2 : Math.floor(stats.str * 1.5)) : stats.str;

    var maxReq = { str1h: 0, str2h: 0, dex: 0, int: 0, fth: 0 };
    handItems.concat(spells).forEach(function (item) {
      var r = item.requirements || {};
      if (item.category === 'weapon' && item.slotGroup === 'weapon') {
        maxReq.str2h = Math.max(maxReq.str2h, r.str || 0);
      } else {
        maxReq.str1h = Math.max(maxReq.str1h, r.str || 0);
      }
      maxReq.dex = Math.max(maxReq.dex, r.dex || 0);
      maxReq.int = Math.max(maxReq.int, r.int || 0);
      maxReq.fth = Math.max(maxReq.fth, r.fth || 0);
    });

    var reqCheckItems = [];
    var needStrEff = maxReq.str2h;
    var needStr1h = maxReq.str1h;
    if (needStrEff > 0 || needStr1h > 0) {
      var strMet = effStr >= needStrEff && stats.str >= needStr1h;
      var shownReqStr = Math.max(needStrEff, needStr1h);
      var shownEffStr = needStrEff >= needStr1h ? effStr : stats.str;
      var minStrFor2h = gameKey === 'ds2' ? Math.ceil(needStrEff / 2) : Math.ceil(needStrEff / 1.5);
      var deficitStr = Math.max(0, needStr1h - stats.str, twoHanded ? minStrFor2h - stats.str : needStrEff - stats.str);
      reqCheckItems.push({
        stat: 'str',
        short: 'STR',
        required: shownReqStr,
        effective: shownEffStr,
        met: strMet,
        deficit: strMet ? 0 : deficitStr
      });
    }
    [['dex', 'DEX'], ['int', 'INT'], ['fth', 'FTH']].forEach(function (pair) {
      var k = pair[0];
      if (maxReq[k] > 0) {
        var met = stats[k] >= maxReq[k];
        reqCheckItems.push({
          stat: k,
          short: pair[1],
          required: maxReq[k],
          effective: stats[k],
          met: met,
          deficit: met ? 0 : (maxReq[k] - stats[k])
        });
      }
    });
    var reqCheck = {
      items: reqCheckItems,
      allMet: reqCheckItems.every(function (x) { return x.met; }),
      totalDeficit: reqCheckItems.reduce(function (sum, x) { return sum + x.deficit; }, 0)
    };

    var warnings = [];
    var tips = [];
    var synergies = [];

    if (weapons.length === 0 && spells.length === 0) {
      return {
        empty: true,
        archetype: 'Empty Loadout',
        score: 0,
        grade: 'D',
        stats: fullStats,
        effectiveStr: effStr,
        reqCheck: reqCheck,
        allocation: allocation,
        fix: fix,
        bars: { offense: 0, coverage: 0, spellUtility: 0, cohesion: 0 },
        elementalMatchups: [],
        bossMatchups: { strong: [], moderate: [], weak: [] },
        synergies: [],
        warnings: ['Equip at least one weapon or offensive spell to evaluate your build.'],
        tips: ['Pick a primary weapon in Right Hand 1 or load a Boss Counter preset from the Bosses tab.']
      };
    }

    // Stat requirements check (against full editable stats!)
    var reqViolations = [];
    handItems.concat(spells).forEach(function (item) {
      var req = item.requirements || {};
      var missing = [];
      var checkStr = item.category === 'weapon' && item.slotGroup === 'weapon' ? effStr : stats.str;
      if ((req.str || 0) > checkStr) missing.push('STR ' + req.str + ' (eff ' + checkStr + ')');
      if ((req.dex || 0) > stats.dex) missing.push('DEX ' + req.dex + ' (have ' + stats.dex + ')');
      if ((req.int || 0) > stats.int) missing.push('INT ' + req.int + ' (have ' + stats.int + ')');
      if ((req.fth || 0) > stats.fth) missing.push('FTH ' + req.fth + ' (have ' + stats.fth + ')');
      if (missing.length) reqViolations.push(item.name + ' needs ' + missing.join(', '));
    });
    if (reqViolations.length) {
      warnings.push('Missing stat requirements: ' + reqViolations.slice(0, 3).join(' · '));
    }

    // Attunement spell slots check
    var slotsNeeded = spells.reduce(function (sum, sp) { return sum + (sp.slots || 1); }, 0);
    var slotsAvailable = allocation ? allocation.vitals.slots : 0;
    if (slotsNeeded > slotsAvailable) {
      warnings.push('Insufficient Attunement slots: equipped spells need ' + slotsNeeded + ' slots, current ' + (gameKey === 'ds2' ? 'ATN' : 'ATT') + ' grants ' + slotsAvailable + '.');
    }

    // Game-specific stat diagnostics
    if (gameKey === 'ds1' && allocation && fullStats.res > allocation.recommendedClass.stats.res) {
      warnings.push('Resistance (' + fullStats.res + ') has points above starting base — move into VIT or END.');
    }
    if (gameKey === 'ds2' && allocation && allocation.vitals.agl < 96) {
      warnings.push('Low Agility (' + allocation.vitals.agl + ' AGL) — raise ADP/ATN to reach 96+ AGL (11+ roll i-frames).');
    }
    if (gameKey === 'ds2' && allocation && allocation.focus && allocation.focus.hasFlynns && fullStats.vit > 14) {
      warnings.push('Flynn’s Ring penalty: ' + fullStats.vit + ' VIT exceeds 14 cap.');
    }
    if (allocation) {
      var hpStat = gameKey === 'ds1' ? fullStats.vit : fullStats.vgr;
      var hpSoftMin = gameKey === 'ds2' ? 20 : 27;
      if (allocation.actualLevel >= 60 && hpStat < hpSoftMin) {
        warnings.push('Low survivability at SL ' + allocation.actualLevel + ': raise ' + (gameKey === 'ds1' ? 'VIT' : 'VGR') + ' toward ' + hpSoftMin + '+.');
      }
    }

    // Catalyst check
    var uncastable = [];
    var castableSpells = [];
    spells.forEach(function (sp) {
      if (canCastSchool(sp.school || sp.subType, catalysts, gameKey)) {
        castableSpells.push(sp);
      } else {
        uncastable.push(sp.name + ' (' + (sp.school || sp.subType) + ')');
      }
    });
    if (uncastable.length) {
      warnings.push('Uncastable spells — equip a matching catalyst/chime/flame for: ' + uncastable.join(', '));
    }

    // 1. Offense Score
    var bestWeaponScore = 0;
    weapons.forEach(function (w) {
      var d = w.damage || {};
      var baseTotal = (d.physical || 0) + (d.magic || 0) + (d.fire || 0) + (d.lightning || 0) + (gameKey === 'ds1' ? 0 : (d.dark || 0));
      var sc = w.scaling || {};
      var scaleSum =
        (SCALE_WEIGHT[sc.str] || 0) * Math.min(1, effStr / 40) +
        (SCALE_WEIGHT[sc.dex] || 0) * Math.min(1, stats.dex / 40) +
        (SCALE_WEIGHT[sc.int] || 0) * Math.min(1, stats.int / 40) +
        (SCALE_WEIGHT[sc.fth] || 0) * Math.min(1, stats.fth / 40);
      var wScore = Math.min(78, (baseTotal / 3.2) + scaleSum * 26);
      if (wScore > bestWeaponScore) bestWeaponScore = wScore;
    });

    var offensiveRingBonus = 0;
    rings.forEach(function (r) {
      var t = r.tags || [];
      if (t.indexOf('offense') !== -1) offensiveRingBonus += 8;
      if ((t.indexOf('sorcery-boost') !== -1 || t.indexOf('miracle-boost') !== -1 || t.indexOf('pyro-boost') !== -1) && castableSpells.length) {
        offensiveRingBonus += 8;
      }
    });
    var spellDamageBonus = castableSpells.some(function (s) {
      return (s.tags || []).indexOf('buff') !== -1 || s.damage.magic > 0 || s.damage.fire > 0 || s.damage.lightning > 0 || s.damage.dark > 0;
    }) ? 13 : 0;

    var offenseBar = clamp(bestWeaponScore + Math.min(18, offensiveRingBonus) + spellDamageBonus - reqViolations.length * 10, 15, 100);

    // 2. Elemental & Damage Coverage
    var physTypes = {};
    var elemChannels = {};
    var auxChannels = {};

    weapons.forEach(function (w) {
      var atk = String(w.atkType || 'Standard').toLowerCase();
      if (/strike/.test(atk)) physTypes.Strike = true;
      if (/slash/.test(atk)) physTypes.Slash = true;
      if (/thrust|pierce/.test(atk)) physTypes.Thrust = true;
      if (!physTypes.Strike && !physTypes.Slash && !physTypes.Thrust) physTypes.Standard = true;

      var d = w.damage || {};
      if ((d.physical || 0) > 0) elemChannels.Physical = true;
      if ((d.magic || 0) > 0) elemChannels.Magic = true;
      if ((d.fire || 0) > 0) elemChannels.Fire = true;
      if ((d.lightning || 0) > 0) elemChannels.Lightning = true;
      if (gameKey !== 'ds1' && (d.dark || 0) > 0) elemChannels.Dark = true;
      if ((d.aux && d.aux.bleed) > 0) auxChannels.Bleed = true;
      if ((d.aux && d.aux.poison) > 0) auxChannels.Poison = true;
      if ((d.aux && d.aux.frost) > 0) auxChannels.Frost = true;
    });

    castableSpells.forEach(function (sp) {
      var d = sp.damage || {};
      if ((d.magic || 0) > 0) elemChannels.Magic = true;
      if ((d.fire || 0) > 0) elemChannels.Fire = true;
      if ((d.lightning || 0) > 0) elemChannels.Lightning = true;
      if (gameKey !== 'ds1' && (d.dark || 0) > 0) elemChannels.Dark = true;
      if (/bleed|gnaw/i.test(sp.name)) auxChannels.Bleed = true;
      if (/frost|snap freeze/i.test(sp.name)) auxChannels.Frost = true;
      if (/poison|toxic|pestilent/i.test(sp.name)) auxChannels.Poison = true;
    });

    var physCount = Object.keys(physTypes).length;
    var elemCount = Object.keys(elemChannels).length;
    var auxCount = Object.keys(auxChannels).length;
    var coverageBar = clamp(28 + physCount * 16 + elemCount * 18 + auxCount * 10, 20, 100);

    if (elemCount === 1 && !elemChannels.Physical) {
      warnings.push('Single-element lock: no Physical fallback against element-resistant or immune bosses.');
    } else if (elemCount >= 2) {
      synergies.push('Multi-channel damage coverage across ' + Object.keys(elemChannels).join(' + ') + '.');
    }

    // 3. Spell & Cast Utility
    var spellUtilityBar = 42;
    if (spells.length > 0) {
      var hasBuff = castableSpells.some(function (s) { return (s.tags || []).indexOf('buff') !== -1; });
      var hasHeal = castableSpells.some(function (s) { return (s.tags || []).indexOf('heal') !== -1; });
      var hasRanged = castableSpells.some(function (s) {
        return s.damage.magic > 0 || s.damage.fire > 0 || s.damage.lightning > 0 || s.damage.dark > 0;
      });
      var hasCastRing = rings.some(function (r) {
        var t = r.tags || [];
        return t.indexOf('cast-speed') !== -1 || t.indexOf('sorcery-boost') !== -1 || t.indexOf('miracle-boost') !== -1 || t.indexOf('pyro-boost') !== -1;
      });
      spellUtilityBar = clamp(
        34 +
        Math.min(3, castableSpells.length) * 14 +
        (hasBuff ? 14 : 0) +
        (hasHeal ? 10 : 0) +
        (hasRanged ? 10 : 0) +
        (hasCastRing ? 12 : 0) -
        uncastable.length * 14 -
        (slotsNeeded > slotsAvailable ? 12 : 0),
        12,
        100
      );
    } else if (catalysts.length > 0) {
      tips.push('Catalyst equipped with no attuned spells—attune a weapon buff or swap to a shield/offhand.');
    }

    // 4. Build Cohesion & Tempo
    var hasStaminaRing = rings.some(function (r) { return (r.tags || []).indexOf('stamina') !== -1; });
    var hasDefenseRing = rings.some(function (r) { return (r.tags || []).indexOf('defense') !== -1; });
    var bestShieldStab = shields.reduce(function (m, s) { return Math.max(m, (s.defenses && s.defenses.stability) || 0); }, 0);

    if (hasStaminaRing && hasDefenseRing) {
      synergies.push('Core stamina + HP/defense ring pairing keeps roll and counter cadence crisp.');
    }
    if (bestShieldStab >= 55 && weapons.some(function (w) { return (w.tags || []).indexOf('thrust') !== -1; })) {
      synergies.push('High-stability guard pairs naturally with Thrust counter-hits.');
    }

    rings.forEach(function (r) {
      var t = r.tags || [];
      if (t.indexOf('sorcery-boost') !== -1 && !castableSpells.some(function (s) { return /sorcer/i.test(s.school || ''); })) {
        warnings.push('Mismatched ring: ' + r.name + ' boosts Sorceries, but none are usable.');
      }
      if (t.indexOf('miracle-boost') !== -1 && !castableSpells.some(function (s) { return /miracle/i.test(s.school || ''); })) {
        warnings.push('Mismatched ring: ' + r.name + ' boosts Miracles, but none are usable.');
      }
      if (t.indexOf('pyro-boost') !== -1 && !castableSpells.some(function (s) { return /pyromanc/i.test(s.school || ''); })) {
        warnings.push('Mismatched ring: ' + r.name + ' boosts Pyromancies, but none are usable.');
      }
      if (/magic clutch/i.test(r.name) && !elemChannels.Magic) {
        warnings.push('Mismatched ring: ' + r.name + ' lowers defenses with zero Magic damage equipped.');
      }
      if (/fire clutch/i.test(r.name) && !elemChannels.Fire) {
        warnings.push('Mismatched ring: ' + r.name + ' lowers defenses with zero Fire damage equipped.');
      }
      if (/lightning clutch/i.test(r.name) && !elemChannels.Lightning) {
        warnings.push('Mismatched ring: ' + r.name + ' lowers defenses with zero Lightning damage equipped.');
      }
      if (/dark clutch/i.test(r.name) && !elemChannels.Dark) {
        warnings.push('Mismatched ring: ' + r.name + ' lowers defenses with zero Dark damage equipped.');
      }
    });

    var seenRings = {};
    rings.forEach(function (r) {
      if (seenRings[r.id]) warnings.push('Duplicate ring equipped: ' + r.name + ' cannot be stacked.');
      seenRings[r.id] = true;
    });

    if (rings.length < ringLimit) {
      tips.push('Fill remaining ' + (ringLimit - rings.length) + ' of ' + ringLimit + ' ring slots to push score & matchup consistency.');
    }
    if (!spells.length && weapons.length) {
      tips.push('Carry Charcoal/Gold Pine Resin or attune a low-investment utility buff for boss burst windows.');
    }

    var highStats = ['str', 'dex', 'int', 'fth'].filter(function (k) { return stats[k] >= 28; }).length;
    var dilutionPenalty = highStats >= 4 ? 14 : (highStats === 3 && !castableSpells.length ? 8 : 0);
    if (dilutionPenalty >= 8) {
      tips.push('Split scaling across ' + highStats + ' offensive stats—tightening focus raises AR efficiency.');
    }

    var vitBonus = allocation ? ((gameKey === 'ds1' ? fullStats.vit : fullStats.vgr) >= (gameKey === 'ds2' ? 20 : 27) ? 8 : -6) : 0;
    var cohesionBar = clamp(
      42 +
      vitBonus +
      (rings.length / ringLimit) * 20 +
      (hasStaminaRing ? 10 : 0) +
      (hasDefenseRing ? 10 : 0) +
      (bestShieldStab >= 55 ? 10 : (weapons.length >= 1 ? 6 : 0)) -
      dilutionPenalty -
      (warnings.length * 6),
      15,
      100
    );

    var composite =
      offenseBar * 0.35 +
      coverageBar * 0.24 +
      spellUtilityBar * 0.15 +
      cohesionBar * 0.26 -
      (reqViolations.length * 5) -
      (uncastable.length * 5);
    var score = clamp(composite, 0, 100);
    var grade = score >= 88 ? 'S' : score >= 75 ? 'A' : score >= 60 ? 'B' : score >= 42 ? 'C' : 'D';

    if (gameKey === 'ds1' && rings.length === 2) {
      synergies.push('DS I 2-ring budget maximized cleanly.');
    } else if (gameKey === 'ds2' && elemChannels.Dark) {
      tips.push('DS II Dark scaling keys off the lower of INT & FTH—keep both balanced.');
    }

    var hasFast = weapons.some(function (w) { return (w.tags || []).indexOf('fast') !== -1; });
    var hasRanged = Boolean(elemChannels.Magic || elemChannels.Lightning || elemChannels.Fire || elemChannels.Dark || weapons.some(function (w) { return (w.tags || []).indexOf('ranged') !== -1; }));

    var elemList = gameKey === 'ds1'
      ? ['Physical', 'Magic', 'Fire', 'Lightning']
      : ['Physical', 'Magic', 'Fire', 'Lightning', 'Dark'];
    var elementalMatchups = elemList.map(function (el) {
      var active = Boolean(elemChannels[el]);
      return {
        element: el,
        tier: active ? 'strong' : (el === 'Physical' ? 'moderate' : 'weak'),
        note: active ? (el + ' damage active in loadout') : ('No native ' + el + ' damage')
      };
    });

    var bossRatings = (bundle.bosses || []).map(function (b) {
      var pts = 0;
      var reasons = [];
      var wList = (b.weaknesses || []).map(function (x) { return x.toLowerCase(); });
      var rList = (b.resistances || []).concat(b.immunities || []).map(function (x) { return x.toLowerCase(); });

      Object.keys(elemChannels).concat(Object.keys(physTypes), Object.keys(auxChannels)).forEach(function (ch) {
        var cLow = ch.toLowerCase();
        if (wList.some(function (w) { return w.indexOf(cLow) !== -1; })) {
          pts += 2;
          reasons.push('Hits ' + ch + ' weakness');
        }
        if (rList.some(function (r) { return r.indexOf(cLow) !== -1; })) {
          pts -= 1;
          reasons.push('Resists ' + ch);
        }
      });

      if ((b.tags || []).indexOf('fast') !== -1 && (hasFast || bestShieldStab >= 55)) {
        pts += 1;
        if (!reasons.length) reasons.push('Good tempo / guard');
      }
      if ((b.tags || []).indexOf('colossal') !== -1 && (hasRanged || offenseBar >= 68)) {
        pts += 1;
        if (!reasons.length) reasons.push('Strong burst punish');
      }

      var tier = pts >= 2 ? 'strong' : pts >= 0 ? 'moderate' : 'weak';
      return {
        id: b.id,
        name: b.name,
        area: b.area,
        image: b.image,
        category: 'boss',
        isLandscape: b.isLandscape,
        tier: tier,
        pts: pts,
        reason: reasons.slice(0, 2).join(' · ') || (tier === 'moderate' ? 'Neutral physical matchup' : 'High resistance overlap')
      };
    });

    bossRatings.sort(function (a, b) { return b.pts - a.pts || a.name.localeCompare(b.name); });

    return {
      empty: false,
      archetype: inferArchetype(weapons, shields, catalysts, castableSpells, stats, elemChannels),
      score: score,
      grade: grade,
      stats: fullStats,
      effectiveStr: effStr,
      reqCheck: reqCheck,
      allocation: allocation,
      fix: fix,
      bars: {
        offense: offenseBar,
        coverage: coverageBar,
        spellUtility: spellUtilityBar,
        cohesion: cohesionBar
      },
      elementalMatchups: elementalMatchups,
      bossMatchups: {
        strong: bossRatings.filter(function (b) { return b.tier === 'strong'; }),
        moderate: bossRatings.filter(function (b) { return b.tier === 'moderate'; }),
        weak: bossRatings.filter(function (b) { return b.tier === 'weak'; })
      },
      synergies: synergies,
      warnings: warnings,
      tips: tips
    };
  }

  global.SBEvaluator = {
    evaluate: evaluateBuild
  };
})(window);
