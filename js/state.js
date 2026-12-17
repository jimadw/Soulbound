(function (global) {
  'use strict';

  var STORAGE_KEY = 'soulbound_state_v3';

  function resolveIconicGear(gameKey, evalDef) {
    var bundle = (global.SOULBOUND_DATA && global.SOULBOUND_DATA[gameKey]) || {};
    var byId = Object.create(null);
    (bundle.weapons || []).concat(bundle.rings || [], bundle.spells || []).forEach(function (it) {
      byId[it.id] = it;
    });
    var slots = evalDef.slots || {};
    var handItems = ['rh1', 'rh2', 'lh1', 'lh2'].map(function (k) { return byId[slots[k]]; }).filter(Boolean);
    var rings = (evalDef.rings || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var spells = (evalDef.spells || []).map(function (id) { return byId[id]; }).filter(Boolean);
    return { handItems: handItems, rings: rings, spells: spells };
  }

  function buildInitialStats(gameKey, evalDef, targetLevel) {
    if (global.SBAllocator) {
      var gear = resolveIconicGear(gameKey, evalDef);
      var alloc = global.SBAllocator.allocate({
        gameKey: gameKey,
        targetLevel: targetLevel,
        twoHanded: false,
        className: '',
        handItems: gear.handItems,
        rings: gear.rings,
        spells: gear.spells
      });
      return {
        stats: Object.assign({}, alloc.stats),
        startingClass: alloc.recommendedClass.name
      };
    }
    return { stats: {}, startingClass: '' };
  }

  function createGameState(gameKey) {
    var cfg = (global.APP_DATA && global.APP_DATA.GAMES && global.APP_DATA.GAMES[gameKey]) || {};
    var defaults = cfg.iconicDefaults || {};
    var evalDef = defaults.evaluator || {};
    var ringCount = gameKey === 'ds1' ? 2 : 4;
    var defaultTargetLevel = gameKey === 'ds2' ? 150 : 120;

    var defaultRings = Array.from({ length: ringCount }, function (_, i) {
      return (evalDef.rings && evalDef.rings[i]) || '';
    });
    var defaultSpells = Array.from({ length: 6 }, function (_, i) {
      return (evalDef.spells && evalDef.spells[i]) || '';
    });

    var initAlloc = buildInitialStats(gameKey, evalDef, defaultTargetLevel);

    return {
      archive: {
        search: '',
        category: 'all',
        dlc: 'All Editions',
        filter: 'all',
        browseAll: false,
        selectedId: defaults.archiveId || ''
      },
      bosses: {
        selectedBossId: defaults.bossId || '',
        searchQuery: '',
        stage: 'All',
        ngCycle: 'NG'
      },
      evaluator: {
        slots: Object.assign(
          { rh1: '', rh2: '', lh1: '', lh2: '' },
          evalDef.slots || {}
        ),
        activeSlot: 'rh1',
        rings: defaultRings,
        spells: defaultSpells,
        weaponSearch: '',
        ringSearch: '',
        spellSearch: '',
        matchupTab: 'strong',
        targetLevel: defaultTargetLevel,
        twoHanded: false,
        startingClass: initAlloc.startingClass,
        stats: initAlloc.stats
      }
    };
  }

  function createDefaultState() {
    return {
      activeGame: 'ds3',
      activeMode: 'archive',
      ds1: createGameState('ds1'),
      ds2: createGameState('ds2'),
      ds3: createGameState('ds3')
    };
  }

  function mergeGameState(target, incoming, gameKey) {
    if (!incoming || typeof incoming !== 'object') return target;
    var ringCount = gameKey === 'ds1' ? 2 : 4;
    if (incoming.archive) Object.assign(target.archive, incoming.archive);
    if (incoming.bosses) Object.assign(target.bosses, incoming.bosses);
    if (incoming.evaluator) {
      if (incoming.evaluator.slots) Object.assign(target.evaluator.slots, incoming.evaluator.slots);
      if (incoming.evaluator.activeSlot) target.evaluator.activeSlot = incoming.evaluator.activeSlot;
      if (Array.isArray(incoming.evaluator.rings)) {
        target.evaluator.rings = Array.from({ length: ringCount }, function (_, i) {
          return incoming.evaluator.rings[i] || '';
        });
      }
      if (Array.isArray(incoming.evaluator.spells)) {
        target.evaluator.spells = Array.from({ length: 6 }, function (_, i) {
          return incoming.evaluator.spells[i] || '';
        });
      }
      if (incoming.evaluator.targetLevel) target.evaluator.targetLevel = Number(incoming.evaluator.targetLevel) || target.evaluator.targetLevel;
      if (typeof incoming.evaluator.twoHanded === 'boolean') target.evaluator.twoHanded = incoming.evaluator.twoHanded;
      if (typeof incoming.evaluator.startingClass === 'string') target.evaluator.startingClass = incoming.evaluator.startingClass;
      if (incoming.evaluator.matchupTab) target.evaluator.matchupTab = incoming.evaluator.matchupTab;
      if (incoming.evaluator.stats && typeof incoming.evaluator.stats === 'object') {
        Object.assign(target.evaluator.stats, incoming.evaluator.stats);
      }
    }
    return target;
  }

  function loadState() {
    var base = createDefaultState();
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (parsed.activeGame === 'ds1' || parsed.activeGame === 'ds2' || parsed.activeGame === 'ds3') {
        base.activeGame = parsed.activeGame;
      }
      if (parsed.activeMode === 'archive' || parsed.activeMode === 'bosses' || parsed.activeMode === 'evaluator') {
        base.activeMode = parsed.activeMode;
      }
      mergeGameState(base.ds1, parsed.ds1, 'ds1');
      mergeGameState(base.ds2, parsed.ds2, 'ds2');
      mergeGameState(base.ds3, parsed.ds3, 'ds3');
    } catch (_err) {
      // Safe fallback under restricted file:// storage policies
    }
    return base;
  }

  function saveState(state) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (_err) {
      // Ignore quota / file:// storage errors cleanly
    }
  }

  global.SBState = {
    STORAGE_KEY: STORAGE_KEY,
    load: loadState,
    save: saveState,
    createGameState: createGameState
  };
})(window);
