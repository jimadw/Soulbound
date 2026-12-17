(function (global) {
  'use strict';

  function findBestMatchingItem(list, candidateIds, predicate) {
    var byId = Object.create(null);
    list.forEach(function (x) { byId[x.id] = x; });
    for (var i = 0; i < (candidateIds || []).length; i++) {
      if (byId[candidateIds[i]]) return byId[candidateIds[i]];
    }
    if (predicate) {
      for (var j = 0; j < list.length; j++) {
        if (predicate(list[j])) return list[j];
      }
    }
    return null;
  }

  function resolveRecommendedItems(gameKey, bundle, recIds) {
    var weaponsList = bundle.weapons || [];
    var ringsList = bundle.rings || [];
    var spellsList = bundle.spells || [];
    var ringCap = gameKey === 'ds1' ? 2 : 4;

    var recWeapons = (recIds.weapons || []).map(function (id) {
      return findBestMatchingItem(weaponsList, [id]);
    }).filter(Boolean).slice(0, 3);

    var recRings = (recIds.rings || []).map(function (id) {
      return findBestMatchingItem(ringsList, [id]);
    }).filter(Boolean).slice(0, ringCap);

    var recSpells = (recIds.spells || []).map(function (id) {
      return findBestMatchingItem(spellsList, [id]);
    }).filter(Boolean).slice(0, 3);

    return {
      weapons: recWeapons,
      rings: recRings,
      spells: recSpells
    };
  }

  function inferDifficulty(boss) {
    if (boss.dlc && boss.dlc !== 'Base Game') return 'Extreme';
    if (boss.stage === 'Endgame' || boss.stage === 'Late') return 'High';
    return 'Moderate';
  }

  function buildDeterministicTactics(gameKey, boss, bundle) {
    var weapons = bundle.weapons || [];
    var rings = bundle.rings || [];
    var spells = bundle.spells || [];
    var ringCap = gameKey === 'ds1' ? 2 : 4;

    var weakText = (boss.weaknesses || []).join(' ').toLowerCase();
    var tags = boss.tags || [];
    var isFast = tags.indexOf('fast') !== -1 || tags.indexOf('duelist') !== -1;
    var isColossal = tags.indexOf('colossal') !== -1 || tags.indexOf('dragon') !== -1;
    var isDuo = tags.indexOf('multi-phase-or-duo') !== -1;
    var dealt = (boss.elementsDealt || ['Physical']).join(', ');

    var approach = boss.parryable
      ? 'Parry Punish & Controlled Spacing'
      : (isDuo ? 'Target Separation & Burst Priority' : (isColossal ? 'Limb / Head Positioning & Mobility' : 'Clean Dodge Rhythm & Stamina Discipline'));

    var poiseAdvice = boss.parryable
      ? 'Key swings can be parried with a small/parrying shield for massive riposte windows. Medium shields block setup hits cleanly before parrying follow-ups.'
      : (isFast
        ? 'Avoid heavy trading or panic-blocking full combos—keep equip load light and conserve stamina for counter-swings.'
        : 'High-stability shields absorb sweeping strikes reliably, but watch for elemental chip damage (' + dealt + ') and overhead slams.');

    var dodgeAdvice = isColossal
      ? 'Stay near the front head/flank rather than camping beneath wide AoE stomps; watch tail sweeps when repositioning.'
      : (isDuo
        ? 'Keep both threats visible in camera and use arena pillars or burst damage to isolate one opponent.'
        : 'Roll diagonally into sweeping swings toward the weapon hand rather than rolling straight backward.');

    var healWindow = isFast
      ? 'Heal strictly after leaping plunges or combo finishers—neutral heals trigger aggressive gap-closers.'
      : 'Step back immediately after a heavy slam recovery to drink Estus safely without forfeiting positioning.';

    var keyCounters = [
      boss.weaknesses && boss.weaknesses.length
        ? 'Primary weaknesses: ' + boss.weaknesses.join(', ') + '.'
        : 'Balanced resistances—rely on upgraded pure Physical AR.',
      boss.resistances && boss.resistances.length
        ? 'Avoid leaning on ' + boss.resistances.join(', ') + ' (resistant).'
        : 'No major elemental resistance lockouts.',
      'Incoming damage profile: ' + dealt + ' · Poise class: ' + (boss.poiseClass || 'Medium') + '.'
    ];

    var wantLightning = weakText.indexOf('lightning') !== -1;
    var wantFire = weakText.indexOf('fire') !== -1;
    var wantMagic = weakText.indexOf('magic') !== -1;
    var wantDark = weakText.indexOf('dark') !== -1;
    var wantStrike = weakText.indexOf('strike') !== -1;

    var mainWpn = findBestMatchingItem(weapons, [], function (w) {
      if (w.slotGroup !== 'weapon') return false;
      if (wantStrike && (w.tags || []).indexOf('strike') !== -1) return true;
      if (wantLightning && (w.damage && w.damage.lightning > 0)) return true;
      if (wantFire && (w.damage && w.damage.fire > 0)) return true;
      return (w.damage && w.damage.physical >= 115) && (w.tags || []).indexOf('ranged') === -1;
    }) || weapons.find(function (w) { return w.slotGroup === 'weapon'; });

    var offShield = findBestMatchingItem(weapons, [], function (w) {
      if (w.slotGroup !== 'shield') return false;
      if (boss.parryable) return /buckler|target|small/i.test(w.subType + ' ' + w.name);
      return (w.defenses && w.defenses.stability >= 55);
    }) || weapons.find(function (w) { return w.slotGroup === 'shield'; });

    var offCatalyst = findBestMatchingItem(weapons, [], function (w) {
      if (w.slotGroup !== 'catalyst') return false;
      if (wantLightning) return (w.tags || []).indexOf('miracle-catalyst') !== -1;
      if (wantFire) return (w.tags || []).indexOf('pyro-catalyst') !== -1;
      if (wantMagic) return (w.tags || []).indexOf('sorcery-catalyst') !== -1;
      return true;
    });

    var recWeapons = [mainWpn, offShield, offCatalyst].filter(Boolean);

    var recRings = [];
    var ringPredicates = [
      function (r) { return (r.tags || []).indexOf('defense') !== -1; },
      function (r) { return (r.tags || []).indexOf('stamina') !== -1; },
      function (r) { return (r.tags || []).indexOf('offense') !== -1; },
      function (r) { return (r.tags || []).indexOf('equip-load') !== -1 || (r.tags || []).indexOf('utility') !== -1; }
    ];
    ringPredicates.forEach(function (pred) {
      if (recRings.length >= ringCap) return;
      var found = rings.find(function (r) {
        return pred(r) && recRings.indexOf(r) === -1;
      });
      if (found) recRings.push(found);
    });

    var recSpells = [];
    var targetSpell = spells.find(function (s) {
      if (wantLightning && (s.tags || []).indexOf('lightning') !== -1) return true;
      if (wantFire && (s.tags || []).indexOf('fire') !== -1) return true;
      if (wantMagic && (s.tags || []).indexOf('magic') !== -1) return true;
      if (wantDark && (s.tags || []).indexOf('dark') !== -1) return true;
      return false;
    });
    var buffSpell = spells.find(function (s) { return (s.tags || []).indexOf('buff') !== -1; });
    if (targetSpell) recSpells.push(targetSpell);
    if (buffSpell && buffSpell !== targetSpell) recSpells.push(buffSpell);

    return {
      isCurated: false,
      difficulty: inferDifficulty(boss),
      approach: approach,
      poiseAdvice: poiseAdvice,
      dodgeAdvice: dodgeAdvice,
      healWindow: healWindow,
      keyCounters: keyCounters,
      recommended: {
        weapons: recWeapons,
        rings: recRings,
        spells: recSpells
      }
    };
  }

  function getTacticsForBoss(gameKey, boss, bundle) {
    if (!boss || !bundle) return null;
    var curatedMap = (global.APP_DATA && global.APP_DATA.CURATED_TACTICS) || {};
    var curated = curatedMap[boss.id];
    if (curated) {
      var resolved = resolveRecommendedItems(gameKey, bundle, curated.recommended || {});
      if (!resolved.weapons.length) {
        var fallback = buildDeterministicTactics(gameKey, boss, bundle);
        resolved = fallback.recommended;
      }
      return {
        isCurated: true,
        difficulty: inferDifficulty(boss),
        approach: curated.approach,
        poiseAdvice: curated.poiseAdvice,
        dodgeAdvice: curated.dodgeAdvice,
        healWindow: curated.healWindow,
        keyCounters: curated.keyCounters || [],
        recommended: resolved
      };
    }
    return buildDeterministicTactics(gameKey, boss, bundle);
  }

  global.SBTactics = {
    getForBoss: getTacticsForBoss
  };
})(window);
