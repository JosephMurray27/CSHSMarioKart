(function () {
  const { CUPS, STRATEGY_META, TRACKS, PLAYBOOK, RoleEngine } = window.CSHS;
  const POINTS_BY_PLACE = { 1: 15, 2: 12, 3: 10, 4: 9, 5: 8, 6: 7, 7: 6, 8: 5 };
  const STORAGE_KEY = 'cshs_mk8dx_pitwall_v1';

  const cupMap = Object.fromEntries(CUPS.map((c) => [c.id, c]));
  const trackMap = Object.fromEntries(TRACKS.map((t) => [t.id, t]));

  const DEFAULT_ROSTER = [
    {
      id: 'p1',
      name: 'Cougar 1 (Captain)',
      starter: true,
      strengths: { speed: 5, drift: 4, itemIQ: 3, composure: 4 },
      weaknesses: []
    },
    {
      id: 'p2',
      name: 'Cougar 2 (Wing)',
      starter: true,
      strengths: { speed: 4, drift: 4, itemIQ: 3, composure: 5 },
      weaknesses: ['hardCuts']
    },
    {
      id: 'p3',
      name: 'Cougar 3 (Flex)',
      starter: true,
      strengths: { speed: 3, drift: 5, itemIQ: 4, composure: 3 },
      weaknesses: []
    },
    {
      id: 'p4',
      name: 'Cougar 4 (Bagger)',
      starter: true,
      strengths: { speed: 3, drift: 3, itemIQ: 5, composure: 4 },
      weaknesses: ['tiltsInPack']
    }
  ];

  const DEFAULT_PROFILE = {
    strengths: { speed: 4, drift: 4, itemIQ: 3, composure: 3 },
    weaknesses: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  const saved = loadState();
  const state = {
    activeTab: 'catalog',
    catalogMode: 'grid', // 'grid' | 'spectrum'
    search: '',
    strategyFilter: 'all',
    cupFilter: 'all',
    sortFilter: 'cup',
    hidePlayed: false,
    matcherMode: 'solo', // 'solo' | 'squad'
    matcherTrackId: (saved && saved.matcherTrackId && trackMap[saved.matcherTrackId]) ? saved.matcherTrackId : 'bone-dry-dunes',
    shortcutSearch: '',
    shortcutItemFilter: 'all',
    shortcutSafeOnly: false,
    soloProfile: (saved && saved.soloProfile) || structuredClone(DEFAULT_PROFILE),
    roster: (saved && Array.isArray(saved.roster) && saved.roster.length > 0) ? saved.roster : structuredClone(DEFAULT_ROSTER),
    playedRaces: (saved && Array.isArray(saved.playedRaces)) ? saved.playedRaces : [],
    manualPlayedIds: (saved && Array.isArray(saved.manualPlayedIds)) ? saved.manualPlayedIds : [],
    selectedPlaces: [],
    activeSheetTrackId: null,
    editingPlayerId: null
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        matcherTrackId: state.matcherTrackId,
        soloProfile: state.soloProfile,
        roster: state.roster,
        playedRaces: state.playedRaces,
        manualPlayedIds: state.manualPlayedIds
      }));
    } catch {
      // ignore storage quota errors
    }
  }

  function getUsedTrackIds() {
    const ids = new Set(state.manualPlayedIds);
    state.playedRaces.forEach((r) => ids.add(r.trackId));
    return ids;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function strategyBadgeHtml(strategyKey) {
    const m = STRATEGY_META[strategyKey] || STRATEGY_META.sprinter;
    return `<span class="strat-pill" style="color:${m.color};background:${m.badgeBg};border:1px solid ${m.badgeBorder}">${m.shortLabel}</span>`;
  }

  /* ==========================================
     TAB NAVIGATION
     ========================================== */
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.view-panel').forEach((el) => {
      el.classList.toggle('is-active', el.id === `view-${tabId}`);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================
     CATALOG & SPECTRUM RENDERING
     ========================================== */
  function populateSelects() {
    const cupSelect = document.getElementById('cup-filter');
    cupSelect.innerHTML = `<option value="all">All 8 MK8 Cups (Switch)</option>` +
      CUPS.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.category)})</option>`).join('');

    const trackOptionsHtml = CUPS.map((cup) => {
      const cupTracks = TRACKS.filter((t) => t.cup === cup.id);
      return `<optgroup label="${escapeHtml(cup.name)} — ${escapeHtml(cup.category)}">` +
        cupTracks.map((t) => `<option value="${t.id}">${escapeHtml(t.name)} [${STRATEGY_META[t.strategy].shortLabel} · Bag ${t.baggingScore}/10]</option>`).join('') +
        `</optgroup>`;
    }).join('');

    const matcherSel = document.getElementById('matcher-track-select');
    matcherSel.innerHTML = trackOptionsHtml;
    matcherSel.value = state.matcherTrackId;

    const trackerSel = document.getElementById('tracker-map-select');
    trackerSel.innerHTML = trackOptionsHtml;
  }

  function getFilteredTracks() {
    const q = state.search.trim().toLowerCase();
    const usedIds = getUsedTrackIds();

    const filtered = TRACKS.filter((t) => {
      if (state.strategyFilter !== 'all') {
        const matchesPrimary = t.strategy === state.strategyFilter;
        const matchesSecondary = t.secondary === state.strategyFilter;
        if (!matchesPrimary && !matchesSecondary) return false;
      }
      if (state.cupFilter !== 'all' && t.cup !== state.cupFilter) return false;
      if (state.hidePlayed && usedIds.has(t.id)) return false;

      if (q) {
        const cupName = cupMap[t.cup]?.name.toLowerCase() || '';
        const stratName = STRATEGY_META[t.strategy]?.label.toLowerCase() || '';
        const hay = `${t.name.toLowerCase()} ${t.origin.toLowerCase()} ${cupName} ${stratName}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sortFilter === 'bag-desc') {
      filtered.sort((a, b) => b.baggingScore - a.baggingScore || a.name.localeCompare(b.name));
    } else if (state.sortFilter === 'bag-asc') {
      filtered.sort((a, b) => a.baggingScore - b.baggingScore || a.name.localeCompare(b.name));
    } else if (state.sortFilter === 'alpha') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }

  function renderCatalogStats() {
    const usedIds = getUsedTrackIds();
    document.getElementById('stat-total-tracks').textContent = TRACKS.length;
    document.getElementById('stat-sprinters').textContent = TRACKS.filter((t) => t.strategy === 'sprinter').length;
    document.getElementById('stat-baggers').textContent = TRACKS.filter((t) => t.strategy === 'bagger').length;
    document.getElementById('stat-used-count').textContent = usedIds.size;
  }

  function renderCatalog() {
    renderCatalogStats();
    const container = document.getElementById('catalog-results-container');
    const tracks = getFilteredTracks();
    const usedIds = getUsedTrackIds();

    if (tracks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>No tracks match those filters.</strong></p>
          <button class="secondary-btn" id="btn-clear-all-filters">Reset All Filters</button>
        </div>`;
      document.getElementById('btn-clear-all-filters')?.addEventListener('click', () => {
        state.search = '';
        state.strategyFilter = 'all';
        state.cupFilter = 'all';
        state.hidePlayed = false;
        document.getElementById('track-search').value = '';
        document.getElementById('clear-search').hidden = true;
        document.getElementById('cup-filter').value = 'all';
        syncFilterUI();
        renderCatalog();
      });
      return;
    }

    if (state.catalogMode === 'spectrum') {
      renderSpectrumChart(container, tracks, usedIds);
      return;
    }

    container.innerHTML = `<div class="tracks-grid">${tracks.map((t) => {
      const m = STRATEGY_META[t.strategy];
      const cup = cupMap[t.cup];
      const isPlayed = usedIds.has(t.id);
      return `
        <div class="track-card ${isPlayed ? 'is-played' : ''}" data-track-id="${t.id}" role="button" tabindex="0" style="--strat-color:${m.color}">
          <div class="track-card-top">
            <div class="track-meta-tags">
              <span class="origin-tag">${escapeHtml(t.origin)}</span>
              <span class="cup-tag"><span class="cup-dot" style="background:${cup.color}"></span>${escapeHtml(cup.name)}</span>
              ${isPlayed ? '<span class="played-badge">PLAYED</span>' : ''}
            </div>
            ${strategyBadgeHtml(t.strategy)}
          </div>
          <h3 class="track-card-title">${escapeHtml(t.name)}</h3>
          <p class="track-card-split">4v4 Split: ${escapeHtml(t.teamSplit)}</p>
          <div class="bag-meter-row">
            <span class="bag-meter-label">BAG METER</span>
            <div class="bag-meter-track">
              <div class="bag-meter-fill" style="width:${t.baggingScore * 10}%"></div>
            </div>
            <span class="bag-meter-val">${t.baggingScore}/10</span>
          </div>
          <p class="track-card-tip">${escapeHtml(t.lapPlan)}</p>
          <div class="track-card-footer">
            <a class="map-link-pill" href="${escapeHtml(t.mapUrl)}" target="_blank" rel="noopener noreferrer">See Map ↗</a>
            <span class="tap-hint">Tap for Strategy →</span>
          </div>
        </div>`;
    }).join('')}</div>`;
  }

  function renderSpectrumChart(container, tracks, usedIds) {
    const tiers = [
      { title: 'Pure Sprinter / Anti-Bagger (1–2)', color: '#00d2d3', desc: 'Push P1 immediately, hit 10 coins, hold rear defense. Never bag.', match: (t) => t.baggingScore <= 2 },
      { title: 'Sprinter & Drafter Lines (3–4)', color: '#f59e0b', desc: 'Use Lap 1 slipstreams and clean lines; keep 1 defense or shroom.', match: (t) => t.baggingScore >= 3 && t.baggingScore <= 4 },
      { title: 'Shroomer & Flex Bagger Maps (5–6)', color: '#a855f7', desc: '2 Runners + 2 Flex/Baggers. Farm Shrooms, Stars & Bills for key cuts.', match: (t) => t.baggingScore >= 5 }
    ];

    container.innerHTML = `
      <div class="spectrum-legend">
        <p><strong>Pit Wall Spectrum Chart:</strong> Tap any track chip to open shortcuts, Bullet Bill spots & 4v4 roles.</p>
        <span class="origin-tag">${tracks.length} tracks shown</span>
      </div>
      <div class="spectrum-tiers">
        ${tiers.map((tier) => {
          const items = tracks.filter(tier.match).sort((a, b) => a.baggingScore - b.baggingScore);
          if (items.length === 0) return '';
          return `
            <div class="spectrum-tier">
              <div class="spectrum-tier-head">
                <div>
                  <div class="spectrum-tier-title">
                    <span class="tier-dot" style="background:${tier.color};box-shadow:0 0 10px ${tier.color}"></span>
                    <span>${tier.title}</span>
                  </div>
                  <p class="muted-sub">${tier.desc}</p>
                </div>
                <span class="origin-tag">${items.length}</span>
              </div>
              <div class="spectrum-chips">
                ${items.map((t) => `
                  <button class="spectrum-chip ${usedIds.has(t.id) ? 'is-played' : ''}" data-track-id="${t.id}">
                    <span>${escapeHtml(t.name)}</span>
                    <span class="spectrum-chip-score">${t.baggingScore}/10</span>
                  </button>`).join('')}
              </div>
            </div>`;
        }).join('')}
      </div>`;
  }

  function syncFilterUI() {
    document.querySelectorAll('#strategy-filters [data-strategy]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.strategy === state.strategyFilter);
    });
    const hideBtn = document.getElementById('toggle-hide-played');
    hideBtn.classList.toggle('is-active', state.hidePlayed);
    hideBtn.textContent = state.hidePlayed ? 'Showing Unplayed Only' : 'Hide Played';

    document.getElementById('btn-mode-grid').classList.toggle('is-active', state.catalogMode === 'grid');
    document.getElementById('btn-mode-spectrum').classList.toggle('is-active', state.catalogMode === 'spectrum');
  }

  /* ==========================================
     TRACK DETAIL SHEET
     ========================================== */
  function openTrackSheet(trackId) {
    const t = trackMap[trackId];
    if (!t) return;
    state.activeSheetTrackId = trackId;
    const cup = cupMap[t.cup];
    const m = STRATEGY_META[t.strategy];
    const isPlayed = getUsedTrackIds().has(t.id);

    document.getElementById('sheet-track-title').textContent = t.name;
    document.getElementById('sheet-meta-row').innerHTML = `
      ${strategyBadgeHtml(t.strategy)}
      ${t.secondary ? strategyBadgeHtml(t.secondary) : ''}
      <span class="origin-tag">${escapeHtml(t.origin)} · ${escapeHtml(cup.name)}</span>
      <span class="origin-tag">Tech: ${escapeHtml(t.difficulty)}</span>
      ${isPlayed ? '<span class="played-badge">PLAYED THIS SET</span>' : ''}
    `;

    document.getElementById('sheet-body').innerHTML = `
      <div class="sheet-section">
        <h4>4v4 Formation & Bagging Meter (${t.baggingScore}/10)</h4>
        <div class="bag-meter-row" style="margin-bottom:8px">
          <span class="bag-meter-label">SPRINTER</span>
          <div class="bag-meter-track">
            <div class="bag-meter-fill" style="width:${t.baggingScore * 10}%"></div>
          </div>
          <span class="bag-meter-label">BAGGER</span>
        </div>
        <p><strong>Recommended Split:</strong> ${escapeHtml(t.teamSplit)} — ${escapeHtml(m.subtitle)}</p>
      </div>

      <div class="sheet-section">
        <h4>Race Gameplan (Lap 1 → Lap 3)</h4>
        <p>${escapeHtml(t.lapPlan)}</p>
      </div>

      <div class="sheet-section">
        <h4>Major Shortcuts & Corner Cuts</h4>
        <div class="shortcut-items-stack">
          ${(t.shortcuts || []).map((sc) => {
            const scColor = sc.itemType === 'shroomless' ? 'var(--strat-sprinter)' : sc.itemType === 'star' ? 'var(--strat-bagger)' : 'var(--strat-shroomer)';
            const riskCls = sc.risk === 'Safe' ? 'sc-risk-safe' : sc.risk === 'Advanced' ? 'sc-risk-advanced' : 'sc-risk-medium';
            return `
              <div class="shortcut-item-card" style="--sc-color:${scColor}">
                <div class="shortcut-item-top">
                  <strong>${escapeHtml(sc.name)}</strong>
                  <div class="sc-badges">
                    <span class="sc-req-pill">${escapeHtml(sc.item)}</span>
                    <span class="sc-risk-pill ${riskCls}">${escapeHtml(sc.risk)}</span>
                  </div>
                </div>
                <p>${escapeHtml(sc.how)}</p>
              </div>`;
          }).join('')}
        </div>
      </div>

      <div class="sheet-section">
        <h4>Bullet Bill & Target Shock Timing</h4>
        <p>${escapeHtml(t.bulletShock)}</p>
      </div>

      <div class="sheet-section">
        <h4>4v4 Role Responsibilities on This Map</h4>
        <div class="role-grid-2">
          <div class="role-mini-card">
            <b style="color:var(--strat-sprinter)">Lead Sprinter (P1–P2)</b>
            <span>${escapeHtml(t.roleTips.runner)}</span>
          </div>
          <div class="role-mini-card">
            <b style="color:#38bdf8">Wing Support (P2–P4)</b>
            <span>${escapeHtml(t.roleTips.support)}</span>
          </div>
          <div class="role-mini-card">
            <b style="color:var(--strat-drafter)">Slipstream Drafter</b>
            <span>${escapeHtml(t.roleTips.drafter)}</span>
          </div>
          <div class="role-mini-card">
            <b style="color:var(--strat-bagger)">Bagger / Shroom Flex</b>
            <span>${escapeHtml(t.roleTips.bagger)}</span>
          </div>
        </div>
      </div>
    `;

    const mapBtn = document.getElementById('btn-sheet-view-map');
    if (mapBtn) mapBtn.href = t.mapUrl || '#';

    const playedBtn = document.getElementById('btn-sheet-toggle-played');
    const inLoggedRaces = state.playedRaces.some((r) => r.trackId === t.id);
    if (inLoggedRaces) {
      playedBtn.textContent = 'Logged in Set';
      playedBtn.disabled = true;
    } else {
      playedBtn.disabled = false;
      playedBtn.textContent = state.manualPlayedIds.includes(t.id) ? 'Unmark Played' : 'Mark Played';
    }

    document.getElementById('track-sheet-backdrop').hidden = false;
  }

  function closeTrackSheet() {
    document.getElementById('track-sheet-backdrop').hidden = true;
    state.activeSheetTrackId = null;
  }

  /* ==========================================
     SHORTCUTS PAGE RENDERING
     ========================================== */
  function renderShortcuts() {
    const container = document.getElementById('shortcuts-list-container');
    if (!container) return;
    const q = state.shortcutSearch.trim().toLowerCase();

    const cardsHtml = TRACKS.map((t) => {
      const cup = cupMap[t.cup];
      const scList = (t.shortcuts || []).filter((sc) => {
        if (state.shortcutItemFilter !== 'all' && sc.itemType !== state.shortcutItemFilter) return false;
        if (state.shortcutSafeOnly && sc.risk !== 'Safe') return false;
        if (q) {
          const hay = `${t.name} ${cup.name} ${sc.name} ${sc.how} ${sc.item}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (scList.length === 0) return '';

      return `
        <article class="shortcut-track-card">
          <div class="shortcut-track-head">
            <div>
              <div class="track-meta-tags">
                ${strategyBadgeHtml(t.strategy)}
                <span class="cup-tag"><span class="cup-dot" style="background:${cup.color}"></span>${escapeHtml(cup.name)}</span>
              </div>
              <h3>${escapeHtml(t.name)}</h3>
            </div>
            <a class="map-link-pill" href="${escapeHtml(t.mapUrl)}" target="_blank" rel="noopener noreferrer">See Map ↗</a>
          </div>
          <div class="shortcut-items-stack">
            ${scList.map((sc) => {
              const scColor = sc.itemType === 'shroomless' ? 'var(--strat-sprinter)' : sc.itemType === 'star' ? 'var(--strat-bagger)' : 'var(--strat-shroomer)';
              const riskCls = sc.risk === 'Safe' ? 'sc-risk-safe' : sc.risk === 'Advanced' ? 'sc-risk-advanced' : 'sc-risk-medium';
              return `
                <div class="shortcut-item-card" style="--sc-color:${scColor}">
                  <div class="shortcut-item-top">
                    <strong>${escapeHtml(sc.name)}</strong>
                    <div class="sc-badges">
                      <span class="sc-req-pill">${escapeHtml(sc.item)}</span>
                      <span class="sc-risk-pill ${riskCls}">${escapeHtml(sc.risk)}</span>
                    </div>
                  </div>
                  <p>${escapeHtml(sc.how)}</p>
                </div>`;
            }).join('')}
          </div>
        </article>`;
    }).filter(Boolean).join('');

    container.innerHTML = cardsHtml || `<div class="empty-state"><p>No shortcuts match those filters.</p></div>`;
  }

  /* ==========================================
     ROLE MATCHER (SOLO + 4-PLAYER SQUAD)
     ========================================== */
  function renderMatcherTrackSummary() {
    const t = trackMap[state.matcherTrackId];
    if (!t) return;
    document.getElementById('matcher-track-badge').innerHTML = `
      ${strategyBadgeHtml(t.strategy)}
      <span class="origin-tag">Bag ${t.baggingScore}/10</span>
      <span class="origin-tag">${escapeHtml(t.teamSplit)}</span>
      <button class="ghost-btn" id="btn-peek-matcher-track">View Map Tips</button>
    `;
    document.getElementById('btn-peek-matcher-track')?.addEventListener('click', () => openTrackSheet(t.id));
  }

  function renderSoloMatcher() {
    const track = trackMap[state.matcherTrackId];
    renderMatcherTrackSummary();

    const strengthsEl = document.getElementById('solo-strengths-container');
    strengthsEl.innerHTML = RoleEngine.STRENGTH_DEFS.map((st) => {
      const current = state.soloProfile.strengths[st.id] || 3;
      return `
        <div class="strength-row">
          <div class="strength-head">
            <span class="strength-name">${escapeHtml(st.label)}</span>
            <span class="strength-val">${current} / 5</span>
          </div>
          <div class="rating-buttons">
            ${[1, 2, 3, 4, 5].map((n) => `
              <button class="rating-btn ${current === n ? 'is-active' : ''}" data-strength="${st.id}" data-val="${n}">${n}</button>
            `).join('')}
          </div>
        </div>`;
    }).join('');

    const weakEl = document.getElementById('solo-weaknesses-container');
    weakEl.innerHTML = RoleEngine.WEAKNESS_DEFS.map((w) => {
      const checked = state.soloProfile.weaknesses.includes(w.id);
      return `
        <button class="weakness-toggle ${checked ? 'is-checked' : ''}" data-weakness="${w.id}">
          <span class="check-box">${checked ? '✓' : ''}</span>
          <span>${escapeHtml(w.label)}</span>
        </button>`;
    }).join('');

    const rec = RoleEngine.recommendPlayerRole(state.soloProfile, track);
    const outEl = document.getElementById('solo-role-output');
    outEl.innerHTML = `
      <div class="role-hero-box" style="border-color:${rec.role.badgeColor}">
        <span class="role-kicker">RECOMMENDED ROLE ON ${escapeHtml(track.name.toUpperCase())}</span>
        <h3 class="role-main-title" style="color:${rec.role.badgeColor}">${escapeHtml(rec.role.title)}</h3>
        <span class="role-pos-pill">Target Placement: ${escapeHtml(rec.role.targetPos)}</span>
        <p class="muted-sub" style="color:var(--text-primary)">${escapeHtml(rec.reasons[0] || rec.role.summary)}</p>
      </div>

      ${rec.warning ? `<div class="role-warning-box">⚠️ ${escapeHtml(rec.warning)}</div>` : ''}

      <h4 class="field-label" style="margin-bottom:8px">Your Personalized Race Checklist</h4>
      <ul class="checklist-ul">
        ${rec.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>

      <div class="alt-roles-row">
        <span class="preset-lbl">Backup Roles on This Map:</span>
        ${rec.alternatives.map((alt) => `<span class="alt-pill">${escapeHtml(alt.role.shortTitle)} (${escapeHtml(alt.role.targetPos)})</span>`).join('')}
      </div>
    `;
  }

  function renderSquadMatcher() {
    const track = trackMap[state.matcherTrackId];
    renderMatcherTrackSummary();

    const starters = state.roster.filter((p) => p.starter);
    const rosterEl = document.getElementById('squad-roster-list');

    rosterEl.innerHTML = state.roster.map((p) => {
      const weakLabels = p.weaknesses.map((wid) => RoleEngine.WEAKNESS_DEFS.find((w) => w.id === wid)?.label).filter(Boolean);
      return `
        <div class="roster-card ${p.starter ? 'is-starter' : ''}">
          <div class="roster-card-head">
            <div>
              <div class="roster-name">${escapeHtml(p.name)}</div>
              <span class="muted-sub">${p.starter ? '✅ Active in 4v4 Lineup' : 'Bench / Sub'}</span>
            </div>
            <div class="roster-actions">
              <button class="ghost-btn" data-toggle-starter="${p.id}">${p.starter ? 'Bench' : 'Start'}</button>
              <button class="ghost-btn" data-edit-player="${p.id}">Edit</button>
            </div>
          </div>
          <div class="mini-stat-pills">
            <span class="mini-stat-pill">SPD ${p.strengths.speed}</span>
            <span class="mini-stat-pill">DRF ${p.strengths.drift}</span>
            <span class="mini-stat-pill">ITM ${p.strengths.itemIQ}</span>
            <span class="mini-stat-pill">DEF ${p.strengths.composure}</span>
          </div>
          ${weakLabels.length ? `<div class="muted-sub" style="font-size:0.78rem;color:#fcd34d">Watch: ${escapeHtml(weakLabels.join(' · '))}</div>` : ''}
        </div>`;
    }).join('');

    const activeFour = starters.slice(0, 4);
    const assignments = RoleEngine.assignSquadRoles(activeFour, track);
    document.getElementById('squad-formation-pill').textContent = track.teamSplit;

    const outEl = document.getElementById('squad-assignments-output');
    if (activeFour.length < 4) {
      outEl.innerHTML = `<div class="empty-state"><p>Select <strong>4 Active Starters</strong> above (${activeFour.length}/4 currently active) to generate full 4v4 role assignments.</p></div>`;
      return;
    }

    outEl.innerHTML = assignments.map((a) => `
      <div class="assignment-card" style="--role-color:${a.role.badgeColor}">
        <div class="assignment-header">
          <span class="assignment-player">${escapeHtml(a.player.name)}</span>
          <span class="assignment-role-tag" style="color:${a.role.badgeColor};background:rgba(255,255,255,0.06)">${escapeHtml(a.role.shortTitle)}</span>
        </div>
        <div class="role-pos-pill" style="margin-bottom:6px">${escapeHtml(a.role.title)} · ${escapeHtml(a.role.targetPos)}</div>
        <p class="muted-sub" style="color:var(--text-primary)">${escapeHtml(a.trackTip)}</p>
      </div>
    `).join('');
  }

  /* ==========================================
     PLAYER EDIT MODAL (SQUAD)
     ========================================== */
  let modalDraft = null;

  function openPlayerModal(playerId) {
    const existing = playerId ? state.roster.find((p) => p.id === playerId) : null;
    state.editingPlayerId = existing ? existing.id : null;
    modalDraft = existing
      ? structuredClone(existing)
      : {
          id: `p_${Date.now()}`,
          name: `Cougar ${state.roster.length + 1}`,
          starter: state.roster.filter((p) => p.starter).length < 4,
          strengths: { speed: 3, drift: 3, itemIQ: 3, composure: 3 },
          weaknesses: []
        };

    document.getElementById('player-modal-title').textContent = existing ? `Edit ${existing.name}` : 'Add Cougar Racer';
    document.getElementById('btn-delete-player').hidden = !existing || state.roster.length <= 1;
    renderPlayerModalBody();
    document.getElementById('player-modal-backdrop').hidden = false;
  }

  function renderPlayerModalBody() {
    document.getElementById('player-modal-body').innerHTML = `
      <div>
        <label for="modal-player-name" class="field-label">Player Gamertag / Name</label>
        <input id="modal-player-name" class="tactile-select" type="text" value="${escapeHtml(modalDraft.name)}" maxlength="28" />
      </div>
      <div class="strengths-list" style="margin-bottom:4px">
        ${RoleEngine.STRENGTH_DEFS.map((st) => `
          <div class="strength-row">
            <div class="strength-head">
              <span class="strength-name">${escapeHtml(st.label)}</span>
              <span class="strength-val">${modalDraft.strengths[st.id]} / 5</span>
            </div>
            <div class="rating-buttons">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button class="rating-btn ${modalDraft.strengths[st.id] === n ? 'is-active' : ''}" data-modal-strength="${st.id}" data-val="${n}">${n}</button>
              `).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div>
        <label class="field-label">Weaknesses</label>
        <div class="weakness-grid">
          ${RoleEngine.WEAKNESS_DEFS.map((w) => {
            const checked = modalDraft.weaknesses.includes(w.id);
            return `
              <button class="weakness-toggle ${checked ? 'is-checked' : ''}" data-modal-weakness="${w.id}">
                <span class="check-box">${checked ? '✓' : ''}</span>
                <span>${escapeHtml(w.label)}</span>
              </button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ==========================================
     PLAYVS 4V4 SET TRACKER
     ========================================== */
  function renderTracker() {
    let cshsTotal = 0;
    let oppTotal = 0;
    state.playedRaces.forEach((r) => {
      cshsTotal += r.cshsPts;
      oppTotal += r.oppPts;
    });

    const diff = cshsTotal - oppTotal;
    const raceNum = state.playedRaces.length;

    document.getElementById('set-cshs-score').textContent = cshsTotal;
    document.getElementById('set-opp-score').textContent = oppTotal;
    document.getElementById('set-race-count').textContent = `RACE ${raceNum} OF 6`;

    const diffEl = document.getElementById('set-diff-badge');
    diffEl.classList.remove('is-ahead', 'is-behind');
    if (diff > 0) {
      diffEl.textContent = `LEADING +${diff}`;
      diffEl.classList.add('is-ahead');
    } else if (diff < 0) {
      diffEl.textContent = `TRAILING ${diff}`;
      diffEl.classList.add('is-behind');
    } else {
      diffEl.textContent = 'EVEN (0)';
    }

    // Header live telemetry
    document.getElementById('header-score-text').textContent = `SET ${raceNum}/6 · ${cshsTotal}–${oppTotal}`;
    document.getElementById('nav-set-badge').textContent = `${raceNum}/6`;
    document.getElementById('mob-set-badge').textContent = `${raceNum}/6`;

    // Vote strategy advice
    const adviceEl = document.getElementById('set-vote-advice');
    if (raceNum >= 6) {
      adviceEl.textContent = diff > 0 ? 'CSHS Wins the Game! Start a New 6-Race Set for Game 2.' : 'Game Complete! Review results and reset for the next game.';
    } else if (diff >= 10) {
      adviceEl.textContent = 'Protected Lead: Vote Low-Variance SPRINTER maps (Mount Wario, Electrodrome, Rainbow Road).';
    } else if (diff <= -8) {
      adviceEl.textContent = 'Comeback Needed: Vote Shroom/Flex BAGGER maps (Bone-Dry Dunes, Excitebike Arena, Animal Crossing)!';
    } else {
      adviceEl.textContent = 'Close Set: Pick comfort maps matching your active squad strengths.';
    }

    // Duplicate warning check
    const selectedMapId = document.getElementById('tracker-map-select').value;
    const usedIds = getUsedTrackIds();
    document.getElementById('tracker-duplicate-warn').hidden = !usedIds.has(selectedMapId);

    // Placement buttons preview
    document.querySelectorAll('#placement-pad .place-btn').forEach((btn) => {
      const p = Number(btn.dataset.place);
      btn.classList.toggle('is-selected', state.selectedPlaces.includes(p));
    });

    const previewEl = document.getElementById('live-race-preview');
    const logBtn = document.getElementById('btn-log-race');
    if (state.selectedPlaces.length === 4) {
      const pts = state.selectedPlaces.reduce((sum, p) => sum + POINTS_BY_PLACE[p], 0);
      const oppPts = 72 - pts;
      previewEl.textContent = `CSHS ${pts} vs ${oppPts} Opp (${pts - oppPts >= 0 ? '+' : ''}${pts - oppPts})`;
      logBtn.disabled = raceNum >= 6;
      logBtn.textContent = raceNum >= 6 ? '6/6 Races Completed (Reset Set)' : 'Log Race Result';
    } else {
      previewEl.textContent = `Select ${4 - state.selectedPlaces.length} more place(s)`;
      logBtn.disabled = true;
      logBtn.textContent = 'Select 4 Finishing Places';
    }

    // Played races list
    const listEl = document.getElementById('played-races-list');
    if (state.playedRaces.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:18px"><p style="margin:0">No races logged yet. Played maps automatically lock out of duplicate recommendations.</p></div>`;
    } else {
      listEl.innerHTML = state.playedRaces.map((r, idx) => {
        const t = trackMap[r.trackId];
        const delta = r.cshsPts - r.oppPts;
        return `
          <div class="played-race-item">
            <div>
              <div class="race-num">RACE ${idx + 1} · ${escapeHtml(r.places.map((p) => `${p}`).join(', '))}</div>
              <strong>${escapeHtml(t ? t.name : r.trackId)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <span class="mini-calc" style="color:${delta >= 0 ? '#6ee7b7' : '#fca5a5'}">${r.cshsPts}–${r.oppPts} (${delta >= 0 ? '+' : ''}${delta})</span>
              <button class="ghost-btn" data-remove-race="${idx}" title="Undo race">✕</button>
            </div>
          </div>`;
      }).join('');
    }

    // Smart unplayed recommendations
    const unplayed = TRACKS.filter((t) => !usedIds.has(t.id));
    let recs = [];
    if (diff >= 10) {
      recs = unplayed.filter((t) => t.baggingScore <= 2).slice(0, 5);
    } else if (diff <= -8) {
      recs = unplayed.filter((t) => t.baggingScore >= 5).slice(0, 5);
    } else {
      recs = unplayed.filter((t) => ['mount-wario', 'electrodrome', 'bone-dry-dunes', 'excitebike-arena', 'animal-crossing', 'big-blue', 'hyrule-circuit'].includes(t.id)).slice(0, 5);
      if (recs.length < 4) recs = unplayed.slice(0, 5);
    }

    document.getElementById('smart-pick-chips').innerHTML = recs.map((t) => `
      <button class="smart-pick-chip" data-pick-track="${t.id}">
        ${escapeHtml(t.name)} · ${STRATEGY_META[t.strategy].shortLabel}
      </button>
    `).join('');
  }

  /* ==========================================
     PLAYBOOK RENDERING
     ========================================== */
  function renderPlaybook() {
    const el = document.getElementById('playbook-content');
    el.innerHTML = `
      <div class="glass-card">
        <h3>PlayVS 4v4 Official Match Rules</h3>
        ${PLAYBOOK.playvsRules.map((item) => `
          <div class="playbook-item">
            <strong>${escapeHtml(item.title)}</strong>
            <p>${escapeHtml(item.detail)}</p>
          </div>`).join('')}
        <h4 class="field-label" style="margin:14px 0 8px">8-Player Lobby Points Table (Total 72/race)</h4>
        <div class="points-strip">
          ${PLAYBOOK.scoringTable.map((s) => `
            <div class="point-pill">
              <b>${s.place}</b>
              <span>${s.pts} pts</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="glass-card">
        <h3>The 4 Competitive Track Archetypes</h3>
        ${Object.values(STRATEGY_META).map((m) => `
          <div class="playbook-item" style="border-left:3px solid ${m.color}">
            <strong style="color:${m.color}">${escapeHtml(m.label)} — ${escapeHtml(m.subtitle)}</strong>
            <p>${escapeHtml(m.description)}</p>
          </div>`).join('')}
      </div>

      <div class="glass-card">
        <h3>Team Callouts & 4v4 Mechanics</h3>
        ${PLAYBOOK.mechanics.map((m) => `
          <div class="playbook-item">
            <strong>${escapeHtml(m.title)}</strong>
            <p>${escapeHtml(m.body)}</p>
          </div>`).join('')}
      </div>

      <div class="glass-card">
        <h3>In-Match Voice Comms & Meta Combos</h3>
        ${PLAYBOOK.teamComms.map((c) => `
          <div class="playbook-item">
            <strong>${escapeHtml(c.call)}</strong>
            <p>${escapeHtml(c.meaning)}</p>
          </div>`).join('')}
        <h4 class="field-label" style="margin:14px 0 8px">Competitive Kart Combos (150cc)</h4>
        ${PLAYBOOK.metaBuilds.map((b) => `
          <div class="playbook-item">
            <strong>${escapeHtml(b.name)}</strong>
            <p>${escapeHtml(b.combo)} — <em>${escapeHtml(b.stats)}</em></p>
          </div>`).join('')}
      </div>
    `;
  }

  /* ==========================================
     EVENT WIRING
     ========================================== */
  function bindEvents() {
    // Tab switching
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.getElementById('header-match-chip').addEventListener('click', () => switchTab('tracker'));

    // Catalog search & filters
    const searchInput = document.getElementById('track-search');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      clearBtn.hidden = state.search.length === 0;
      renderCatalog();
    });
    clearBtn.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      searchInput.focus();
      renderCatalog();
    });

    document.getElementById('btn-mode-grid').addEventListener('click', () => {
      state.catalogMode = 'grid';
      syncFilterUI();
      renderCatalog();
    });
    document.getElementById('btn-mode-spectrum').addEventListener('click', () => {
      state.catalogMode = 'spectrum';
      syncFilterUI();
      renderCatalog();
    });

    document.getElementById('strategy-filters').addEventListener('click', (e) => {
      const stratBtn = e.target.closest('[data-strategy]');
      if (stratBtn) {
        state.strategyFilter = stratBtn.dataset.strategy;
        syncFilterUI();
        renderCatalog();
        return;
      }
      if (e.target.closest('#toggle-hide-played')) {
        state.hidePlayed = !state.hidePlayed;
        syncFilterUI();
        renderCatalog();
      }
    });

    document.getElementById('cup-filter').addEventListener('change', (e) => {
      state.cupFilter = e.target.value;
      renderCatalog();
    });
    document.getElementById('sort-filter').addEventListener('change', (e) => {
      state.sortFilter = e.target.value;
      renderCatalog();
    });

    // Click or Enter/Space on track card or spectrum chip (ignore direct map link clicks)
    const catalogContainer = document.getElementById('catalog-results-container');
    catalogContainer.addEventListener('click', (e) => {
      if (e.target.closest('a.map-link-pill')) return;
      const card = e.target.closest('[data-track-id]');
      if (card) openTrackSheet(card.dataset.trackId);
    });
    catalogContainer.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('a.map-link-pill')) return;
      const card = e.target.closest('[data-track-id]');
      if (card) {
        e.preventDefault();
        openTrackSheet(card.dataset.trackId);
      }
    });

    // Shortcuts page search & filters
    const scSearch = document.getElementById('shortcut-search');
    const scClear = document.getElementById('clear-shortcut-search');
    scSearch?.addEventListener('input', () => {
      state.shortcutSearch = scSearch.value;
      scClear.hidden = state.shortcutSearch.length === 0;
      renderShortcuts();
    });
    scClear?.addEventListener('click', () => {
      state.shortcutSearch = '';
      scSearch.value = '';
      scClear.hidden = true;
      scSearch.focus();
      renderShortcuts();
    });
    document.getElementById('shortcut-item-filters')?.addEventListener('click', (e) => {
      const itemBtn = e.target.closest('[data-sc-item]');
      if (itemBtn) {
        state.shortcutItemFilter = itemBtn.dataset.scItem;
        document.querySelectorAll('#shortcut-item-filters [data-sc-item]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.scItem === state.shortcutItemFilter);
        });
        renderShortcuts();
        return;
      }
      const riskBtn = e.target.closest('[data-sc-risk]');
      if (riskBtn) {
        state.shortcutSafeOnly = !state.shortcutSafeOnly;
        riskBtn.classList.toggle('is-active', state.shortcutSafeOnly);
        renderShortcuts();
      }
    });

    // Track Sheet actions
    document.getElementById('btn-close-sheet').addEventListener('click', closeTrackSheet);
    document.getElementById('track-sheet-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'track-sheet-backdrop') closeTrackSheet();
    });
    document.getElementById('btn-sheet-toggle-played').addEventListener('click', () => {
      const id = state.activeSheetTrackId;
      if (!id) return;
      if (state.manualPlayedIds.includes(id)) {
        state.manualPlayedIds = state.manualPlayedIds.filter((x) => x !== id);
      } else {
        state.manualPlayedIds.push(id);
      }
      persist();
      openTrackSheet(id);
      renderCatalog();
      renderTracker();
    });
    document.getElementById('btn-sheet-match-role').addEventListener('click', () => {
      const id = state.activeSheetTrackId;
      closeTrackSheet();
      if (id) {
        state.matcherTrackId = id;
        document.getElementById('matcher-track-select').value = id;
        persist();
      }
      switchTab('matcher');
      renderSoloMatcher();
      renderSquadMatcher();
    });

    // Matcher controls
    document.getElementById('btn-matcher-solo').addEventListener('click', () => {
      state.matcherMode = 'solo';
      document.getElementById('btn-matcher-solo').classList.add('is-active');
      document.getElementById('btn-matcher-squad').classList.remove('is-active');
      document.getElementById('matcher-solo-panel').hidden = false;
      document.getElementById('matcher-squad-panel').hidden = true;
    });
    document.getElementById('btn-matcher-squad').addEventListener('click', () => {
      state.matcherMode = 'squad';
      document.getElementById('btn-matcher-squad').classList.add('is-active');
      document.getElementById('btn-matcher-solo').classList.remove('is-active');
      document.getElementById('matcher-solo-panel').hidden = true;
      document.getElementById('matcher-squad-panel').hidden = false;
      renderSquadMatcher();
    });

    document.getElementById('matcher-track-select').addEventListener('change', (e) => {
      state.matcherTrackId = e.target.value;
      persist();
      renderSoloMatcher();
      renderSquadMatcher();
    });

    document.getElementById('btn-reset-profile').addEventListener('click', () => {
      state.soloProfile = structuredClone(DEFAULT_PROFILE);
      persist();
      renderSoloMatcher();
    });

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'speedster') {
          state.soloProfile = { strengths: { speed: 5, drift: 4, itemIQ: 2, composure: 3 }, weaknesses: ['newToBills'] };
        } else if (p === 'bagger') {
          state.soloProfile = { strengths: { speed: 3, drift: 3, itemIQ: 5, composure: 4 }, weaknesses: ['tiltsInPack'] };
        } else if (p === 'allrounder') {
          state.soloProfile = { strengths: { speed: 4, drift: 4, itemIQ: 4, composure: 4 }, weaknesses: [] };
        } else if (p === 'rookie') {
          state.soloProfile = { strengths: { speed: 3, drift: 3, itemIQ: 3, composure: 5 }, weaknesses: ['hardCuts', 'newToBills'] };
        }
        persist();
        renderSoloMatcher();
      });
    });

    document.getElementById('solo-strengths-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-strength]');
      if (!btn) return;
      state.soloProfile.strengths[btn.dataset.strength] = Number(btn.dataset.val);
      persist();
      renderSoloMatcher();
    });

    document.getElementById('solo-weaknesses-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-weakness]');
      if (!btn) return;
      const wid = btn.dataset.weakness;
      if (state.soloProfile.weaknesses.includes(wid)) {
        state.soloProfile.weaknesses = state.soloProfile.weaknesses.filter((x) => x !== wid);
      } else {
        state.soloProfile.weaknesses.push(wid);
      }
      persist();
      renderSoloMatcher();
    });

    // Squad Roster
    document.getElementById('btn-add-roster').addEventListener('click', () => openPlayerModal(null));
    document.getElementById('squad-roster-list').addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-starter]');
      if (toggleBtn) {
        const p = state.roster.find((x) => x.id === toggleBtn.dataset.toggleStarter);
        if (p) {
          if (!p.starter && state.roster.filter((x) => x.starter).length >= 4) {
            // Replace oldest starter if already 4 active
            const firstStarter = state.roster.find((x) => x.starter);
            if (firstStarter) firstStarter.starter = false;
          }
          p.starter = !p.starter;
          persist();
          renderSquadMatcher();
        }
        return;
      }
      const editBtn = e.target.closest('[data-edit-player]');
      if (editBtn) openPlayerModal(editBtn.dataset.editPlayer);
    });

    // Player modal events
    document.getElementById('btn-close-player-modal').addEventListener('click', () => {
      document.getElementById('player-modal-backdrop').hidden = true;
    });
    document.getElementById('player-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'player-modal-backdrop') {
        document.getElementById('player-modal-backdrop').hidden = true;
      }
    });
    document.getElementById('player-modal-body').addEventListener('click', (e) => {
      const sBtn = e.target.closest('[data-modal-strength]');
      if (sBtn) {
        modalDraft.strengths[sBtn.dataset.modalStrength] = Number(sBtn.dataset.val);
        renderPlayerModalBody();
        return;
      }
      const wBtn = e.target.closest('[data-modal-weakness]');
      if (wBtn) {
        const wid = wBtn.dataset.modalWeakness;
        if (modalDraft.weaknesses.includes(wid)) {
          modalDraft.weaknesses = modalDraft.weaknesses.filter((x) => x !== wid);
        } else {
          modalDraft.weaknesses.push(wid);
        }
        renderPlayerModalBody();
      }
    });
    document.getElementById('btn-save-player').addEventListener('click', () => {
      const nameInput = document.getElementById('modal-player-name');
      modalDraft.name = (nameInput.value || 'Cougar Racer').trim();
      const idx = state.roster.findIndex((p) => p.id === modalDraft.id);
      if (idx >= 0) {
        state.roster[idx] = modalDraft;
      } else {
        state.roster.push(modalDraft);
      }
      persist();
      document.getElementById('player-modal-backdrop').hidden = true;
      renderSquadMatcher();
    });
    document.getElementById('btn-delete-player').addEventListener('click', () => {
      if (state.editingPlayerId && state.roster.length > 1) {
        state.roster = state.roster.filter((p) => p.id !== state.editingPlayerId);
        persist();
        document.getElementById('player-modal-backdrop').hidden = true;
        renderSquadMatcher();
      }
    });

    // Set Tracker events
    document.getElementById('tracker-map-select').addEventListener('change', renderTracker);
    document.getElementById('placement-pad').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-place]');
      if (!btn) return;
      const place = Number(btn.dataset.place);
      if (state.selectedPlaces.includes(place)) {
        state.selectedPlaces = state.selectedPlaces.filter((p) => p !== place);
      } else if (state.selectedPlaces.length < 4) {
        state.selectedPlaces.push(place);
        state.selectedPlaces.sort((a, b) => a - b);
      }
      renderTracker();
    });

    document.getElementById('btn-log-race').addEventListener('click', () => {
      if (state.selectedPlaces.length !== 4 || state.playedRaces.length >= 6) return;
      const trackId = document.getElementById('tracker-map-select').value;
      const cshsPts = state.selectedPlaces.reduce((sum, p) => sum + POINTS_BY_PLACE[p], 0);
      const oppPts = 72 - cshsPts;
      state.playedRaces.push({ trackId, places: [...state.selectedPlaces], cshsPts, oppPts });
      state.selectedPlaces = [];
      persist();
      renderTracker();
      renderCatalog();
    });

    document.getElementById('played-races-list').addEventListener('click', (e) => {
      const remBtn = e.target.closest('[data-remove-race]');
      if (!remBtn) return;
      const idx = Number(remBtn.dataset.removeRace);
      state.playedRaces.splice(idx, 1);
      persist();
      renderTracker();
      renderCatalog();
    });

    document.getElementById('smart-pick-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pick-track]');
      if (!chip) return;
      openTrackSheet(chip.dataset.pickTrack);
    });

    document.getElementById('btn-reset-set').addEventListener('click', () => {
      state.playedRaces = [];
      state.manualPlayedIds = [];
      state.selectedPlaces = [];
      persist();
      renderTracker();
      renderCatalog();
    });

    // Keyboard Escape closes open sheets
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeTrackSheet();
        document.getElementById('player-modal-backdrop').hidden = true;
      }
    });
  }

  /* ==========================================
     INIT
     ========================================== */
  function init() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode === 'spectrum') {
      state.catalogMode = 'spectrum';
    }

    populateSelects();
    syncFilterUI();
    renderCatalog();
    renderShortcuts();
    renderSoloMatcher();
    renderSquadMatcher();
    renderTracker();
    renderPlaybook();
    bindEvents();

    const tab = params.get('tab');
    if (tab && ['catalog', 'shortcuts', 'matcher', 'tracker', 'playbook'].includes(tab)) {
      switchTab(tab);
    }
    const sheet = params.get('sheet');
    if (sheet && trackMap[sheet]) {
      openTrackSheet(sheet);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
