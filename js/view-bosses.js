(function (global) {
  'use strict';

  function gearChipHtml(item, labelPrefix) {
    var esc = global.SBUI.escapeHtml;
    if (!item) return '';
    return (
      '<span class="gear-chip">' +
      '<img src="' + esc(item.image) + '" alt="" loading="lazy">' +
      (labelPrefix ? '<span style="font-size:0.64rem;text-transform:uppercase;color:var(--accent-brass);">' + esc(labelPrefix) + ':</span> ' : '') +
      '<span>' + esc(item.name) + '</span>' +
      '</span>'
    );
  }

  function render(root, ctx) {
    var esc = global.SBUI.escapeHtml;
    var gameKey = ctx.state.activeGame;
    var gameCfg = global.APP_DATA.GAMES[gameKey];
    var bundle = global.SOULBOUND_DATA[gameKey];
    var bossState = ctx.gameState.bosses;

    var allBosses = bundle.bosses || [];
    var stageFilter = bossState.stage || 'All';
    var q = (bossState.searchQuery || '').trim().toLowerCase();

    var filteredBosses = allBosses.filter(function (b) {
      if (stageFilter !== 'All' && (b.stage || 'Mid') !== stageFilter) return false;
      if (q && (b.name + ' ' + b.area + ' ' + b.dlc).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    var selectedBoss = filteredBosses.find(function (b) { return b.id === bossState.selectedBossId; }) ||
      allBosses.find(function (b) { return b.id === bossState.selectedBossId; }) ||
      filteredBosses[0] ||
      allBosses[0];

    if (selectedBoss && bossState.selectedBossId !== selectedBoss.id) {
      bossState.selectedBossId = selectedBoss.id;
      ctx.save();
    }

    var tactics = global.SBTactics.getForBoss(gameKey, selectedBoss, bundle);
    var isNgPlus = bossState.ngCycle === 'NG+';
    var hpDisplay = selectedBoss
      ? (isNgPlus ? (selectedBoss.hpPlusDisplay || (selectedBoss.hpPlus || Math.round(selectedBoss.hp * 1.45)).toLocaleString())
                  : (selectedBoss.hpDisplay || (selectedBoss.hp || 0).toLocaleString()))
      : '0';
    var soulsDisplay = selectedBoss ? (isNgPlus ? selectedBoss.souls * 2 : selectedBoss.souls) : 0;

    var diffCls = tactics && tactics.difficulty === 'Extreme' ? 'badge-ember' : (tactics && tactics.difficulty === 'High' ? 'badge-gold' : '');

    // Filter Dark out of displayed weaknesses/resistances when DS1 is active
    var hideDark = gameKey === 'ds1';
    var dealtList = (selectedBoss && selectedBoss.elementsDealt || ['Physical']).filter(function (x) { return !hideDark || !/dark/i.test(x); });
    var weakList = (selectedBoss && selectedBoss.weaknesses || []).filter(function (x) { return !hideDark || !/\bdark\b/i.test(x); });
    var resList = (selectedBoss && selectedBoss.resistances || []).filter(function (x) { return !hideDark || !/\bdark\b/i.test(x); });

    root.innerHTML =
      '<section style="display:flex;flex-direction:column;gap:18px;">' +
      '<div class="sb-surface" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;">' +
      '<div>' +
      '<h1 class="control-title">Boss Advisor — ' + esc(gameCfg.title) + '</h1>' +
      '<p class="control-sub">Select any base or DLC boss for elemental weaknesses, parry vs. poise advice, Estus windows, and a 1-click Build Evaluator counter loadout.</p>' +
      '</div>' +
      '<div class="filter-select-wrap" id="sb-boss-stage"></div>' +
      '</div>' +

      '<div class="split-bosses">' +
      '<aside class="boss-picker-panel" aria-label="Boss selector">' +
      '<div class="search-box">' +
      '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="sb-boss-search" class="search-input" type="search" value="' + esc(bossState.searchQuery || '') + '" placeholder="Filter bosses or areas..." aria-label="Filter bosses">' +
      '</div>' +
      '<div class="boss-list" id="sb-boss-list" role="listbox" aria-label="Boss roster">' +
      (filteredBosses.length
        ? filteredBosses.map(function (b) {
            var active = selectedBoss && b.id === selectedBoss.id;
            var isDlc = b.dlc && b.dlc !== 'Base Game';
            return (
              '<button type="button" class="boss-option' + (active ? ' is-active' : '') + '" data-boss-id="' + esc(b.id) + '" role="option" aria-selected="' + (active ? 'true' : 'false') + '">' +
              '<span style="min-width:0;flex:1;"><span class="boss-option-name">' + esc(b.name) + '</span>' +
              '<span class="boss-option-area">' + esc(b.area) + (isDlc ? ' · ' + esc(b.dlc) : '') + '</span></span>' +
              (isDlc ? '<span class="badge badge-gold">DLC</span>' : '') +
              '</button>'
            );
          }).join('')
        : '<p style="color:var(--text-dim);font-size:0.84rem;padding:12px;">No matching bosses.</p>') +
      '</div></aside>' +

      (selectedBoss && tactics
        ? '<section class="advisor-sheet" aria-live="polite">' +
          '<div class="advisor-hero">' +
          '<div class="advisor-boss-ident">' +
          global.SBUI.renderArtHtml(selectedBoss, 'md') +
          '<div style="min-width:0;">' +
          '<h2 style="font-size:1.34rem;">' + esc(selectedBoss.name) + '</h2>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px;font-size:0.8rem;color:var(--text-muted);">' +
          '<span class="font-mono-num" style="color:var(--text-wax);">HP ' + esc(hpDisplay) + '</span>' +
          '<span>·</span>' +
          '<span class="font-mono-num" style="color:var(--accent-brass-bright);">' + esc(soulsDisplay.toLocaleString()) + ' Souls</span>' +
          '<span>·</span>' +
          '<span>' + esc(selectedBoss.area) + '</span>' +
          '<span class="badge ' + diffCls + '">' + esc(tactics.difficulty) + ' Threat</span>' +
          (selectedBoss.dlc && selectedBoss.dlc !== 'Base Game' ? '<span class="badge badge-gold">' + esc(selectedBoss.dlc) + '</span>' : '') +
          '</div>' +
          '<div class="element-row">' +
          '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Deals:</span> ' +
          dealtList.map(function (el) { return '<span class="badge badge-ember">' + esc(el) + '</span>'; }).join('') +
          '</div>' +
          '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Weak:</span> ' +
          (weakList.length ? weakList.map(function (w) { return '<span class="badge badge-strong">' + esc(w) + '</span>'; }).join('') : '<span class="badge">Balanced</span>') +
          '</div>' +
          (resList.length
            ? '<div class="element-group"><span style="font-size:0.7rem;color:var(--text-dim);text-transform:uppercase;">Resists:</span> ' +
              resList.map(function (r) { return '<span class="badge badge-moderate">' + esc(r) + '</span>'; }).join('') +
              '</div>'
            : '') +
          '</div></div></div></div>' +

          '<div class="stage-toggle" role="group" aria-label="NG scaling cycle">' +
          '<button type="button" class="stage-btn' + (!isNgPlus ? ' is-active' : '') + '" data-ng="NG">NG (First Cycle)</button>' +
          '<button type="button" class="stage-btn' + (isNgPlus ? ' is-active' : '') + '" data-ng="NG+">NG+ (Scaled HP &amp; Souls)</button>' +
          '</div>' +

          '<div class="tactic-section">' +
          '<div class="tactic-label">Combat Tempo · ' + esc(tactics.approach) + '</div>' +
          '<p class="tactic-text">' + esc(tactics.dodgeAdvice) + '</p>' +
          '</div>' +

          '<div class="tactic-section">' +
          '<div class="tactic-label">Shield / Poise vs. Dodge</div>' +
          '<p class="tactic-text">' + esc(tactics.poiseAdvice) + '</p>' +
          '</div>' +

          '<div class="tactic-section">' +
          '<div class="tactic-label">Safe Estus Windows</div>' +
          '<p class="tactic-text">' + esc(tactics.healWindow) + '</p>' +
          '</div>' +

          '<div class="tactic-section">' +
          '<div class="tactic-label">Key Attacks &amp; Counters</div>' +
          '<ul class="attack-list">' +
          tactics.keyCounters.map(function (c) { return '<li class="attack-item">' + esc(c) + '</li>'; }).join('') +
          '</ul></div>' +

          '<div class="tactic-section">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div class="tactic-label" style="margin-bottom:0;">Recommended Counter Loadout (' + gameCfg.ringSlots + '-Ring Cap)</div>' +
          '<button type="button" class="btn btn-primary" id="sb-load-boss-eval">Load in Evaluator</button>' +
          '</div>' +
          '<div class="loadout-row">' +
          tactics.recommended.weapons.map(function (w) { return gearChipHtml(w, w.slotGroup === 'shield' ? 'Shield' : w.slotGroup === 'catalyst' ? 'Catalyst' : 'Weapon'); }).join('') +
          tactics.recommended.rings.map(function (r) { return gearChipHtml(r, 'Ring'); }).join('') +
          tactics.recommended.spells.map(function (s) { return gearChipHtml(s, 'Spell'); }).join('') +
          '</div></div>' +
          '</section>'
        : '<div class="empty-state">Select a boss from the roster.</div>') +
      '</div></section>';

    new global.SBUI.CustomSelect(document.getElementById('sb-boss-stage'), {
      ariaLabel: 'Filter by Progression Stage',
      value: stageFilter,
      options: gameCfg.stages.map(function (st) {
        return { value: st, label: st === 'All' ? 'All Progression Stages' : st + ' Game' };
      }),
      onChange: function (val) {
        bossState.stage = val;
        ctx.save();
        render(root, ctx);
      }
    });

    var searchEl = document.getElementById('sb-boss-search');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        bossState.searchQuery = searchEl.value;
        ctx.save();
        render(root, ctx);
        var next = document.getElementById('sb-boss-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    var listEl = document.getElementById('sb-boss-list');
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-boss-id]');
        if (!btn) return;
        bossState.selectedBossId = btn.getAttribute('data-boss-id');
        ctx.save();
        render(root, ctx);
      });
    }

    root.querySelectorAll('[data-ng]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bossState.ngCycle = btn.getAttribute('data-ng');
        ctx.save();
        render(root, ctx);
      });
    });

    var loadBtn = document.getElementById('sb-load-boss-eval');
    if (loadBtn && tactics) {
      loadBtn.addEventListener('click', function () {
        ctx.app.loadRecommendedBuild(tactics.recommended);
      });
    }
  }

  global.SBViewBosses = {
    render: render
  };
})(window);
