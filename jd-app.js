// JD Page — Application Logic
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const mainContent = $('#main-content');
  const toggleTheme = $('#toggle-theme');

  // ===== Theme =====
  function initTheme() {
    const saved = localStorage.getItem('matrix-theme') || 'dark';
    document.documentElement.dataset.theme = saved;
    updateThemeIcons(saved);
  }
  function updateThemeIcons(theme) {
    const sun = $('.icon-sun', toggleTheme);
    const moon = $('.icon-moon', toggleTheme);
    sun.style.display = theme === 'dark' ? '' : 'none';
    moon.style.display = theme === 'dark' ? 'none' : '';
  }
  toggleTheme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('matrix-theme', next);
    updateThemeIcons(next);
  });

  // ===== Helpers =====
  function getRoleItems(role) {
    if (role.sections) return role.sections.flatMap(s => s.items);
    return role.responsibilities || [];
  }
  function getRoleItemCount(role) {
    return getRoleItems(role).length;
  }

  // ===== Render Card Preview =====
  function renderCardPreview(role, track) {
    if (role.sections) {
      return `
        ${role.overview ? `<p class="jd-card-overview">${role.overview}</p>` : ''}
        <div class="jd-section-tags">
          ${role.sections.map(s => `<span class="jd-section-tag">${s.icon} ${s.name}</span>`).join('')}
        </div>
        ${role.sfia ? `<div class="jd-card-meta-row"><span class="jd-meta-label">SFIA</span> ${role.sfia}</div>` : ''}
      `;
    }
    const items = role.responsibilities || [];
    return `
      <ul class="jd-resp-list">
        ${items.slice(0, 5).map(r => `<li>${r}</li>`).join('')}
        ${items.length > 5 ? `<li style="color:var(--text-muted);font-style:italic">+${items.length - 5} more...</li>` : ''}
      </ul>
    `;
  }

  // ===== Render JD Cards =====
  function render() {
    mainContent.innerHTML = JD_DATA.tracks.map(track => `
      <section class="jd-track-section">
        <div class="jd-track-header">
          <div class="jd-track-icon" style="background:${track.color}15;color:${track.color}">${track.icon}</div>
          <h2 class="jd-track-name">${track.name}</h2>
          <span class="jd-track-count">${track.roles.length} role${track.roles.length > 1 ? 's' : ''}</span>
        </div>
        <div class="jd-roles-grid">
          ${track.roles.map((role, ri) => `
            <div class="jd-card${role.sections ? ' jd-card--enhanced' : ''}">
              <div class="jd-card-header">
                <div>
                  <div class="jd-card-title">${role.title}</div>
                  <div class="jd-card-subtitle">${role.level} · ${getRoleItemCount(role)} responsibilities${role.scope ? ' · Scope: ' + role.scope : ''}</div>
                </div>
                <div class="jd-level-badge" style="background:${track.color}20;color:${track.color};border:1px solid ${track.color}40">${role.level}</div>
              </div>
              ${renderCardPreview(role, track)}
              <div class="jd-card-actions">
                <button class="jd-btn jd-btn-primary" data-track="${track.id}" data-role="${ri}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  View Full JD
                </button>
                <button class="jd-btn jd-btn-secondary" data-download-track="${track.id}" data-download-role="${ri}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Download
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `).join('');

    // Bind view buttons
    $$('[data-track][data-role]', mainContent).forEach(btn => {
      if (btn.dataset.downloadTrack) return;
      btn.addEventListener('click', () => {
        const track = JD_DATA.tracks.find(t => t.id === btn.dataset.track);
        const role = track.roles[parseInt(btn.dataset.role)];
        openModal(track, role);
      });
    });

    // Bind download buttons
    $$('[data-download-track]', mainContent).forEach(btn => {
      btn.addEventListener('click', () => {
        const track = JD_DATA.tracks.find(t => t.id === btn.dataset.downloadTrack);
        const role = track.roles[parseInt(btn.dataset.downloadRole)];
        downloadJD(track, role);
      });
    });
  }

  // ===== Modal =====
  function renderModalBody(role) {
    if (role.sections) {
      return role.sections.map(s => `
        <div class="jd-modal-section">
          <div class="jd-modal-section-header">
            <span class="jd-modal-section-icon">${s.icon}</span>
            <div>
              <h3>${s.name}</h3>
              ${s.matrixRef ? `<span class="jd-modal-matrix-ref">Matrix: ${s.matrixRef}</span>` : ''}
            </div>
          </div>
          <ul class="jd-modal-items">
            ${s.items.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    }
    return `<ul class="jd-modal-body">${(role.responsibilities || []).map(r => `<li>${r}</li>`).join('')}</ul>`;
  }

  function openModal(track, role) {
    const existing = $('#jd-modal-overlay');
    if (existing) existing.remove();

    const totalItems = getRoleItemCount(role);
    const modal = document.createElement('div');
    modal.className = 'jd-modal-overlay open';
    modal.id = 'jd-modal-overlay';
    modal.innerHTML = `
      <div class="jd-modal${role.sections ? ' jd-modal--enhanced' : ''}">
        <div class="jd-modal-header">
          <div>
            <h2>${role.title}</h2>
            <p class="meta">${track.name} · ${role.level} · ${totalItems} responsibilities${role.sfia ? ' · ' + role.sfia : ''}</p>
            ${role.overview ? `<p class="jd-modal-overview">${role.overview}</p>` : ''}
          </div>
          <button class="jd-modal-close" id="jd-modal-close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="jd-modal-content">
          ${renderModalBody(role)}
        </div>
        <div class="jd-modal-footer">
          <button class="jd-btn jd-btn-primary" id="jd-modal-download">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download PDF
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    $('#jd-modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    $('#jd-modal-download').addEventListener('click', () => downloadJD(track, role));

    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', esc); }
    });
  }

  // ===== Download JD as PDF =====
  function downloadJD(track, role) {
    let bodyContent;
    if (role.sections) {
      bodyContent = role.sections.map(s => `
        <div class="section">
          <h2><span class="sec-icon">${s.icon}</span> ${s.name}</h2>
          ${s.matrixRef ? `<p class="matrix-ref">Competency Matrix: ${s.matrixRef}</p>` : ''}
          <ol>${s.items.map(r => `<li>${r}</li>`).join('')}</ol>
        </div>
      `).join('');
    } else {
      bodyContent = `<h2>Core Functional Responsibilities</h2><ol>${(role.responsibilities || []).map(r => `<li>${r}</li>`).join('')}</ol>`;
    }

    const html = `<!DOCTYPE html><html><head>
<meta charset="UTF-8"><title>${role.title} — Job Description</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',sans-serif;background:#fff;color:#0f172a;line-height:1.7;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{max-width:800px;margin:0 auto;padding:40px 32px}
.header{display:flex;align-items:center;gap:20px;margin-bottom:32px;padding-bottom:20px;border-bottom:3px solid ${track.color}}
.badge{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;background:${track.color}18;color:${track.color};border:2px solid ${track.color}}
h1{font-size:1.5rem;font-weight:800}
.meta{font-size:0.85rem;color:#64748b;margin-top:4px}
.overview{font-size:0.9rem;color:#475569;margin:16px 0 24px;padding:12px 16px;background:#f8fafc;border-radius:8px;border-left:3px solid ${track.color}}
.section{margin-bottom:24px}
h2{font-size:1.1rem;font-weight:700;margin-bottom:8px;color:#1e293b;display:flex;align-items:center;gap:8px}
.sec-icon{font-size:1.2rem}
.matrix-ref{font-size:0.75rem;color:#94a3b8;margin-bottom:8px;font-style:italic}
ol{padding-left:24px}
li{font-size:0.9rem;line-height:1.8;color:#334155;padding:4px 0;border-bottom:1px solid #f1f5f9}
.footer{margin-top:40px;padding-top:16px;border-top:1px solid #e2e8f0;text-align:center;font-size:0.75rem;color:#94a3b8}
@page{size:A4;margin:2cm}
@media print{.page{padding:0}}
</style></head><body>
<div class="page">
  <div class="header">
    <div class="badge">${role.level}</div>
    <div><h1>${role.title}</h1><p class="meta">${track.name} · ${role.level}${role.sfia ? ' · ' + role.sfia : ''}</p></div>
  </div>
  ${role.overview ? `<p class="overview">${role.overview}</p>` : ''}
  ${bodyContent}
  <div class="footer">Engineering Career Framework · Job Description</div>
</div>
<script>window.onload=function(){window.print()}<\/script>
</body></html>`;

    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
  }

  // ===== Init =====
  initTheme();
  render();
})();
