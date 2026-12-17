(function (global) {
  'use strict';

  function getAllItems(bundle) {
    if (!bundle) return [];
    return []
      .concat(bundle.weapons || [])
      .concat(bundle.rings || [])
      .concat(bundle.spells || [])
      .concat(bundle.armor || [])
      .concat(bundle.bosses || []);
  }

  function getFeaturedItems(gameKey, bundle) {
    var cfg = (global.APP_DATA && global.APP_DATA.GAMES && global.APP_DATA.GAMES[gameKey]) || {};
    var wanted = cfg.featuredIds || [];
    var all = getAllItems(bundle);
    var byId = Object.create(null);
    all.forEach(function (it) { byId[it.id] = it; });

    var picks = wanted.map(function (id) { return byId[id]; }).filter(Boolean);
    if (picks.length < 12) {
      ['weapon', 'ring', 'spell', 'armor', 'boss'].forEach(function (cat) {
        var extra = all.filter(function (x) {
          return x.category === cat && picks.indexOf(x) === -1;
        }).slice(0, 3);
        picks = picks.concat(extra);
      });
    }
    return picks.slice(0, 14);
  }

  function filterItems(all, gameKey, archState) {
    var q = (archState.search || '').trim().toLowerCase();
    var cat = archState.category || 'all';
    var dlc = archState.dlc || 'All Editions';
    var flt = archState.filter || 'all';

    return all.filter(function (item) {
      if (cat !== 'all' && item.category !== cat) return false;
      if (dlc !== 'All Editions' && item.dlc !== dlc) return false;

      if (q) {
        var hay = (item.name + ' ' + item.subType + ' ' + item.area + ' ' + item.dlc + ' ' + item.summary + ' ' + (item.loreQuote || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }

      if (flt !== 'all') {
        if (flt === 'shield') return item.slotGroup === 'shield';
        if (flt === 'catalyst') return item.slotGroup === 'catalyst';
        if (flt === 'str-scale') return item.scaling && /^[SAB]$/.test(item.scaling.str);
        if (flt === 'dex-scale') return item.scaling && /^[SAB]$/.test(item.scaling.dex);
        if (flt === 'int-fth') return (item.requirements && (item.requirements.int > 0 || item.requirements.fth > 0));
        if (flt === 'physical') return (item.damage && item.damage.physical > 0) || (item.weaknesses && item.weaknesses.indexOf('Physical') !== -1);
        if (flt === 'magic') return (item.damage && item.damage.magic > 0) || (item.weaknesses && item.weaknesses.indexOf('Magic') !== -1);
        if (flt === 'fire') return (item.damage && item.damage.fire > 0) || (item.weaknesses && item.weaknesses.indexOf('Fire') !== -1);
        if (flt === 'lightning') return (item.damage && item.damage.lightning > 0) || (item.weaknesses && item.weaknesses.indexOf('Lightning') !== -1);
        if (flt === 'dark' && gameKey !== 'ds1') {
          return (item.damage && item.damage.dark > 0) || (item.weaknesses && item.weaknesses.indexOf('Dark') !== -1);
        }
      }
      return true;
    });
  }

  function categoryKicker(item) {
    if (item.category === 'boss') return (item.stage || 'Story') + ' Boss';
    if (item.category === 'armor') return item.subType || 'Armor Set';
    return item.subType || item.category;
  }

  function renderElementRows(gameKey, labelTitle, values) {
    var esc = global.SBUI.escapeHtml;
    var elements = gameKey === 'ds1'
      ? ['Physical', 'Magic', 'Fire', 'Lightning']
      : ['Physical', 'Magic', 'Fire', 'Lightning', 'Dark'];

    return (
      '<div class="detail-section">' +
      '<div class="section-micro-label">' + esc(labelTitle) + '</div>' +
      '<div class="kv-grid">' +
      elements.map(function (el) {
        var val = values && values[el.toLowerCase()] != null ? values[el.toLowerCase()] : 0;
        return (
          '<div class="kv-cell">' +
          '<span class="kv-label">' + esc(el) + '</span>' +
          '<span class="kv-val font-mono-num">' + esc(val) + '</span>' +
          '</div>'
        );
      }).join('') +
      '</div></div>'
    );
  }

  function renderDetailCard(gameKey, gameCfg, item) {
    var esc = global.SBUI.escapeHtml;
    if (!item) {
      return (
        '<div class="sb-surface" style="text-align:center;padding:36px 20px;">' +
        '<h3 style="font-size:1rem;">Select an Entry to Inspect</h3>' +
        '<p style="margin-top:6px;font-size:0.8rem;color:var(--text-muted);">Choose any weapon, ring, spell, armor set, or boss from the archive index to inspect its stats, lore, and build actions.</p>' +
        '</div>'
      );
    }

    var isBoss = item.category === 'boss';
    var isDlc = item.dlc && item.dlc !== 'Base Game';
    var backBtnHtml = '<button type="button" class="btn btn-ghost mobile-only-inline btn-sm" data-action="close-detail">Close / Index ↓</button>';

    var headerHtml = '';
    if (isBoss) {
      var hpShow = item.hpDisplay || (item.hp || 0).toLocaleString();
      headerHtml =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
        global.SBUI.renderArtHtml(item, 'banner') +
        '<div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
        '<span class="badge badge-ember">' + esc(categoryKicker(item)) + '</span>' +
        (isDlc ? '<span class="badge badge-gold">' + esc(item.dlc) + '</span>' : '<span class="badge">Base Game</span>') +
        (item.parryable ? '<span class="badge badge-strong">Parryable</span>' : '') +
        '</div>' +
        backBtnHtml +
        '</div>' +
        '<h2 style="font-size:1.3rem;margin-top:6px;">' + esc(item.name) + '</h2>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:5px;font-size:0.8rem;color:var(--text-muted);">' +
        '<span class="font-mono-num" style="color:var(--accent-brass-bright);">HP ' + esc(hpShow) + '</span>' +
        '<span>·</span>' +
        '<span>' + esc(item.area) + '</span>' +
        '</div></div></div>';
    } else {
      headerHtml =
        '<div style="display:flex;align-items:center;gap:14px;">' +
        global.SBUI.renderArtHtml(item, 'lg') +
        '<div style="min-width:0;flex:1;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
        '<span class="badge badge-ember">' + esc(categoryKicker(item)) + '</span>' +
        (isDlc ? '<span class="badge badge-gold">' + esc(item.dlc) + '</span>' : '<span class="badge">Base Game</span>') +
        '</div>' +
        backBtnHtml +
        '</div>' +
        '<h2 style="font-size:1.22rem;margin-top:5px;">' + esc(item.name) + '</h2>' +
        '<div style="font-size:0.79rem;color:var(--text-muted);margin-top:4px;">' + esc(item.area) + '</div>' +
        '</div></div>';
    }

    var primaryBtn = '';
    var secondaryBtn = '';
    if (isBoss) {
      primaryBtn = '<button type="button" class="btn btn-primary" data-action="plan-fight" data-id="' + esc(item.id) + '">Plan Fight in Bosses</button>';
      secondaryBtn = '<button type="button" class="btn btn-ghost" data-action="open-evaluator">Open Evaluator</button>';
    } else if (item.category === 'armor') {
      primaryBtn = '<button type="button" class="btn btn-primary" data-action="open-evaluator">Open Evaluator</button>';
      secondaryBtn = '<button type="button" class="btn btn-ghost" data-action="open-bosses">Boss Advisor</button>';
    } else {
      primaryBtn = '<button type="button" class="btn btn-primary" data-action="equip" data-id="' + esc(item.id) + '">Equip in Evaluator</button>';
      secondaryBtn = '<button type="button" class="btn btn-ghost" data-action="open-bosses">Boss Advisor</button>';
    }

    var sectionsHtml =
      '<div class="detail-section">' +
      '<div class="section-micro-label">Item Chronicle &amp; Lore</div>' +
      '<blockquote class="lore-quote">“' + esc(item.loreQuote) + '”' +
      '<cite class="lore-cite">— ' + esc(gameCfg.title) + ' (' + esc(item.dlc) + ')</cite></blockquote>' +
      '</div>';

    if (item.category === 'weapon') {
      var req = item.requirements || {};
      var sc = item.scaling || {};
      sectionsHtml += renderElementRows(gameKey, item.slotGroup === 'shield' ? 'Guard Absorption (%)' : 'Base Attack Rating', item.slotGroup === 'shield' ? item.defenses : item.damage);
      sectionsHtml +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Requirements &amp; Scaling</div>' +
        '<div class="kv-grid">' +
        '<div class="kv-cell"><span class="kv-label">STR / Scale</span><span class="kv-val font-mono-num">' + esc(req.str) + ' · <span style="color:var(--accent-brass-bright)">' + esc(sc.str) + '</span></span></div>' +
        '<div class="kv-cell"><span class="kv-label">DEX / Scale</span><span class="kv-val font-mono-num">' + esc(req.dex) + ' · <span style="color:var(--accent-brass-bright)">' + esc(sc.dex) + '</span></span></div>' +
        '<div class="kv-cell"><span class="kv-label">INT / Scale</span><span class="kv-val font-mono-num">' + esc(req.int) + ' · <span style="color:var(--accent-brass-bright)">' + esc(sc.int) + '</span></span></div>' +
        '<div class="kv-cell"><span class="kv-label">FTH / Scale</span><span class="kv-val font-mono-num">' + esc(req.fth) + ' · <span style="color:var(--accent-brass-bright)">' + esc(sc.fth) + '</span></span></div>' +
        '<div class="kv-cell"><span class="kv-label">Damage Type</span><span class="kv-val">' + esc(item.atkType || 'Standard') + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Stability / Wt</span><span class="kv-val font-mono-num">' + esc((item.defenses && item.defenses.stability) || 0) + ' · ' + esc(item.weight || 0) + '</span></div>' +
        '</div></div>';
    } else if (item.category === 'ring') {
      sectionsHtml +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Ring Effect</div>' +
        '<p style="font-size:0.88rem;color:var(--text-wax);line-height:1.55;">' + esc(item.effect || item.summary) + '</p>' +
        '</div>';
      if (item.variants) {
        sectionsHtml +=
          '<div class="detail-section">' +
          '<div class="section-micro-label">Variants &amp; Availability</div>' +
          '<p style="font-size:0.83rem;color:var(--accent-brass-bright);line-height:1.5;">' + esc(item.variants) + '</p>' +
          '</div>';
      }
    } else if (item.category === 'spell') {
      var sreq = item.requirements || {};
      sectionsHtml +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Attunement &amp; Requirements</div>' +
        '<div class="kv-grid">' +
        '<div class="kv-cell"><span class="kv-label">School</span><span class="kv-val">' + esc(item.school || item.subType) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Slots</span><span class="kv-val font-mono-num">' + esc(item.slots || 1) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">INT Req</span><span class="kv-val font-mono-num">' + esc(sreq.int || 0) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">FTH Req</span><span class="kv-val font-mono-num">' + esc(sreq.fth || 0) + '</span></div>' +
        '</div></div>';
    } else if (item.category === 'armor') {
      sectionsHtml += renderElementRows(gameKey, 'Set Defenses & Absorption', item.defenses);
      sectionsHtml +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Armor Set Overview</div>' +
        '<div class="kv-grid">' +
        '<div class="kv-cell"><span class="kv-label">Class</span><span class="kv-val">' + esc(item.subType) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Poise</span><span class="kv-val font-mono-num">' + esc((item.defenses && item.defenses.poise) || 0) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Total Weight</span><span class="kv-val font-mono-num">' + esc(item.weight || 0) + '</span></div>' +
        '</div>' +
        '<ul class="piece-list">' +
        (item.pieces || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
        '</ul></div>';
    } else if (isBoss) {
      sectionsHtml +=
        '<div class="detail-section">' +
        '<div class="section-micro-label">Encounter Profile</div>' +
        '<div class="kv-grid">' +
        '<div class="kv-cell"><span class="kv-label">NG HP</span><span class="kv-val font-mono-num">' + esc(item.hpDisplay || (item.hp || 0).toLocaleString()) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Souls</span><span class="kv-val font-mono-num">' + esc((item.souls || 0).toLocaleString()) + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Stage</span><span class="kv-val">' + esc(item.stage || 'Mid') + '</span></div>' +
        '<div class="kv-cell"><span class="kv-label">Parryable</span><span class="kv-val">' + (item.parryable ? 'Yes' : 'No') + '</span></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">' +
        (item.weaknesses || []).map(function (w) { return '<span class="badge badge-strong">Weak: ' + esc(w) + '</span>'; }).join('') +
        (item.resistances || []).map(function (r) { return '<span class="badge badge-moderate">Resist: ' + esc(r) + '</span>'; }).join('') +
        '</div></div>';
    }

    return (
      '<article class="detail-card">' +
      '<div class="detail-showcase">' +
      headerHtml +
      '<div class="detail-actions-grid">' + primaryBtn + secondaryBtn + '</div>' +
      '</div>' +
      '<div class="detail-sections">' + sectionsHtml + '</div>' +
      '</article>'
    );
  }

  function render(root, ctx) {
    var esc = global.SBUI.escapeHtml;
    var gameKey = ctx.state.activeGame;
    var gameCfg = global.APP_DATA.GAMES[gameKey];
    var bundle = global.SOULBOUND_DATA[gameKey];
    var arch = ctx.gameState.archive;
    var all = getAllItems(bundle);

    var isDefaultFeatured = !arch.browseAll &&
      !(arch.search && arch.search.trim()) &&
      (arch.category || 'all') === 'all' &&
      (arch.dlc || 'All Editions') === 'All Editions' &&
      (arch.filter || 'all') === 'all';

    var list = isDefaultFeatured ? getFeaturedItems(gameKey, bundle) : filterItems(all, gameKey, arch);

    var selectedItem = null;
    if (arch.selectedId) {
      selectedItem = all.find(function (x) { return x.id === arch.selectedId; }) || null;
    }
    if (!selectedItem && list.length) {
      selectedItem = list[0];
    }

    var catCounts = {
      all: all.length,
      weapon: (bundle.weapons || []).length,
      ring: (bundle.rings || []).length,
      spell: (bundle.spells || []).length,
      armor: (bundle.armor || []).length,
      boss: (bundle.bosses || []).length
    };

    var pills = [
      { key: 'all', label: 'All' },
      { key: 'weapon', label: 'Weapons' },
      { key: 'ring', label: 'Rings' },
      { key: 'spell', label: 'Spells' },
      { key: 'armor', label: 'Armor' },
      { key: 'boss', label: 'Bosses' }
    ];

    var chips = gameCfg.quickChips || [];

    root.innerHTML =
      '<section style="display:flex;flex-direction:column;gap:18px;">' +
      '<div class="sb-surface">' +
      '<div class="control-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;">' +
      '<div>' +
      '<h1 class="control-title">The Archive — ' + esc(gameCfg.title) + '</h1>' +
      '<p class="control-sub">' + esc(gameCfg.subtitle) + ' · Weapons, shields, catalysts, rings, spells, armor sets &amp; bosses.</p>' +
      '</div>' +
      '<div class="font-mono-num" style="font-size:0.78rem;color:var(--text-dim);">' +
      (isDefaultFeatured ? ('Featured ' + list.length + ' of ' + all.length) : ('Showing ' + list.length + ' of ' + all.length)) +
      '</div>' +
      '</div>' +

      '<div class="control-bar">' +
      '<div class="search-box">' +
      '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input type="search" id="sb-arch-search" class="search-input" placeholder="Search weapons, rings, spells, armor sets, bosses, or areas..." value="' + esc(arch.search) + '" aria-label="Search The Archive">' +
      '</div>' +
      '<div class="filter-select-wrap" id="sb-arch-dlc"></div>' +
      '<div class="filter-select-wrap" id="sb-arch-filter"></div>' +
      (isDefaultFeatured
        ? '<button type="button" class="btn btn-primary" id="sb-browse-all-btn">Browse All (' + all.length + ')</button>'
        : '<button type="button" class="btn btn-ghost" id="sb-reset-arch-btn">Reset</button>') +
      '</div>' +

      '<div class="filter-footer">' +
      '<div class="pill-row" role="tablist" aria-label="Archive categories">' +
      pills.map(function (p) {
        var active = (arch.category || 'all') === p.key ? ' is-active' : '';
        return '<button type="button" class="filter-pill' + active + '" data-cat="' + p.key + '">' + esc(p.label) + ' <span class="pill-count">' + catCounts[p.key] + '</span></button>';
      }).join('') +
      '</div>' +
      '<div class="quick-try-row">' +
      '<span>Quick try:</span>' +
      chips.map(function (c) {
        return '<button type="button" class="quick-chip" data-quick="' + esc(c) + '">' + esc(c) + '</button>';
      }).join('') +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="split-archive">' +
      '<div class="archive-list-col" id="sb-arch-list-col">' +
      (list.length
        ? '<div class="archive-list-grid" id="sb-arch-grid">' +
          list.map(function (item) {
            var isSel = selectedItem && selectedItem.id === item.id;
            var rightStat = item.category === 'boss'
              ? 'HP ' + (item.hp || 0).toLocaleString()
              : (item.dlc && item.dlc !== 'Base Game' ? item.dlc : (item.subType || ''));
            var subLine = item.category === 'boss' ? item.area : (item.effect || item.summary);
            return (
              '<button type="button" class="archive-row-card' + (isSel ? ' is-selected' : '') + '" data-item-id="' + esc(item.id) + '">' +
              global.SBUI.renderArtHtml(item, 'sm') +
              '<div class="archive-row-body">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
              '<span class="archive-row-kicker">' + esc(categoryKicker(item)) + '</span>' +
              (rightStat ? '<span class="font-mono-num" style="font-size:0.64rem;color:var(--text-dim);flex-shrink:0;">' + esc(rightStat) + '</span>' : '') +
              '</div>' +
              '<div class="archive-row-title">' + esc(item.name) + '</div>' +
              '<p class="archive-row-desc">' + esc(subLine) + '</p>' +
              '</div></button>'
            );
          }).join('') +
          '</div>'
        : '<div class="empty-state">No entries match your current filters. Try clearing search or switching DLC filter.</div>') +
      '</div>' +
      '<div class="archive-detail-sticky" id="sb-archive-detail">' +
      renderDetailCard(gameKey, gameCfg, selectedItem) +
      '</div>' +
      '</div>' +
      '</section>';

    new global.SBUI.CustomSelect(document.getElementById('sb-arch-dlc'), {
      ariaLabel: 'Filter by DLC Edition',
      value: arch.dlc || 'All Editions',
      options: gameCfg.dlcs.map(function (d) { return { value: d, label: d }; }),
      onChange: function (val) {
        arch.dlc = val;
        arch.browseAll = true;
        ctx.save();
        render(root, ctx);
      }
    });

    var filterOpts = [
      { value: 'all', label: 'All Focuses' },
      { value: 'physical', label: 'Physical' },
      { value: 'magic', label: 'Magic' },
      { value: 'fire', label: 'Fire' },
      { value: 'lightning', label: 'Lightning' }
    ];
    if (gameKey !== 'ds1') filterOpts.push({ value: 'dark', label: 'Dark' });
    filterOpts.push(
      { value: 'str-scale', label: 'High STR Scaling (S/A/B)' },
      { value: 'dex-scale', label: 'High DEX Scaling (S/A/B)' },
      { value: 'int-fth', label: 'INT / FTH Focus' },
      { value: 'shield', label: 'Shields Only' },
      { value: 'catalyst', label: 'Catalysts & Flames' }
    );

    new global.SBUI.CustomSelect(document.getElementById('sb-arch-filter'), {
      ariaLabel: 'Filter by Element or Stat',
      value: (gameKey === 'ds1' && arch.filter === 'dark') ? 'all' : (arch.filter || 'all'),
      options: filterOpts,
      onChange: function (val) {
        arch.filter = val;
        arch.browseAll = true;
        ctx.save();
        render(root, ctx);
      }
    });

    var searchEl = document.getElementById('sb-arch-search');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        arch.search = searchEl.value;
        ctx.save();
        render(root, ctx);
        var next = document.getElementById('sb-arch-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    root.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        arch.category = btn.getAttribute('data-cat');
        arch.browseAll = arch.category !== 'all';
        ctx.save();
        render(root, ctx);
      });
    });

    root.querySelectorAll('[data-quick]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        arch.search = chip.getAttribute('data-quick');
        arch.category = 'all';
        arch.dlc = 'All Editions';
        arch.filter = 'all';
        arch.browseAll = true;
        ctx.save();
        render(root, ctx);
      });
    });

    var browseBtn = document.getElementById('sb-browse-all-btn');
    if (browseBtn) {
      browseBtn.addEventListener('click', function () {
        arch.browseAll = true;
        ctx.save();
        render(root, ctx);
      });
    }

    var resetBtn = document.getElementById('sb-reset-arch-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        arch.search = '';
        arch.category = 'all';
        arch.dlc = 'All Editions';
        arch.filter = 'all';
        arch.browseAll = false;
        ctx.save();
        render(root, ctx);
      });
    }

    var gridEl = document.getElementById('sb-arch-grid');
    if (gridEl) {
      gridEl.addEventListener('click', function (e) {
        var card = e.target.closest('[data-item-id]');
        if (!card) return;
        arch.selectedId = card.getAttribute('data-item-id');
        ctx.save();
        render(root, ctx);
        var detail = document.getElementById('sb-archive-detail');
        if (detail && detail.scrollIntoView) {
          detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    var detailPanel = document.getElementById('sb-archive-detail');
    if (detailPanel) {
      detailPanel.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-action]');
        if (!btn) return;
        var act = btn.getAttribute('data-action');
        var itemId = btn.getAttribute('data-id');
        if (act === 'equip') ctx.app.equipItemInEvaluator(itemId);
        else if (act === 'plan-fight') ctx.app.openBossAdvisor(itemId);
        else if (act === 'open-evaluator') ctx.app.setMode('evaluator');
        else if (act === 'open-bosses') ctx.app.setMode('bosses');
        else if (act === 'close-detail') {
          var listCol = document.getElementById('sb-arch-list-col');
          if (listCol && listCol.scrollIntoView) {
            listCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }
  }

  global.SBViewArchive = {
    render: render
  };
})(window);
