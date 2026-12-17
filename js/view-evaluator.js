(function (global) {
  'use strict';

  var undoSnapshots = Object.create(null);
  var fixNotices = Object.create(null);

  function sliderPct(val, min, max) {
    if (max <= min) return '0%';
    var pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    return pct.toFixed(1) + '%';
  }

  function renderStatBar(label, value, hint) {
    var esc = global.SBUI.escapeHtml;
    var cls = value >= 72 ? 'is-strong' : value >= 48 ? 'is-moderate' : 'is-weak';
    return (
      '<div>' +
      '<div class="stat-bar-head">' +
      '<span style="font-weight:600;color:var(--text-wax);">' + esc(label) + '</span>' +
      '<span class="font-mono-num" style="font-weight:700;color:var(--accent-brass-bright);">' + value + ' / 100</span>' +
      '</div>' +
      '<div class="stat-bar-track"><div class="stat-bar-fill ' + cls + '" style="width:' + value + '%;"></div></div>' +
      '<div style="font-size:0.7rem;color:var(--text-dim);margin-top:2px;">' + esc(hint) + '</div>' +
      '</div>'
    );
  }

  function renderAllocVitalsHtml(gameKey, v) {
    var esc = global.SBUI.escapeHtml;
    return (
      '<div class="alloc-vital"><div class="alloc-vital-label">HP</div><div class="alloc-vital-val" style="color:#fda4af;">' + esc(v.hp.toLocaleString()) + '</div></div>' +
      (gameKey === 'ds3'
        ? '<div class="alloc-vital"><div class="alloc-vital-label">FP</div><div class="alloc-vital-val" style="color:#7dd3fc;">' + esc(v.fp) + '</div></div>'
        : '<div class="alloc-vital"><div class="alloc-vital-label">Slots</div><div class="alloc-vital-val" style="color:#7dd3fc;">' + esc(v.slots) + '</div></div>') +
      '<div class="alloc-vital"><div class="alloc-vital-label">Stam</div><div class="alloc-vital-val" style="color:#6ee7b7;">' + esc(v.stam) + '</div></div>' +
      (gameKey === 'ds2'
        ? '<div class="alloc-vital"><div class="alloc-vital-label">AGL</div><div class="alloc-vital-val" style="color:var(--accent-brass-bright);">' + esc(v.agl) + ' (' + esc(v.iframes) + 'f)</div></div>'
        : '<div class="alloc-vital"><div class="alloc-vital-label">Load</div><div class="alloc-vital-val" style="color:var(--accent-brass-bright);">' + esc(v.load) + '</div></div>')
    );
  }

  function renderAllocOriginHtml(alloc) {
    var esc = global.SBUI.escapeHtml;
    return 'Origin: <strong style="color:var(--text-wax);">' + esc(alloc.recommendedClass.name) + '</strong> <span class="font-mono-num">(SL ' + alloc.recommendedClass.level + ' → SL ' + alloc.actualLevel + ' · ~' + esc(alloc.soulsNeeded.toLocaleString()) + ' Souls)</span>';
  }

  function renderAllocNotesHtml(alloc) {
    var esc = global.SBUI.escapeHtml;
    var notes = (alloc && alloc.notes) || [];
    if (!notes.length) return '';
    var checkSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c59b46" stroke-width="2.2" style="margin-top:2px;flex-shrink:0;" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
    var warnSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2.2" style="margin-top:2px;flex-shrink:0;" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
    return (
      '<div class="alloc-notes">' +
      notes.map(function (n) {
        return '<div class="alloc-note' + (n.level === 'warn' ? ' is-warn' : '') + '">' + (n.level === 'warn' ? warnSvg : checkSvg) + '<span>' + esc(n.text) + '</span></div>';
      }).join('') +
      '</div>'
    );
  }

  function capBadgeClass(tier) {
    if (tier === 'diminishing') return 'badge-weak';
    if (tier === 'softcap') return 'badge-strong';
    if (tier === 'growing') return 'badge-moderate';
    return '';
  }

  function renderReqStripHtml(gameKey, evalState, report) {
    var esc = global.SBUI.escapeHtml;
    var reqCheck = (report && report.reqCheck) || { items: [], allMet: true, totalDeficit: 0 };
    var twoHanded = Boolean(evalState.twoHanded);
    var twoHandNote = twoHanded
      ? (gameKey === 'ds2' ? '2H Active (2× req STR)' : '2H Active (1.5× eff STR)')
      : '1H Grip';

    var statusBadge = reqCheck.items.length === 0
      ? '<span class="badge" style="color:var(--text-muted);">No Stat Requirements</span>'
      : reqCheck.allMet
        ? '<span class="badge badge-strong">All Requirements Met · ' + esc(twoHandNote) + '</span>'
        : '<span class="badge badge-weak">Missing ' + reqCheck.totalDeficit + ' Point' + (reqCheck.totalDeficit === 1 ? '' : 's') + ' · ' + esc(twoHandNote) + '</span>';

    var pillsHtml = reqCheck.items.map(function (it) {
      var cls = it.met ? 'is-met' : 'is-missing';
      var extra2h = it.stat === 'str' && twoHanded ? ' (2H)' : '';
      return (
        '<span class="req-pill ' + cls + '">' +
        '<span>' + esc(it.short) + '</span>' +
        '<span>' + it.effective + '/' + it.required + esc(extra2h) + '</span>' +
        (!it.met ? '<span>(-' + it.deficit + ')</span>' : '') +
        '</span>'
      );
    }).join('');

    return (
      '<div class="req-pills-wrap">' +
      (pillsHtml || '<span style="font-size:0.75rem;color:var(--text-dim);">Selected hand gear has no stat minimums.</span>') +
      '</div>' +
      statusBadge
    );
  }

  function renderAllocationCard(gameKey, alloc) {
    if (!alloc) return '';
    var esc = global.SBUI.escapeHtml;
    var spec = alloc.spec;
    var v = alloc.vitals;

    var rowsHtml = spec.statOrder.map(function (k) {
      var meta = spec.statMeta[k];
      var val = alloc.stats[k];
      var base = alloc.recommendedClass.stats[k];
      var delta = val - base;
      var isPri = k === alloc.primaryStat;
      var isSec = k === alloc.secondaryStat;
      var capInfo = global.SBAllocator.getStatCapStatus(gameKey, k, val);
      var capBadgeCls = capBadgeClass(capInfo.tier);

      var fillColor = isPri ? 'fill-brass' : (meta.color === 'rose' ? 'fill-rose' : meta.color === 'sky' ? 'fill-sky' : meta.color === 'emerald' ? 'fill-emerald' : 'fill-ash');
      var pct = Math.min(100, Math.round((val / 65) * 100));
      var capLeft = Math.min(98, Math.round((meta.majorCap / 65) * 100));

      return (
        '<div data-stat-row="' + esc(k) + '">' +
        '<div class="alloc-row-head">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">' +
        '<span style="font-weight:600;color:' + (isPri ? 'var(--accent-brass-bright)' : 'var(--text-wax)') + ';">' + esc(meta.name) + '</span>' +
        '<span class="badge ' + capBadgeCls + '" data-stat-cap-badge="' + esc(k) + '" title="' + esc(meta.note) + '">' + esc(capInfo.label) + '</span>' +
        (isPri ? '<span class="badge badge-gold">Primary</span>' : '') +
        (isSec ? '<span class="badge badge-ember">Secondary</span>' : '') +
        '</div>' +
        '<div class="alloc-ctrl-group">' +
        '<span class="font-mono-num" data-stat-min="' + esc(k) + '" style="font-size:0.66rem;color:var(--text-dim);margin-right:2px;">Min ' + base + '</span>' +
        '<span class="font-mono-num" data-stat-delta="' + esc(k) + '" style="font-size:0.7rem;font-weight:600;color:#34d399;margin-right:2px;' + (delta > 0 ? '' : 'display:none;') + '">+' + delta + '</span>' +
        '<button type="button" class="alloc-step-btn" data-stat-dec="' + esc(k) + '" ' + (val <= base ? 'disabled' : '') + ' aria-label="Decrease ' + esc(meta.name) + '">−</button>' +
        '<input type="number" class="sb-num-input" data-stat-input="' + esc(k) + '" min="' + base + '" max="99" value="' + val + '" aria-label="' + esc(meta.name) + ' value">' +
        '<button type="button" class="alloc-step-btn" data-stat-inc="' + esc(k) + '" ' + (val >= 99 ? 'disabled' : '') + ' aria-label="Increase ' + esc(meta.name) + '">+</button>' +
        '</div></div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-top:4px;">' +
        '<input type="range" class="sb-slider" style="margin-top:0;flex:1;--slider-pct:' + sliderPct(val, base, 99) + ';" data-stat-slider="' + esc(k) + '" min="' + base + '" max="99" value="' + val + '" aria-label="' + esc(meta.name) + ' slider">' +
        '<span class="font-mono-num" style="font-size:0.66rem;color:var(--text-dim);flex-shrink:0;">Caps ' + esc(meta.firstCap) + '/' + esc(meta.majorCap) + '</span>' +
        '</div>' +
        '<div class="alloc-track" style="margin-top:4px;" title="' + esc(meta.note) + '">' +
        '<div class="alloc-fill ' + fillColor + '" data-stat-fill="' + esc(k) + '" style="width:' + pct + '%;"></div>' +
        '<span class="alloc-cap-tick" title="Major soft cap: ' + esc(meta.majorCap) + '" style="left:' + capLeft + '%;"></span>' +
        '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="alloc-card">' +
      '<div class="alloc-header">' +
      '<div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<h3 style="font-size:1rem;color:var(--accent-brass-bright);">Attribute Allocation</h3>' +
      '<button type="button" id="sb-reset-stats" class="btn btn-ghost btn-sm" title="Reset attributes to Starting Class minimums">Reset Base</button>' +
      '</div>' +
      '<p id="sb-alloc-origin" style="font-size:0.76rem;color:var(--text-muted);margin-top:3px;">' + renderAllocOriginHtml(alloc) + '</p>' +
      '</div>' +
      '<div id="sb-alloc-vitals" class="alloc-vitals">' + renderAllocVitalsHtml(gameKey, v) + '</div>' +
      '</div>' +
      '<div class="alloc-rows">' + rowsHtml + '</div>' +
      '<div id="sb-alloc-notes">' + renderAllocNotesHtml(alloc) + '</div>' +
      '</div>'
    );
  }

  function renderReportInnerHtml(gameKey, evalState, report, actualSL) {
    var esc = global.SBUI.escapeHtml;
    var fix = report.fix || { changes: [], summary: '', fixedStats: {} };
    var undoAvailable = Boolean(undoSnapshots[gameKey]);
    var fixNotice = fixNotices[gameKey] || '';
    var matchupTab = evalState.matchupTab || 'strong';
    var bm = report.bossMatchups || { strong: [], moderate: [], weak: [] };
    var activeBosses = bm[matchupTab] || bm.strong;

    return (
      '<div class="grade-hero">' +
      '<div>' +
      '<div style="font-size:0.66rem;text-transform:uppercase;letter-spacing:0.13em;color:var(--text-dim);">Build Archetype</div>' +
      '<h2 style="font-size:1.15rem;margin-top:2px;">' + esc(report.archetype) + '</h2>' +
      '<div class="font-mono-num" style="font-size:0.86rem;color:var(--accent-brass-bright);margin-top:3px;">Score: ' + report.score + ' / 100 · SL ' + actualSL + '</div>' +
      '</div>' +
      '<div class="grade-badge grade-' + esc(report.grade) + ' num-tabular">' +
      '<span style="font-size:1.85rem;font-weight:700;line-height:1;">' + esc(report.grade) + '</span>' +
      '<span style="font-size:0.56rem;text-transform:uppercase;letter-spacing:0.14em;margin-top:2px;">Grade</span>' +
      '</div>' +
      '</div>' +

      '<div class="stat-bars">' +
      renderStatBar('Offense', report.bars.offense, 'Base AR, scaling weights & offensive ring multipliers') +
      renderStatBar('Elemental & Damage Coverage', report.bars.coverage, 'Physical strike/slash/thrust & elemental diversity') +
      renderStatBar('Spell & Cast Utility', report.bars.spellUtility, 'Catalyst match, weapon buffs, heals & ranged pressure') +
      renderStatBar('Build Cohesion & Tempo', report.bars.cohesion, 'Soft-cap efficiency, stamina/HP rings & shield stability') +
      '</div>' +

      '<div class="alloc-fix-box">' +
      '<div class="alloc-fix-actions">' +
      '<button type="button" id="sb-apply-fix" class="btn btn-primary" style="flex:1;" ' + (fix.changes.length === 0 ? 'disabled' : '') + '>' +
      (fix.changes.length === 0 ? 'Build Already Optimal' : 'Apply Suggested Fix') +
      '</button>' +
      (undoAvailable ? '<button type="button" id="sb-undo-fix" class="btn btn-ghost">Undo</button>' : '') +
      '</div>' +
      (fix.changes.length > 0
        ? '<p style="font-size:0.75rem;color:var(--text-muted);line-height:1.45;"><strong style="color:var(--text-wax);">Preview:</strong> ' + esc(fix.summary) + '</p>'
        : '') +
      (fixNotice ? '<div class="alloc-fix-banner">' + esc(fixNotice) + '</div>' : '') +
      '</div>' +

      '<div class="rater-section">' +
      '<div class="tactic-label">Elemental Profile</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">' +
      (report.elementalMatchups.length
        ? report.elementalMatchups.map(function (em) {
            var bCls = em.tier === 'strong' ? 'badge-strong' : em.tier === 'moderate' ? 'badge-moderate' : 'badge-weak';
            return '<span class="badge ' + bCls + '" title="' + esc(em.note) + '">' + esc(em.element) + ': ' + (em.tier === 'strong' ? 'Active' : em.tier === 'moderate' ? 'Base' : 'None') + '</span>';
          }).join('')
        : '<span style="font-size:0.8rem;color:var(--text-dim);">Equip gear to inspect elemental coverage.</span>') +
      '</div></div>' +

      '<div class="rater-section">' +
      '<div class="tactic-label">Boss Matchup Breakdown</div>' +
      '<div class="matchup-tabs" role="tablist" aria-label="Boss matchup tiers">' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'strong' ? ' is-active-strong' : '') + '" data-matchup-tab="strong">Strong <span class="font-mono-num">(' + bm.strong.length + ')</span></button>' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'moderate' ? ' is-active-moderate' : '') + '" data-matchup-tab="moderate">Moderate <span class="font-mono-num">(' + bm.moderate.length + ')</span></button>' +
      '<button type="button" class="matchup-tab-btn' + (matchupTab === 'weak' ? ' is-active-weak' : '') + '" data-matchup-tab="weak">Weak <span class="font-mono-num">(' + bm.weak.length + ')</span></button>' +
      '</div>' +
      (activeBosses.length
        ? '<div class="matchup-list">' +
          activeBosses.map(function (b) {
            return (
              '<div class="matchup-row">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
              global.SBUI.renderArtHtml(b, 'sm') +
              '<div style="min-width:0;">' +
              '<div style="font-family:var(--font-display);font-size:0.82rem;font-weight:600;color:var(--text-wax);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(b.name) + '</div>' +
              '<div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">' + esc(b.reason) + '</div>' +
              '</div></div>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-jump-boss="' + esc(b.id) + '" style="flex-shrink:0;">Tactics</button>' +
              '</div></div>'
            );
          }).join('') +
          '</div>'
        : '<p style="font-size:0.8rem;color:var(--text-dim);margin-top:8px;">No bosses in the ' + esc(matchupTab) + ' tier for this loadout.</p>') +
      '</div>' +

      (report.synergies.length
        ? '<div class="rater-section"><div class="tactic-label">Build Synergies</div><ul class="synergy-list">' +
          report.synergies.map(function (s) { return '<li class="synergy-item">' + esc(s) + '</li>'; }).join('') +
          '</ul></div>'
        : '') +

      '<div class="rater-section">' +
      '<div class="tactic-label" style="' + (report.warnings.length ? 'color:var(--status-weak-text);' : '') + '">Build Warnings &amp; Anti-Synergies</div>' +
      (report.warnings.length
        ? '<ul class="diag-list">' +
          report.warnings.map(function (w) { return '<li class="warning-item">' + esc(w) + '</li>'; }).join('') +
          '</ul>'
        : '<p style="font-size:0.81rem;color:var(--status-strong-text);">No structural warnings or requirement deficits detected.</p>') +
      '</div>' +

      (report.tips.length
        ? '<div class="rater-section"><div class="tactic-label">Upgrade Tips</div><ul class="diag-list">' +
          report.tips.map(function (t) { return '<li class="tip-item">' + esc(t) + '</li>'; }).join('') +
          '</ul></div>'
        : '')
    );
  }

  function render(root, ctx) {
    var esc = global.SBUI.escapeHtml;
    var gameKey = ctx.state.activeGame;
    var gameCfg = global.APP_DATA.GAMES[gameKey];
    var bundle = global.SOULBOUND_DATA[gameKey];
    var evalState = ctx.gameState.evaluator;

    var ringSlotsCount = gameCfg.ringSlots;
    var report = global.SBEvaluator.evaluate(gameKey, evalState, bundle);
    var alloc = report.allocation;
    var spec = alloc ? alloc.spec : global.SBAllocator.GAME_SPECS[gameKey];

    if (!evalState.stats || Object.keys(evalState.stats).length === 0) {
      evalState.stats = Object.assign({}, alloc.stats);
    }

    var byId = Object.create(null);
    (bundle.weapons || []).concat(bundle.rings || [], bundle.spells || []).forEach(function (it) {
      byId[it.id] = it;
    });

    var handSlots = [
      { key: 'rh1', label: 'Right 1' },
      { key: 'rh2', label: 'Right 2' },
      { key: 'lh1', label: 'Left 1' },
      { key: 'lh2', label: 'Left 2' }
    ];
    var activeSlot = evalState.activeSlot || 'rh1';

    var eqRings = (evalState.rings || []).slice(0, ringSlotsCount).filter(Boolean);
    var eqSpells = (evalState.spells || []).filter(Boolean);

    var wq = (evalState.weaponSearch || '').trim().toLowerCase();
    var filteredWeapons = (bundle.weapons || []).filter(function (w) {
      if (!wq) return true;
      return (w.name + ' ' + w.subType + ' ' + w.atkType).toLowerCase().indexOf(wq) !== -1;
    }).slice(0, 48);

    var rq = (evalState.ringSearch || '').trim().toLowerCase();
    var filteredRings = (bundle.rings || []).filter(function (r) {
      if (!rq) return true;
      return (r.name + ' ' + r.summary).toLowerCase().indexOf(rq) !== -1;
    });

    var sq = (evalState.spellSearch || '').trim().toLowerCase();
    var filteredSpells = (bundle.spells || []).filter(function (s) {
      if (!sq) return true;
      return (s.name + ' ' + (s.school || s.subType)).toLowerCase().indexOf(sq) !== -1;
    }).slice(0, 48);

    var eqWeaponIds = Object.create(null);
    handSlots.forEach(function (sl) {
      var id = evalState.slots[sl.key];
      if (id) eqWeaponIds[id] = true;
    });

    var eqRingSet = Object.create(null);
    eqRings.forEach(function (id) { eqRingSet[id] = true; });
    var ringsFull = eqRings.length >= ringSlotsCount;

    var eqSpellSet = Object.create(null);
    eqSpells.forEach(function (id) { eqSpellSet[id] = true; });
    var spellsFull = eqSpells.length >= 6;

    var activeElId = document.activeElement && document.activeElement.id;
    var activeStatInput = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-stat-input');
    var targetSL = Number(evalState.targetLevel) || spec.defaultLevel;
    var actualSL = alloc ? alloc.actualLevel : targetSL;
    var twoHFactor = gameKey === 'ds2' ? '2×' : '1.5×';

    root.innerHTML =
      '<section style="display:flex;flex-direction:column;gap:18px;">' +
      '<div class="sb-surface">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(197,155,70,0.14);">' +
      '<div>' +
      '<h1 class="control-title">Build Evaluator &amp; Stat Planner — ' + esc(gameCfg.title) + '</h1>' +
      '<p class="control-sub">Slide or edit all ' + spec.statOrder.length + ' attributes in real time, toggle 2H grip beside your weapon, equip ' + ringSlotsCount + ' rings &amp; spells, and inspect live boss matchups.</p>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<span id="sb-sl-badge" class="badge badge-gold font-mono-num" style="font-size:0.78rem;padding:5px 10px;">SL ' + actualSL + '</span>' +
      '<button type="button" id="sb-eval-clear" class="btn btn-ghost">Clear Loadout</button>' +
      '</div>' +
      '</div>' +

      '<div class="sl-controls-grid">' +
      '<div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
      '<label for="sb-sl-range" class="section-micro-label" style="margin-bottom:0;">Auto-Allocate Target Soul Level</label>' +
      '<span id="sb-sl-preset-readout" class="font-mono-num" style="font-size:0.76rem;color:var(--accent-brass-bright);">Target SL ' + targetSL + '</span>' +
      '</div>' +
      '<div class="sl-presets">' +
      spec.presets.map(function (lv) {
        return '<button type="button" class="sl-preset-btn' + (actualSL === lv ? ' is-active' : '') + '" data-sl-preset="' + lv + '">' + lv + '</button>';
      }).join('') +
      '</div>' +
      '<input id="sb-sl-range" class="sb-slider" type="range" style="--slider-pct:' + sliderPct(targetSL, spec.minSlider, spec.maxSlider) + ';" min="' + spec.minSlider + '" max="' + spec.maxSlider + '" step="5" value="' + Math.min(spec.maxSlider, Math.max(spec.minSlider, targetSL)) + '" aria-label="Target Soul Level">' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
      '<div>' +
      '<div class="section-micro-label">Starting Class (Floor Caps)</div>' +
      '<div id="sb-origin-class"></div>' +
      '</div>' +
      '<p style="font-size:0.72rem;color:var(--text-dim);">Attributes cannot drop below ' + esc(alloc ? alloc.recommendedClass.name : 'starting class') + ' minimums or exceed 99.</p>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="split-evaluator">' +
      '<div style="display:flex;flex-direction:column;gap:18px;min-width:0;">' +

      '<section class="eval-panel" aria-label="Loadout configuration">' +
      '<div class="eval-block">' +
      '<div class="weapon-block-head">' +
      '<div class="section-micro-label" style="margin-bottom:0;">Weapons, Shields &amp; Catalysts (Click slot, then tap gear)</div>' +
      '<label id="sb-two-hand-wrap" class="weapon-2h-toggle' + (evalState.twoHanded ? ' is-active' : '') + '" title="Account for two-handing effective Strength requirements and scaling">' +
      '<input type="checkbox" id="sb-two-hand-chk" class="sb-checkbox"' + (evalState.twoHanded ? ' checked' : '') + '>' +
      '<span>Two-Hand (' + twoHFactor + ' STR)</span>' +
      '</label>' +
      '</div>' +
      '<div class="slot-target-row">' +
      handSlots.map(function (sl) {
        var item = byId[evalState.slots[sl.key]];
        var act = activeSlot === sl.key ? ' is-active' : '';
        return (
          '<button type="button" class="slot-target-btn' + act + '" data-target-slot="' + sl.key + '">' +
          '<span class="slot-target-key">' + esc(sl.label) + '</span>' +
          '<span class="slot-target-val">' + esc(item ? item.name : '— Empty —') + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div class="equipped-strip">' +
      handSlots.map(function (sl) {
        var item = byId[evalState.slots[sl.key]];
        if (!item) return '';
        return (
          '<button type="button" class="equipped-pill" data-clear-slot="' + sl.key + '" title="Click to unequip ' + esc(sl.label) + '">' +
          '<img src="' + esc(item.image) + '" alt="">' +
          '<span>' + esc(sl.label) + ': ' + esc(item.name) + '</span>' +
          '<span style="opacity:0.7;">×</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div id="sb-weapon-req-strip" class="req-check-strip">' + renderReqStripHtml(gameKey, evalState, report) + '</div>' +
      '<div class="search-box" style="margin-bottom:8px;">' +
      '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="sb-eval-wpn-search" class="search-input" type="search" value="' + esc(evalState.weaponSearch || '') + '" placeholder="Filter weapons, shields, staves, chimes, flames..." aria-label="Filter weapons">' +
      '</div>' +
      '<div class="gear-grid">' +
      filteredWeapons.map(function (w) {
        var isEq = Boolean(eqWeaponIds[w.id]);
        return (
          '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + '" data-pick-weapon="' + esc(w.id) + '" title="' + esc(w.summary) + '">' +
          '<div class="gear-tile-art"><img src="' + esc(w.image) + '" alt="' + esc(w.name) + '" loading="lazy"></div>' +
          '<div class="gear-tile-name">' + esc(w.name) + '</div>' +
          '<div class="gear-tile-sub">' + esc(w.subType) + '</div>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '</div>' +

      '<div class="eval-block">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
      '<div class="section-micro-label" style="margin-bottom:0;">Rings (' + eqRings.length + ' / ' + ringSlotsCount + ' Equipped)</div>' +
      '<div class="ring-sockets">' +
      Array.from({ length: ringSlotsCount }, function (_, i) {
        return '<span class="ring-socket' + (i < eqRings.length ? ' is-filled' : '') + '"></span>';
      }).join('') +
      '</div>' +
      '</div>' +
      '<div class="equipped-strip">' +
      eqRings.map(function (rid) {
        var r = byId[rid];
        if (!r) return '';
        return (
          '<button type="button" class="equipped-pill" data-toggle-ring="' + esc(r.id) + '" title="Click to unequip">' +
          '<img src="' + esc(r.image) + '" alt="">' +
          '<span>' + esc(r.name) + '</span>' +
          '<span style="opacity:0.7;">×</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div class="search-box" style="margin-bottom:8px;">' +
      '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="sb-eval-ring-search" class="search-input" type="search" value="' + esc(evalState.ringSearch || '') + '" placeholder="Filter rings..." aria-label="Filter rings">' +
      '</div>' +
      '<div class="gear-grid">' +
      filteredRings.map(function (r) {
        var isEq = Boolean(eqRingSet[r.id]);
        var disabledAttr = !isEq && ringsFull ? 'disabled title="All ' + ringSlotsCount + ' ring slots are full"' : 'title="' + esc(r.summary) + '"';
        return (
          '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + '" data-toggle-ring="' + esc(r.id) + '" ' + disabledAttr + '>' +
          '<div class="gear-tile-art"><img src="' + esc(r.image) + '" alt="' + esc(r.name) + '" loading="lazy"></div>' +
          '<div class="gear-tile-name">' + esc(r.name) + '</div>' +
          '<div class="gear-tile-sub">' + esc(r.dlc) + '</div>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '</div>' +

      '<div class="eval-block">' +
      '<div class="section-micro-label">Spells &amp; Attunement (' + eqSpells.length + ' / 6 Equipped)</div>' +
      '<div class="equipped-strip">' +
      eqSpells.map(function (sid) {
        var s = byId[sid];
        if (!s) return '';
        return (
          '<button type="button" class="equipped-pill" data-toggle-spell="' + esc(s.id) + '" title="Click to unattune">' +
          '<img src="' + esc(s.image) + '" alt="">' +
          '<span>' + esc(s.name) + '</span>' +
          '<span style="opacity:0.7;">×</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div class="search-box" style="margin-bottom:8px;">' +
      '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="sb-eval-spell-search" class="search-input" type="search" value="' + esc(evalState.spellSearch || '') + '" placeholder="Filter sorceries, miracles, pyromancies, hexes..." aria-label="Filter spells">' +
      '</div>' +
      '<div class="gear-grid">' +
      filteredSpells.map(function (s) {
        var isEq = Boolean(eqSpellSet[s.id]);
        var disabledAttr = !isEq && spellsFull ? 'disabled title="Max 6 spells equipped"' : 'title="' + esc(s.summary) + '"';
        return (
          '<button type="button" class="gear-tile' + (isEq ? ' is-equipped' : '') + '" data-toggle-spell="' + esc(s.id) + '" ' + disabledAttr + '>' +
          '<div class="gear-tile-art"><img src="' + esc(s.image) + '" alt="' + esc(s.name) + '" loading="lazy"></div>' +
          '<div class="gear-tile-name">' + esc(s.name) + '</div>' +
          '<div class="gear-tile-sub">' + esc(s.school || s.subType) + '</div>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '</div>' +
      '</section>' +

      renderAllocationCard(gameKey, alloc) +
      '</div>' +

      '<aside id="sb-eval-report-host" class="report-panel archive-detail-sticky" aria-live="polite" aria-label="Live build evaluation report">' +
      renderReportInnerHtml(gameKey, evalState, report, actualSL) +
      '</aside>' +
      '</div></section>';

    function reallocateForLevel(newLevel, classNameOverride) {
      var handItems = handSlots.map(function (sl) { return byId[evalState.slots[sl.key]]; }).filter(Boolean);
      var ringsObj = eqRings.map(function (id) { return byId[id]; }).filter(Boolean);
      var spellsObj = eqSpells.map(function (id) { return byId[id]; }).filter(Boolean);
      var nextAlloc = global.SBAllocator.allocate({
        gameKey: gameKey,
        targetLevel: newLevel,
        twoHanded: evalState.twoHanded,
        className: classNameOverride !== undefined ? classNameOverride : evalState.startingClass,
        handItems: handItems,
        rings: ringsObj,
        spells: spellsObj
      });
      evalState.targetLevel = newLevel;
      evalState.stats = Object.assign({}, nextAlloc.stats);
      if (classNameOverride !== undefined) evalState.startingClass = classNameOverride;
      fixNotices[gameKey] = '';
    }

    function syncLiveEvaluator() {
      var liveReport = global.SBEvaluator.evaluate(gameKey, evalState, bundle);
      var liveAlloc = liveReport.allocation;
      if (!liveAlloc) return;
      var liveSL = liveAlloc.actualLevel;

      var slBadgeEl = document.getElementById('sb-sl-badge');
      if (slBadgeEl) slBadgeEl.textContent = 'SL ' + liveSL;

      var slReadoutEl = document.getElementById('sb-sl-preset-readout');
      if (slReadoutEl) slReadoutEl.textContent = 'Target SL ' + (Number(evalState.targetLevel) || liveSL);

      root.querySelectorAll('[data-sl-preset]').forEach(function (btn) {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-sl-preset')) === liveSL);
      });

      var slSliderEl = document.getElementById('sb-sl-range');
      if (slSliderEl) {
        if (document.activeElement !== slSliderEl) {
          slSliderEl.value = String(Math.min(spec.maxSlider, Math.max(spec.minSlider, liveSL)));
        }
        slSliderEl.style.setProperty('--slider-pct', sliderPct(Number(slSliderEl.value), spec.minSlider, spec.maxSlider));
      }

      var reqStripEl = document.getElementById('sb-weapon-req-strip');
      if (reqStripEl) {
        reqStripEl.innerHTML = renderReqStripHtml(gameKey, evalState, liveReport);
      }

      var originEl = document.getElementById('sb-alloc-origin');
      if (originEl) originEl.innerHTML = renderAllocOriginHtml(liveAlloc);

      var vitalsEl = document.getElementById('sb-alloc-vitals');
      if (vitalsEl) vitalsEl.innerHTML = renderAllocVitalsHtml(gameKey, liveAlloc.vitals);

      var notesEl = document.getElementById('sb-alloc-notes');
      if (notesEl) notesEl.innerHTML = renderAllocNotesHtml(liveAlloc);

      spec.statOrder.forEach(function (k) {
        var val = liveAlloc.stats[k];
        var base = liveAlloc.recommendedClass.stats[k];
        var delta = val - base;
        var capInfo = global.SBAllocator.getStatCapStatus(gameKey, k, val);
        var pct = Math.min(100, Math.round((val / 65) * 100));

        var badgeEl = root.querySelector('[data-stat-cap-badge="' + k + '"]');
        if (badgeEl) {
          badgeEl.textContent = capInfo.label;
          badgeEl.className = 'badge ' + capBadgeClass(capInfo.tier);
        }

        var deltaEl = root.querySelector('[data-stat-delta="' + k + '"]');
        if (deltaEl) {
          deltaEl.textContent = '+' + delta;
          deltaEl.style.display = delta > 0 ? '' : 'none';
        }

        var decEl = root.querySelector('[data-stat-dec="' + k + '"]');
        if (decEl) decEl.disabled = val <= base;

        var incEl = root.querySelector('[data-stat-inc="' + k + '"]');
        if (incEl) incEl.disabled = val >= 99;

        var numEl = root.querySelector('[data-stat-input="' + k + '"]');
        if (numEl && document.activeElement !== numEl) {
          numEl.value = String(val);
        }

        var rangeEl = root.querySelector('[data-stat-slider="' + k + '"]');
        if (rangeEl) {
          if (document.activeElement !== rangeEl) {
            rangeEl.value = String(val);
          }
          rangeEl.style.setProperty('--slider-pct', sliderPct(val, base, 99));
        }

        var fillEl = root.querySelector('[data-stat-fill="' + k + '"]');
        if (fillEl) fillEl.style.width = pct + '%';
      });

      var reportHost = document.getElementById('sb-eval-report-host');
      if (reportHost) {
        reportHost.innerHTML = renderReportInnerHtml(gameKey, evalState, liveReport, liveSL);
      }

      // Keep module-scoped reference up to date for Apply Fix click handler
      report = liveReport;
      alloc = liveAlloc;
    }

    new global.SBUI.CustomSelect(document.getElementById('sb-origin-class'), {
      ariaLabel: 'Starting Class Floor',
      value: evalState.startingClass || '',
      options: [{ value: '', label: 'Auto (Best Fit · ' + (alloc ? alloc.recommendedClass.name : 'Optimal') + ')' }].concat(
        spec.classes.map(function (c) {
          return { value: c.name, label: c.name, meta: 'SL ' + c.level };
        })
      ),
      onChange: function (val) {
        evalState.startingClass = val;
        var chosenCls = val ? spec.classes.find(function (c) { return c.name === val; }) : alloc.recommendedClass;
        if (chosenCls) {
          spec.statOrder.forEach(function (k) {
            evalState.stats[k] = Math.max(chosenCls.stats[k], Math.min(99, evalState.stats[k] || chosenCls.stats[k]));
          });
        }
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
      }
    });

    var slSlider = document.getElementById('sb-sl-range');
    if (slSlider) {
      slSlider.addEventListener('input', function () {
        if (!undoSnapshots[gameKey]) {
          undoSnapshots[gameKey] = Object.assign({}, evalState.stats);
        }
        reallocateForLevel(Number(slSlider.value));
        syncLiveEvaluator();
      });
      slSlider.addEventListener('change', function () {
        ctx.save();
      });
    }

    var twoHandChk = document.getElementById('sb-two-hand-chk');
    if (twoHandChk) {
      twoHandChk.addEventListener('change', function () {
        evalState.twoHanded = Boolean(twoHandChk.checked);
        var wrapEl = document.getElementById('sb-two-hand-wrap');
        if (wrapEl) wrapEl.classList.toggle('is-active', evalState.twoHanded);
        fixNotices[gameKey] = '';
        ctx.save();
        syncLiveEvaluator();
      });
    }

    root.querySelectorAll('[data-stat-input]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var k = inp.getAttribute('data-stat-input');
        var minBase = alloc ? alloc.recommendedClass.stats[k] : 1;
        var parsed = Number(inp.value);
        if (!isNaN(parsed) && inp.value !== '') {
          evalState.stats[k] = Math.max(minBase, Math.min(99, Math.round(parsed)));
          fixNotices[gameKey] = '';
          syncLiveEvaluator();
        }
      });
      inp.addEventListener('change', function () {
        var k = inp.getAttribute('data-stat-input');
        var minBase = alloc ? alloc.recommendedClass.stats[k] : 1;
        evalState.stats[k] = Math.max(minBase, Math.min(99, Math.round(Number(inp.value) || minBase)));
        inp.value = String(evalState.stats[k]);
        fixNotices[gameKey] = '';
        ctx.save();
        syncLiveEvaluator();
      });
    });

    root.querySelectorAll('[data-stat-slider]').forEach(function (sl) {
      sl.addEventListener('input', function () {
        var k = sl.getAttribute('data-stat-slider');
        var minBase = alloc ? alloc.recommendedClass.stats[k] : 1;
        evalState.stats[k] = Math.max(minBase, Math.min(99, Math.round(Number(sl.value) || minBase)));
        fixNotices[gameKey] = '';
        syncLiveEvaluator();
      });
      sl.addEventListener('change', function () {
        ctx.save();
      });
    });

    var searchBindings = [
      ['sb-eval-wpn-search', 'weaponSearch'],
      ['sb-eval-ring-search', 'ringSearch'],
      ['sb-eval-spell-search', 'spellSearch']
    ];
    searchBindings.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener('input', function () {
        evalState[pair[1]] = el.value;
        ctx.save();
        render(root, ctx);
        var restored = document.getElementById(pair[0]);
        if (restored) {
          restored.focus();
          restored.setSelectionRange(restored.value.length, restored.value.length);
        }
      });
    });

    if (activeElId && /^sb-eval-(wpn|ring|spell)-search$/.test(activeElId)) {
      var ref = document.getElementById(activeElId);
      if (ref && document.activeElement !== ref) ref.focus();
    } else if (activeStatInput) {
      var sRef = root.querySelector('[data-stat-input="' + activeStatInput + '"]');
      if (sRef && document.activeElement !== sRef) sRef.focus();
    }

    root.onclick = function (e) {
      var presetBtn = e.target.closest('[data-sl-preset]');
      if (presetBtn) {
        undoSnapshots[gameKey] = Object.assign({}, evalState.stats);
        reallocateForLevel(Number(presetBtn.getAttribute('data-sl-preset')));
        ctx.save();
        render(root, ctx);
        return;
      }

      var decBtn = e.target.closest('[data-stat-dec]');
      if (decBtn) {
        var dk = decBtn.getAttribute('data-stat-dec');
        var dBase = alloc ? alloc.recommendedClass.stats[dk] : 1;
        evalState.stats[dk] = Math.max(dBase, (evalState.stats[dk] || dBase) - 1);
        fixNotices[gameKey] = '';
        ctx.save();
        syncLiveEvaluator();
        return;
      }

      var incBtn = e.target.closest('[data-stat-inc]');
      if (incBtn) {
        var ik = incBtn.getAttribute('data-stat-inc');
        evalState.stats[ik] = Math.min(99, (evalState.stats[ik] || 10) + 1);
        fixNotices[gameKey] = '';
        ctx.save();
        syncLiveEvaluator();
        return;
      }

      if (e.target.closest('#sb-reset-stats')) {
        undoSnapshots[gameKey] = Object.assign({}, evalState.stats);
        var cls = alloc ? alloc.recommendedClass : spec.classes[0];
        evalState.stats = Object.assign({}, cls.stats);
        fixNotices[gameKey] = 'Reset attributes to ' + cls.name + ' starting baseline (SL ' + cls.level + ').';
        ctx.save();
        render(root, ctx);
        return;
      }

      if (e.target.closest('#sb-apply-fix')) {
        var curFix = report && report.fix;
        if (curFix && curFix.changes.length > 0) {
          undoSnapshots[gameKey] = Object.assign({}, evalState.stats);
          evalState.stats = Object.assign({}, curFix.fixedStats);
          evalState.targetLevel = curFix.newLevel;
          fixNotices[gameKey] = curFix.summary;
          ctx.save();
          render(root, ctx);
        }
        return;
      }

      if (e.target.closest('#sb-undo-fix')) {
        if (undoSnapshots[gameKey]) {
          evalState.stats = Object.assign({}, undoSnapshots[gameKey]);
          undoSnapshots[gameKey] = null;
          fixNotices[gameKey] = '';
          ctx.save();
          render(root, ctx);
        }
        return;
      }

      var targetSlot = e.target.closest('[data-target-slot]');
      if (targetSlot) {
        evalState.activeSlot = targetSlot.getAttribute('data-target-slot');
        ctx.save();
        render(root, ctx);
        return;
      }

      var clearSlot = e.target.closest('[data-clear-slot]');
      if (clearSlot) {
        evalState.slots[clearSlot.getAttribute('data-clear-slot')] = '';
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
        return;
      }

      var pickWpn = e.target.closest('[data-pick-weapon]');
      if (pickWpn) {
        var wid = pickWpn.getAttribute('data-pick-weapon');
        var curSlot = evalState.activeSlot || 'rh1';
        evalState.slots[curSlot] = evalState.slots[curSlot] === wid ? '' : wid;
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
        return;
      }

      var togRing = e.target.closest('[data-toggle-ring]');
      if (togRing) {
        var rid = togRing.getAttribute('data-toggle-ring');
        var rIdx = evalState.rings.indexOf(rid);
        if (rIdx !== -1 && rIdx < ringSlotsCount) {
          evalState.rings[rIdx] = '';
        } else {
          var emptyR = -1;
          for (var i = 0; i < ringSlotsCount; i++) {
            if (!evalState.rings[i]) { emptyR = i; break; }
          }
          if (emptyR !== -1) evalState.rings[emptyR] = rid;
        }
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
        return;
      }

      var togSpell = e.target.closest('[data-toggle-spell]');
      if (togSpell) {
        var sid = togSpell.getAttribute('data-toggle-spell');
        var sIdx = evalState.spells.indexOf(sid);
        if (sIdx !== -1) {
          evalState.spells[sIdx] = '';
        } else {
          var emptyS = evalState.spells.indexOf('');
          if (emptyS !== -1) evalState.spells[emptyS] = sid;
        }
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
        return;
      }

      var mTab = e.target.closest('[data-matchup-tab]');
      if (mTab) {
        evalState.matchupTab = mTab.getAttribute('data-matchup-tab');
        ctx.save();
        syncLiveEvaluator();
        return;
      }

      var jumpBoss = e.target.closest('[data-jump-boss]');
      if (jumpBoss) {
        ctx.app.openBossAdvisor(jumpBoss.getAttribute('data-jump-boss'));
        return;
      }

      if (e.target.closest('#sb-eval-clear')) {
        evalState.slots = { rh1: '', rh2: '', lh1: '', lh2: '' };
        evalState.rings = Array(ringSlotsCount).fill('');
        evalState.spells = Array(6).fill('');
        fixNotices[gameKey] = '';
        ctx.save();
        render(root, ctx);
      }
    };
  }

  global.SBViewEvaluator = {
    render: render
  };
})(window);
