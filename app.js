// Engineering Competency Matrix — Application Logic
(function () {
  'use strict';

  // ===== Auth Gate (SHA-256 hashed — password is NOT stored in plaintext) =====
  const _0x4a = '1e5d14c87b7e39e3b9ef8321d92967615a51b46ec2e985ab7b9a308c7cdb0ed1';
  const authGate = document.getElementById('auth-gate');
  const authInput = document.getElementById('auth-password');
  const authSubmit = document.getElementById('auth-submit');
  const authError = document.getElementById('auth-error');

  async function _h(p) {
    const d = new TextEncoder().encode(p);
    const b = await crypto.subtle.digest('SHA-256', d);
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }

  async function _v() {
    const p = authInput.value.trim();
    if (!p) return;
    if (await _h(p) === _0x4a) {
      sessionStorage.setItem('_ma', '1');
      authGate.classList.add('hidden');
      setTimeout(() => { authGate.style.display = 'none'; }, 400);
    } else {
      authError.textContent = 'Incorrect password';
      authInput.classList.add('shake');
      setTimeout(() => authInput.classList.remove('shake'), 400);
    }
  }

  if (sessionStorage.getItem('_ma') === '1') {
    authGate.style.display = 'none';
  } else {
    authSubmit.addEventListener('click', _v);
    authInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') _v(); });
    authInput.focus();
  }

  // ===== State =====
  let activeDomain = 0;
  let highlightLevel = null;

  // ===== DOM References =====
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const legendCards = $('#legend-cards');
  const domainTabs = $('#domain-tabs');
  const mainContent = $('#main-content');
  const searchInput = $('#search-input');
  const toggleTheme = $('#toggle-theme');
  const noResults = $('#no-results');

  // ===== Render Legend =====
  function renderLegend() {
    legendCards.innerHTML = LEVELS.map((l, i) => `
      <div class="legend-card" data-level="${i}" style="--card-color:${l.color}">
        <div class="level-badge">${l.subtitle}</div>
        <div class="level-title">${l.title}</div>
        <div class="level-subtitle">${l.subtitle}</div>
        <div class="level-scope">${l.scope}</div>
      </div>
    `).join('');

    $$('.legend-card', legendCards).forEach(card => {
      card.addEventListener('click', () => {
        const lvl = parseInt(card.dataset.level);
        if (highlightLevel === lvl) {
          highlightLevel = null;
          card.classList.remove('active');
        } else {
          $$('.legend-card', legendCards).forEach(c => c.classList.remove('active'));
          highlightLevel = lvl;
          card.classList.add('active');
        }
        applyHighlight();
      });
    });
  }

  // ===== Render Domain Tabs =====
  function renderTabs() {
    const allTab = `<button class="domain-tab active" data-idx="all">All<span class="tab-count">27</span></button>`;
    const tabs = MATRIX.map((d, i) => {
      const count = d.attributes.reduce((s, a) => s + a.competencies.length, 0);
      return `<button class="domain-tab" data-idx="${i}">${d.domain}<span class="tab-count">${count}</span></button>`;
    }).join('');
    domainTabs.innerHTML = allTab + tabs;

    $$('.domain-tab', domainTabs).forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.domain-tab', domainTabs).forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeDomain = tab.dataset.idx === 'all' ? 'all' : parseInt(tab.dataset.idx);
        filterDomains();
      });
    });
  }

  // ===== Render Matrix =====
  function renderMatrix() {
    mainContent.innerHTML = MATRIX.map((domain, di) => `
      <section class="domain-section" data-domain="${di}" id="domain-${di}">
        <div class="domain-header">
          <div class="domain-icon">${domain.icon}</div>
          <h2 class="domain-name">${domain.domain}</h2>
          <span class="domain-badge">${domain.attributes.reduce((s, a) => s + a.competencies.length, 0)} competencies</span>
        </div>
        ${domain.attributes.map((attr, ai) => `
          <div class="attribute-group expanded" data-attr="${ai}">
            <div class="attribute-header" role="button" tabindex="0" aria-expanded="true">
              <span class="attribute-title">${attr.name}</span>
              <svg class="attribute-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div class="attribute-body">
              <table class="competency-table">
                <thead>
                  <tr>
                    <th>Competency</th>
                    ${LEVELS.map((l) => `
                      <th><span class="level-col-badge" style="background:${l.color}"></span>${l.title} (L${l.id})</th>
                    `).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${attr.competencies.map((comp, ci) => `
                    <tr data-comp="${di}-${ai}-${ci}">
                      <td>${comp.theme}</td>
                      ${comp.levels.map((desc, li) => `<td data-level="${li}">${desc}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </section>
    `).join('');

    // Bind collapsible headers
    $$('.attribute-header', mainContent).forEach(header => {
      header.addEventListener('click', () => {
        header.parentElement.classList.toggle('expanded');
        header.setAttribute('aria-expanded', header.parentElement.classList.contains('expanded'));
      });
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); header.click(); }
      });
    });
  }

  // ===== Filter Domains =====
  function filterDomains() {
    $$('.domain-section', mainContent).forEach((section, i) => {
      if (activeDomain === 'all' || activeDomain === i) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });
  }

  // ===== Apply Level Highlight =====
  function applyHighlight() {
    $$('.competency-table td[data-level]', mainContent).forEach(td => {
      if (highlightLevel !== null && parseInt(td.dataset.level) === highlightLevel) {
        td.classList.add('level-highlight');
      } else {
        td.classList.remove('level-highlight');
      }
    });
  }

  // ===== Search =====
  function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      $$('.domain-section', mainContent).forEach(s => s.classList.remove('hidden'));
      $$('.attribute-group', mainContent).forEach(g => { g.classList.remove('hidden'); g.classList.add('expanded'); });
      $$('.competency-table tr[data-comp]', mainContent).forEach(r => r.style.display = '');
      noResults.style.display = 'none';
      filterDomains();
      return;
    }

    let anyVisible = false;

    MATRIX.forEach((domain, di) => {
      const section = $(`[data-domain="${di}"]`, mainContent);
      let domainVisible = false;

      domain.attributes.forEach((attr, ai) => {
        const group = $$('.attribute-group', section)[ai];
        let attrVisible = false;

        attr.competencies.forEach((comp, ci) => {
          const row = $(`[data-comp="${di}-${ai}-${ci}"]`, mainContent);
          const text = comp.theme.toLowerCase() + ' ' + comp.levels.join(' ').toLowerCase() + ' ' + attr.name.toLowerCase();
          if (text.includes(query)) {
            row.style.display = '';
            attrVisible = true;
          } else {
            row.style.display = 'none';
          }
        });

        if (attrVisible) {
          group.classList.remove('hidden');
          group.classList.add('expanded');
          domainVisible = true;
        } else {
          group.classList.add('hidden');
        }
      });

      if (domainVisible) {
        section.classList.remove('hidden');
        anyVisible = true;
      } else {
        section.classList.add('hidden');
      }
    });

    noResults.style.display = anyVisible ? 'none' : '';
  }

  // ===== Theme Toggle =====
  function initTheme() {
    const saved = localStorage.getItem('matrix-theme') || 'dark';
    document.documentElement.dataset.theme = saved;
    updateThemeIcons(saved);
  }

  function updateThemeIcons(theme) {
    const sun = $('.icon-sun', toggleTheme);
    const moon = $('.icon-moon', toggleTheme);
    if (theme === 'dark') {
      sun.style.display = '';
      moon.style.display = 'none';
    } else {
      sun.style.display = 'none';
      moon.style.display = '';
    }
  }

  toggleTheme.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme;
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('matrix-theme', next);
    updateThemeIcons(next);
  });

  // ===== Export Dropdown =====
  const exportDropdown = $('#export-dropdown');
  const exportMenu = $('#export-menu');
  const btnExport = $('#btn-export');

  function renderExportMenu() {
    const items = LEVELS.map(l => `
      <button class="export-menu-item" data-export-level="${l.id - 1}">
        <span class="export-dot" style="background:${l.color}"></span>
        <span class="export-label">${l.title}</span>
        <span class="export-sub">L${l.id}</span>
      </button>
    `).join('');
    const allBtn = `
      <div class="export-menu-divider"></div>
      <button class="export-menu-item" data-export-level="all">
        <span class="export-dot" style="background:#6366f1"></span>
        <span class="export-label">All Levels</span>
        <span class="export-sub">Complete Matrix</span>
      </button>
    `;
    exportMenu.innerHTML = `<div class="export-menu-title">Export as PDF</div>${items}${allBtn}`;

    $$('.export-menu-item', exportMenu).forEach(btn => {
      btn.addEventListener('click', () => {
        const level = btn.dataset.exportLevel;
        if (level === 'all') {
          exportPDF(null);
        } else {
          exportPDF(parseInt(level));
        }
        exportDropdown.classList.remove('open');
      });
    });
  }

  btnExport.addEventListener('click', (e) => {
    e.stopPropagation();
    exportDropdown.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!exportDropdown.contains(e.target)) {
      exportDropdown.classList.remove('open');
    }
  });

  // ===== PDF Export via Print =====
  function exportPDF(levelIdx) {
    const isAll = levelIdx === null;
    const level = isAll ? null : LEVELS[levelIdx];
    const title = isAll
      ? 'Engineering Competency Matrix — All Levels (L1–L7)'
      : `${level.title} (L${level.id}) — Competency Matrix`;

    let sections = '';
    MATRIX.forEach(domain => {
      let attrHTML = '';
      domain.attributes.forEach(attr => {
        let rows = '';
        if (isAll) {
          attr.competencies.forEach(comp => {
            const cells = LEVELS.map((l, li) => `<td>${comp.levels[li]}</td>`).join('');
            rows += `<tr><td class="comp-name">${comp.theme}</td>${cells}</tr>`;
          });
          const headers = LEVELS.map(l =>
            `<th><span class="dot" style="background:${l.color}"></span>${l.title} (L${l.id})</th>`
          ).join('');
          attrHTML += `
            <div class="attr-section">
              <h3 class="attr-title">${attr.name}</h3>
              <table class="comp-table"><thead><tr><th style="width:120px">Competency</th>${headers}</tr></thead><tbody>${rows}</tbody></table>
            </div>`;
        } else {
          attr.competencies.forEach(comp => {
            rows += `<tr><td class="comp-name">${comp.theme}</td><td>${comp.levels[levelIdx]}</td></tr>`;
          });
          attrHTML += `
            <div class="attr-section">
              <h3 class="attr-title">${attr.name}</h3>
              <table class="comp-table"><thead><tr><th style="width:180px">Competency</th><th>Expected Proficiency — ${level.title} (L${level.id})</th></tr></thead><tbody>${rows}</tbody></table>
            </div>`;
        }
      });
      sections += `<div class="domain-block"><h2 class="domain-title">${domain.icon} ${domain.domain}</h2>${attrHTML}</div>`;
    });

    const accent = isAll ? '#6366f1' : level.color;
    const badgeLabel = isAll ? 'ALL' : `L${level.id}`;
    const metaLine1 = isAll
      ? 'Complete Matrix — L1 (Associate Software Engineer) through L7 (Solutions Architect)'
      : `${level.subtitle} · ${level.sfia} · Scope: ${level.scope}`;
    const metaLine2 = isAll
      ? 'SFIA 9 · IEEE SWEBOK · IEC 62443 Aligned'
      : `Focus: ${level.focus} · Autonomy: ${level.autonomy}`;

    const html = `<!DOCTYPE html><html><head>
<meta charset="UTF-8"><title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',-apple-system,sans-serif;background:#fff;color:#0f172a;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{max-width:1100px;margin:0 auto;padding:32px}
.header{display:flex;align-items:center;gap:20px;margin-bottom:32px;padding-bottom:20px;border-bottom:3px solid ${accent}}
.badge{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;flex-shrink:0;background:${accent}18;color:${accent};border:2px solid ${accent}}
h1{font-size:1.6rem;font-weight:800;letter-spacing:-0.02em}
.meta{font-size:0.8rem;color:#64748b;margin-top:3px}
.domain-block{margin-bottom:32px;page-break-inside:avoid}
.domain-title{font-size:1.15rem;font-weight:700;margin-bottom:12px;padding-bottom:6px;border-bottom:2px solid #e2e8f0}
.attr-section{margin-bottom:20px}
.attr-title{font-size:0.85rem;font-weight:600;color:${accent};margin-bottom:8px;text-transform:uppercase;letter-spacing:0.04em}
.comp-table{width:100%;border-collapse:collapse}
.comp-table th,.comp-table td{padding:8px 12px;text-align:left;vertical-align:top;border:1px solid #e2e8f0;font-size:0.75rem;line-height:1.55}
.comp-table th{background:#f1f5f9;font-weight:600;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.04em;color:#475569}
.comp-table td.comp-name{font-weight:600;background:#f8fafc}
.comp-table tr:nth-child(even) td{background:#fafbfc}
.comp-table tr:nth-child(even) td.comp-name{background:#f1f5f9}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px;vertical-align:middle}
.footer{margin-top:32px;padding-top:12px;border-top:1px solid #e2e8f0;text-align:center;font-size:0.7rem;color:#94a3b8}
@page{size:${isAll ? 'A3 landscape' : 'A4 landscape'};margin:1.2cm}
@media print{.page{padding:0;max-width:100%}}
</style></head><body>
<div class="page">
  <div class="header">
    <div class="badge">${badgeLabel}</div>
    <div><h1>${isAll ? 'Engineering Competency Matrix' : level.title}</h1>
    <p class="meta">${metaLine1}</p><p class="meta">${metaLine2}</p></div>
  </div>
  ${sections}
  <div class="footer">Engineering Competency Matrix · SFIA 9 / IEEE SWEBOK / IEC 62443 · 5 Domains · 15 Attributes · 27 Competencies · 7 Levels</div>
</div>
<script>window.onload=function(){window.print()}<\/script>
</body></html>`;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(html);
    printWindow.document.close();
  }

  // ===== Keyboard Shortcut =====
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchInput.blur();
      searchInput.value = '';
      handleSearch();
      exportDropdown.classList.remove('open');
    }
  });

  // ===== Search Debounce =====
  let searchTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(handleSearch, 200);
  });

  // ===== Initialize =====
  function init() {
    initTheme();
    renderLegend();
    renderTabs();
    renderMatrix();
    renderExportMenu();
  }

  init();
})();
