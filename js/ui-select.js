(function (global) {
  'use strict';

  var openInstances = [];

  function closeAllSelects(exceptInstance) {
    openInstances.forEach(function (inst) {
      if (inst !== exceptInstance) inst.close();
    });
  }

  document.addEventListener('click', function (e) {
    openInstances.forEach(function (inst) {
      if (!inst.root.contains(e.target)) inst.close();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllSelects(null);
  });

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderArtHtml(item, sizeClass) {
    if (!item) return '';
    var isBoss = item.category === 'boss';
    var useCover = Boolean(item.isLandscape && (sizeClass === 'banner' || sizeClass === 'md' || (sizeClass === 'sm' && isBoss)));
    var cls = 'entity-art entity-art-' + (sizeClass || 'sm') +
      (isBoss ? ' is-boss' : '') +
      (useCover ? ' is-cover' : '');

    var fallbackJs = "this.onerror=null;this.parentElement.innerHTML='<svg class=\\'sb-sprite-fallback\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' aria-hidden=\\'true\\'><path d=\\'M12 3v18M8 8h8M6 20h12\\' stroke=\\'currentColor\\' stroke-width=\\'1.6\\' stroke-linecap=\\'round\\'/></svg>';";
    return (
      '<div class="' + cls + '">' +
      '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" onerror="' + fallbackJs + '">' +
      '</div>'
    );
  }

  function CustomSelect(container, opts) {
    this.container = container;
    this.options = opts.options || [];
    this.value = opts.value != null ? opts.value : '';
    this.placeholder = opts.placeholder || 'Select...';
    this.searchable = Boolean(opts.searchable);
    this.ariaLabel = opts.ariaLabel || this.placeholder;
    this.onChange = opts.onChange || function () {};
    this.query = '';
    this.isOpen = false;
    this.highlightedIndex = -1;

    this.root = document.createElement('div');
    this.root.className = 'sb-cselect';

    this.trigger = document.createElement('button');
    this.trigger.type = 'button';
    this.trigger.className = 'sb-cselect-trigger';
    this.trigger.setAttribute('aria-haspopup', 'listbox');
    this.trigger.setAttribute('aria-expanded', 'false');
    this.trigger.setAttribute('aria-label', this.ariaLabel);

    this.valueSpan = document.createElement('span');
    this.valueSpan.className = 'sb-cselect-value';

    var chevron = document.createElement('span');
    chevron.className = 'sb-cselect-chevron';
    chevron.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<path d="M6 9l6 6 6-6"/></svg>';

    this.trigger.appendChild(this.valueSpan);
    this.trigger.appendChild(chevron);

    this.menu = document.createElement('div');
    this.menu.className = 'sb-cselect-menu';
    this.menu.setAttribute('role', 'listbox');

    if (this.searchable) {
      this.searchInput = document.createElement('input');
      this.searchInput.type = 'text';
      this.searchInput.className = 'sb-cselect-search';
      this.searchInput.placeholder = 'Filter...';
      this.searchInput.setAttribute('aria-label', 'Filter options');
      var self = this;
      this.searchInput.addEventListener('input', function () {
        self.query = self.searchInput.value.trim().toLowerCase();
        self.highlightedIndex = 0;
        self.renderOptions();
      });
      this.searchInput.addEventListener('click', function (e) {
        e.stopPropagation();
      });
      this.menu.appendChild(this.searchInput);
    }

    this.listEl = document.createElement('div');
    this.menu.appendChild(this.listEl);

    this.root.appendChild(this.trigger);
    this.root.appendChild(this.menu);
    this.container.innerHTML = '';
    this.container.appendChild(this.root);

    this.bindEvents();
    this.updateTriggerLabel();
    this.renderOptions();
    openInstances.push(this);
  }

  CustomSelect.prototype.bindEvents = function () {
    var self = this;
    this.trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (self.isOpen) self.close();
      else self.open();
    });

    this.root.addEventListener('keydown', function (e) {
      var filtered = self.getFilteredOptions();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!self.isOpen) self.open();
        self.highlightedIndex = Math.min(filtered.length - 1, self.highlightedIndex + 1);
        self.renderOptions();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!self.isOpen) self.open();
        self.highlightedIndex = Math.max(0, self.highlightedIndex - 1);
        self.renderOptions();
      } else if (e.key === 'Enter' && self.isOpen) {
        if (self.highlightedIndex >= 0 && filtered[self.highlightedIndex]) {
          e.preventDefault();
          self.selectValue(filtered[self.highlightedIndex].value);
        }
      } else if (e.key === 'Escape') {
        self.close();
        self.trigger.focus();
      }
    });
  };

  CustomSelect.prototype.getFilteredOptions = function () {
    var q = this.query;
    if (!q) return this.options;
    return this.options.filter(function (opt) {
      return String(opt.label).toLowerCase().indexOf(q) !== -1 ||
        String(opt.meta || '').toLowerCase().indexOf(q) !== -1;
    });
  };

  CustomSelect.prototype.updateTriggerLabel = function () {
    var found = null;
    for (var i = 0; i < this.options.length; i++) {
      if (this.options[i].value === this.value) {
        found = this.options[i];
        break;
      }
    }
    this.valueSpan.textContent = found ? found.label : this.placeholder;
  };

  CustomSelect.prototype.renderOptions = function () {
    var self = this;
    var filtered = this.getFilteredOptions();
    this.listEl.innerHTML = '';
    if (!filtered.length) {
      var empty = document.createElement('div');
      empty.className = 'sb-cselect-empty';
      empty.textContent = 'No matching entries';
      this.listEl.appendChild(empty);
      return;
    }
    filtered.forEach(function (opt, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-cselect-option';
      if (opt.value === self.value) btn.classList.add('is-selected');
      if (idx === self.highlightedIndex) btn.classList.add('is-highlighted');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', opt.value === self.value ? 'true' : 'false');

      var labelSpan = document.createElement('span');
      labelSpan.textContent = opt.label;
      btn.appendChild(labelSpan);

      if (opt.meta) {
        var metaSpan = document.createElement('span');
        metaSpan.style.fontSize = '0.73rem';
        metaSpan.style.color = 'var(--text-dim)';
        metaSpan.textContent = opt.meta;
        btn.appendChild(metaSpan);
      }

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        self.selectValue(opt.value);
      });
      self.listEl.appendChild(btn);
    });
  };

  CustomSelect.prototype.selectValue = function (val) {
    this.value = val;
    this.updateTriggerLabel();
    this.close();
    this.onChange(val);
  };

  CustomSelect.prototype.open = function () {
    closeAllSelects(this);
    this.isOpen = true;
    this.root.classList.add('is-open');
    this.trigger.setAttribute('aria-expanded', 'true');
    if (this.searchInput) {
      this.searchInput.value = '';
      this.query = '';
      this.renderOptions();
      var inp = this.searchInput;
      setTimeout(function () { inp.focus(); }, 10);
    }
  };

  CustomSelect.prototype.close = function () {
    this.isOpen = false;
    this.root.classList.remove('is-open');
    this.trigger.setAttribute('aria-expanded', 'false');
  };

  global.SBUI = {
    CustomSelect: CustomSelect,
    escapeHtml: escapeHtml,
    renderArtHtml: renderArtHtml
  };
})(window);
