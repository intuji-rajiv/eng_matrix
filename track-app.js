// Shared Matrix App — Reusable logic for QA & DevOps matrices
// Expects: TRACK_LEVELS, TRACK_MATRIX, TRACK_NAME, TRACK_ICON to be set before loading
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  let activeDomain = 'all';
  let highlightLevel = null;

  const legendCards = $('#legend-cards');
  const domainTabs = $('#domain-tabs');
  const mainContent = $('#main-content');
  const searchInput = $('#search-input');
  const toggleTheme = $('#toggle-theme');
  const noResults = $('#no-results');

  // ===== Theme =====
  function initTheme() {
    const saved = localStorage.getItem('matrix-theme') || 'dark';
    document.documentElement.dataset.theme = saved;
    const sun = $('.icon-sun', toggleTheme);
    const moon = $('.icon-moon', toggleTheme);
    sun.style.display = saved === 'dark' ? '' : 'none';
    moon.style.display = saved === 'dark' ? 'none' : '';
  }

  toggleTheme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('matrix-theme', next);
    const sun = $('.icon-sun', toggleTheme);
    const moon = $('.icon-moon', toggleTheme);
    sun.style.display = next === 'dark' ? '' : 'none';
    moon.style.display = next === 'dark' ? 'none' : '';
  });

  // ===== Legend =====
  function renderLegend() {
    legendCards.innerHTML = TRACK_LEVELS.map((l, i) => `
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
        if (highlightLevel === lvl) { highlightLevel = null; card.classList.remove('active'); }
        else { $$('.legend-card', legendCards).forEach(c => c.classList.remove('active')); highlightLevel = lvl; card.classList.add('active'); }
        applyHighlight();
      });
    });
  }

  // ===== Tabs =====
  function renderTabs() {
    const total = TRACK_MATRIX.reduce((s, d) => s + d.attributes.reduce((a, at) => a + at.competencies.length, 0), 0);
    const allTab = `<button class="domain-tab active" data-idx="all">All<span class="tab-count">${total}</span></button>`;
    const tabs = TRACK_MATRIX.map((d, i) => {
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

  // ===== Matrix =====
  function renderMatrix() {
    mainContent.innerHTML = TRACK_MATRIX.map((domain, di) => `
      <section class="domain-section" data-domain="${di}">
        <div class="domain-header">
          <div class="domain-icon">${domain.icon}</div>
          <h2 class="domain-name">${domain.domain}</h2>
          <span class="domain-badge">${domain.attributes.reduce((s, a) => s + a.competencies.length, 0)} competencies</span>
        </div>
        ${domain.attributes.map((attr, ai) => `
          <div class="attribute-group expanded">
            <div class="attribute-header" role="button" tabindex="0" aria-expanded="true">
              <span class="attribute-title">${attr.name}</span>
              <svg class="attribute-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9" /></svg>
            </div>
            <div class="attribute-body">
              <table class="competency-table">
                <thead><tr><th>Competency</th>${TRACK_LEVELS.map(l => `<th><span class="level-col-badge" style="background:${l.color}"></span>${l.title} (L${l.id})</th>`).join('')}</tr></thead>
                <tbody>${attr.competencies.map((comp, ci) => `
                  <tr data-comp="${di}-${ai}-${ci}">
                    <td>${comp.theme}</td>
                    ${comp.levels.map((desc, li) => `<td data-level="${li}">${desc}</td>`).join('')}
                  </tr>
                `).join('')}</tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </section>
    `).join('');

    $$('.attribute-header', mainContent).forEach(h => {
      h.addEventListener('click', () => { h.parentElement.classList.toggle('expanded'); });
      h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); h.click(); } });
    });
  }

  function filterDomains() {
    $$('.domain-section', mainContent).forEach((s, i) => {
      s.classList.toggle('hidden', activeDomain !== 'all' && activeDomain !== i);
    });
  }

  function applyHighlight() {
    $$('.competency-table td[data-level]', mainContent).forEach(td => {
      td.classList.toggle('level-highlight', highlightLevel !== null && parseInt(td.dataset.level) === highlightLevel);
    });
  }

  // ===== Search =====
  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      $$('.domain-section', mainContent).forEach(s => s.classList.remove('hidden'));
      $$('.attribute-group', mainContent).forEach(g => { g.classList.remove('hidden'); g.classList.add('expanded'); });
      $$('.competency-table tr[data-comp]', mainContent).forEach(r => r.style.display = '');
      noResults.style.display = 'none';
      filterDomains();
      return;
    }
    let any = false;
    TRACK_MATRIX.forEach((domain, di) => {
      const section = $(`[data-domain="${di}"]`, mainContent);
      let dv = false;
      domain.attributes.forEach((attr, ai) => {
        const group = $$('.attribute-group', section)[ai];
        let av = false;
        attr.competencies.forEach((comp, ci) => {
          const row = $(`[data-comp="${di}-${ai}-${ci}"]`, mainContent);
          const text = (comp.theme + ' ' + comp.levels.join(' ') + ' ' + attr.name).toLowerCase();
          if (text.includes(q)) { row.style.display = ''; av = true; } else { row.style.display = 'none'; }
        });
        if (av) { group.classList.remove('hidden'); group.classList.add('expanded'); dv = true; } else { group.classList.add('hidden'); }
      });
      if (dv) { section.classList.remove('hidden'); any = true; } else { section.classList.add('hidden'); }
    });
    noResults.style.display = any ? 'none' : '';
  }

  let searchTimer;
  searchInput.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(handleSearch, 200); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); searchInput.focus(); }
    if (e.key === 'Escape') { searchInput.blur(); searchInput.value = ''; handleSearch(); }
  });

  // ===== Export =====
  const exportDropdown = $('#export-dropdown');
  const exportMenu = $('#export-menu');
  const btnExport = $('#btn-export');

  function renderExportMenu() {
    const items = TRACK_LEVELS.map(l => `
      <button class="export-menu-item" data-export-level="${l.id - 1}">
        <span class="export-dot" style="background:${l.color}"></span>
        <span class="export-label">${l.title}</span>
        <span class="export-sub">L${l.id}</span>
      </button>
    `).join('');
    exportMenu.innerHTML = `<div class="export-menu-title">Export as PDF</div>${items}`;

    $$('.export-menu-item', exportMenu).forEach(btn => {
      btn.addEventListener('click', () => {
        exportPDF(parseInt(btn.dataset.exportLevel));
        exportDropdown.classList.remove('open');
      });
    });
  }

  btnExport.addEventListener('click', (e) => { e.stopPropagation(); exportDropdown.classList.toggle('open'); });
  document.addEventListener('click', (e) => { if (!exportDropdown.contains(e.target)) exportDropdown.classList.remove('open'); });

  function exportPDF(levelIdx) {
    const level = TRACK_LEVELS[levelIdx];
    let sections = '';
    TRACK_MATRIX.forEach(domain => {
      let attrHTML = '';
      domain.attributes.forEach(attr => {
        let rows = '';
        attr.competencies.forEach(comp => {
          rows += `<tr><td class="comp-name">${comp.theme}</td><td>${comp.levels[levelIdx]}</td></tr>`;
        });
        attrHTML += `<div class="attr-section"><h3 class="attr-title">${attr.name}</h3><table class="comp-table"><thead><tr><th style="width:180px">Competency</th><th>Expected Proficiency — ${level.title} (L${level.id})</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      });
      sections += `<div class="domain-block"><h2 class="domain-title">${domain.icon} ${domain.domain}</h2>${attrHTML}</div>`;
    });

    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${level.title} — ${TRACK_NAME} Competency Matrix</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Inter',sans-serif;background:#fff;color:#0f172a;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{max-width:1100px;margin:0 auto;padding:32px}.header{display:flex;align-items:center;gap:20px;margin-bottom:32px;padding-bottom:20px;border-bottom:3px solid ${level.color}}.badge{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;background:${level.color}18;color:${level.color};border:2px solid ${level.color}}h1{font-size:1.6rem;font-weight:800}.meta{font-size:0.8rem;color:#64748b;margin-top:3px}.domain-block{margin-bottom:32px}.domain-title{font-size:1.15rem;font-weight:700;margin-bottom:12px;padding-bottom:6px;border-bottom:2px solid #e2e8f0}.attr-section{margin-bottom:20px}.attr-title{font-size:0.85rem;font-weight:600;color:${level.color};margin-bottom:8px;text-transform:uppercase;letter-spacing:0.04em}.comp-table{width:100%;border-collapse:collapse}.comp-table th,.comp-table td{padding:8px 12px;text-align:left;vertical-align:top;border:1px solid #e2e8f0;font-size:0.75rem;line-height:1.55}.comp-table th{background:#f1f5f9;font-weight:600;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.04em;color:#475569}.comp-table td.comp-name{font-weight:600;background:#f8fafc}.comp-table tr:nth-child(even) td{background:#fafbfc}.footer{margin-top:32px;padding-top:12px;border-top:1px solid #e2e8f0;text-align:center;font-size:0.7rem;color:#94a3b8}@page{size:A4 landscape;margin:1.2cm}</style></head><body>
<div class="page"><div class="header"><div class="badge">L${level.id}</div><div><h1>${level.title}</h1><p class="meta">${TRACK_NAME} · ${level.subtitle} · Scope: ${level.scope}</p></div></div>${sections}<div class="footer">${TRACK_NAME} Competency Matrix</div></div>
<script>window.onload=function(){window.print()}<\/script></body></html>`;
    const w = window.open('', '_blank'); w.document.write(html); w.document.close();
  }

  // ===== Stats =====
  const totalComp = TRACK_MATRIX.reduce((s, d) => s + d.attributes.reduce((a, at) => a + at.competencies.length, 0), 0);
  const totalAttr = TRACK_MATRIX.reduce((s, d) => s + d.attributes.length, 0);
  $('#stat-domains').textContent = TRACK_MATRIX.length;
  $('#stat-attributes').textContent = totalAttr;
  $('#stat-competencies').textContent = totalComp;
  $('#stat-levels').textContent = TRACK_LEVELS.length;

  // ===== Init =====
  initTheme();
  renderLegend();
  renderTabs();
  renderMatrix();
  renderExportMenu();
})();
