(function (global) {
  'use strict';

  var state = global.SBState.load();

  function save() {
    global.SBState.save(state);
  }

  function renderCompanionWorlds(container) {
    var esc = global.SBUI.escapeHtml;
    var worlds = (global.APP_DATA && global.APP_DATA.COMPANION_WORLDS) || [];
    var extIcon =
      '<svg class="world-ext-icon" viewBox="0 0 12 12" fill="none" aria-hidden="true">' +
      '<path d="M4.5 2.5H9.5V7.5M9.2 2.8L2.8 9.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';

    container.innerHTML = worlds.map(function (w) {
      return (
        '<a class="world-item" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="world-item-copy">' +
        '<div class="world-item-title"><span>' + esc(w.name) + '</span>' + extIcon + '</div>' +
        '<span class="world-item-sub">' + esc(w.world) + '</span>' +
        '</div>' +
        '<span class="world-badge">' + esc(w.status) + '</span>' +
        '</a>'
      );
    }).join('');
  }

  function syncNavUI() {
    var gameCfg = (global.APP_DATA && global.APP_DATA.GAMES && global.APP_DATA.GAMES[state.activeGame]) || {};

    document.querySelectorAll('[data-game]').forEach(function (btn) {
      var g = btn.getAttribute('data-game');
      btn.classList.toggle('is-active', g === state.activeGame);
      btn.setAttribute('aria-pressed', g === state.activeGame ? 'true' : 'false');
    });

    document.querySelectorAll('[data-mode]').forEach(function (btn) {
      var m = btn.getAttribute('data-mode');
      var isAct = m === state.activeMode;
      btn.classList.toggle('is-active', isAct);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
      }
    });

    var realmEl = document.getElementById('worlds-realm-label');
    if (realmEl && gameCfg.realmLabel) {
      realmEl.textContent = gameCfg.realmLabel;
    }

    var pillEl = document.getElementById('mobile-active-pill');
    if (pillEl) {
      pillEl.textContent = state.activeMode === 'archive' ? 'Archive' : state.activeMode === 'bosses' ? 'Bosses' : 'Evaluator';
    }

    var footerEl = document.getElementById('footer-game-scope');
    if (footerEl && gameCfg.footerScope) {
      footerEl.textContent = gameCfg.footerScope;
    }
  }

  function closeMenus() {
    var worldsMenu = document.getElementById('worlds-menu');
    var worldsTrigger = document.getElementById('worlds-trigger');
    if (worldsMenu) worldsMenu.hidden = true;
    if (worldsTrigger) worldsTrigger.setAttribute('aria-expanded', 'false');

    var drawer = document.getElementById('mobile-drawer');
    var drawerToggle = document.getElementById('hamburger-btn');
    if (drawer) drawer.hidden = true;
    if (drawerToggle) drawerToggle.setAttribute('aria-expanded', 'false');
  }

  function renderCurrentView() {
    syncNavUI();
    var root = document.getElementById('sb-app-root');
    if (!root) return;

    var ctx = {
      state: state,
      gameState: state[state.activeGame],
      save: save,
      app: global.SBApp
    };

    if (state.activeMode === 'archive') {
      global.SBViewArchive.render(root, ctx);
    } else if (state.activeMode === 'bosses') {
      global.SBViewBosses.render(root, ctx);
    } else {
      global.SBViewEvaluator.render(root, ctx);
    }
  }

  function setGame(gameKey) {
    if (gameKey !== 'ds1' && gameKey !== 'ds2' && gameKey !== 'ds3') return;
    state.activeGame = gameKey;
    save();
    closeMenus();
    renderCurrentView();
  }

  function setMode(mode) {
    if (mode !== 'archive' && mode !== 'bosses' && mode !== 'evaluator') return;
    state.activeMode = mode;
    save();
    closeMenus();
    renderCurrentView();
  }

  function equipItemInEvaluator(itemId) {
    var gameKey = state.activeGame;
    var bundle = global.SOULBOUND_DATA[gameKey];
    var evalState = state[gameKey].evaluator;
    var ringLimit = gameKey === 'ds1' ? 2 : 4;

    var weapon = (bundle.weapons || []).find(function (w) { return w.id === itemId; });
    if (weapon) {
      if (weapon.slotGroup === 'shield' || weapon.slotGroup === 'catalyst') {
        evalState.slots.lh1 = weapon.id;
      } else {
        evalState.slots.rh1 = weapon.id;
      }
      state.activeMode = 'evaluator';
      save();
      renderCurrentView();
      return;
    }

    var ring = (bundle.rings || []).find(function (r) { return r.id === itemId; });
    if (ring) {
      if (evalState.rings.indexOf(ring.id) === -1) {
        var emptyIdx = -1;
        for (var i = 0; i < ringLimit; i++) {
          if (!evalState.rings[i]) { emptyIdx = i; break; }
        }
        evalState.rings[emptyIdx !== -1 ? emptyIdx : 0] = ring.id;
      }
      state.activeMode = 'evaluator';
      save();
      renderCurrentView();
      return;
    }

    var spell = (bundle.spells || []).find(function (s) { return s.id === itemId; });
    if (spell) {
      if (evalState.spells.indexOf(spell.id) === -1) {
        var emptySp = evalState.spells.indexOf('');
        evalState.spells[emptySp !== -1 ? emptySp : 0] = spell.id;
      }
      state.activeMode = 'evaluator';
      save();
      renderCurrentView();
    }
  }

  function openBossAdvisor(bossId) {
    var gState = state[state.activeGame];
    gState.bosses.selectedBossId = bossId;
    gState.bosses.stage = 'All';
    state.activeMode = 'bosses';
    save();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loadRecommendedBuild(recommended) {
    var gameKey = state.activeGame;
    var evalState = state[gameKey].evaluator;
    var ringLimit = gameKey === 'ds1' ? 2 : 4;

    evalState.slots = { rh1: '', rh2: '', lh1: '', lh2: '' };
    (recommended.weapons || []).forEach(function (w) {
      if (w.slotGroup === 'shield') {
        if (!evalState.slots.lh1) evalState.slots.lh1 = w.id;
        else if (!evalState.slots.lh2) evalState.slots.lh2 = w.id;
      } else if (w.slotGroup === 'catalyst') {
        if (!evalState.slots.lh2) evalState.slots.lh2 = w.id;
        else if (!evalState.slots.lh1) evalState.slots.lh1 = w.id;
      } else {
        if (!evalState.slots.rh1) evalState.slots.rh1 = w.id;
        else if (!evalState.slots.rh2) evalState.slots.rh2 = w.id;
      }
    });

    evalState.rings = Array.from({ length: ringLimit }, function (_, i) {
      return (recommended.rings && recommended.rings[i]) ? recommended.rings[i].id : '';
    });

    evalState.spells = Array.from({ length: 6 }, function (_, i) {
      return (recommended.spells && recommended.spells[i]) ? recommended.spells[i].id : '';
    });

    if (global.SBAllocator) {
      var bundle = global.SOULBOUND_DATA[gameKey];
      var byId = Object.create(null);
      (bundle.weapons || []).concat(bundle.rings || [], bundle.spells || []).forEach(function (it) { byId[it.id] = it; });
      var handItems = ['rh1', 'rh2', 'lh1', 'lh2'].map(function (k) { return byId[evalState.slots[k]]; }).filter(Boolean);
      var rings = evalState.rings.map(function (id) { return byId[id]; }).filter(Boolean);
      var spells = evalState.spells.map(function (id) { return byId[id]; }).filter(Boolean);
      var alloc = global.SBAllocator.allocate({
        gameKey: gameKey,
        targetLevel: evalState.targetLevel,
        twoHanded: evalState.twoHanded,
        className: '',
        handItems: handItems,
        rings: rings,
        spells: spells
      });
      evalState.stats = Object.assign({}, alloc.stats);
      evalState.startingClass = alloc.recommendedClass.name;
    }

    state.activeMode = 'evaluator';
    save();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    var worldsMenuList = document.getElementById('worlds-menu-list');
    var mobileWorldsList = document.getElementById('mobile-worlds-list');
    if (worldsMenuList) renderCompanionWorlds(worldsMenuList);
    if (mobileWorldsList) renderCompanionWorlds(mobileWorldsList);

    document.addEventListener('click', function (e) {
      var gameBtn = e.target.closest('[data-game]');
      if (gameBtn) {
        setGame(gameBtn.getAttribute('data-game'));
        return;
      }

      var tabBtn = e.target.closest('[data-mode]');
      if (tabBtn) {
        setMode(tabBtn.getAttribute('data-mode'));
        return;
      }

      var worldsTrigger = e.target.closest('#worlds-trigger');
      var worldsMenu = document.getElementById('worlds-menu');
      if (worldsTrigger && worldsMenu) {
        e.stopPropagation();
        var nextOpen = worldsMenu.hidden;
        closeMenus();
        worldsMenu.hidden = !nextOpen;
        worldsTrigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        return;
      }

      var mobileToggle = e.target.closest('#hamburger-btn');
      var drawer = document.getElementById('mobile-drawer');
      if (mobileToggle && drawer) {
        e.stopPropagation();
        var openNext = drawer.hidden;
        closeMenus();
        drawer.hidden = !openNext;
        mobileToggle.setAttribute('aria-expanded', openNext ? 'true' : 'false');
        return;
      }

      if (e.target.closest('.world-item')) {
        closeMenus();
        return;
      }

      if (!e.target.closest('#worlds-menu') && !e.target.closest('#mobile-drawer')) {
        closeMenus();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenus();
    });

    renderCurrentView();
  }

  global.SBApp = {
    init: init,
    setGame: setGame,
    setMode: setMode,
    equipItemInEvaluator: equipItemInEvaluator,
    openBossAdvisor: openBossAdvisor,
    loadRecommendedBuild: loadRecommendedBuild,
    getState: function () { return state; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
