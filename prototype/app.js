/* pcl. One prototype — Phase 2 Monitoring → Phase 3 Appraisal, with Phase 4 Development plan alongside.
 * No framework, no build. State lives in localStorage so a demo survives a refresh; "Reset demo" restores the seed. */
(function () {
  'use strict';
  const KEY = 'pclone-prototype-v3';
  const clone = o => JSON.parse(JSON.stringify(o));
  let S = load();
  const ui = { modal: null, toast: null, idpFilter: { pillar: '', status: '' }, needFilter: '' };

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) return s; } catch (e) { /* private mode */ }
    return Object.assign({ v: 3, persona: 'employee', seen: {} }, clone(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  /* ---------- helpers ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const d8 = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const fmt = s => { if (!s) return ''; const d = d8(s); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
  const short = s => { if (!s) return ''; const d = d8(s); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };
  const days = (a, b) => Math.round((d8(b) - d8(a)) / 864e5);
  const P = id => S.people[id] || { name: id === 'system' ? 'pcl. One' : id };
  const first = id => P(id).name.split(' ')[0];
  const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
  const money = n => '₦' + (n / 1e6).toFixed(1) + 'm';
  const uid = p => p + Math.random().toString(36).slice(2, 8);
  const nowStamp = () => S.today + 'T' + new Date().toTimeString().slice(0, 5);
  const PERSONAS = {
    employee:   { id: 'e1',  role: 'Employee' },
    manager:    { id: 'm1',  role: 'Line manager' },
    pillarLead: { id: 'pl1', role: 'Pillar Lead' },
    hr:         { id: 'hr1', role: 'People Operations' },
  };
  const me = () => PERSONAS[S.persona].id;
  const is = p => S.persona === p;
  const review = () => S.phase === 'review';

  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>',
    chat: '<path d="M4 4h16v12H9l-5 4z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8z"/>',
    sprout: '<path d="M12 21v-9M12 12c0-4 3-7 8-7 0 5-3 7-8 7zM12 14c0-3-2.5-5.5-7-5.5 0 4 2.5 5.5 7 5.5z"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.2.6 3.5 2.8 3.5 6"/>',
    bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    alert: '<path d="M12 3 2 21h20zM12 10v5M12 18h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4"/>',
    down: '<path d="M12 4v12M6.5 10.5 12 16l5.5-5.5M4 20h16"/>',
    arrow: '<path d="M9 5l7 7-7 7"/>',
    lock: '<path d="M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
    medal: '<circle cx="12" cy="14" r="6"/><path d="M8.5 9.2 6 3h4l2 4 2-4h4l-2.5 6.2M12 11.5v5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- monitoring logic ---------- */
  const STATUS = {
    'On Track':           { tone: 'success', icon: 'check' },
    'Needs Attention':    { tone: 'warning', icon: 'alert' },
    'Off Track':          { tone: 'danger',  icon: 'flag' },
    'Not Yet Measurable': { tone: '',        icon: 'clock' },
  };
  const badge = (word, tone, icon) => `<span class="badge ${tone || ''}">${icon ? ic(icon) : ''}${esc(word)}</span>`;
  const statusBadge = s => badge(s, STATUS[s].tone, STATUS[s].icon);
  const statusOf = pct => pct == null ? 'Not Yet Measurable' : pct >= S.settings.onTrack ? 'On Track' : pct >= S.settings.attention ? 'Needs Attention' : 'Off Track';

  function fmtVal(g, v) {
    if (v == null) return '—';
    if (g.unit === 'naira') return money(v);
    if (g.unit === 'percent') return v + '%';
    return `${v} of ${g.targetValue}`;
  }
  function goalState(g) {
    let last = g.updates[g.updates.length - 1] || null, pct = null, expected = null, fill = 0, marker = null;
    if (g.kind === 'rate' && last) {
      pct = Math.round(last.value / g.targetValue * 100);
      fill = Math.min(100, pct);
    } else if (g.kind === 'cumulative') {
      const frac = Math.max(0, Math.min(1, days(g.periodStart, S.today) / days(g.periodStart, g.periodEnd)));
      expected = g.targetValue * frac;
      const cur = g.updates.filter(u => u.date >= g.periodStart).slice(-1)[0];
      const val = cur ? cur.value : 0;
      pct = expected ? Math.round(val / expected * 100) : null;
      fill = Math.min(100, val / g.targetValue * 100);
      marker = frac * 100;
      last = cur || last;
    }
    const since = last ? days(last.date, S.today) : null;
    return { last, pct, expected, fill, marker, status: statusOf(pct), stale: since == null || since > S.settings.staleDays, since,
             accepted: g.evidence.filter(e => e.status === 'Accepted').length };
  }
  const goalsOf = emp => S.goals.filter(g => g.owner === emp);
  const openAction = a => a.status === 'Open' || a.status === 'In progress';
  const overdue = a => openAction(a) && a.due < S.today;

  // Monitoring summary for anyone. Funke's comes from her live record; everyone else's from the seed summary.
  function summary(emp) {
    if (emp !== 'e1') return S.teamSummary[emp];
    const st = goalsOf(emp).map(goalState);
    const count = s => st.filter(x => x.status === s).length;
    const done = S.checkins.filter(c => c.emp === emp && c.completed).map(c => c.completed).sort();
    const next = S.checkins.filter(c => c.emp === emp && c.status === 'Planned').map(c => c.planned).sort()[0];
    const acts = S.actions.filter(a => a.emp === emp);
    return {
      on: count('On Track'), attention: count('Needs Attention'), off: count('Off Track'), nym: count('Not Yet Measurable'),
      stale: st.filter(x => x.stale).length,
      lastUpdate: st.map(x => x.last && x.last.date).filter(Boolean).sort().slice(-1)[0],
      lastCheckin: done.slice(-1)[0], nextCheckin: next, missedCheckin: false,
      openActions: acts.filter(openAction).length, overdueActions: acts.filter(overdue).length,
      pendingEvidence: goalsOf(emp).reduce((n, g) => n + g.evidence.filter(e => e.status === 'Pending review').length, 0),
    };
  }
  const isStale = sm => sm.stale != null ? sm.stale > 0 : days(sm.lastUpdate, S.today) > S.settings.staleDays;

  /* ---------- state changes ---------- */
  function log(what, by = me()) { S.audit.unshift({ at: nowStamp(), by, what }); }
  function notify(to, text, link, email) { [].concat(to).forEach(p => S.notifications.unshift({ id: uid('nt'), to: p, date: S.today, text, link, email: !!email })); }
  function commit(msg, sub) { save(); if (msg) ui.toast = { msg, sub }; render(); }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }

  /* ---------- shell ---------- */
  const NAV = {
    employee: [['#/home', 'Home', 'home'], ['#/record/e1', 'My goals', 'target'], ['#/checkins', 'Check-ins', 'chat'], ['#/appraisal/e1', 'Appraisal', 'star'], ['#/idp/e1', 'Development plan', 'sprout']],
    manager: [['#/home', 'Home', 'home'], ['#/team', 'Team monitoring', 'team'], ['#/checkins', 'Check-ins', 'chat'], ['#/appraisal', 'Appraisals', 'star'], ['#/idp', 'Development plans', 'sprout'], ['#/needs', 'Needs tracker', 'check']],
    pillarLead: [['#/home', 'Home', 'home'], ['#/team', 'Pillar monitoring', 'team'], ['#/appraisal', 'Appraisals', 'star'], ['#/idp', 'Development plans', 'sprout'], ['#/needs', 'Close-outs', 'check']],
    hr: [['#/home', 'Home', 'home'], ['#/team', 'Monitoring', 'team'], ['#/idp', 'Development plans', 'sprout'], ['#/needs', 'Needs tracker', 'check'], ['#/planning', 'Development planning', 'cal'], ['#/settings', 'Cycle settings', 'gear'], ['#/audit', 'Audit trail', 'list']],
  };
  function navCounts() {
    const c = {};
    if (is('employee')) {
      c['#/checkins'] = S.checkins.filter(x => x.emp === 'e1' && x.status === 'Awaiting acknowledgement').length;
      if (review() && S.appraisals.e1.stage === 'self') c['#/appraisal/e1'] = 1;
    }
    if (is('manager')) {
      if (review() && S.appraisals.e1.stage === 'lineManager') c['#/appraisal'] = 1;
      if (review()) c['#/idp'] = ['e1', 'e2', 'e3', 'e4'].filter(e => ['Draft', 'Needs Changes'].includes(S.idp[e].status)).length;
      c['#/team'] = summary('e1').pendingEvidence;
    }
    if (is('pillarLead') && review()) {
      c['#/appraisal'] = S.appraisals.e1.stage === 'pillarLead' ? 1 : 0;
      c['#/idp'] = idpScope().filter(e => S.idp[e].status === 'With Pillar Lead').length;
    }
    if (is('hr') && review()) c['#/idp'] = Object.values(S.idp).filter(x => x.status === 'With HR').length;
    const acts = S.tracked.filter(t => canSeeNeed(t) && needAction(t)).length;
    if (acts) c[is('employee') ? '#/idp/e1' : '#/needs'] = (is('employee') ? 0 : 0) + acts;
    return c;
  }
  function shell(content, active) {
    const who = P(me());
    const unread = S.notifications.filter(n => n.to === S.persona && !S.seen[n.id]).length;
    const counts = navCounts();
    const nav = NAV[S.persona].map(([h, label, icon]) =>
      `<a href="${h}" ${active === h ? 'aria-current="page"' : ''}>${ic(icon)}${label}${counts[h] ? `<span class="count">${counts[h]}</span>` : ''}</a>`).join('');
    return `
    <header class="top">
      <a class="lockup" href="#/home" aria-label="pcl. One home"><span>pcl.</span><i></i><span>One</span></a>
      <span class="cycle-tag">${esc(S.cycle.name)} · ${review() ? 'Review' : 'Monitoring'}</span>
      <div class="top-right">
        <label class="viewas"><span>Viewing as</span>
          <select id="persona" aria-label="Viewing as">
            ${Object.entries(PERSONAS).map(([k, v]) => `<option value="${k}" ${k === S.persona ? 'selected' : ''}>${esc(P(v.id).name)} · ${v.role}</option>`).join('')}
          </select></label>
        <a class="bell" href="#/notifications" aria-label="Notifications${unread ? `, ${unread} unread` : ''}">${ic('bell')}${unread ? `<b>${unread}</b>` : ''}</a>
        <span class="avatar" aria-hidden="true">${initials(who.name)}</span>
      </div>
    </header>
    <div class="layout">
      <aside class="side">
        <div class="who"><span class="avatar sm">${initials(who.name)}</span><div><b>${esc(who.name)}</b><span>${esc(PERSONAS[S.persona].role)}${who.pillar !== PERSONAS[S.persona].role ? ' · ' + esc(who.pillar) : ''}</span></div></div>
        <nav aria-label="Main">${nav}</nav>
      </aside>
      <main><div class="page">${content}</div></main>
    </div>`;
  }
  function phases() {
    const r = review(), a = S.appraisals.e1.stage;
    return `<div class="phases" aria-label="Cycle phases">
      <div class="done"><span class="overline">Phase 1</span><b>Planning</b><span>KPIs approved 8 Jul</span></div>
      <div class="${r ? 'done' : 'now'}"><span class="overline">Phase 2</span><b>Monitoring</b><span>${r ? 'Closed, history carried into Review' : 'Live until Review opens'}</span></div>
      <div class="${r ? 'now' : ''}"><span class="overline">Phase 3</span><b>Appraisal</b><span>${r ? (a === 'complete' ? 'Complete' : 'Open: ' + STAGE[a].toLowerCase()) : 'Opens when monitoring closes'}</span></div>
      <div class="${r ? 'now' : ''}"><span class="overline">Phase 4</span><b>Development plan</b><span>From the appraisal conversation, not its ratings</span></div>
    </div>`;
  }
  const crumbs = items => `<div class="crumbs">${items.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a>` : esc(t)).join(' / ')}</div>`;
  const denied = (msg) => `<div class="empty" style="margin-top:24px">${ic('shield', 'sm')} ${esc(msg)}</div>`;

  /* ---------- attention items ---------- */
  function attentionFor(persona) {
    const out = [];
    const add = (tone, icon, t, s, link) => out.push({ tone, icon, t, s, link });
    if (persona === 'employee') {
      if (review() && S.appraisals.e1.stage === 'self') add('info', 'star', 'Complete your self-rating', 'Your appraisal is open. Your monitoring history is attached to each KPI.', '#/appraisal/e1');
      if (!review()) goalsOf('e1').forEach(g => { const st = goalState(g); if (st.stale) add('warn', 'clock', `Update "${g.description}"`, `No update for ${st.since} days. Updates go stale after ${S.settings.staleDays}.`, '#/goal/' + g.id); });
      goalsOf('e1').forEach(g => g.evidence.filter(e => e.status === 'Clarification requested').forEach(e =>
        add('warn', 'chat', 'Tari asked about your evidence', `"${e.title}": ${e.question}`, '#/goal/' + g.id)));
      S.checkins.filter(c => c.emp === 'e1' && c.status === 'Awaiting acknowledgement').forEach(c =>
        add('info', 'check', `Acknowledge your ${MON[d8(c.planned).getUTCMonth()]} check-in`, 'Acknowledging means you have seen the record, not that you agree with all of it.', '#/checkin/' + c.id));
      S.actions.filter(a => a.emp === 'e1' && a.owner === 'e1' && openAction(a)).forEach(a =>
        add(overdue(a) ? 'bad' : '', 'flag', a.text, `${overdue(a) ? 'Overdue since' : 'Due'} ${fmt(a.due)} · ${a.status}`, '#/checkin/' + a.checkin));
      S.feedback.filter(f => f.emp === 'e1' && f.status === 'Submitted' && !f.response).forEach(f =>
        add('', 'chat', `New project feedback from ${f.lead}`, `${f.project}. You can add a response; the original stays as written.`, '#/record/e1'));
    }
    if (persona === S.persona) S.tracked.filter(t => canSeeNeed(t) && needAction(t)).forEach(t => {
      const a = needAction(t), st = trackState(t), nm = P(t.emp).name;
      if (a === 'Close out') add('ok', 'sprout', `Close out "${t.title}"`, `All ${st.total} reviews ticked. Attach your evidence and implementation plan.`, '#/need/' + t.id);
      if (a === 'Tick review') add('', 'sprout', `Tick your review for "${t.title}"`, `${st.open.map(p => periodLabel(t, p)).join(', ')} · ${st.count} of ${st.total} ticked`, '#/need/' + t.id);
      if (a === 'Set duration') add('warn', 'cal', `Set a duration for ${nm}'s need`, `"${t.title}", reviewed ${t.cadence.toLowerCase()}.${t.setup.returned ? ' Sent back: ' + t.setup.returned.note : ''}`, '#/need/' + t.id);
      if (a === 'Approve duration') add('info', 'cal', `Approve the duration for ${nm}'s need`, `"${t.title}": HR set ${monthsTxt(t.duration)}, reviewed ${t.cadence.toLowerCase()}.`, '#/need/' + t.id);
      if (a === 'Review extension') add('info', 'clock', `Extension requested for ${nm}`, `"${t.title}": ${monthsTxt(t.ext.months)} more. ${t.ext.reason}`, '#/need/' + t.id);
      if (a === 'Extend') add('info', 'clock', `Extend ${nm}'s need`, `"${t.title}": ${monthsTxt(t.ext.months)} more, approved by the Pillar Lead.`, '#/need/' + t.id);
      if (a === 'Ended: extend?') add('warn', 'clock', `${nm}'s need ended without a close-out`, `"${t.title}" ended ${fmt(st.end)}. Request an extension or ask ${first(t.emp)} to close it out.`, '#/need/' + t.id);
      if (a === 'Assess close-out') add('info', 'sprout', `Assess ${nm}'s close-out`, `"${t.title}". ${t.closeout.obsSkipped ? 'Observation skipped for the demo.' : 'The one-month observation ended ' + fmt(obsEnd(t)) + '.'}`, '#/need/' + t.id);
      if (a === 'Add your comment') add('info', 'sprout', `Comment on ${nm}'s close-out`, `"${t.title}". Line manager: ${t.closeout.lm.implemented === 'Yes' ? 'implemented' : 'not implemented'}.`, '#/need/' + t.id);
      if (a === 'Record decision') add('info', 'sprout', `Decide on ${nm}'s close-out`, `"${t.title}". ${P(t.emp).pillar}.`, '#/need/' + t.id);
    });
    if (persona === 'manager') {
      if (review() && S.appraisals.e1.stage === 'lineManager') add('info', 'star', 'Rate Funke Ajayi', 'Her self-rating is in. Review it against her monitoring history.', '#/appraisal/e1');
      if (review()) ['e1', 'e2', 'e3', 'e4'].forEach(e => { const st = S.idp[e].status;
        if (st === 'Draft') add('', 'sprout', `Identify needs for ${P(e).name}`, 'Development plan in draft.', '#/idp/' + e);
        if (st === 'Needs Changes') add('warn', 'sprout', `Update ${P(e).name}'s development plan`, S.idp[e].plNote || S.idp[e].hrNote || 'Sent back for changes.', '#/idp/' + e); });
      const pe = summary('e1').pendingEvidence;
      if (pe) add('', 'file', `Review ${pe} evidence item${pe > 1 ? 's' : ''} from Funke Ajayi`, 'Accept it or ask for clarification.', '#/record/e1');
      S.actions.filter(a => a.owner === 'm1' && overdue(a)).forEach(a => add('bad', 'flag', a.text, `Support action overdue since ${fmt(a.due)}`, '#/checkin/' + a.checkin));
      ['e2', 'e3', 'e4'].forEach(e => { const sm = S.teamSummary[e];
        if (sm.missedCheckin) add('bad', 'cal', `Missed check-in with ${P(e).name}`, `Last held ${fmt(sm.lastCheckin)}. Rebook before ${fmt(sm.nextCheckin)}.`, '#/team');
        if (isStale(sm)) add('warn', 'clock', `${P(e).name}'s goals are stale`, `Last update ${fmt(sm.lastUpdate)}.`, '#/team'); });
    }
    if (persona === 'pillarLead' && review()) {
      if (S.appraisals.e1.stage === 'pillarLead') add('info', 'star', 'Rate Funke Ajayi', 'Self and line manager ratings are in.', '#/appraisal/e1');
      Object.entries(S.idp).filter(([e, x]) => x.status === 'With Pillar Lead' && P(e).pillar === P('pl1').pillar).forEach(([e]) => add('info', 'sprout', `Review ${P(e).name}'s development plan`, `Submitted by ${P(P(e).manager).name}.`, '#/idp/' + e));
    }
    if (persona === 'hr' && review()) {
      Object.entries(S.idp).filter(([, x]) => x.status === 'With HR').forEach(([e]) => add('info', 'sprout', `Document ${P(e).name}'s needs`, `${P(e).pillar}. Approved by the Pillar Lead.`, '#/idp/' + e));
    }
    return out;
  }
  const attentionList = items => items.length
    ? `<div class="list">${items.map(x => `<a href="${x.link}"><span class="ico ${x.tone}">${ic(x.icon)}</span><span class="grow"><span class="t">${esc(x.t)}</span><br><span class="s">${esc(x.s)}</span></span>${ic('arrow', 'sm')}</a>`).join('')}</div>`
    : `<div class="empty">Nothing needs you right now.</div>`;

  /* ---------- goal rows ---------- */
  function goalRow(g) {
    const st = goalState(g);
    const tone = STATUS[st.status].tone;
    return `<a class="goal" href="#/goal/${g.id}">
      <div><div class="w">Weight ${g.weight}%</div><div class="t">${esc(g.target)}</div>
        <div class="s">${esc(g.description)}${st.stale && !review() ? ` · <span style="color:var(--warning)">No update for ${st.since} days</span>` : ''}</div></div>
      <div><div class="prog-meta"><b class="num">${st.last ? fmtVal(g, st.last.value) : '—'}</b><span>${st.pct != null ? st.pct + '% of ' + (g.kind === 'cumulative' ? 'expected' : 'target') : ''}</span></div>
        <div class="bar ${tone === 'success' ? '' : tone}"><i style="width:${st.fill}%"></i>${st.marker != null ? `<u style="left:${st.marker}%" title="Expected by today"></u>` : ''}</div></div>
      <div>${statusBadge(st.status)}</div>${ic('arrow')}
    </a>`;
  }

  /* ---------- views: home ---------- */
  function viewHome() {
    if (is('employee')) return homeEmployee();
    if (is('manager')) return homeManager();
    if (is('pillarLead')) return homePL();
    return homeHR();
  }
  function homeEmployee() {
    const sm = summary('e1'), ap = S.appraisals.e1;
    const next = S.checkins.find(c => c.emp === 'e1' && c.status === 'Planned');
    const recent = [];
    goalsOf('e1').forEach(g => { g.updates.forEach(u => recent.push({ date: u.date, t: `${fmtVal(g, u.value)} · ${g.description}`, s: u.note, icon: 'target' }));
      g.evidence.forEach(e => recent.push({ date: e.date, t: e.title, s: `Evidence · ${e.status}`, icon: e.kind === 'system' ? 'db' : e.kind })); });
    recent.sort((a, b) => b.date.localeCompare(a.date));
    const hero = review()
      ? `<div><span class="overline">${esc(S.cycle.name)} · Review</span><h1>Your appraisal is open.</h1>
          <p>Your goals, evidence and check-ins from Monitoring are attached to each KPI.</p>
          <div class="btn-row" style="margin-top:20px"><a class="btn primary" href="#/appraisal/e1">${ap.stage === 'self' ? 'Start self-rating' : 'View appraisal'}</a></div></div>`
      : `<div><span class="overline">${esc(S.cycle.name)} · Monitoring</span><h1>Good morning, Funke.</h1>
          <p>Here is how you are doing against your agreed goals.</p></div>`;
    return `
      <section class="hero">${hero}
        <div class="hero-stats">
          <div><b>${sm.on} of 3</b><span>Goals on track</span></div>
          <div><b>${sm.attention + sm.off}</b><span>Need attention</span></div>
          <div><b>${goalsOf('e1').reduce((n, g) => n + g.evidence.length, 0)}</b><span>Evidence items</span></div>
          <div><b>${next ? short(next.planned) : '—'}</b><span>Next check-in</span></div>
        </div></section>
      <div style="margin-top:32px">${phases()}</div>
      <div class="split">
        <section><div class="head-row" style="margin-bottom:20px"><h2>Your goals.</h2><a class="btn ghost" href="#/record/e1">Full record ${ic('arrow', 'sm')}</a></div>
          <div class="goals">${goalsOf('e1').map(goalRow).join('')}</div></section>
        <section><div class="head-row" style="margin-bottom:20px"><h2>Needs your attention.</h2></div>${attentionList(attentionFor('employee'))}</section>
      </div>
      <div class="grid-2 section">
        <section><div class="head-row"><h2>Next conversation.</h2></div>
          ${next ? `<div class="card"><span class="overline">Monthly check-in with Tari Benson</span><h3 style="margin-top:4px">${fmt(next.planned)}.</h3>
            <p class="muted" style="font-size:14px;margin:8px 0 16px">To discuss: ${sm.attention + sm.off} goal${sm.attention + sm.off === 1 ? '' : 's'} needing attention, ${sm.openActions} open action${sm.openActions === 1 ? '' : 's'}${next.empComment ? ', and your notes' : ''}.</p>
            <a class="btn" href="#/checkin/${next.id}">${next.empComment ? 'Edit your notes' : 'Add your notes'}</a></div>` : '<div class="empty">No check-in booked.</div>'}
          <div class="award" style="margin-top:16px"><span class="medal">${ic('medal')}</span><div><b style="font:500 14px/20px var(--display)">Q3 monitoring complete</b><br><span class="muted" style="font-size:14px">You and Tari closed every Q3 check-in and update. Awarded 30 Sep 2026.</span></div></div>
        </section>
        <section><div class="head-row"><h2>Recent achievements.</h2></div>
          <ul class="list">${recent.slice(0, 5).map(r => `<li><span class="ico">${ic(r.icon)}</span><span class="grow"><span class="t">${esc(r.t)}</span><br><span class="s">${esc(r.s)}</span></span><span class="s num">${short(r.date)}</span></li>`).join('')}</ul></section>
      </div>`;
  }

  function teamTable(ids, opts = {}) {
    const rows = ids.map(e => {
      const sm = summary(e), p = P(e), stale = isStale(sm);
      const counts = [['On Track', sm.on], ['Needs Attention', sm.attention], ['Off Track', sm.off], ['Not Yet Measurable', sm.nym]]
        .filter(([, n]) => n).map(([s, n]) => `<span class="badge ${STATUS[s].tone}" title="${s}">${ic(STATUS[s].icon)}${n} ${s}</span>`).join(' ');
      return `<tr class="link" data-href="#/record/${e}">
        <td><div class="t">${esc(p.name)}</div><div class="s">${esc(p.grade)}${opts.pillar ? ' · ' + esc(p.pillar) : ''}</div></td>
        <td><div class="badge-row">${counts}</div></td>
        <td class="num">${fmt(sm.lastUpdate)}${stale ? `<div class="s" style="color:var(--warning)">Stale</div>` : ''}</td>
        <td class="num">${sm.missedCheckin ? `<span class="badge danger">${ic('cal')}Missed</span>` : fmt(sm.lastCheckin)}<div class="s">Next ${short(sm.nextCheckin)}</div></td>
        <td class="num">${sm.openActions} open${sm.overdueActions ? `<div class="s" style="color:var(--danger)">${sm.overdueActions} overdue</div>` : ''}</td>
        ${opts.evidence ? `<td class="num">${sm.pendingEvidence ? `<span class="badge info">${sm.pendingEvidence} to review</span>` : '—'}</td>` : ''}
      </tr>`;
    }).join('');
    return `<div class="table-wrap"><table><thead><tr><th>Person</th><th>Goal status</th><th>Last update</th><th>Last check-in</th><th>Actions</th>${opts.evidence ? '<th>Evidence</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  const TEAM = ['e1', 'e2', 'e3', 'e4'];
  function homeManager() {
    const sums = TEAM.map(summary);
    const needing = TEAM.filter((e, i) => sums[i].attention + sums[i].off > 0).length;
    const missed = sums.filter(s => s.missedCheckin).length;
    const openA = sums.reduce((n, s) => n + s.openActions, 0), overA = sums.reduce((n, s) => n + s.overdueActions, 0);
    return `
      <section class="hero"><div><span class="overline">${esc(S.cycle.name)} · ${review() ? 'Review' : 'Monitoring'}</span><h1>Your team.</h1>
        <p>${review() ? 'Appraisals and development plans are open. Monitoring history is attached to every KPI.' : 'Four people, four active plans. Here is who needs you this week.'}</p></div>
        <div class="hero-stats">
          <div><b>${needing}</b><span>People needing attention</span></div>
          <div><b>${missed}</b><span>Missed check-ins</span></div>
          <div><b>${openA}</b><span>Open support actions</span></div>
          <div><b>${overA}</b><span>Overdue actions</span></div>
        </div></section>
      <div style="margin-top:32px">${phases()}</div>
      <div class="split">
        <section><div class="head-row" style="margin-bottom:20px"><h2>Team monitoring.</h2><a class="btn ghost" href="#/team">Open ${ic('arrow', 'sm')}</a></div>${teamTable(TEAM, { evidence: true })}</section>
        <section><div class="head-row" style="margin-bottom:20px"><h2>Your to-do list.</h2></div>${attentionList(attentionFor('manager'))}</section>
      </div>`;
  }
  const PILLAR = ['e1', 'e2', 'e3', 'e4'];
  function homePL() {
    const sums = PILLAR.map(summary);
    const st = k => sums.reduce((n, s) => n + s[k], 0);
    return `
      <section class="hero"><div><span class="overline">Client Market Engine · ${esc(S.cycle.name)}</span><h1>Your pillar.</h1>
        <p>Team-level monitoring and the reviews waiting for you.</p></div>
        <div class="hero-stats">
          <div><b>${st('on')}</b><span>Goals on track</span></div>
          <div><b>${st('attention')}</b><span>Needs attention</span></div>
          <div><b>${st('off')}</b><span>Off track</span></div>
          <div><b>${review() ? attentionFor('pillarLead').length : 0}</b><span>Waiting for you</span></div>
        </div></section>
      <div style="margin-top:32px">${phases()}</div>
      <div class="split">
        <section><div class="head-row" style="margin-bottom:20px"><h2>Pillar monitoring.</h2></div>${teamTable(PILLAR)}
          <p class="muted" style="font-size:14px">Status counts only. Check-in notes stay between each person and their line manager.</p></section>
        <section><div class="head-row" style="margin-bottom:20px"><h2>Waiting for you.</h2></div>
          ${review() ? attentionList(attentionFor('pillarLead')) : '<div class="empty">Appraisals and development plans reach you once Review opens.</div>'}</section>
      </div>`;
  }
  const ALL = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'];
  function homeHR() {
    const sums = ALL.map(summary);
    const tot = k => sums.reduce((n, s) => n + (s[k] || 0), 0);
    const goals = tot('on') + tot('attention') + tot('off') + tot('nym');
    const checkinRate = Math.round(sums.filter(s => !s.missedCheckin).length / sums.length * 100);
    const stale = ALL.filter((e, i) => isStale(sums[i])).length;
    const stages = Object.values(S.appraisals).reduce((m, a) => (m[a.stage] = (m[a.stage] || 0) + 1, m), {});
    const idps = Object.values(S.idp).reduce((m, a) => (m[a.status] = (m[a.status] || 0) + 1, m), {});
    const hero = review()
      ? `<div><span class="overline">${esc(S.cycle.name)} · Review</span><h1>Review is open.</h1><p>Monitoring closed on ${fmt(S.reviewOpened)}. Each record went into Review with its source and date.</p></div>
         <div class="hero-stats">${['self', 'lineManager', 'pillarLead', 'complete'].map(k => `<div><b>${stages[k] || 0}</b><span>${STAGE[k]}</span></div>`).join('')}</div>`
      : `<div><span class="overline">${esc(S.cycle.name)} · Monitoring</span><h1>Monitoring is live.</h1><p>${ALL.length} active plans across three pillars.</p>
          <div class="btn-row" style="margin-top:20px"><button class="btn primary" data-act="openReviewModal">Close monitoring and open Review</button></div></div>
         <div class="hero-stats"><div><b>${ALL.length}</b><span>Active plans</span></div><div><b>${checkinRate}%</b><span>Check-ins on time</span></div>
           <div><b>${stale}</b><span>People with stale goals</span></div><div><b>${tot('openActions')}</b><span>Open support actions</span></div></div>`;
    return `
      <section class="hero">${hero}</section>
      <div style="margin-top:32px">${phases()}</div>
      <section><div class="head-row" style="margin-bottom:20px"><h2>Goal status, firmwide.</h2><span class="muted" style="font-size:14px">${goals} active goals · rules: On Track ≥ ${S.settings.onTrack}%, Needs Attention ≥ ${S.settings.attention}% of expected</span></div>
        <div class="grid-4">
          ${[['On Track', 'on'], ['Needs Attention', 'attention'], ['Off Track', 'off'], ['Not Yet Measurable', 'nym']].map(([s, k]) =>
            `<div class="stat"><div>${statusBadge(s)}</div><b>${tot(k)}</b><span>${Math.round(tot(k) / goals * 100)}% of goals</span></div>`).join('')}
        </div></section>
      ${review() ? `<section class="section"><div class="head-row"><h2>Development plans.</h2><a class="btn ghost" href="#/idp">Open oversight ${ic('arrow', 'sm')}</a></div>
        <div class="grid-5">${IDP_STATUSES.map(s => `<div class="stat"><div>${idpBadge(s)}</div><b>${idps[s] || 0}</b></div>`).join('')}</div>
        <div style="margin-top:24px">${attentionList(attentionFor('hr'))}</div></section>` : ''}
      <section class="section"><div class="head-row"><h2>Compliance.</h2><a class="btn ghost" href="#/team">Full monitoring list ${ic('arrow', 'sm')}</a></div>
        <div class="grid-3">
          <div class="stat"><b>${sums.filter(s => s.missedCheckin).length}</b><span>Overdue check-ins</span><small>Reminder sent; escalates after 7 days</small></div>
          <div class="stat"><b>${tot('overdueActions')}</b><span>Overdue support actions</span><small>Owner and manager reminded</small></div>
          <div class="stat"><b>1</b><span>Project feedback outstanding</span><small>Bisi Adeleke for Funke Ajayi, due 5 Dec</small></div>
        </div></section>`;
  }

  /* ---------- views: monitoring ---------- */
  function viewTeam() {
    if (is('employee')) return denied('This page is for line managers, Pillar Leads and People Operations.');
    const ids = is('hr') ? ALL : TEAM;
    const title = is('hr') ? 'Monitoring.' : is('pillarLead') ? 'Pillar monitoring.' : 'Team monitoring.';
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, title.slice(0, -1)]])}<h1>${title}</h1>
        <p class="lede">${is('hr') ? 'Every active plan, its freshness and its check-ins. Exports show only what you can see here.' : 'Open a person to see their goals, evidence and check-ins.'}</p></div>
        ${is('hr') ? `<div class="btn-row"><button class="btn" data-act="export" data-kind="checkins">${ic('down', 'sm')}Overdue check-ins</button><button class="btn" data-act="export" data-kind="stale">${ic('down', 'sm')}Stale goals</button><button class="btn" data-act="export" data-kind="actions">${ic('down', 'sm')}Open actions</button></div>` : ''}</div>
      ${is('hr') ? '' : `<section class="hero" style="margin-bottom:32px"><div><span class="overline">This week</span><h1 style="font-size:22px;line-height:30px">${is('manager') ? attentionFor('manager').length + ' things need you.' : 'Status at a glance.'}</h1></div>
        <div class="hero-stats"><div><b>${TEAM.filter(e => summary(e).missedCheckin).length}</b><span>Missed check-ins</span></div><div><b>${TEAM.filter(e => isStale(summary(e))).length}</b><span>People with stale goals</span></div><div><b>${TEAM.reduce((n, e) => n + summary(e).pendingEvidence, 0)}</b><span>Evidence to review</span></div></div></section>`}
      ${teamTable(ids, { evidence: is('manager'), pillar: is('hr') })}
      <p class="muted" style="font-size:14px">In this prototype Funke Ajayi's record is fully live. Other rows open a summary.</p>`;
  }

  function viewRecord(emp) {
    const p = P(emp);
    if (!p.grade || (is('employee') && emp !== 'e1')) return denied('You can only see your own performance record.');
    const isOwn = is('employee');
    const head = `${crumbs(isOwn ? [['#/home', 'Home'], [null, 'My goals']] : [['#/team', is('hr') ? 'Monitoring' : 'Team monitoring'], [null, p.name]])}`;
    if (emp !== 'e1') {
      const sm = summary(emp);
      return `<div class="head-row"><div>${head}<h1>${esc(p.name)}.</h1><p class="lede">${esc(p.grade)} · ${esc(p.pillar)}</p></div></div>
        <section class="hero"><div><span class="overline">Monitoring summary</span><h1 style="font-size:22px;line-height:30px">${sm.on} on track, ${sm.attention + sm.off} needing attention.</h1><p>Last update ${fmt(sm.lastUpdate)}. Last check-in ${fmt(sm.lastCheckin)}.</p></div>
          <div class="hero-stats"><div><b>${sm.openActions}</b><span>Open actions</span></div><div><b>${sm.overdueActions}</b><span>Overdue</span></div><div><b>${short(sm.nextCheckin)}</b><span>Next check-in</span></div></div></section>
        <div class="empty" style="margin-top:24px">The prototype goes deep on Funke Ajayi's record only. <a href="#/record/e1">Open Funke's record</a>.</div>`;
    }
    const fb = S.feedback.filter(f => f.emp === emp);
    const snaps = S.snapshots.filter(s => s.emp === emp);
    const acts = S.actions.filter(a => a.emp === emp);
    const sm = summary(emp);
    return `<div class="head-row"><div>${head}<h1>${isOwn ? 'My goals.' : esc(p.name) + '.'}</h1><p class="lede">${esc(p.grade)} · ${esc(p.pillar)} · ${esc(p.practiceArea)} · Line manager ${esc(P(p.manager).name)}</p></div></div>
      ${review() ? `<div class="alert">${ic('lock')}<div><b>Monitoring closed on ${fmt(S.reviewOpened)}.</b> This record is read-only and travels with the appraisal.</div><a class="btn sm" href="#/appraisal/e1">Open appraisal</a></div>` : ''}
      <section class="hero"><div><span class="overline">Active plan · ${esc(S.cycle.name)}</span><h1 style="font-size:22px;line-height:30px">${sm.on} of 3 goals on track.</h1><p>Status compares progress with what is expected by today. It is an early warning, not a rating.</p></div>
        <div class="hero-stats"><div><b>${sm.attention}</b><span>Needs attention</span></div><div><b>${sm.off}</b><span>Off track</span></div><div><b>${sm.pendingEvidence}</b><span>Evidence pending review</span></div><div><b>${sm.openActions}</b><span>Open actions</span></div></div></section>
      <section class="section"><div class="head-row"><h2>Goals.</h2></div><div class="goals">${goalsOf(emp).map(goalRow).join('')}</div></section>
      <div class="grid-2 section">
        <section><div class="head-row"><h2>Project feedback.</h2></div>
          ${fb.map(f => f.status === 'Outstanding'
            ? `<div class="card"><div class="badge-row">${badge('Outstanding', 'warning', 'clock')}</div><h3 style="margin-top:8px">${esc(f.project)}.</h3><p class="muted" style="font-size:14px;margin:4px 0 0">Requested from ${esc(f.lead)}, due ${fmt(f.due)}.</p></div>`
            : `<div class="card"><span class="overline">${esc(f.lead)} · ${fmt(f.date)}</span><h3 style="margin-top:4px">${esc(f.project)}.</h3><p style="font-size:14px;line-height:20px;margin:8px 0 0">${esc(f.text)}</p>
                ${f.response ? `<div class="quote"><span class="overline">Response from ${first(emp)} · ${fmt(f.responseDate)}</span>${esc(f.response)}</div>` : ''}
                ${isOwn && !f.response && !review() ? `<div style="margin-top:16px"><button class="btn sm" data-act="respondFeedback" data-id="${f.id}">Add a response</button></div>` : ''}</div>`).join('')}
        </section>
        <section><div class="head-row"><h2>Snapshots.</h2></div>
          <div class="list">${snaps.map(s => `<a href="#" data-act="viewSnapshot" data-id="${s.id}"><span class="ico">${ic('lock')}</span><span class="grow"><span class="t">${esc(s.label)}</span><br><span class="s">Locked ${fmt(s.date)} · ${s.goals.map(g => g.status).filter(x => x === 'On Track').length} of ${s.goals.length} on track</span></span>${ic('arrow', 'sm')}</a>`).join('')}</div>
          <p class="muted" style="font-size:14px">Snapshots are read-only. Later updates never change them.</p>
          <div class="head-row" style="margin-top:32px;margin-bottom:16px"><h2>Support actions.</h2></div>
          <ul class="list">${acts.map(a => `<li><span class="ico ${overdue(a) ? 'bad' : a.status === 'Completed' ? 'ok' : ''}">${ic(a.status === 'Completed' ? 'check' : 'flag')}</span><span class="grow"><span class="t">${esc(a.text)}</span><br><span class="s">${esc(P(a.owner).name)} · due ${fmt(a.due)}</span></span>${actionBadge(a)}</li>`).join('')}</ul>
        </section>
      </div>`;
  }
  function actionBadge(a) {
    if (overdue(a)) return badge('Overdue', 'danger', 'flag');
    return badge(a.status, a.status === 'Completed' ? 'success' : a.status === 'In progress' ? 'info' : '', a.status === 'Completed' ? 'check' : null);
  }

  function viewGoal(id) {
    const g = S.goals.find(x => x.id === id);
    if (!g) return denied('Goal not found.');
    const st = goalState(g), isOwn = is('employee'), canEdit = isOwn && !review(), isMgr = is('manager') && !review();
    const ka = (Array.isArray(g.keyActions) ? g.keyActions : [g.keyActions]).filter(Boolean);
    const evIcon = e => e.kind === 'system' ? 'db' : e.kind;
    const evTone = s => ({ 'Accepted': 'success', 'Pending review': 'info', 'Clarification requested': 'warning' }[s]);
    return `<div class="head-row"><div>${crumbs([[isOwn ? '#/record/e1' : '#/record/e1', isOwn ? 'My goals' : 'Funke Ajayi'], [null, g.description]])}
        <span class="overline">Weight ${g.weight}% · ${esc(g.timeline)}</span><h1>${esc(g.target)}.</h1></div>
        ${canEdit ? `<div class="btn-row"><button class="btn" data-act="addEvidence" data-id="${g.id}">${ic('plus', 'sm')}Add evidence</button><button class="btn primary" data-act="addUpdate" data-id="${g.id}">${g.draft ? 'Continue draft update' : 'Update progress'}</button></div>` : ''}</div>
      ${st.stale && !review() ? `<div class="alert warning">${ic('clock')}<div><b>No update for ${st.since} days.</b> Updates go stale after ${S.settings.staleDays} days${isOwn ? '. A short update is enough.' : '.'}</div></div>` : ''}
      ${g.source === 'CRM' ? `<div class="alert">${ic('db')}<div><b>Linked to the CRM.</b> Last refreshed ${fmt(g.sourceRefreshed)}. The CRM stays the source of truth for sales figures.</div></div>` : ''}
      <section class="hero"><div><span class="overline">Latest result</span><h1 class="num" style="font-size:40px;line-height:48px">${st.last ? fmtVal(g, st.last.value) : '—'}</h1>
          <p>${g.kind === 'cumulative' ? `Expected by today: ${st.expected.toFixed(1)} of ${g.targetValue} this quarter.` : `Target: ${fmtVal(g, g.targetValue)}${g.unit === 'naira' ? ' a month' : ''}.`}</p></div>
        <div class="hero-stats"><div><b>${st.pct != null ? st.pct + '%' : '—'}</b><span>of ${g.kind === 'cumulative' ? 'expected' : 'target'}</span></div>
          <div><b style="font-size:20px;line-height:40px">${esc(st.status)}</b><span>Monitoring status</span></div>
          <div><b>${st.last ? short(st.last.date) : '—'}</b><span>Last update</span></div>
          <div><b>${st.accepted}</b><span>Evidence accepted</span></div></div></section>
      <dl class="specs" style="margin-top:32px">
        <div><dt>Description</dt><dd>${esc(g.description)}</dd></div>
        <div><dt>Measurement method</dt><dd>${esc(g.measurement)}</dd></div>
        <div><dt>Review timeline</dt><dd>${esc(g.timeline)}</dd></div>
        <div><dt>Key actions</dt><dd>${ka.length ? `<ul>${ka.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : '<span class="muted">None set</span>'}</dd></div>
      </dl>
      <div class="split section">
        <section><div class="head-row"><h2>Progress updates.</h2></div>
          ${g.draft && isOwn ? `<div class="alert warning">${ic('file')}<div><b>Draft saved ${fmt(g.draft.date)}.</b> Only you can see it until you submit.</div></div>` : ''}
          <ol class="tl">${g.updates.slice().reverse().map((u, i) => `<li class="${i === 0 ? 'key' : ''}"><div class="when">${fmt(u.date)} · ${esc(P(u.by).name)}</div>
            <div class="t num">${fmtVal(g, u.value)}${u.period ? ` <span class="muted">(${u.period})</span>` : ''}</div><p>${esc(u.note)}</p>
            ${u.blocker ? `<p><span class="muted">Blocker:</span> ${esc(u.blocker)}</p>` : ''}${u.next ? `<p><span class="muted">Next:</span> ${esc(u.next)}</p>` : ''}</li>`).join('')}</ol></section>
        <section><div class="head-row"><h2>Evidence.</h2></div>
          ${g.evidence.map(e => `<div class="card" style="padding:20px">
            <div class="need-top"><div style="display:flex;gap:12px;min-width:0">${ic(evIcon(e))}<div style="min-width:0"><div style="font:500 14px/20px var(--display);overflow-wrap:anywhere">${esc(e.title)}</div>
              <div class="muted" style="font-size:12px;line-height:16px">${e.addedBy === 'system' ? 'Pulled from ' + esc(e.source) : 'Added by ' + esc(P(e.addedBy).name) + ' · ' + esc(e.source)} · ${fmt(e.date)}</div></div></div>
              ${badge(e.status, evTone(e.status))}</div>
            ${e.question ? `<div class="quote"><span class="overline">Tari asked</span>${esc(e.question)}</div>` : ''}
            ${e.response ? `<div class="quote"><span class="overline">Funke replied</span>${esc(e.response)}</div>` : ''}
            ${isMgr && e.status === 'Pending review' ? `<div class="btn-row" style="margin-top:16px"><button class="btn sm primary" data-act="acceptEvidence" data-g="${g.id}" data-id="${e.id}">Accept</button><button class="btn sm" data-act="askEvidence" data-g="${g.id}" data-id="${e.id}">Ask for clarification</button></div>` : ''}
            ${canEdit && e.status === 'Clarification requested' ? `<div style="margin-top:16px"><button class="btn sm primary" data-act="answerEvidence" data-g="${g.id}" data-id="${e.id}">Reply to Tari</button></div>` : ''}
          </div>`).join('')}
          <p class="muted" style="font-size:14px">Every item keeps who added it, when and where it came from. Replies are added; the original stays.</p></section>
      </div>`;
  }

  /* ---------- views: check-ins ---------- */
  function viewCheckins() {
    if (is('pillarLead') || is('hr')) return denied('Check-in records are for the employee and their line manager.');
    const mine = S.checkins.filter(c => c.emp === 'e1').slice().reverse();
    const ckBadge = c => c.status === 'Completed' ? badge('Completed', 'success', 'check') : c.status === 'Planned' ? badge('Planned', 'info', 'cal') : badge('Awaiting acknowledgement', 'warning', 'clock');
    const table = `<div class="table-wrap"><table><thead><tr><th>Check-in</th><th>Planned</th><th>Held</th><th>Status</th></tr></thead><tbody>
      ${mine.map(c => `<tr class="link" data-href="#/checkin/${c.id}"><td><div class="t">${MON[d8(c.planned).getUTCMonth()]} check-in</div><div class="s">Funke Ajayi with Tari Benson</div></td><td class="num">${fmt(c.planned)}</td><td class="num">${c.completed ? fmt(c.completed) : '—'}</td><td>${ckBadge(c)}</td></tr>`).join('')}
      </tbody></table></div>`;
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Check-ins']])}<h1>Check-ins.</h1><p class="lede">${S.settings.checkinFrequency} conversations: what went well, what is at risk, what support is needed and what happens next.</p></div></div>
      <section class="hero"><div><span class="overline">Next check-in</span><h1 style="font-size:22px;line-height:30px">${fmt(S.checkins.find(c => c.emp === 'e1' && c.status === 'Planned')?.planned)}.</h1><p>${is('manager') ? 'With Funke Ajayi.' : 'With Tari Benson.'}</p></div>
        <div class="hero-stats"><div><b>${S.checkins.filter(c => c.emp === 'e1' && c.completed).length}</b><span>Held this cycle</span></div><div><b>${S.actions.filter(a => a.emp === 'e1' && openAction(a)).length}</b><span>Open actions</span></div><div><b>${S.actions.filter(a => a.emp === 'e1' && overdue(a)).length}</b><span>Overdue</span></div></div></section>
      <section class="section"><div class="head-row"><h2>${is('manager') ? 'Funke Ajayi.' : 'Your check-ins.'}</h2></div>${table}</section>
      ${is('manager') ? `<section class="section"><div class="head-row"><h2>Rest of the team.</h2></div><div class="table-wrap"><table><thead><tr><th>Person</th><th>Last held</th><th>Next</th><th>Status</th></tr></thead><tbody>
        ${['e2', 'e3', 'e4'].map(e => { const s = S.teamSummary[e]; return `<tr><td class="t">${esc(P(e).name)}</td><td class="num">${fmt(s.lastCheckin)}</td><td class="num">${fmt(s.nextCheckin)}</td><td>${s.missedCheckin ? badge('November missed', 'danger', 'cal') : badge('Up to date', 'success', 'check')}</td></tr>`; }).join('')}
        </tbody></table></div></section>` : ''}`;
  }

  function viewCheckin(id) {
    const c = S.checkins.find(x => x.id === id);
    if (!c) return denied('Check-in not found.');
    if (is('pillarLead') || is('hr')) return denied('Check-in records are for the employee and their line manager.');
    const month = MON[d8(c.planned).getUTCMonth()];
    const acts = S.actions.filter(a => a.checkin === id);
    const prevOpen = S.actions.filter(a => a.emp === c.emp && a.checkin !== id && openAction(a));
    const goals = goalsOf(c.emp);
    const prev = S.checkins.filter(x => x.emp === c.emp && x.completed && x.planned < c.planned).slice(-1)[0];
    const newEvidence = goals.flatMap(g => g.evidence.filter(e => !prev || e.date > prev.completed).map(e => ({ g, e })));
    const locked = review();
    const prep = `<section><div class="head-row"><h2>Before the meeting.</h2></div>
      <div class="goals">${goals.map(goalRow).join('')}</div>
      <div class="grid-2" style="margin-top:24px">
        <div><span class="overline">New evidence since ${prev ? short(prev.completed) : 'the start'}</span>
          <ul class="list" style="margin-top:8px">${newEvidence.length ? newEvidence.map(({ g, e }) => `<li><span class="grow"><span class="t">${esc(e.title)}</span><br><span class="s">${esc(g.description)} · ${e.status}</span></span></li>`).join('') : '<li class="s">None</li>'}</ul></div>
        <div><span class="overline">Open actions from earlier check-ins</span>
          <ul class="list" style="margin-top:8px">${prevOpen.length ? prevOpen.map(a => `<li><span class="grow"><span class="t">${esc(a.text)}</span><br><span class="s">${esc(P(a.owner).name)} · due ${fmt(a.due)}</span></span>${actionBadge(a)}</li>`).join('') : '<li class="s">None</li>'}</ul></div>
      </div></section>`;
    const Q = [['well', '1. What went well?', 'Key achievements since the last check-in.'], ['risk', '2. What is behind or at risk?', 'The goal, the reason and the impact.'],
               ['support', '3. What support is needed?', 'From the manager, team, training, project leadership or another function.']];
    let body;
    if (c.status === 'Planned' && is('manager') && !locked) {
      body = `<form data-form="completeCheckin" data-id="${c.id}" class="section">
        <div class="head-row"><h2>The conversation.</h2></div>
        ${c.empComment ? `<div class="quote" style="margin:0 0 24px"><span class="overline">Funke's notes for this check-in</span>${esc(c.empComment)}</div>` : ''}
        ${Q.map(([k, q, h]) => `<label class="field"><span>${q}</span><small>${h}</small><textarea name="${k}" required></textarea></label>`).join('')}
        <div class="field"><span>4. What will happen next?</span><small>Each action needs an owner and a due date.</small>
          <div id="new-actions">${actionInputs(0)}</div>
          <div><button type="button" class="btn sm" data-act="moreActions">${ic('plus', 'sm')}Add another action</button></div></div>
        <label class="field"><span>Your comment</span><textarea name="mgrComment"></textarea></label>
        <div class="field-row"><label class="field"><span>Planned date</span><input value="${fmt(c.planned)}" disabled></label><label class="field"><span>Date held</span><input type="date" name="completed" value="${S.today}" required></label></div>
        <div class="sticky-foot"><span class="muted" style="font-size:14px">Once completed, the record is protected. Corrections are added as new dated entries.</span><button class="btn primary">Complete check-in</button></div>
      </form>`;
    } else if (c.status === 'Planned') {
      body = `<form data-form="prepCheckin" data-id="${c.id}" class="section"><div class="head-row"><h2>Your notes.</h2></div>
        ${is('employee') && !locked ? `<label class="field"><span>What would you like to discuss?</span><small>Tari sees these before the meeting.</small><textarea name="empComment">${esc(c.empComment)}</textarea></label><button class="btn primary">Save notes</button>`
          : `<div class="empty">${c.empComment ? esc(c.empComment) : (locked ? 'Monitoring closed before this check-in was held.' : 'Tari runs this check-in on the day. Funke can add notes beforehand.')}</div>`}</form>`;
    } else {
      const ans = Q.map(([k, q]) => `<div class="card"><span class="overline">${q}</span><p style="margin:4px 0 0;font-size:14px;line-height:20px">${esc(c[k]) || '<span class="muted">Nothing recorded</span>'}</p></div>`).join('');
      body = `<section class="section"><div class="head-row"><h2>The conversation.</h2></div>${ans}
        <div class="card"><span class="overline">4. What will happen next?</span>
          <ul class="list" style="margin-top:8px">${acts.length ? acts.map(a => `<li><span class="grow"><span class="t">${esc(a.text)}</span><br><span class="s">${esc(P(a.owner).name)} · due ${fmt(a.due)}${a.reason ? ' · ' + esc(a.reason) : ''}</span></span>
            ${a.owner === me() && openAction(a) && !locked ? `<select class="act-status" data-id="${a.id}" aria-label="Update status">${['Open', 'In progress', 'Completed', 'Closed - no longer required'].map(s => `<option ${s === a.status ? 'selected' : ''}>${s}</option>`).join('')}</select>` : actionBadge(a)}</li>`).join('') : '<li class="s">No actions agreed</li>'}</ul></div>
        <div class="grid-2" style="margin-top:16px">
          <div class="card" style="margin:0"><span class="overline">Tari's comment</span><p style="margin:4px 0 0;font-size:14px">${esc(c.mgrComment) || '<span class="muted">None</span>'}</p></div>
          <div class="card" style="margin:0"><span class="overline">Funke's comment</span><p style="margin:4px 0 0;font-size:14px">${esc(c.empComment) || '<span class="muted">None</span>'}</p></div></div>
        ${(c.corrections || []).map(x => `<div class="quote"><span class="overline">Correction · ${esc(P(x.by).name)} · ${fmt(x.date)}</span>${esc(x.text)}</div>`).join('')}
        ${c.status === 'Awaiting acknowledgement' && is('employee') && !locked ? `<form data-form="ackCheckin" data-id="${c.id}" class="card" style="margin-top:24px;background:var(--surface-subtle)">
            <h3>Acknowledge this record.</h3><p class="muted" style="font-size:14px;margin:4px 0 16px">Acknowledging means "I have seen this", not "I agree with everything". Add your view if it differs.</p>
            <label class="field"><span>Your comment (optional)</span><textarea name="empComment"></textarea></label><button class="btn primary">Acknowledge</button></form>`
          : c.ack ? `<p class="muted" style="font-size:14px;margin-top:16px">${ic('check', 'sm')} Acknowledged by Funke on ${fmt(c.ack)}.</p>` : `<p class="muted" style="font-size:14px;margin-top:16px">Waiting for Funke to acknowledge.</p>`}
        ${!locked ? `<button class="btn ghost" style="margin-top:16px" data-act="correction" data-id="${c.id}">${ic('plus', 'sm')}Add a correction</button>` : ''}
      </section>`;
    }
    return `<div class="head-row"><div>${crumbs([['#/checkins', 'Check-ins'], [null, month + ' check-in']])}<h1>${month} check-in.</h1>
        <p class="lede">Funke Ajayi with Tari Benson · planned ${fmt(c.planned)}${c.completed ? ' · held ' + fmt(c.completed) : ''}</p></div>
        <div>${c.status === 'Completed' ? badge('Completed', 'success', 'check') : c.status === 'Planned' ? badge('Planned', 'info', 'cal') : badge('Awaiting acknowledgement', 'warning', 'clock')}</div></div>
      ${prep}${body}`;
  }
  const actionInputs = n => `<div class="field-row" style="grid-template-columns:2fr 1fr 1fr;margin-bottom:12px">
      <input name="a_text_${n}" placeholder="Action" aria-label="Action ${n + 1}">
      <select name="a_owner_${n}" aria-label="Owner"><option value="m1">Tari Benson</option><option value="e1">Funke Ajayi</option></select>
      <input type="date" name="a_due_${n}" aria-label="Due date"></div>`;

  /* ---------- views: appraisal (Phase 3) ---------- */
  const STAGE = { self: 'Self-rating', lineManager: 'With line manager', pillarLead: 'With Pillar Lead', complete: 'Complete' };
  const ROLES = [['self', 'Employee', 'e1'], ['lineManager', 'Line manager', 'm1'], ['pillarLead', 'Pillar Lead', 'pl1']];
  const LABELS = ['', 'Far Below Expectation', 'Below Expectation', 'Meets Expectation', 'Exceeds Expectation', 'Far Exceeds Expectation'];
  const BANDS = [[4.5, 'Outstanding'], [3.5, 'Exceeds Expectations'], [2.5, 'Meets Expectations'], [0, 'Below Expectations']];
  const band = s => BANDS.find(([m]) => s >= m)[1];
  const stageBadge = s => badge(STAGE[s], s === 'complete' ? 'success' : 'info', s === 'complete' ? 'check' : null);
  function weighted(role) {
    const ap = S.appraisals.e1; let w = 0, t = 0;
    goalsOf('e1').forEach(g => { const r = ap.reviews[g.id]?.[role]?.rating; if (r) { w += g.weight; t += r * g.weight; } });
    return w ? t / w : null;
  }
  function viewAppraisals() {
    if (is('employee')) return viewAppraisal('e1');
    if (!review()) return closedPhase('Appraisals open when People Operations closes monitoring.');
    const ids = is('hr') ? ALL : PILLAR;
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Appraisals']])}<h1>Appraisals.</h1><p class="lede">Self-rating, then line manager, then Pillar Lead. Every KPI carries its monitoring history.</p></div></div>
      <div class="table-wrap"><table><thead><tr><th>Person</th><th>Stage</th><th>Monitoring at close</th><th>Score</th><th></th></tr></thead><tbody>
      ${ids.map(e => { const a = S.appraisals[e], sm = summary(e), live = e === 'e1';
        const sc = live ? (weighted('pillarLead') ?? weighted('lineManager')) : a.score;
        const mine = live && ((is('manager') && a.stage === 'lineManager') || (is('pillarLead') && a.stage === 'pillarLead'));
        return `<tr class="${live ? 'link' : ''}" ${live ? 'data-href="#/appraisal/e1"' : ''}><td><div class="t">${esc(P(e).name)}</div><div class="s">${esc(P(e).grade)}</div></td><td>${stageBadge(a.stage)}</td>
          <td class="num">${sm.on} on track · ${sm.attention + sm.off} needing attention</td><td class="num">${sc ? sc.toFixed(2) : '—'}</td>
          <td>${live ? `<a class="btn sm ${mine ? 'primary' : ''}" href="#/appraisal/e1">${mine ? 'Rate now' : 'Open'}</a>` : ''}</td></tr>`; }).join('')}
      </tbody></table></div><p class="muted" style="font-size:14px">In this prototype, Funke Ajayi's appraisal is the live record. Other rows show status only.</p>`;
  }
  const closedPhase = msg => `<section class="hero" style="margin-top:8px"><div><span class="overline">Not open yet</span><h1>Opens after monitoring.</h1><p>${esc(msg)}</p>
      ${is('hr') ? '<div class="btn-row" style="margin-top:20px"><button class="btn primary" data-act="openReviewModal">Close monitoring and open Review</button></div>' : ''}</div>
      <div class="hero-stats"><div><b>3</b><span>Goals carried in</span></div><div><b>${goalsOf('e1').reduce((n, g) => n + g.evidence.length, 0)}</b><span>Evidence items</span></div><div><b>${S.checkins.filter(c => c.completed).length}</b><span>Check-ins held</span></div></div></section>
      <div style="margin-top:32px">${phases()}</div>`;

  /* Other key achievements: sections and columns taken from the firm's appraisal form. */
  const ACH = {
    delivery: { name: 'Delivery', fields: ['project', 'duration', 'role', 'contribution', 'objectives'] },
    people: { name: 'Business & People Management', fields: ['area', 'contribution'] },
    knowledge: { name: 'Knowledge Development and Innovation', fields: ['contribution'] },
    client: { name: 'Client Development (revenue generation on/off project)', fields: ['project', 'duration', 'role', 'contribution', 'sales', 'sellon'] },
  };
  const ACH_FIELDS = { project: 'Client / project', duration: 'Duration', role: 'Role', area: 'Role', contribution: 'Contribution / key achievements', objectives: 'Achievement of objectives', sales: 'Sales (direct / indirect)', sellon: 'Extend / sell-on' };
  const ACH_AREAS = ['Self Development', 'Colleagues Development', 'Talent Recruitment', 'Business Management'];
  function achCard(ap, canAdd) {
    const list = ap.other || [];
    const item = a => `<div class="need"><div class="need-top"><div><div class="badge-row">${badge(ACH[a.cat].name, 'dark')}</div>
        <div class="t" style="margin-top:8px">${esc(a.project || a.area || 'Contribution')}</div></div>
        ${canAdd ? `<button class="btn sm ghost" data-act="removeAch" data-id="${a.id}" aria-label="Remove">${ic('x', 'sm')}</button>` : ''}</div>
      <dl class="specs" style="margin-top:16px">${ACH[a.cat].fields.filter(f => !['project', 'area'].includes(f)).map(f => `<div><dt>${ACH_FIELDS[f]}</dt><dd style="white-space:pre-line">${esc(a[f]) || '—'}</dd></div>`).join('')}</dl>
      <p style="margin:12px 0 0;font-size:14px">${a.evidence ? `${ic('file', 'sm')} ${esc(a.evidence)}` : '<span class="muted">No evidence attached</span>'}</p></div>`;
    const fld = (f, inner) => `<div class="ach-f" data-f="${f}">${inner}</div>`;
    const form = `<form class="card" data-form="addAch" style="background:var(--surface-subtle)"><h3>Add an achievement.</h3>
        <label class="field" style="margin-top:16px"><span>Section</span><small>Choose the area of the appraisal form this speaks to.</small>
          <select name="cat" id="ach-cat"><option value="" selected disabled>Select a section</option>${Object.entries(ACH).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('')}</select></label>
        <div id="ach-fields" hidden>
          <div class="field-row">${fld('project', `<label class="field"><span>Client / project</span><input name="project"></label>`)}${fld('duration', `<label class="field"><span>Duration</span><input name="duration" placeholder="e.g. 2 months"></label>`)}</div>
          ${fld('role', `<label class="field"><span>Role</span><input name="role" placeholder="e.g. Project Director, Proposal Lead"></label>`)}
          ${fld('area', `<label class="field"><span>Role</span><select name="area">${ACH_AREAS.map(a => `<option>${a}</option>`).join('')}</select></label>`)}
          ${fld('contribution', `<label class="field"><span>Contribution / key achievements</span><textarea name="contribution" style="min-height:120px" placeholder="One achievement per line"></textarea></label>`)}
          ${fld('objectives', `<label class="field"><span>Achievement of objectives</span><input name="objectives" placeholder="e.g. Met objectives successfully"></label>`)}
          <div class="field-row">${fld('sales', `<label class="field"><span>Sales (direct / indirect)</span><input name="sales" placeholder="e.g. ₦38m direct"></label>`)}${fld('sellon', `<label class="field"><span>Extend / sell-on</span><input name="sellon"></label>`)}</div>
          <div class="field"><span>Evidence</span><div class="btn-row" style="align-items:center"><label class="btn">${ic('file', 'sm')}Attach evidence<input type="file" name="evidence" id="ach-file" hidden></label><span id="ach-file-name" class="muted" style="font-size:14px">No file chosen</span></div></div>
          <p id="ach-err" role="alert" style="color:var(--danger);font-size:14px;margin:0 0 12px"></p>
          <button class="btn primary">Add achievement</button></div></form>`;
    return `<section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Other key achievements.</h2><p class="lede">Other major contributions or work done within the firm, outside the KPIs above.</p></div>${list.length ? `<span class="muted" style="font-size:14px">${list.length} added</span>` : ''}</div>
      ${list.length ? list.map(item).join('') : `<div class="empty" style="margin-bottom:16px">${canAdd ? 'Nothing added yet. Choose a section below to add one.' : 'No other achievements added.'}</div>`}
      ${canAdd ? form : ''}</section>`;
  }
  function viewAppraisal(emp) {
    if (emp !== 'e1') return denied('Only Funke Ajayi\'s appraisal is live in this prototype.');
    if (!review()) return `${crumbs([['#/home', 'Home'], [null, 'Appraisal']])}<h1 style="margin-bottom:24px">Appraisal.</h1>` + closedPhase('Your appraisal opens when People Operations closes monitoring. Your goals, evidence and check-ins go with it.');
    if (is('hr')) return denied('People Operations sees appraisal progress, not individual ratings, in this prototype.');
    const ap = S.appraisals.e1, p = P('e1');
    const myRole = { employee: 'self', manager: 'lineManager', pillarLead: 'pillarLead' }[S.persona];
    const order = ['self', 'lineManager', 'pillarLead', 'complete'];
    const stageIdx = order.indexOf(ap.stage);
    const editing = ap.stage === myRole;
    const snap = S.snapshots.find(s => s.emp === 'e1' && s.final);
        const kpis = goalsOf('e1').map(g => {
      const ms = snap.goals.find(x => x.id === g.id);
      const rv = ap.reviews[g.id] || {};
      const cols = ROLES.map(([k, who, pid]) => {
        const r = rv[k] || {};
        const idx = order.indexOf(k);
        if (k === ap.stage && editing) {
          return `<div class="review current"><div class="who"><span class="avatar sm">${initials(P(pid).name)}</span>${who} · you</div>
            <div class="rate" role="radiogroup" aria-label="${who} rating for ${esc(g.description)}">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="r_${g.id}" value="${n}" data-kpi="${g.id}" ${r.rating === n ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
            <div class="rate-label">${r.rating ? LABELS[r.rating] : 'Choose 1 to 5'}</div>
            <textarea data-kpi-comment="${g.id}" placeholder="${k === 'self' ? 'What did you achieve?' : 'Your comment'}" aria-label="${who} comment">${esc(r.comment)}</textarea></div>`;
        }
        if (idx < stageIdx || (ap.stage === 'complete')) {
          return `<div class="review"><div class="who"><span class="avatar sm light">${initials(P(pid).name)}</span>${who}</div>
            <div class="score num">${r.rating || '—'}<small>${r.rating ? LABELS[r.rating] : ''}</small></div><div class="cmt">${esc(r.comment) || 'No comment'}</div></div>`;
        }
        return `<div class="review"><div class="who"><span class="avatar sm light">${initials(P(pid).name)}</span>${who}</div><div class="pending">${k === ap.stage ? 'Rating now' : 'Not yet'}</div></div>`;
      }).join('');
      return `<article class="kpi">
        <div class="kpi-head"><div><span class="overline">${esc(g.timeline)} · ${esc(g.measurement)}</span><div class="t" style="margin-top:4px">${esc(g.target)}</div>
          <div class="desc"><span class="badge">Description</span><span>${esc(g.description)}</span></div></div>
          <div class="weight"><span class="overline">Weight</span><b class="num">${g.weight}%</b></div></div>
        <div class="monitor-strip">
          <div><span class="overline">From monitoring</span>${statusBadge(ms.status)}</div>
          <div><span class="overline">Result at close</span><b class="num">${esc(ms.latest)}</b> · ${ms.pct != null ? ms.pct + '%' : '—'}</div>
          <div><span class="overline">Evidence</span>${ms.accepted} accepted of ${ms.evidence}</div>
          <div><span class="overline">Q3 snapshot</span>${statusBadge(S.snapshots[0].goals.find(x => x.id === g.id).status)}</div>
          <div><a class="btn sm ghost" href="#/goal/${g.id}">History ${ic('arrow', 'sm')}</a></div>
        </div>
        <div class="reviews">${cols}</div></article>`;
    }).join('');
    const mine = weighted(myRole);
    const allRated = goalsOf('e1').every(g => ap.reviews[g.id]?.[myRole]?.rating);
    const finalScore = weighted('pillarLead');
    const stepper = `<div class="phases">${order.map((k, i) => `<div class="${i < stageIdx ? 'done' : i === stageIdx ? 'now' : ''}"><span class="overline">Step ${i + 1}</span><b>${k === 'complete' ? 'Complete' : ROLES[i][1]}</b><span>${i < stageIdx ? 'Done' : i === stageIdx ? (k === 'complete' ? 'Signed off' : 'In progress') : 'Waiting'}</span></div>`).join('')}</div>`;
    return `<div class="head-row"><div>${crumbs([[is('employee') ? '#/home' : '#/appraisal', is('employee') ? 'Home' : 'Appraisals'], [null, p.name]])}<h1>${is('employee') ? 'Your appraisal.' : 'Funke Ajayi\'s appraisal.'}</h1></div>${stageBadge(ap.stage)}</div>
      <section class="hero"><div><span class="overline">Section I · Background</span><h1 style="font-size:22px;line-height:30px">${esc(p.name)}.</h1>
          <p>${esc(p.grade)} · ${esc(p.pillar)} · ${esc(p.practiceArea)}<br>Review period ${esc(S.cycle.name)} · 1 Jul to 31 Dec 2026</p></div>
        <div class="hero-stats">${ROLES.map(([k, who]) => { const s = weighted(k); const shown = order.indexOf(k) < stageIdx || k === myRole || ap.stage === 'complete';
          return `<div><b>${s && shown ? s.toFixed(2) : '—'}</b><span>${who}${s && shown ? ' · ' + band(s) : ''}</span></div>`; }).join('')}</div></section>
      <div style="margin-top:32px">${stepper}</div>
      <div class="alert">${ic('lock')}<div><b>Monitoring record attached.</b> Each KPI shows its status and evidence when monitoring closed on ${fmt(snap.date)}, plus the Q3 snapshot. Use it as evidence; it does not set the rating.</div><button class="btn sm" data-act="viewSnapshot" data-id="${snap.id}">Final record</button></div>
      <section style="margin-top:8px"><div class="head-row" style="margin-bottom:20px"><h2>Section II · Performance targets.</h2><span class="muted" style="font-size:14px">1 ${LABELS[1]} · 3 ${LABELS[3]} · 5 ${LABELS[5]}</span></div>${kpis}</section>
      ${achCard(ap, is('employee') && ap.stage === 'self')}
      ${editing ? `<div class="sticky-foot"><div><span class="overline">Your weighted score</span><div style="font:600 22px/30px var(--display)" class="num">${mine ? mine.toFixed(2) + ' · ' + band(mine) : 'Rate each KPI'}</div></div>
          <button class="btn primary" data-act="submitAppraisal" ${allRated ? '' : 'disabled'}>${myRole === 'self' ? 'Submit self-rating' : myRole === 'lineManager' ? 'Submit to Pillar Lead' : 'Finalise appraisal'}</button></div>`
        : ap.stage === 'complete' ? `<div class="alert success">${ic('check')}<div><b>Appraisal complete. Final score ${finalScore.toFixed(2)}, ${band(finalScore)}.</b> The rating was set by reviewers; monitoring only informed it.</div></div>`
        : `<div class="alert">${ic('clock')}<div><b>${STAGE[ap.stage]}.</b> ${is('employee') ? 'You will be notified when your reviewers have rated.' : 'Waiting for ' + ROLES.find(r => r[0] === ap.stage)[1] + '.'}</div></div>`}`;
  }

  /* ---------- views: development plan (Phase 4) ---------- */
  const IDP_STATUSES = ['Draft', 'With Pillar Lead', 'Needs Changes', 'With HR', 'Documented'];
  const IDP_TONE = { 'Draft': '', 'With Pillar Lead': 'info', 'Needs Changes': 'warning', 'With HR': 'info', 'Documented': 'success', 'Tentative': 'warning', 'Rejected': 'danger' };
  const idpBadge = s => badge(s, IDP_TONE[s], s === 'Documented' ? 'check' : s === 'Needs Changes' ? 'alert' : null);
  const INTERVENTIONS = ['Training', 'Coaching', 'Certification', 'Mentoring', 'Project stretch', 'Job shadowing', 'Other'];
  function idpScope() {
    if (is('manager')) return TEAM;
    if (is('pillarLead')) return Object.keys(S.idp).filter(e => S.idp[e].status !== 'Draft' && P(e).pillar === P('pl1').pillar);
    if (is('hr')) return Object.keys(S.idp).filter(e => ['With HR', 'Documented', 'Tentative', 'Rejected'].includes(S.idp[e].status));
    return ['e1'];
  }
  function viewIdps() {
    if (is('employee')) return viewIdp('e1');
    let ids = idpScope();
    const f = ui.idpFilter;
    if (is('hr')) ids = ids.filter(e => (!f.pillar || P(e).pillar === f.pillar) && (!f.status || S.idp[e].status === f.status));
    const pillars = [...new Set(ids.map(e => P(e).pillar))];
    const row = e => { const x = S.idp[e]; const dev = x.needs.filter(n => n.type === 'Developmental').length, sup = x.needs.filter(n => n.type === 'Support').length;
      return `<tr class="link" data-href="#/idp/${e}"><td><div class="t">${esc(P(e).name)}</div><div class="s">${esc(P(e).grade)} · ${esc(P(P(e).manager).name)}</div></td><td>${idpBadge(x.status)}</td>
        <td class="num">${x.needs.length ? `${dev} developmental · ${sup} support` : x.needs.some(n => n.type === 'Not applicable') ? 'Not applicable' : '—'}</td><td class="num">${fmt((x.history.slice(-1)[0] || {}).at) || '—'}</td></tr>`; };
    const allPillars = [...new Set(Object.keys(S.idp).map(e => P(e).pillar))];
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Development plans']])}<h1>Development plans.</h1>
        <p class="lede">${is('hr') ? 'Every plan the Pillar Leads have approved, by pillar and firmwide.' : is('pillarLead') ? 'Approve each plan or send it back with a note. Approved plans go straight to HR; there is no COO step.' : 'Support and developmental needs for each person on your team. Submit them to your Pillar Lead.'}</p></div>
        ${is('hr') ? `<div class="btn-row"><button class="btn" data-act="exportIdp" data-fmt="csv">${ic('down', 'sm')}Download CSV</button><button class="btn" data-act="exportIdp" data-fmt="xls">${ic('down', 'sm')}Download XLS</button></div>` : ''}</div>
      <section class="hero" style="margin-bottom:32px"><div><span class="overline">Phase 4 · separate from ratings</span><h1 style="font-size:22px;line-height:30px">${ids.length} plan${ids.length === 1 ? '' : 's'} in view.</h1></div>
        <div class="hero-stats">${IDP_STATUSES.map(s => `<div><b>${ids.filter(e => S.idp[e].status === s).length}</b><span>${s}</span></div>`).join('')}</div></section>
      ${is('hr') ? `<div class="btn-row" style="margin-bottom:20px">
          <label class="field" style="margin:0;min-width:240px"><span class="sr">Pillar</span><select id="f-pillar"><option value="">All pillars (firmwide)</option>${allPillars.map(p => `<option ${f.pillar === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label>
          <label class="field" style="margin:0;min-width:200px"><span class="sr">Status</span><select id="f-status"><option value="">All statuses</option>${['With HR', 'Documented', 'Tentative', 'Rejected'].map(s => `<option ${f.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>` : ''}
      <div class="table-wrap"><table><thead><tr><th>Person</th><th>Status</th><th>Needs</th><th>Last change</th></tr></thead><tbody>
        ${is('manager') ? ids.map(row).join('') : pillars.map(p => `<tr class="group"><td colspan="4">${esc(p)}</td></tr>` + ids.filter(e => P(e).pillar === p).map(row).join('')).join('') || '<tr><td colspan="4" class="muted">No plans match.</td></tr>'}
      </tbody></table></div>`;
  }
  function needCard(n, x, canEdit, emp) {
    const specs = n.type === 'Developmental' ? `<dl class="specs"><div><dt>Business or role function</dt><dd>${esc(n.function)}</dd></div><div><dt>Expected result</dt><dd>${esc(n.expected)}</dd></div>
        <div><dt>Type of intervention</dt><dd>${esc(n.intervention)}</dd></div><div><dt>How it will be measured</dt><dd>${esc(n.measure)}</dd></div></dl>` : '';
    return `<div class="need"><div class="need-top"><div><div class="badge-row">${badge(n.type + (n.type === 'Not applicable' ? '' : ' need'), n.type === 'Developmental' ? 'dark' : n.type === 'Support' ? 'info' : '')}</div>
        <div class="t" style="margin-top:8px">${esc(n.title || 'No development need this cycle')}</div><p class="muted">${esc(n.description)}</p>
        ${n.cadence ? `<p style="font:500 14px/20px var(--display);margin-top:8px">${ic('cal', 'sm')} Reviewed ${String(n.cadence).toLowerCase()} · HR sets the duration</p>` : ''}</div>
        ${canEdit ? `<div class="btn-row"><button class="btn sm" data-act="editNeed" data-emp="${emp}" data-id="${n.id}">Edit</button><button class="btn sm ghost" data-act="removeNeed" data-emp="${emp}" data-id="${n.id}" aria-label="Remove">${ic('x', 'sm')}</button></div>` : ''}</div>${specs}</div>`;
  }
  function viewIdp(emp) {
    const x = S.idp[emp], p = P(emp);
    if (!x) return denied('Plan not found.');
    if (is('employee') && emp !== 'e1') return denied('You can only see your own development plan.');
    if (is('employee') && x.status === 'Draft') {
      return `${crumbs([['#/home', 'Home'], [null, 'Development plan']])}<h1>Your development plan.</h1>
        <div class="alert" style="margin-top:24px">${ic('info')}<div><b>${esc(S.cycle.name)} plan in draft.</b> Tari Benson is identifying your support and development needs. You will see them once they go to the Pillar Lead.</div></div>${trackedSection(emp)}`;
    }
    const canEdit = is('manager') && ['Draft', 'Needs Changes', 'With HR', 'Documented', 'Tentative'].includes(x.status) && x.status !== 'With Pillar Lead';
    const note = x.status === 'Needs Changes' ? (x.hrNote ? ['HR recommends', x.hrNote] : ['Adaeze sent this back', x.plNote]) : x.hrReturnNote && x.status === 'With Pillar Lead' ? ['HR sent this back', x.hrReturnNote] : null;
    const actions = is('manager') && ['Draft', 'Needs Changes'].includes(x.status)
      ? `<button class="btn" data-act="addNeed" data-emp="${emp}">${ic('plus', 'sm')}Add a need</button><button class="btn primary" data-act="submitIdp" data-emp="${emp}" ${x.needs.length ? '' : 'disabled'}>Submit to Pillar Lead</button>`
      : is('manager') && canEdit ? `<button class="btn" data-act="addNeed" data-emp="${emp}">${ic('plus', 'sm')}Add a need</button>`
      : is('pillarLead') && x.status === 'With Pillar Lead' ? `<button class="btn" data-act="plSendBack" data-emp="${emp}">Send back</button><button class="btn primary" data-act="plApprove" data-emp="${emp}">Approve and send to HR</button>`
      : is('hr') && x.status === 'With HR' ? `<button class="btn primary" data-act="hrDecide" data-emp="${emp}">Record HR decision</button>` : '';
    return `<div class="head-row"><div>${crumbs(is('employee') ? [['#/home', 'Home'], [null, 'Development plan']] : [['#/idp', 'Development plans'], [null, p.name]])}
        <h1>${is('employee') ? 'Your development plan.' : esc(p.name) + '.'}</h1><p class="lede">${esc(p.grade)} · ${esc(p.pillar)} · identified by ${esc(P(p.manager).name)}</p></div>${idpBadge(x.status)}</div>
      ${note ? `<div class="alert warning">${ic('chat')}<div><b>${note[0]}:</b> ${esc(note[1])}</div></div>` : ''}
      ${x.editedAfter ? `<div class="alert">${ic('info')}<div><b>Edited after HR ${x.status === 'Documented' ? 'documented it' : 'received it'}.</b> Every change is in the history below.</div></div>` : ''}
      ${is('employee') ? `<div class="alert">${ic('info')}<div>Your line manager records these needs. You can see them but not change them; talk to Tari if something is missing.</div></div>` : ''}
      <section class="hero"><div><span class="overline">Phase 4 · ${esc(S.cycle.name)}</span><h1 style="font-size:22px;line-height:30px">${x.needs.filter(n => n.type !== 'Not applicable').length} need${x.needs.length === 1 ? '' : 's'} identified.</h1>
          <p>Manager identifies, Pillar Lead approves, HR documents. ${x.hrReturns ? `HR has returned it ${x.hrReturns} of ${S.settings.hrReturnLimit} times.` : ''}</p></div>
        <div class="hero-stats"><div><b>${x.needs.filter(n => n.type === 'Developmental').length}</b><span>Developmental</span></div><div><b>${x.needs.filter(n => n.type === 'Support').length}</b><span>Support</span></div><div><b>${x.history.length}</b><span>History entries</span></div></div></section>
      ${!is('employee') ? `<div class="alert" style="margin-top:24px">${ic('info')}<div><b>Separate from the appraisal.</b> Needs come out of the appraisal conversation, but no rating or score feeds this plan.</div></div>` : ''}
      <div class="split section">
        <section><div class="head-row" style="margin-bottom:20px"><h2>Needs.</h2><div class="btn-row">${actions}</div></div>
          ${x.needs.length ? x.needs.map(n => needCard(n, x, canEdit, emp)).join('') : `<div class="empty">No needs recorded yet. Add a support or developmental need, or mark it not applicable.</div>`}</section>
        <section><div class="head-row" style="margin-bottom:20px"><h2>History.</h2></div>
          ${x.history.length ? `<ol class="tl">${x.history.slice().reverse().map((h, i) => `<li class="${i === 0 ? 'key' : ''}"><div class="when">${fmt(h.at)}</div><div class="t">${esc(P(h.by).name)}</div><p>${esc(h.what)}</p></li>`).join('')}</ol>` : '<div class="empty">Nothing yet.</div>'}</section>
      </div>${trackedSection(emp)}`;
  }

  /* ---------- Phase 4 tracking: duration, review cadence and close-out ---------- */
  const CADENCE = { Weekly: { days: 7, word: 'week' }, Fortnightly: { days: 14, word: 'fortnight' }, Monthly: { months: 1, word: 'month' }, Quarterly: { months: 3, word: 'quarter' } };
  const DURATIONS = [1, 2, 3, 6, 9, 12, 18, 24];
  const isoOf = d => d.toISOString().slice(0, 10);
  const addM = (s, n) => { const d = d8(s), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n); const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(day, last)); return isoOf(d); };
  const addD = (s, n) => { const d = d8(s); d.setUTCDate(d.getUTCDate() + n); return isoOf(d); };
  const monthsTxt = n => n + (Number(n) === 1 ? ' month' : ' months');
  const needEnd = t => t.start ? addD(addM(t.start, t.duration), -1) : '';
  const SETUP = ['Duration to set', 'Duration with line manager', 'Duration with Pillar Lead'];
  const inSetup = t => SETUP.includes(t.stage);
  const extMonths = t => (t.extensions || []).filter(x => x.hr).reduce((n, x) => n + x.hr.months, 0);
  const durTxt = t => t.duration ? monthsTxt(t.duration) + (extMonths(t) ? ` (incl. ${monthsTxt(extMonths(t))} extension)` : '') : 'Not set';
  function periods(t) {
    const c = CADENCE[t.cadence], end = needEnd(t), out = [];
    for (let i = 0; i < 200; i++) {
      const s = c.months ? addM(t.start, i * c.months) : addD(t.start, i * c.days);
      if (s > end) break;
      const e = c.months ? addD(addM(t.start, (i + 1) * c.months), -1) : addD(t.start, (i + 1) * c.days - 1);
      out.push({ i, start: s, end: e < end ? e : end });
    }
    return out;
  }
  const reviewsNeeded = (duration, cadence) => duration && cadence ? periods({ start: S.today, duration: Number(duration), cadence }).length : 0;
  function periodLabel(t, p) {
    const a = d8(p.start), b = d8(p.end);
    if (t.cadence === 'Monthly') return `${MON[a.getUTCMonth()]} ${a.getUTCFullYear()}`;
    if (t.cadence === 'Quarterly') return `${MON[a.getUTCMonth()]}–${MON[b.getUTCMonth()]} ${b.getUTCFullYear()}`;
    return `${short(p.start)}–${short(p.end)}`;
  }
  function trackState(t) {
    if (!t.start) return { ps: [], logged: new Set(), count: 0, total: t.duration ? reviewsNeeded(t.duration, t.cadence) : 0, end: '', current: null, missed: [], open: [], ended: false, daysLeft: 0, canClose: false };
    const ps = periods(t), logged = new Set(t.reviews.map(r => r.p)), end = needEnd(t);
    const current = ps.find(p => p.start <= S.today && S.today <= p.end);
    const missed = ps.filter(p => p.end < S.today && !logged.has(p.i));
    const open = ps.filter(p => p.start <= S.today && !logged.has(p.i));
    const ended = S.today > end;
    return { ps, logged, count: logged.size, total: ps.length, end, current, missed, open, ended,
      daysLeft: Math.max(0, days(S.today, end)), canClose: t.stage === 'In progress' && (logged.size >= ps.length || ended) };
  }
  const obsEnd = t => addM(t.closeout.submitted, 1);
  const obsOver = t => !!t.closeout.obsSkipped || S.today >= obsEnd(t);
  const STAGE_TONE = { 'Duration to set': 'warning', 'Duration with line manager': 'warning', 'Duration with Pillar Lead': 'warning', 'Being set up': '', 'In progress': 'info', 'With line manager': 'info', 'With Pillar Lead': 'info', 'With HR': 'info', 'Closed out': 'success', 'HR follow-up': 'warning',
    'Close-out submitted': 'info', 'Submitted to HR': 'info' };
  // What the employee sees. Line manager, Pillar Lead and HR comments never reach them.
  const empStage = t => inSetup(t) ? 'Being set up' : ({ 'In progress': 'In progress', 'With line manager': 'Close-out submitted', 'With Pillar Lead': 'Close-out submitted', 'With HR': 'Submitted to HR', 'HR follow-up': 'Submitted to HR', 'Closed out': 'Closed out' }[t.stage]);
  function stageBadgeT(t) {
    if (is('employee')) { const s = empStage(t); return badge(s, STAGE_TONE[s], s === 'Closed out' ? 'check' : null); }
    if (t.stage === 'With line manager' && !obsOver(t)) return badge('Observation until ' + short(obsEnd(t)), '', 'clock');
    return badge(t.stage, STAGE_TONE[t.stage], t.stage === 'Closed out' ? 'check' : t.stage === 'HR follow-up' ? 'alert' : null);
  }
  function canSeeNeed(t) {
    if (is('employee')) return t.emp === 'e1';
    if (is('manager')) return TEAM.includes(t.emp);
    if (is('pillarLead')) return P(t.emp).pillar === P('pl1').pillar;
    return true;
  }
  function needAction(t) {
    if (is('hr') && t.stage === 'Duration to set') return 'Set duration';
    if (is('manager') && t.stage === 'Duration with line manager') return 'Approve duration';
    if (is('pillarLead') && t.stage === 'Duration with Pillar Lead') return 'Approve duration';
    if (is('pillarLead') && t.ext && t.ext.stage === 'With Pillar Lead') return 'Review extension';
    if (is('hr') && t.ext && t.ext.stage === 'With HR') return 'Extend';
    if (is('manager') && t.stage === 'In progress' && !t.ext && trackState(t).ended) return 'Ended: extend?';
    if (is('manager') && t.stage === 'With line manager' && obsOver(t)) return 'Assess close-out';
    if (is('pillarLead') && t.stage === 'With Pillar Lead') return 'Add your comment';
    if (is('hr') && t.stage === 'With HR') return 'Record decision';
    if (is('employee') && t.emp === 'e1') { const st = trackState(t); if (st.canClose) return 'Close out'; if (t.stage === 'In progress' && st.open.length) return 'Tick review'; }
    return '';
  }
  // Every tick (and any untick) is logged with who did it and when. No comments.
  const reviewLog = t => t.reviewLog || t.reviews.map(r => ({ p: r.p, at: r.date, by: t.emp, action: 'Ticked', late: r.late }));
  function logView(t, st) {
    const L = reviewLog(t).slice().sort((a, b) => b.at.localeCompare(a.at) || b.p - a.p);
    if (!L.length) return `<div class="empty" style="margin-top:16px">No reviews logged yet.</div>`;
    return `<div class="table-wrap" style="margin-top:24px"><table><thead><tr><th>Review</th><th>Logged</th><th>By</th><th>Status</th></tr></thead><tbody>
      ${L.map(x => `<tr><td class="t">${esc(periodLabel(t, st.ps[x.p] || periods(t)[x.p]))}</td><td class="num">${fmt(x.at)}</td><td>${esc(P(x.by).name)}</td>
        <td>${x.action === 'Ticked' ? badge(x.late ? 'Held · logged late' : 'Held', x.late ? 'warning' : 'success', 'check') : badge('Unticked', '', 'x')}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function ticks(t, st, live) {
    // On the need page the employee ticks a review off directly. Ticking is all that is needed: no notes.
    const can = live && is('employee') && t.emp === 'e1' && t.stage === 'In progress';
    return `<div class="ticks" aria-label="${st.count} of ${st.total} reviews ticked">${st.ps.map(p => {
      const done = st.logged.has(p.i), cls = done ? 'done' : p.end < S.today ? 'missed' : p.start <= S.today ? 'now' : '';
      const r = done && t.reviews.find(x => x.p === p.i);
      const label = `${esc(periodLabel(t, p))}: ${done ? 'review held, ticked ' + fmt(r.date) : cls === 'missed' ? 'not ticked' : cls === 'now' ? 'due now' : 'upcoming'}`;
      const inner = `<span>${esc(periodLabel(t, p))}</span>${done ? ic('check', 'sm') : cls === 'missed' ? ic('x', 'sm') : cls === 'now' ? ic('clock', 'sm') : ''}`;
      return can && p.start <= S.today
        ? `<button type="button" class="tick ${cls} can" data-act="tickReview" data-id="${t.id}" data-p="${p.i}" aria-pressed="${done}" title="${label}. ${done ? 'Click to untick' : 'Click to tick'}">${inner}</button>`
        : `<div class="tick ${cls}" title="${label}">${inner}</div>`; }).join('')}</div>`;
  }
  function trackedCard(t) {
    const st = trackState(t), act = needAction(t);
    return `<a class="need need-link" href="#/need/${t.id}"><div class="need-top"><div><div class="badge-row">${badge(t.type + ' need', t.type === 'Developmental' ? 'dark' : 'info')}${stageBadgeT(t)}</div>
        <div class="t" style="margin-top:8px">${esc(t.title)}</div><p class="muted">${inSetup(t) ? (is('employee') ? `Reviewed ${t.cadence.toLowerCase()}. HR is setting the duration; your review ticks appear once it is approved.` : `Reviewed ${t.cadence.toLowerCase()} · duration ${t.duration ? monthsTxt(t.duration) + ', awaiting approval' : 'not set yet'}`)
          : `${durTxt(t)}, reviewed ${t.cadence.toLowerCase()} · ${fmt(t.start)} to ${fmt(st.end)} · ${st.count} of ${st.total} reviews ticked`}</p></div>
        ${act ? `<span class="btn sm primary">${act}</span>` : ic('arrow')}</div>${t.stage === 'In progress' ? `<div style="margin-top:16px">${ticks(t, st)}</div>` : ''}</a>`;
  }
  function trackedSection(emp) {
    const list = S.tracked.filter(t => t.emp === emp);
    const live = list.filter(t => t.stage !== 'Closed out'), done = list.filter(t => t.stage === 'Closed out');
    return `<section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Needs in progress.</h2><p class="lede">From documented plans. ${is('employee') ? 'Tick each review once it has happened, even if you met offline, then close the need out.' : 'HR sets each duration, the line manager and Pillar Lead approve it, then the employee ticks off reviews.'}</p></div></div>
      ${live.length ? live.map(trackedCard).join('') : '<div class="empty">No needs in progress.</div>'}
      ${done.length ? `<details style="margin-top:16px"><summary class="overline" style="cursor:pointer">Closed out (${done.length})</summary><div style="margin-top:12px">${done.map(trackedCard).join('')}</div></details>` : ''}</section>`;
  }

  function viewNeed(id) {
    const t = S.tracked.find(x => x.id === id);
    if (!t || !canSeeNeed(t)) return denied(is('employee') ? 'You can only see your own development needs.' : 'This need is outside your team or pillar.');
    const st = trackState(t), own = is('employee'), co = t.closeout, p = P(t.emp), word = CADENCE[t.cadence].word;
    const head = `<div class="head-row"><div>${crumbs(own ? [['#/idp/e1', 'Development plan'], [null, t.title]] : [['#/needs', 'Needs tracker'], [null, p.name + ': ' + t.title]])}
        <span class="overline">${esc(t.type)} need · ${esc(t.plan)} plan${own ? '' : ' · ' + esc(p.name)}</span><h1>${esc(t.title)}.</h1></div>${stageBadgeT(t)}</div>`;
    const specs = `<dl class="specs" style="margin-top:32px"><div><dt>Why it is needed</dt><dd>${esc(t.description)}</dd></div>
      ${t.type === 'Developmental' ? `<div><dt>Business or role function</dt><dd>${esc(t.function)}</dd></div><div><dt>Expected result</dt><dd>${esc(t.expected)}</dd></div><div><dt>Intervention and measure</dt><dd>${esc(t.intervention)}. ${esc(t.measure)}</dd></div>`
        : `<div><dt>Review cadence</dt><dd>${esc(t.cadence)}</dd></div><div><dt>Plan</dt><dd>${esc(t.plan)}</dd></div>`}</dl>`;
    if (inSetup(t)) return head + `<section class="hero"><div><span class="overline">Duration</span><h1 style="font-size:22px;line-height:30px">${t.duration ? monthsTxt(t.duration) + ', awaiting approval.' : 'Not set yet.'}</h1>
          <p>Reviewed ${t.cadence.toLowerCase()}. ${own ? 'HR sets the duration and your line manager and Pillar Lead approve it. Your review ticks appear here once it is approved.' : 'HR sets the duration, the line manager approves it, then the Pillar Lead. The clock and the review ticks start on the Pillar Lead\'s approval.'}</p></div>
        <div class="hero-stats"><div><b>${t.duration ? st.total : '—'}</b><span>Reviews to tick</span></div></div></section>${specs}
      ${own ? '' : `<section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Duration.</h2><p class="lede">Set by HR, approved by the line manager and the Pillar Lead.</p></div></div>${setupView(t, st)}</section>`}`;
    const pendingTick = own && t.stage === 'In progress' && st.open.length;
    const reviews = `<section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Reviews.</h2><p class="lede">${st.total} ${t.cadence.toLowerCase()} reviews over ${durTxt(t)}. Conversations can happen offline; ${own ? 'you tick' : first(t.emp) + ' ticks'} each one off once it has happened, and every tick is logged.${pendingTick ? ' Click a review to tick and log it.' : ''}</p></div></div>
      ${ticks(t, st, true)}
      <h3 style="margin-top:32px">Review log.</h3>${logView(t, st)}
      ${st.missed.length && t.stage === 'In progress' ? `<div class="alert warning" style="margin-top:16px">${ic('alert')}<div><b>${st.missed.length} review${st.missed.length > 1 ? 's' : ''} not ticked:</b> ${st.missed.map(x => periodLabel(t, x)).join(', ')}.${own ? ' You can still tick them if they were held.' : ''}</div></div>` : ''}</section>`;
    const ext = !own && (t.stage === 'In progress' || t.ext || (t.extensions || []).length) ? `<section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Extension.</h2><p class="lede">The line manager requests it, the Pillar Lead approves it, then HR extends the duration.</p></div></div>${extView(t, st)}</section>` : '';
    return head + `
      <section class="hero"><div><span class="overline">Duration and review cadence</span><h1 style="font-size:22px;line-height:30px">${durTxt(t)}, reviewed ${t.cadence.toLowerCase()}.</h1>
          <p>${fmt(t.start)} to ${fmt(st.end)}. ${t.setup && t.setup.pl ? `The clock started when the Pillar Lead approved the duration.` : 'The clock started when the duration was approved.'}${own && extMonths(t) ? ` HR extended it by ${monthsTxt(extMonths(t))}.` : ''}</p></div>
        <div class="hero-stats"><div><b>${st.count} of ${st.total}</b><span>Reviews ticked</span></div><div><b>${st.ended ? 'Ended' : st.daysLeft}</b><span>${st.ended ? fmt(st.end) : 'Days left'}</span></div><div><b>${st.missed.length}</b><span>Not ticked</span></div></div></section>
      ${specs}${reviews}${ext}
      <section class="section"><div class="head-row" style="margin-bottom:20px"><div><h2>Close-out.</h2><p class="lede">${own ? (t.closeout ? 'Where your close-out is.' : 'When you have finished, attach the evidence, confirm your reviews and say how you will use it.') : 'Employee, then line manager after a one-month observation, then Pillar Lead, then HR.'}</p></div></div>${closeoutView(t, st)}</section>`;
  }
  function setupView(t) {
    const s = t.setup || {}, lmName = P(P(t.emp).manager).name, plName = P('pl1').pillar === P(t.emp).pillar ? P('pl1').name : 'Pillar Lead';
    let html = '';
    if (s.returned && t.stage === 'Duration to set') html += `<div class="alert warning">${ic('chat')}<div><b>${esc(P(s.returned.by).name)} asked HR to change the duration (${fmt(s.returned.date)}):</b> ${esc(s.returned.note)}</div></div>`;
    // Step 1: HR sets it.
    if (s.hr && t.stage !== 'Duration to set') html += `<div class="card"><span class="overline">Step 1 · HR · ${fmt(s.hr.date)}</span><h3 style="margin-top:4px">${monthsTxt(s.hr.duration)}, reviewed ${t.cadence.toLowerCase()}.</h3><p class="muted" style="font-size:14px;margin:4px 0 0">${reviewsNeeded(s.hr.duration, t.cadence)} reviews to tick.</p></div>`;
    else if (is('hr')) html += `<form class="card" data-form="setDuration" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">Step 1 · set the duration</span>
        <label class="field" style="margin-top:12px"><span>Duration</span><small>Time given to resolve the need. The line manager set a ${t.cadence.toLowerCase()} review cadence.</small><select name="duration">${DURATIONS.map(d => `<option value="${d}" ${d === (t.duration || 6) ? 'selected' : ''}>${monthsTxt(d)}</option>`).join('')}</select></label>
        <p id="dur-reviews" class="muted" style="font-size:14px;margin:-8px 0 16px">That is ${reviewsNeeded(t.duration || 6, t.cadence)} ${t.cadence.toLowerCase()} reviews for ${esc(first(t.emp))} to tick.</p>
        <p id="dur-err" role="alert" style="color:var(--danger);font-size:14px;margin:0 0 12px"></p><button class="btn primary">Send to ${esc(lmName)} to approve</button></form>`;
    else html += `<div class="empty">Waiting for HR to set the duration.</div>`;
    // Steps 2 and 3: line manager, then Pillar Lead.
    const approveCard = (step, who, done, mine, waitTxt) => done ? `<div class="card"><span class="overline">Step ${step} · ${esc(P(done.by).name)} · ${fmt(done.date)}</span><ul class="list" style="margin-top:8px">${checkRow(true, 'Approved the duration')}</ul></div>`
      : mine ? `<div class="card" style="background:var(--surface-subtle)"><span class="overline">Step ${step} · your approval</span><h3 style="margin-top:4px">Approve ${monthsTxt(t.duration)} for this need?</h3>
          <p class="muted" style="font-size:14px;margin:4px 0 16px">${step === 2 ? 'It then goes to the Pillar Lead.' : `Once you approve, the clock starts today and ${esc(first(t.emp))} can start ticking off reviews.`}</p>
          <div class="btn-row"><button class="btn" data-act="returnDuration" data-id="${t.id}">Ask HR to change it</button><button class="btn primary" data-act="approveDuration" data-id="${t.id}">${step === 2 ? 'Approve and send to the Pillar Lead' : 'Approve and start'}</button></div></div>`
      : `<div class="empty">${waitTxt}</div>`;
    if (t.stage !== 'Duration to set') {
      html += approveCard(2, lmName, s.lm, is('manager') && t.stage === 'Duration with line manager', `Waiting for ${esc(lmName)} to approve.`);
      if (s.lm) html += approveCard(3, plName, s.pl, is('pillarLead') && t.stage === 'Duration with Pillar Lead', `Waiting for ${esc(plName)} to approve.`);
    }
    return html;
  }
  function extView(t, st) {
    const e = t.ext, past = t.extensions || [];
    let html = past.map(x => `<div class="card"><span class="overline">${fmt(x.date)} · requested by ${esc(P(x.by).name)}</span>
        <div class="badge-row" style="margin-top:8px">${x.hr ? badge(`Extended by ${monthsTxt(x.hr.months)} on ${short(x.hr.date)}`, 'success', 'check') : badge(`Declined by ${x.declined.role}`, 'danger', 'x')}</div>
        <div class="quote"><span class="overline">Reason</span>${esc(x.reason)}</div>${x.declined && x.declined.note ? `<div class="quote"><span class="overline">Why it was declined</span>${esc(x.declined.note)}</div>` : ''}</div>`).join('');
    if (e) {
      html += `<div class="card"><span class="overline">Request · ${esc(P(e.by).name)} · ${fmt(e.date)}</span><h3 style="margin-top:4px">${monthsTxt(e.months)} more, to ${fmt(addD(addM(t.start, t.duration + e.months), -1))}.</h3><div class="quote"><span class="overline">Reason</span>${esc(e.reason)}</div></div>`;
      if (e.pl) html += `<div class="card"><span class="overline">Pillar Lead · ${esc(P(e.pl.by).name)} · ${fmt(e.pl.date)}</span><ul class="list" style="margin-top:8px">${checkRow(true, 'Approved the request')}</ul>${e.pl.comment ? `<div class="quote">${esc(e.pl.comment)}</div>` : ''}</div>`;
      if (e.stage === 'With Pillar Lead') html += is('pillarLead') ? `<form class="card" data-form="plExt" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">Your decision</span>
          <div class="field" style="margin-top:12px"><span>Decision</span><div class="seg"><label><input type="radio" name="decision" value="Approve" required><span>Approve and send to HR</span></label><label><input type="radio" name="decision" value="Decline"><span>Decline</span></label></div></div>
          <label class="field"><span>Comment</span><small>Required if you decline.</small><textarea name="comment"></textarea></label><p id="ext-err" role="alert" style="color:var(--danger);font-size:14px;margin:0 0 12px"></p><button class="btn primary">Confirm</button></form>`
        : `<div class="empty">With the Pillar Lead to approve.</div>`;
      if (e.stage === 'With HR') html += is('hr') ? `<form class="card" data-form="hrExt" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">HR · extend the duration</span>
          <div class="field" style="margin-top:12px"><span>Decision</span><div class="seg"><label><input type="radio" name="decision" value="Extend" required checked><span>Extend</span></label><label><input type="radio" name="decision" value="Decline"><span>Decline</span></label></div></div>
          <label class="field"><span>Extend by</span><select name="months">${[1, 2, 3, 6].map(m => `<option value="${m}" ${m === e.months ? 'selected' : ''}>${monthsTxt(m)}</option>`).join('')}</select></label>
          <label class="field"><span>Note</span><small>Required if you decline.</small><textarea name="note"></textarea></label>
          <p class="muted" style="font-size:14px;margin:0 0 16px">${esc(first(t.emp))} sees the new end date and the extra reviews, not the request or the comments.</p><p id="ext-err" role="alert" style="color:var(--danger);font-size:14px;margin:0 0 12px"></p><button class="btn primary">Confirm</button></form>`
        : `<div class="empty">With HR to extend.</div>`;
    } else if (t.stage === 'In progress') {
      html += is('manager') ? `<div class="card" style="background:var(--surface-subtle)"><h3>${st.ended ? `The duration ended on ${fmt(st.end)}.` : `${st.daysLeft} days left.`}</h3><p class="muted" style="font-size:14px;margin:4px 0 16px">${st.ended ? 'It has not been closed out. ' : ''}If ${esc(first(t.emp))} needs more time, request an extension. The Pillar Lead approves it and HR extends it.</p><button class="btn ${st.ended ? 'primary' : ''}" data-act="requestExt" data-id="${t.id}">Request an extension</button></div>`
        : !past.length ? `<div class="empty">No extension requested.${st.ended ? ' The duration has ended; the line manager can request one.' : ''}</div>` : '';
    }
    return html;
  }
  const checkRow = (ok, text) => `<li><span class="ico ${ok ? 'ok' : 'bad'}">${ic(ok ? 'check' : 'x')}</span><span class="grow"><span class="t">${esc(text)}</span></span></li>`;
  function closeoutView(t, st) {
    const own = is('employee'), co = t.closeout, word = CADENCE[t.cadence].word;
    if (!co) {
      if (own) return st.canClose
        ? `<div class="card" style="background:var(--surface-subtle)"><h3>Ready to close out.</h3><p class="muted" style="font-size:14px;margin:4px 0 16px">${st.count} of ${st.total} reviews ticked${st.ended ? ' and the duration has ended' : ''}. Hold your close-out 1:1 with ${esc(first(P(t.emp).manager))} first.</p><button class="btn primary" data-act="closeOut" data-id="${t.id}">Close out this need</button></div>`
        : `<div class="empty">${ic('lock', 'sm')} Close-out opens when all ${st.total} reviews are ticked, or when the duration ends on ${fmt(st.end)}.</div>`;
      return `<div class="empty">${esc(first(t.emp))} has not closed this out yet. It opens when all ${st.total} reviews are ticked, or on ${fmt(st.end)}.</div>`;
    }
    const empCard = `<div class="card"><span class="overline">Step 1 · ${esc(P(t.emp).name)} · submitted ${fmt(co.submitted)}</span>
      <ul class="list" style="margin-top:8px">${checkRow(true, 'Evidence attached: ' + co.evidence)}${checkRow(co.allReviews, `Confirmed all ${st.total} ${t.cadence.toLowerCase()} reviews were held (${st.count} ticked)`)}</ul>
      <div class="quote"><span class="overline">Implementation · how ${own ? 'you intend' : 'they intend'} to use this in the firm</span>${esc(co.implementation)}</div></div>`;
    if (own) {
      // The employee sees only where it is, never the reviewers' comments or HR's reasons.
      const steps = [['Close-out submitted', fmt(co.submitted), true]];
      const atHR = ['With HR', 'HR follow-up', 'Closed out'].includes(t.stage);
      steps.push(['Submitted to HR', atHR ? 'HR has your close-out' : 'Under review by your line manager and Pillar Lead', atHR]);
      if (t.stage === 'Closed out') steps.push(['Approved by HR and closed out', `${fmt(co.hr.date)}. We emailed you to confirm.`, true]);
      if (t.stage === 'HR follow-up') steps.push(['HR will reach out to you', 'Your close-out is with HR, who will contact you directly.', true]);
      return empCard + `<ol class="tl" style="margin-top:24px">${steps.map(([a, b, on]) => `<li class="${on ? 'key' : ''}"><div class="t">${esc(a)}</div><p class="muted">${esc(b)}</p></li>`).join('')}</ol>`;
    }
    let html = empCard;
    // Step 2: line manager, after a one-month observation.
    if (co.lm) html += `<div class="card"><span class="overline">Step 2 · ${esc(P(P(t.emp).manager).name)} · line manager · ${fmt(co.lm.date)}</span>
        <ul class="list" style="margin-top:8px">${checkRow(co.lm.evidenceOk, 'Has seen and approves the evidence')}${checkRow(co.lm.reviewsOk, 'Agrees all reviews were held')}</ul>
        <div class="badge-row" style="margin-top:12px">${co.lm.implemented === 'Yes' ? badge('Implemented', 'success', 'check') : badge('Not implemented', 'danger', 'flag')}</div>
        <div class="quote"><span class="overline">Comment on implementation</span>${esc(co.lm.comment)}</div></div>`;
    else if (t.stage === 'With line manager') {
      if (!obsOver(t)) html += `<div class="card"><span class="overline">Step 2 · line manager</span><h3 style="margin-top:4px">Observation period until ${fmt(obsEnd(t))}.</h3>
          <p class="muted" style="font-size:14px;margin:4px 0 0">${days(S.today, obsEnd(t))} days left. ${is('manager') ? 'Watch how ' + esc(first(t.emp)) + ' uses this at work. You can submit your assessment once the month is up.' : 'The line manager assesses it once the month is up.'}</p>
          ${is('manager') ? `<div class="btn-row" style="margin-top:16px"><button class="btn" disabled>Submit to Pillar Lead</button><button class="btn ghost" data-act="skipObs" data-id="${t.id}">Skip to the end of the month (demo only)</button></div>` : ''}</div>`;
      else if (is('manager')) html += `<form class="card" data-form="lmAssess" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">Step 2 · your assessment · ${t.closeout.obsSkipped ? 'observation skipped for the demo' : 'observation ended ' + fmt(obsEnd(t))}</span>
          <label class="check"><input type="checkbox" name="evidenceOk" required><span>I have seen the evidence and I approve it</span></label>
          <label class="check"><input type="checkbox" name="reviewsOk" required><span>I agree all ${st.total} ${t.cadence.toLowerCase()} reviews for this need were held</span></label>
          <div class="field" style="margin-top:12px"><span>Implementation</span><small>Have you seen ${esc(first(t.emp))} put this into practice?</small>
            <div class="seg"><label><input type="radio" name="implemented" value="Yes" required><span>Implemented</span></label><label><input type="radio" name="implemented" value="No"><span>Not implemented</span></label></div></div>
          <label class="field"><span>Comment on implementation</span><textarea name="comment" required placeholder="What you saw, or did not see"></textarea></label>
          <p class="muted" style="font-size:14px;margin:0 0 16px">${esc(first(t.emp))} will not see your comment.</p><button class="btn primary">Submit to Pillar Lead</button></form>`;
      else html += `<div class="empty">Observation ended ${fmt(obsEnd(t))}. Waiting for the line manager's assessment.</div>`;
    }
    // Step 3: Pillar Lead comment.
    if (co.pl) html += `<div class="card"><span class="overline">Step 3 · ${esc(P('pl1').name)} · Pillar Lead · ${fmt(co.pl.date)}</span><div class="quote">${esc(co.pl.comment)}</div></div>`;
    else if (t.stage === 'With Pillar Lead') html += is('pillarLead')
      ? `<form class="card" data-form="plClose" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">Step 3 · your comment</span>
          <label class="field" style="margin-top:12px"><span>Comment</span><textarea name="comment" required></textarea></label><p class="muted" style="font-size:14px;margin:0 0 16px">${esc(first(t.emp))} will not see your comment.</p><button class="btn primary">Submit to HR</button></form>`
      : `<div class="empty">With the Pillar Lead.</div>`;
    // Step 4: HR decision.
    if (co.hr) html += `<div class="card"><span class="overline">Step 4 · HR · ${fmt(co.hr.date)}</span><div class="badge-row" style="margin-top:8px">${co.hr.decision === 'Approved' ? badge('Approved and closed out', 'success', 'check') : badge('Not approved: HR following up offline', 'warning', 'alert')}</div>
        ${co.hr.note && is('hr') ? `<div class="quote"><span class="overline">HR note (HR only)</span>${esc(co.hr.note)}</div>` : ''}</div>`;
    else if (t.stage === 'With HR') html += is('hr')
      ? `<form class="card" data-form="hrClose" data-id="${t.id}" style="background:var(--surface-subtle)"><span class="overline">Step 4 · HR decision</span>
          <div class="field" style="margin-top:12px"><span>Decision</span><div class="seg"><label><input type="radio" name="decision" value="Approved" required><span>Approve and close out</span></label><label><input type="radio" name="decision" value="Not approved"><span>Not approved: follow up offline</span></label></div></div>
          <label class="field"><span>HR note</span><small>Required if not approved, for example a disciplinary follow-up. Only HR sees it.</small><textarea name="note"></textarea></label>
          <p class="muted" style="font-size:14px;margin:0 0 16px">Approved: ${esc(first(t.emp))} gets an email saying HR approved and closed it out. Not approved: ${esc(first(t.emp))} only sees that it is with HR and that HR will reach out.</p>
          <p id="hrc-err" role="alert" style="color:var(--danger);font-size:14px;margin:0 0 12px"></p><button class="btn primary">Confirm</button></form>`
      : `<div class="empty">With HR for a decision.</div>`;
    return html;
  }

  function viewNeeds() {
    if (is('employee')) return viewIdp('e1');
    const f = ui.needFilter || '';
    const all = S.tracked.filter(canSeeNeed);
    const list = all.filter(t => !f || t.stage === f || (f === 'Observation' && t.stage === 'With line manager' && !obsOver(t)) || (f === 'Extension requested' && t.ext))
      .sort((a, b) => (needAction(b) ? 1 : 0) - (needAction(a) ? 1 : 0) || (needEnd(a) || '9').localeCompare(needEnd(b) || '9'));
    const count = fn => all.filter(fn).length;
    const rows = list.map(t => { const st = trackState(t), act = needAction(t);
      return `<tr class="link" data-href="#/need/${t.id}"><td><div class="t">${esc(P(t.emp).name)}</div><div class="s">${esc(P(t.emp).pillar)}</div></td>
        <td><div class="t">${esc(t.title)}</div><div class="s">${esc(t.type)}${t.intervention ? ' · ' + esc(t.intervention) : ''}</div></td>
        <td class="num">${t.duration ? monthsTxt(t.duration) : 'Not set'}${t.ext ? '<div class="s" style="color:var(--warning)">Extension requested</div>' : ''}<div class="s">${esc(t.cadence)}</div></td><td class="num">${fmt(st.end) || '—'}</td>
        <td class="num">${t.start ? `${st.count} of ${st.total}` : '—'}${st.missed.length && t.stage === 'In progress' ? `<div class="s" style="color:var(--danger)">${st.missed.length} not ticked</div>` : ''}</td>
        <td>${stageBadgeT(t)}</td><td>${act ? `<span class="btn sm primary">${act}</span>` : ''}</td></tr>`; }).join('');
    const stages = [...SETUP, 'In progress', 'Extension requested', 'Observation', 'With line manager', 'With Pillar Lead', 'With HR', 'HR follow-up', 'Closed out'];
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Needs tracker']])}<h1>${is('pillarLead') ? 'Close-outs.' : 'Needs tracker.'}</h1>
        <p class="lede">Every documented need: its duration and approvals, its reviews, any extension and where its close-out is.</p></div>
        <label class="field" style="margin:0;min-width:220px"><span class="sr">Stage</span><select id="f-need"><option value="">All stages</option>${stages.map(s => `<option ${f === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
      <section class="hero" style="margin-bottom:32px"><div><span class="overline">Phase 4 · tracking</span><h1 style="font-size:22px;line-height:30px">${count(t => needAction(t))} waiting for you.</h1></div>
        <div class="hero-stats"><div><b>${count(inSetup)}</b><span>Duration being agreed</span></div><div><b>${count(t => t.stage === 'In progress')}</b><span>In progress</span></div><div><b>${count(t => t.stage === 'With line manager' && !obsOver(t))}</b><span>In observation</span></div>
          <div><b>${count(t => ['With Pillar Lead', 'With HR'].includes(t.stage) || (t.stage === 'With line manager' && obsOver(t)))}</b><span>Close-outs in review</span></div><div><b>${count(t => t.stage === 'Closed out')}</b><span>Closed out</span></div></div></section>
      <div class="table-wrap"><table><thead><tr><th>Person</th><th>Need</th><th>Duration</th><th>Ends</th><th>Reviews</th><th>Stage</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="7" class="muted">Nothing at this stage.</td></tr>'}</tbody></table></div>`;
  }

  function viewPlanning() {
    if (!is('hr')) return denied('Development planning is for People Operations.');
    const live = S.tracked.filter(t => t.stage === 'In progress');
    const upcoming = Object.entries(S.idp).filter(([, x]) => ['With HR', 'Tentative'].includes(x.status)).flatMap(([e, x]) => x.needs.filter(n => n.cadence).map(n => ({ e, n, status: x.status })));
    const setup = S.tracked.filter(inSetup), exts = S.tracked.filter(t => t.ext);
    const q = s => { const d = d8(s); return `Q${Math.floor(d.getUTCMonth() / 3) + 1} ${d.getUTCFullYear()}`; };
    const byQ = {}; live.forEach(t => { const k = q(needEnd(t)); (byQ[k] = byQ[k] || []).push(t); });
    const qKeys = Object.keys(byQ).sort((a, b) => a.slice(3).localeCompare(b.slice(3)) || a.localeCompare(b));
    const byI = {}; S.tracked.filter(t => t.stage !== 'Closed out' && t.duration).forEach(t => { const k = t.intervention || 'Support'; (byI[k] = byI[k] || []).push(t); });
    let due = 0, held = 0; live.forEach(t => { const st = trackState(t); const past = st.ps.filter(p => p.end < S.today); due += past.length; held += past.filter(p => st.logged.has(p.i)).length; });
    const overdue = live.filter(t => trackState(t).ended);
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Development planning']])}<h1>Development planning.</h1><p class="lede">The durations HR sets show what is running, what ends when and what is coming next.</p></div>
        <button class="btn" data-act="exportTracked">${ic('down', 'sm')}Download CSV</button></div>
      <section class="hero"><div><span class="overline">Firmwide · ${fmt(S.today)}</span><h1 style="font-size:22px;line-height:30px">${live.length} needs in progress.</h1><p>${setup.length} more start once their durations are set and approved; ${upcoming.length} once HR documents the plans waiting for a decision.</p></div>
        <div class="hero-stats"><div><b>${live.filter(t => days(S.today, needEnd(t)) <= 90 && !trackState(t).ended).length}</b><span>End in the next 90 days</span></div>
          <div><b>${overdue.length}</b><span>Ended, not closed out</span></div><div><b>${exts.length}</b><span>Extensions requested</span></div><div><b>${due ? Math.round(held / due * 100) : 100}%</b><span>Reviews held on schedule</span></div></div></section>
      <div class="grid-2 section">
        <section><div class="head-row"><h2>When needs end.</h2></div><div class="table-wrap"><table><thead><tr><th>Quarter</th><th>Needs</th><th>Which</th></tr></thead><tbody>
          ${qKeys.map(k => `<tr><td class="t">${k}</td><td class="num">${byQ[k].length}</td><td>${byQ[k].map(t => `${esc(P(t.emp).name)}: ${esc(t.title)}`).join('<br>')}</td></tr>`).join('')}</tbody></table></div></section>
        <section><div class="head-row"><h2>By intervention.</h2></div><div class="table-wrap"><table><thead><tr><th>Intervention</th><th>Open needs</th><th>Average duration</th><th>Cadences</th></tr></thead><tbody>
          ${Object.entries(byI).map(([k, v]) => `<tr><td class="t">${esc(k)}</td><td class="num">${v.length}</td><td class="num">${(v.reduce((n, t) => n + t.duration, 0) / v.length).toFixed(1)} months</td><td>${[...new Set(v.map(t => t.cadence))].join(', ')}</td></tr>`).join('')}</tbody></table></div></section>
      </div>
      <section class="section"><div class="head-row"><h2>Durations being agreed.</h2><span class="muted" style="font-size:14px">HR sets, line manager and Pillar Lead approve</span></div>
        <div class="table-wrap"><table><thead><tr><th>Person</th><th>Need</th><th>Duration</th><th>Cadence</th><th>Stage</th></tr></thead><tbody>
        ${setup.map(t => `<tr class="link" data-href="#/need/${t.id}"><td class="t">${esc(P(t.emp).name)}</td><td>${esc(t.title)}<div class="s">${esc(t.type)}${t.intervention ? ' · ' + esc(t.intervention) : ''}</div></td><td class="num">${t.duration ? monthsTxt(t.duration) : 'Not set'}</td><td>${esc(t.cadence)}</td><td>${stageBadgeT(t)}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">Nothing waiting.</td></tr>'}</tbody></table></div></section>
      <section class="section"><div class="head-row"><h2>Coming up.</h2><span class="muted" style="font-size:14px">Approved by Pillar Leads, waiting for HR to document</span></div>
        <div class="table-wrap"><table><thead><tr><th>Person</th><th>Need</th><th>Cadence</th></tr></thead><tbody>
        ${upcoming.map(({ e, n }) => `<tr class="link" data-href="#/idp/${e}"><td class="t">${esc(P(e).name)}</td><td>${esc(n.title)}<div class="s">${esc(n.type)}${n.intervention ? ' · ' + esc(n.intervention) : ''}</div></td><td>${esc(n.cadence)}</td></tr>`).join('') || '<tr><td colspan="3" class="muted">Nothing waiting.</td></tr>'}</tbody></table></div></section>
      ${overdue.length ? `<section class="section"><div class="head-row"><h2>Ended, not closed out.</h2></div><div class="list">${overdue.map(t => `<a href="#/need/${t.id}"><span class="ico warn">${ic('clock')}</span><span class="grow"><span class="t">${esc(P(t.emp).name)}: ${esc(t.title)}</span><br><span class="s">Ended ${fmt(needEnd(t))} · ${trackState(t).count} of ${trackState(t).total} reviews ticked${t.ext ? ' · extension requested' : ''}</span></span>${ic('arrow', 'sm')}</a>`).join('')}</div></section>` : ''}`;
  }

  /* ---------- views: notifications, settings, audit ---------- */
  function viewNotifications() {
    const list = S.notifications.filter(n => n.to === S.persona);
    const out = `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Notifications']])}<h1>Notifications.</h1><p class="lede">Short, grouped and only for people who can act.</p></div></div>
      ${list.length ? `<div class="list">${list.map(n => `<a href="${n.link}"><span class="ico ${S.seen[n.id] ? '' : 'info'}">${ic('bell')}</span><span class="grow"><span class="t">${esc(n.text)}</span><br><span class="s">${fmt(n.date)}</span></span>${n.email ? badge('Email', 'dark') : ''}${S.seen[n.id] ? '' : badge('New', 'info')}</a>`).join('')}</div>` : '<div class="empty">No notifications.</div>'}`;
    list.forEach(n => { S.seen[n.id] = 1; }); save();
    return out;
  }
  function viewSettings() {
    if (!is('hr')) return denied('Cycle settings are for People Operations.');
    const s = S.settings;
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Cycle settings']])}<h1>Cycle settings.</h1><p class="lede">The monitoring rhythm and status rules are settings, not code. Changes apply straight away and are logged.</p></div></div>
      <form data-form="settings" class="split"><div>
        <section class="card"><h3>Status rules.</h3><p class="muted" style="font-size:14px;margin:4px 0 20px">Progress as a share of what is expected by today. Milestone goals use their own rules.</p>
          <div class="field-row"><label class="field"><span>On Track at or above (%)</span><input type="number" name="onTrack" min="50" max="100" value="${s.onTrack}"></label>
          <label class="field"><span>Needs Attention at or above (%)</span><input type="number" name="attention" min="0" max="99" value="${s.attention}"></label></div>
          <p class="muted" style="font-size:14px;margin:0">Anything below ${s.attention}% is Off Track.</p></section>
        <section class="card"><h3>Rhythm.</h3><div class="field-row" style="margin-top:20px">
          <label class="field"><span>Check-in frequency</span><select name="checkinFrequency">${['Fortnightly', 'Monthly', 'Every six weeks'].map(o => `<option ${o === s.checkinFrequency ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
          <label class="field"><span>Snapshot frequency</span><select name="snapshotFrequency">${['Monthly', 'Quarterly', 'Half-yearly'].map(o => `<option ${o === s.snapshotFrequency ? 'selected' : ''}>${o}</option>`).join('')}</select></label></div>
          <div class="field-row"><label class="field"><span>Updates go stale after (days)</span><input type="number" name="staleDays" min="7" max="90" value="${s.staleDays}"></label>
          <label class="field"><span>HR can return a plan (times)</span><input type="number" name="hrReturnLimit" min="1" max="5" value="${s.hrReturnLimit}"></label></div></section>
        <div class="btn-row" style="margin-top:24px"><button class="btn primary">Save settings</button></div></div>
        <aside class="hero" style="grid-template-columns:1fr"><div><span class="overline">Try it</span><h1 style="font-size:22px;line-height:30px">Raise On Track to 100%.</h1><p>Funke's client satisfaction goal is at 104% and stays on track; her releases goal at 72% moves with the Needs Attention line.</p></div></aside>
      </form>`;
  }
  function viewAudit() {
    if (!is('hr')) return denied('The audit trail is for People Operations.');
    return `<div class="head-row"><div>${crumbs([['#/home', 'Home'], [null, 'Audit trail']])}<h1>Audit trail.</h1><p class="lede">Who did what and when. Nothing here can be edited or deleted.</p></div></div>
      <section class="hero" style="margin-bottom:32px"><div><span class="overline">This cycle</span><h1 style="font-size:22px;line-height:30px">${S.audit.length} recorded actions.</h1></div><div class="hero-stats"><div><b>${new Set(S.audit.map(a => a.by)).size}</b><span>People</span></div></div></section>
      <div class="table-wrap"><table><thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead><tbody>
      ${S.audit.map(a => `<tr><td class="num">${fmt(a.at)} ${a.at.slice(11, 16)}</td><td class="t">${esc(P(a.by).name)}</td><td>${esc(a.what)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------- modals ---------- */
  function modal(title, body, foot, form) {
    ui.modal = `<div class="scrim" data-act="closeModalScrim"><${form ? `form data-form="${form.name}" ${Object.entries(form.data || {}).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}` : 'div'} class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
      <header><h3 id="m-title">${title}</h3><button type="button" class="x" data-act="closeModal" aria-label="Close">${ic('x')}</button></header>
      <div class="body">${body}</div><footer>${foot}</footer></${form ? 'form' : 'div'}></div>`;
    renderModal();
    setTimeout(() => { const f = document.querySelector('.modal input:not([disabled]), .modal textarea, .modal select'); f && f.focus(); }, 30);
  }
  const cancel = '<button type="button" class="btn" data-act="closeModal">Cancel</button>';
  function needForm(emp, n = {}) {
    const t = n.type || 'Developmental';
    modal(n.id ? 'Edit need.' : 'Add a need.', `
      <div class="field"><span>Type of need</span><div class="seg" role="radiogroup">${['Support', 'Developmental', 'Not applicable'].map(x => `<label><input type="radio" name="type" value="${x}" ${x === t ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>
        <small id="type-help">${t === 'Support' ? 'Help needed now, such as equipment or workload support.' : t === 'Developmental' ? 'Something to grow, such as a course or a new skill.' : 'There is no development need for this person this cycle.'}</small></div>
      <div id="need-main" ${t === 'Not applicable' ? 'hidden' : ''}>
        <label class="field"><span>Need</span><input name="title" value="${esc(n.title)}" placeholder="e.g. Advanced Excel and financial modelling"></label>
        <label class="field"><span>Why it is needed</span><small>A short description.</small><textarea name="description">${esc(n.description)}</textarea></label>
        <label class="field"><span>Review cadence</span><small>How often it is reviewed with the line manager. HR sets the duration once the plan is documented.</small><select name="cadence">${Object.keys(CADENCE).map(c => `<option ${(n.cadence || 'Monthly') === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label></div>
      <div id="dev-fields" ${t === 'Developmental' ? '' : 'hidden'}>
        <div class="field-row"><label class="field"><span>Business or role function</span><input name="function" value="${esc(n.function)}" placeholder="e.g. Finance, Team Lead role"></label>
          <label class="field"><span>Type of intervention</span><select name="intervention">${INTERVENTIONS.map(o => `<option ${o === n.intervention ? 'selected' : ''}>${o}</option>`).join('')}</select></label></div>
        <label class="field"><span>Expected result</span><small>The improvement expected once it is done.</small><textarea name="expected">${esc(n.expected)}</textarea></label>
        <label class="field"><span>How it will be measured</span><small>A test score, a certificate, a completed project or a follow-up review.</small><textarea name="measure">${esc(n.measure)}</textarea></label></div>
      <p class="muted" id="need-err" style="color:var(--danger);font-size:14px;margin:0" role="alert"></p>`,
      `${cancel}<button class="btn primary">${n.id ? 'Save need' : 'Add need'}</button>`, { name: 'need', data: { emp, id: n.id || '' } });
  }

  /* ---------- actions ---------- */
  const ACT = {
    closeModal() { ui.modal = null; renderModal(); },
    closeModalScrim(d, el, e) { if (e.target === el) ACT.closeModal(); },
    reset() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = load(); ui.modal = null; go('#/home'); ui.toast = { msg: 'Demo reset' }; render(); },
    openReviewModal() {
      modal('Close monitoring and open Review.', `<p style="margin:0 0 16px">This moves ${esc(S.cycle.name)} into Review for everyone.</p>
        <ul class="list"><li><span class="ico">${ic('lock')}</span><span class="grow"><span class="t">Locks a final monitoring snapshot</span><br><span class="s">Goals, progress, status, evidence, feedback and open actions, as of ${fmt(S.today)}.</span></span></li>
          <li><span class="ico">${ic('star')}</span><span class="grow"><span class="t">Opens Phase 3 appraisals</span><br><span class="s">Each KPI carries its monitoring history with source and date.</span></span></li>
          <li><span class="ico">${ic('sprout')}</span><span class="grow"><span class="t">Opens Phase 4 development plans</span><br><span class="s">Line managers identify needs alongside the appraisal.</span></span></li></ul>`,
        `${cancel}<button class="btn primary" data-act="openReview">Close monitoring</button>`);
    },
    openReview() {
      const goals = goalsOf('e1').map(g => { const st = goalState(g); return { id: g.id, latest: st.last ? fmtVal(g, st.last.value) : '—', pct: st.pct, status: st.status, evidence: g.evidence.length, accepted: st.accepted }; });
      S.snapshots.push({ id: 's2', emp: 'e1', final: true, label: 'Final monitoring record', date: S.today, goals,
        evidence: goalsOf('e1').reduce((n, g) => n + g.evidence.length, 0), openActions: S.actions.filter(a => a.emp === 'e1' && openAction(a)).length, checkins: S.checkins.filter(c => c.emp === 'e1' && c.completed).length });
      S.phase = 'review'; S.reviewOpened = S.today;
      log('Closed monitoring, locked final snapshots and opened Review', 'hr1');
      notify('employee', 'Monitoring has closed. Your appraisal is open: start your self-rating.', '#/appraisal/e1');
      notify('manager', 'Appraisals and development plans are open for your team.', '#/idp');
      notify('pillarLead', 'Review is open. Appraisals and development plans will come to you for approval.', '#/home');
      ui.modal = null; renderModal();
      commit('Review is open', 'Monitoring history is attached to every appraisal.');
    },
    addUpdate(d) {
      const g = S.goals.find(x => x.id === d.id), dr = g.draft || {};
      const lab = g.unit === 'naira' ? 'Sales this month (₦)' : g.unit === 'percent' ? 'Current score (%)' : 'Releases shipped this quarter';
      modal('Update progress.', `<p class="muted" style="margin:0 0 20px;font-size:14px">${esc(g.target)}</p>
        <label class="field"><span>Current result</span><small>${lab}</small><input type="number" name="value" required value="${dr.value ?? ''}" step="any"></label>
        <label class="field"><span>What changed since the last update?</span><textarea name="note" required>${esc(dr.note)}</textarea></label>
        <div class="field-row"><label class="field"><span>Blocker or concern</span><input name="blocker" value="${esc(dr.blocker)}"></label><label class="field"><span>Next action</span><input name="next" value="${esc(dr.next)}"></label></div>
        <label class="field"><span>Evidence (optional)</span><small>A link to a file, project output or client feedback.</small><input name="evidence" value="${esc(dr.evidence)}" placeholder="Paste a link or file name"></label>`,
        `<button type="submit" class="btn" name="mode" value="draft" formnovalidate>Save draft</button><button type="submit" class="btn primary" name="mode" value="submit">Submit update</button>`, { name: 'update', data: { id: g.id } });
    },
    addEvidence(d) {
      modal('Add evidence.', `<div class="field"><span>Type</span><div class="seg"><label><input type="radio" name="kind" value="file" checked><span>File</span></label><label><input type="radio" name="kind" value="link"><span>Link</span></label></div></div>
        <label class="field"><span>Title</span><input name="title" required placeholder="e.g. Signed client acceptance"></label>
        <label class="field"><span>File or link</span><input name="ref" required placeholder="Choose a file or paste a link"></label>`,
        `${cancel}<button class="btn primary">Add evidence</button>`, { name: 'evidence', data: { id: d.id } });
    },
    acceptEvidence(d) {
      const e = S.goals.find(g => g.id === d.g).evidence.find(x => x.id === d.id); e.status = 'Accepted';
      log(`Accepted evidence "${e.title}" for Funke Ajayi`); commit('Evidence accepted');
    },
    askEvidence(d) {
      modal('Ask for clarification.', `<label class="field"><span>Your question</span><small>Funke sees it against this exact item.</small><textarea name="q" required></textarea></label>`,
        `${cancel}<button class="btn primary">Send question</button>`, { name: 'ask', data: { g: d.g, id: d.id } });
    },
    answerEvidence(d) {
      const e = S.goals.find(g => g.id === d.g).evidence.find(x => x.id === d.id);
      modal('Reply to Tari.', `<div class="quote" style="margin:0 0 16px"><span class="overline">Tari asked</span>${esc(e.question)}</div><label class="field"><span>Your reply</span><textarea name="a" required></textarea></label>`,
        `${cancel}<button class="btn primary">Send reply</button>`, { name: 'answer', data: { g: d.g, id: d.id } });
    },
    respondFeedback(d) {
      const f = S.feedback.find(x => x.id === d.id);
      modal('Respond to feedback.', `<div class="quote" style="margin:0 0 16px"><span class="overline">${esc(f.lead)} · ${esc(f.project)}</span>${esc(f.text)}</div>
        <label class="field"><span>Your response</span><small>The original feedback stays unchanged. Both views stay on the record.</small><textarea name="r" required></textarea></label>`,
        `${cancel}<button class="btn primary">Add response</button>`, { name: 'feedback', data: { id: d.id } });
    },
    viewSnapshot(d) {
      const s = S.snapshots.find(x => x.id === d.id);
      modal(esc(s.label) + '.', `<div class="alert" style="margin-bottom:16px">${ic('lock')}<div>Locked ${fmt(s.date)}. Read-only: later updates never change it.</div></div>
        <div class="table-wrap"><table><thead><tr><th>Goal</th><th>Result</th><th>Status</th></tr></thead><tbody>
        ${s.goals.map(x => { const g = S.goals.find(y => y.id === x.id); return `<tr><td class="t">${esc(g.description)}</td><td class="num">${esc(x.latest)}${x.pct != null ? ' · ' + x.pct + '%' : ''}</td><td>${statusBadge(x.status)}</td></tr>`; }).join('')}
        </tbody></table></div><dl class="kv" style="margin-top:16px"><dt>Evidence items</dt><dd>${s.evidence}</dd><dt>Open actions</dt><dd>${s.openActions}</dd><dt>Check-ins held</dt><dd>${s.checkins}</dd></dl>`,
        '<button type="button" class="btn" data-act="closeModal">Close</button>');
    },
    moreActions() { const box = document.getElementById('new-actions'); box.insertAdjacentHTML('beforeend', actionInputs(box.children.length)); },
    correction(d) {
      modal('Add a correction.', `<p class="muted" style="margin:0 0 16px;font-size:14px">The completed record does not change. Your correction is added as a new dated entry.</p><label class="field"><span>Correction</span><textarea name="t" required></textarea></label>`,
        `${cancel}<button class="btn primary">Add correction</button>`, { name: 'correction', data: { id: d.id } });
    },
    submitAppraisal() {
      const ap = S.appraisals.e1, role = ap.stage;
      const next = { self: 'lineManager', lineManager: 'pillarLead', pillarLead: 'complete' }[role];
      ap.stage = next;
      const who = { self: 'Funke Ajayi', lineManager: 'Tari Benson', pillarLead: 'Adaeze Nwosu' }[role];
      log(`${who} submitted ${role === 'self' ? 'a self-rating' : 'ratings'} for Funke Ajayi`);
      if (next === 'lineManager') notify('manager', 'Funke Ajayi submitted her self-rating. It is ready for your review.', '#/appraisal/e1');
      if (next === 'pillarLead') { notify('pillarLead', 'Tari Benson rated Funke Ajayi. Her appraisal is ready for you.', '#/appraisal/e1'); notify('employee', 'Tari has rated your KPIs. Your appraisal is with the Pillar Lead.', '#/appraisal/e1'); }
      if (next === 'complete') { notify('employee', 'Your appraisal is complete.', '#/appraisal/e1'); notify('manager', 'Funke Ajayi\'s appraisal is complete.', '#/appraisal/e1'); }
      commit(next === 'complete' ? 'Appraisal finalised' : 'Submitted', next === 'complete' ? 'Funke and Tari have been notified.' : `Now ${STAGE[next].toLowerCase()}.`);
      window.scrollTo(0, 0);
    },
    removeAch(d) {
      const ap = S.appraisals.e1; ap.other = (ap.other || []).filter(a => a.id !== d.id);
      log('Removed an other key achievement from the appraisal'); commit('Achievement removed');
    },
    tickReview(d) {
      const t = S.tracked.find(x => x.id === d.id), p = Number(d.p), per = periods(t)[p];
      t.reviewLog = reviewLog(t);
      if (t.reviews.some(r => r.p === p)) {
        t.reviews = t.reviews.filter(r => r.p !== p);
        t.reviewLog.push({ p, at: S.today, by: me(), action: 'Unticked' });
        log(`Unticked the ${periodLabel(t, per)} review for "${t.title}"`, t.emp);
        return commit('Review unticked', periodLabel(t, per));
      }
      t.reviews.push({ p, date: S.today, late: per.end < S.today });
      t.reviewLog.push({ p, at: S.today, by: me(), action: 'Ticked', late: per.end < S.today });
      notify('manager', `${P(t.emp).name} logged the ${periodLabel(t, per)} review for "${t.title}".`, '#/need/' + t.id);
      log(`Ticked the ${periodLabel(t, per)} review for "${t.title}"`, t.emp);
      const st = trackState(t);
      commit('Review logged', st.canClose ? 'All reviews ticked. You can close this need out.' : `${st.count} of ${st.total} ticked.`);
    },
    approveDuration(d) {
      const t = S.tracked.find(x => x.id === d.id), nm = P(t.emp).name;
      if (t.stage === 'Duration with line manager') {
        t.setup.lm = { by: me(), date: S.today }; t.stage = 'Duration with Pillar Lead';
        log(`Approved ${monthsTxt(t.duration)} for "${t.title}" (${nm})`);
        notify('pillarLead', `Approve the duration for ${nm}'s need "${t.title}": ${monthsTxt(t.duration)}, reviewed ${t.cadence.toLowerCase()}.`, '#/need/' + t.id);
        return commit('Duration approved', 'Sent to the Pillar Lead.');
      }
      t.setup.pl = { by: me(), date: S.today }; t.stage = 'In progress'; t.start = S.today; delete t.setup.returned;
      log(`Approved ${monthsTxt(t.duration)} for "${t.title}" (${nm}); tracking started`);
      if (t.emp === 'e1') notify('employee', `Your need "${t.title}" has started: ${monthsTxt(t.duration)}, reviewed ${t.cadence.toLowerCase()}. Tick each review once it has happened.`, '#/need/' + t.id);
      notify(['manager', 'hr'], `The duration for ${nm}'s need "${t.title}" is approved. It runs to ${fmt(needEnd(t))}.`, '#/need/' + t.id);
      commit('Duration approved', `Tracking starts today and runs to ${fmt(needEnd(t))}.`);
    },
    returnDuration(d) {
      const t = S.tracked.find(x => x.id === d.id);
      modal('Ask HR to change the duration.', `<p class="muted" style="margin:0 0 16px;font-size:14px">${esc(t.title)}. HR set ${monthsTxt(t.duration)}.</p><label class="field"><span>What should change?</span><textarea name="note" required placeholder="e.g. The course runs for nine months, not six."></textarea></label>`,
        `${cancel}<button class="btn primary">Send to HR</button>`, { name: 'returnDuration', data: { id: t.id } });
    },
    requestExt(d) {
      const t = S.tracked.find(x => x.id === d.id), st = trackState(t);
      modal('Request an extension.', `<p class="muted" style="margin:0 0 16px;font-size:14px">${esc(t.title)}. ${st.ended ? 'Ended' : 'Ends'} ${fmt(st.end)}. The Pillar Lead approves it, then HR extends it.</p>
        <label class="field"><span>Extra time</span><select name="months">${[1, 2, 3, 6].map(m => `<option value="${m}">${monthsTxt(m)}</option>`).join('')}</select></label>
        <label class="field"><span>Why is more time needed?</span><textarea name="reason" required></textarea></label>
        <p class="muted" style="font-size:14px;margin:0">${esc(first(t.emp))} will not see this request.</p>`,
        `${cancel}<button class="btn primary">Send to the Pillar Lead</button>`, { name: 'requestExt', data: { id: t.id } });
    },
    closeOut(d) {
      const t = S.tracked.find(x => x.id === d.id), st = trackState(t);
      modal('Close out this need.', `<p class="muted" style="margin:0 0 20px;font-size:14px">${esc(t.title)}. Submit this after your close-out 1:1 with Tari. Tari then observes how you use it for one month before passing it to the Pillar Lead and HR.</p>
        <div class="field"><span>1. Evidence</span><small>A certificate, a link or a document showing this was done.</small>
          <div class="seg" style="margin-bottom:8px"><label><input type="radio" name="kind" value="File" checked><span>File</span></label><label><input type="radio" name="kind" value="Link"><span>Link</span></label></div>
          <input name="evidence" required placeholder="Choose a file or paste a link"></div>
        <div class="field"><span>2. Reviews</span>
          <label class="check" style="padding-top:0"><input type="checkbox" name="allReviews" required><span>I confirm all ${st.total} ${t.cadence.toLowerCase()} reviews for this need were held.</span></label>
          ${st.count < st.total ? `<small style="color:var(--warning)">Only ${st.count} of ${st.total} are ticked here. Tick the missing ones first if they were held.</small>` : `<small>${st.count} of ${st.total} ticked.</small>`}</div>
        <label class="field"><span>3. Implementation</span><small>How do you intend to utilise these skills in the firm?</small><textarea name="implementation" required style="min-height:120px"></textarea></label>`,
        `${cancel}<button class="btn primary">Submit to line manager</button>`, { name: 'closeOut', data: { id: t.id } });
    },
    skipObs(d) { const t = S.tracked.find(x => x.id === d.id); t.closeout.obsSkipped = true; commit('Observation month skipped', 'Demo only. In the product the line manager waits the full month.'); },
    exportTracked() {
      const head = ['Employee', 'Pillar', 'Line manager', 'Plan', 'Need type', 'Need', 'Intervention', 'Duration (months)', 'Extended by (months)', 'Review cadence', 'Start', 'End', 'Reviews required', 'Reviews ticked', 'Stage'];
      const rows = S.tracked.map(t => { const st = trackState(t), p = P(t.emp); return [p.name, p.pillar, P(p.manager).name, t.plan, t.type, t.title, t.intervention || '', t.duration || '', extMonths(t) || '', t.cadence, fmt(t.start), fmt(st.end), st.total, st.count, t.stage]; });
      download('development-needs-tracking.csv', toCSV([['Development needs tracking · firmwide'], [`Exported ${fmt(S.today)} by ${P(me()).name} from pcl. One`], [], head, ...rows]), 'text/csv');
      log('Downloaded development needs tracking (CSV)'); save(); ui.toast = { msg: 'Download started', sub: rows.length + ' needs' }; renderToast();
    },
    addNeed(d) { needForm(d.emp); },
    editNeed(d) { needForm(d.emp, S.idp[d.emp].needs.find(n => n.id === d.id)); },
    removeNeed(d) {
      const x = S.idp[d.emp], n = x.needs.find(y => y.id === d.id);
      x.needs = x.needs.filter(y => y.id !== d.id);
      if (!['Draft', 'Needs Changes'].includes(x.status)) x.editedAfter = true;
      x.history.push({ at: S.today, by: me(), what: `Removed "${n.title || 'Not applicable'}"` });
      commit('Need removed');
    },
    submitIdp(d) {
      const x = S.idp[d.emp];
      x.status = 'With Pillar Lead'; x.submitted = S.today; x.plNote = ''; x.hrNote = '';
      x.history.push({ at: S.today, by: me(), what: 'Submitted to the Pillar Lead' });
      log(`Submitted ${P(d.emp).name}'s development plan`);
      notify('pillarLead', `${P(d.emp).name}'s support and developmental needs are ready for your review.`, '#/idp/' + d.emp);
      if (d.emp === 'e1') notify('employee', 'Your support and developmental needs have been submitted for review.', '#/idp/e1');
      commit('Submitted to Adaeze Nwosu', 'Status is now With Pillar Lead.');
    },
    plApprove(d) {
      const x = S.idp[d.emp];
      x.status = 'With HR'; x.hrReturnNote = '';
      x.history.push({ at: S.today, by: me(), what: 'Approved and sent to HR' });
      log(`Approved ${P(d.emp).name}'s development plan`);
      notify('hr', `Approved support and developmental needs for ${P(d.emp).name} are ready to view.`, '#/idp/' + d.emp);
      commit('Approved and sent to HR', 'No COO step in this phase.');
    },
    plSendBack(d) {
      modal('Send back to the manager.', `<label class="field"><span>What needs to change?</span><textarea name="note" required></textarea></label>`,
        `${cancel}<button class="btn primary">Send back</button>`, { name: 'plSendBack', data: { emp: d.emp } });
    },
    hrDecide(d) {
      const x = S.idp[d.emp], left = S.settings.hrReturnLimit - x.hrReturns;
      modal('Record HR decision.', `<div class="field"><span>Decision</span>
        <div class="seg" style="display:grid;grid-template-columns:1fr 1fr">${[['Document', 'Capture the needs for planning'], ['Tentative', 'Hold for now, pending budget or timing'], ['Recommend', 'Suggest a different approach to the manager'], ['Send back', `Return to the Pillar Lead (${left} of ${S.settings.hrReturnLimit} left)`], ['Reject', 'Do not take forward']]
          .map(([v, h], i) => `<label><input type="radio" name="decision" value="${v}" ${i === 0 ? 'checked' : ''} ${v === 'Send back' && left <= 0 ? 'disabled' : ''}><span>${v}<br><small style="font:400 12px/16px var(--text);opacity:.8">${h}</small></span></label>`).join('')}</div></div>
        <label class="field"><span>Note</span><small>Required unless you document it.</small><textarea name="note"></textarea></label>
        <p class="muted" id="hr-err" style="color:var(--danger);font-size:14px;margin:0" role="alert"></p>`,
        `${cancel}<button class="btn primary">Confirm</button>`, { name: 'hrDecide', data: { emp: d.emp } });
    },
    exportIdp(d) {
      const f = ui.idpFilter;
      const ids = idpScope().filter(e => (!f.pillar || P(e).pillar === f.pillar) && (!f.status || S.idp[e].status === f.status));
      const head = ['Employee', 'Grade', 'Pillar', 'Line manager', 'Status', 'Need type', 'Need', 'Review cadence', 'Description', 'Business or role function', 'Expected result', 'Intervention', 'How it will be measured'];
      const rows = ids.flatMap(e => { const x = S.idp[e], p = P(e); return (x.needs.length ? x.needs : [{}]).map(n => [p.name, p.grade, p.pillar, P(p.manager).name, x.status, n.type || '', n.title || '', n.cadence || '', n.description || '', n.function || '', n.expected || '', n.intervention || '', n.measure || '']); });
      const meta = [[`Development plans · ${S.cycle.name}`], [`Filters: ${f.pillar || 'All pillars'} · ${f.status || 'All statuses'}`], [`Exported ${fmt(S.today)} by ${P(me()).name} from pcl. One`], []];
      const name = `development-plans-${(f.pillar || 'firmwide').toLowerCase().replace(/[^a-z]+/g, '-')}`;
      if (d.fmt === 'csv') download(name + '.csv', toCSV(meta.concat([head], rows)), 'text/csv');
      else download(name + '.xls', toXLS(meta, head, rows), 'application/vnd.ms-excel');
      log(`Downloaded development plans (${f.pillar || 'firmwide'}, ${d.fmt.toUpperCase()})`); save();
      ui.toast = { msg: 'Download started', sub: `${rows.length} rows, ${d.fmt.toUpperCase()}` }; renderToast();
    },
    export(d) {
      const rows = [];
      let head, title;
      if (d.kind === 'checkins') { title = 'Overdue check-ins'; head = ['Employee', 'Pillar', 'Line manager', 'Last check-in', 'Next check-in'];
        ALL.forEach(e => { const s = summary(e); if (s.missedCheckin) rows.push([P(e).name, P(e).pillar, P(P(e).manager).name, fmt(s.lastCheckin), fmt(s.nextCheckin)]); }); }
      if (d.kind === 'stale') { title = 'Stale goals'; head = ['Employee', 'Pillar', 'Line manager', 'Last update', 'Days since'];
        ALL.forEach(e => { const s = summary(e); if (isStale(s)) rows.push([P(e).name, P(e).pillar, P(P(e).manager).name, fmt(s.lastUpdate), days(s.lastUpdate, S.today)]); }); }
      if (d.kind === 'actions') { title = 'Open support actions'; head = ['Employee', 'Action', 'Owner', 'Due', 'Status'];
        S.actions.filter(openAction).forEach(a => rows.push([P(a.emp).name, a.text, P(a.owner).name, fmt(a.due), overdue(a) ? 'Overdue' : a.status])); }
      download(title.toLowerCase().replace(/ /g, '-') + '.csv', toCSV([[`${title} · ${S.cycle.name}`], [`Exported ${fmt(S.today)} by ${P(me()).name} from pcl. One monitoring`], [], head, ...rows]), 'text/csv');
      log(`Exported ${title.toLowerCase()}`); save();
      ui.toast = { msg: 'Download started', sub: `${title}, ${rows.length} rows` }; renderToast();
    },
  };
  const toCSV = rows => rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c).join(',')).join('\r\n');
  const toXLS = (meta, head, rows) => `<html><head><meta charset="utf-8"></head><body>${meta.map(m => `<p>${esc(m[0] || '')}</p>`).join('')}<table border="1"><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></body></html>`;
  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob(['﻿' + text], { type })); const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- forms ---------- */
  const FORM = {
    update(fd, f, submitter) {
      const g = S.goals.find(x => x.id === f.dataset.id);
      const v = { value: fd.get('value') === '' ? null : Number(fd.get('value')), note: fd.get('note').trim(), blocker: fd.get('blocker').trim(), next: fd.get('next').trim(), evidence: fd.get('evidence').trim() };
      if (submitter && submitter.value === 'draft') { g.draft = Object.assign(v, { date: S.today }); ui.modal = null; renderModal(); return commit('Draft saved', 'Only you can see it until you submit.'); }
      g.updates.push({ id: uid('u'), date: S.today, by: 'e1', value: v.value, note: v.note, blocker: v.blocker, next: v.next });
      if (v.evidence) g.evidence.push({ id: uid('v'), title: v.evidence, kind: /^https?:/.test(v.evidence) ? 'link' : 'file', source: 'Upload', addedBy: 'e1', date: S.today, status: 'Pending review' });
      delete g.draft;
      log(`Updated progress on "${g.description}": ${fmtVal(g, v.value)}`, 'e1');
      notify('manager', `Funke Ajayi updated "${g.description}" to ${fmtVal(g, v.value)}.`, '#/goal/' + g.id);
      ui.modal = null; renderModal();
      commit('Progress updated', `Status is now ${goalState(g).status}.`);
    },
    evidence(fd, f) {
      const g = S.goals.find(x => x.id === f.dataset.id);
      g.evidence.push({ id: uid('v'), title: fd.get('title').trim(), kind: fd.get('kind'), source: fd.get('kind') === 'link' ? 'Link' : 'Upload', addedBy: 'e1', date: S.today, status: 'Pending review' });
      log(`Added evidence to "${g.description}"`, 'e1');
      notify('manager', `Funke Ajayi added evidence to "${g.description}".`, '#/goal/' + g.id);
      ui.modal = null; renderModal(); commit('Evidence added', 'Tari can now accept it or ask a question.');
    },
    ask(fd, f) {
      const g = S.goals.find(x => x.id === f.dataset.g), e = g.evidence.find(x => x.id === f.dataset.id);
      e.status = 'Clarification requested'; e.question = fd.get('q').trim(); e.response = '';
      log(`Asked for clarification on "${e.title}"`);
      notify('employee', `Tari asked a question about your evidence "${e.title}".`, '#/goal/' + g.id);
      ui.modal = null; renderModal(); commit('Question sent to Funke');
    },
    answer(fd, f) {
      const g = S.goals.find(x => x.id === f.dataset.g), e = g.evidence.find(x => x.id === f.dataset.id);
      e.response = fd.get('a').trim(); e.status = 'Pending review';
      log(`Replied to a question on "${e.title}"`, 'e1');
      notify('manager', `Funke replied to your question on "${e.title}".`, '#/goal/' + g.id);
      ui.modal = null; renderModal(); commit('Reply sent to Tari');
    },
    feedback(fd, f) {
      const x = S.feedback.find(y => y.id === f.dataset.id);
      x.response = fd.get('r').trim(); x.responseDate = S.today;
      log(`Responded to project feedback from ${x.lead}`, 'e1');
      ui.modal = null; renderModal(); commit('Response added', 'The original feedback is unchanged.');
    },
    prepCheckin(fd, f) {
      const c = S.checkins.find(x => x.id === f.dataset.id); c.empComment = fd.get('empComment').trim();
      notify('manager', 'Funke added notes for your next check-in.', '#/checkin/' + c.id);
      commit('Notes saved', 'Tari will see them before the meeting.');
    },
    completeCheckin(fd, f) {
      const c = S.checkins.find(x => x.id === f.dataset.id);
      ['well', 'risk', 'support', 'mgrComment'].forEach(k => { c[k] = fd.get(k).trim(); });
      c.completed = fd.get('completed'); c.status = 'Awaiting acknowledgement';
      for (let i = 0; fd.has('a_text_' + i); i++) {
        const t = fd.get('a_text_' + i).trim(); if (!t) continue;
        S.actions.push({ id: uid('a'), emp: c.emp, checkin: c.id, text: t, owner: fd.get('a_owner_' + i), due: fd.get('a_due_' + i) || S.cycle.end, status: 'Open' });
      }
      S.checkins.push({ id: uid('c'), emp: c.emp, planned: '2027-01-14', completed: '', status: 'Planned', ack: '', well: '', risk: '', support: '', empComment: '', mgrComment: '' });
      log('Completed a check-in with Funke Ajayi');
      notify('employee', 'Your check-in has been recorded. Please acknowledge it.', '#/checkin/' + c.id);
      commit('Check-in completed', 'Funke has been asked to acknowledge it.');
    },
    ackCheckin(fd, f) {
      const c = S.checkins.find(x => x.id === f.dataset.id);
      c.ack = S.today; c.status = 'Completed'; c.empComment = fd.get('empComment').trim();
      log(`Acknowledged the ${MON[d8(c.planned).getUTCMonth()]} check-in`, 'e1');
      commit('Check-in acknowledged');
    },
    correction(fd, f) {
      const c = S.checkins.find(x => x.id === f.dataset.id);
      (c.corrections = c.corrections || []).push({ date: S.today, by: me(), text: fd.get('t').trim() });
      log(`Added a correction to the ${MON[d8(c.planned).getUTCMonth()]} check-in`);
      ui.modal = null; renderModal(); commit('Correction added');
    },
    need(fd, f) {
      const emp = f.dataset.emp, x = S.idp[emp], type = fd.get('type');
      const err = m => { document.getElementById('need-err').textContent = m; };
      const n = { id: f.dataset.id || uid('n'), type, title: (fd.get('title') || '').trim(), description: (fd.get('description') || '').trim() };
      if (type !== 'Not applicable') n.cadence = fd.get('cadence');
      if (type === 'Developmental') Object.assign(n, { function: fd.get('function').trim(), expected: fd.get('expected').trim(), intervention: fd.get('intervention'), measure: fd.get('measure').trim() });
      if (type !== 'Not applicable' && (!n.title || !n.description)) return err('Add the need and why it is needed.');
      if (type === 'Developmental' && (!n.function || !n.expected || !n.measure)) return err('Developmental needs also need a function, an expected result and how it will be measured.');
      if (type === 'Not applicable' && x.needs.some(y => y.type !== 'Not applicable' && y.id !== n.id)) return err('Remove the other needs first: not applicable means no need this cycle.');
      if (type !== 'Not applicable' && x.needs.some(y => y.type === 'Not applicable')) x.needs = x.needs.filter(y => y.type !== 'Not applicable');
      const i = x.needs.findIndex(y => y.id === n.id);
      if (i >= 0) x.needs[i] = n; else x.needs.push(n);
      if (!['Draft', 'Needs Changes'].includes(x.status)) x.editedAfter = true;
      x.history.push({ at: S.today, by: me(), what: `${i >= 0 ? 'Edited' : 'Added'} ${type.toLowerCase()} need${n.title ? ` "${n.title}"` : ''}${x.editedAfter ? ` after ${x.status === 'Documented' ? 'HR documented the plan' : 'it reached HR'}` : ''}` });
      if (x.editedAfter) notify('hr', `${P('m1').name} edited ${P(emp).name}'s development plan after it reached HR.`, '#/idp/' + emp);
      ui.modal = null; renderModal(); commit(i >= 0 ? 'Need updated' : 'Need added');
    },
    plSendBack(fd, f) {
      const x = S.idp[f.dataset.emp];
      x.status = 'Needs Changes'; x.plNote = fd.get('note').trim(); x.hrNote = '';
      x.history.push({ at: S.today, by: me(), what: 'Sent back: ' + x.plNote });
      log(`Sent back ${P(f.dataset.emp).name}'s development plan`);
      notify('manager', `Changes are needed on ${P(f.dataset.emp).name}'s development plan before it can move forward.`, '#/idp/' + f.dataset.emp);
      ui.modal = null; renderModal(); commit('Sent back to the manager', 'Status is now Needs Changes.');
    },
    hrDecide(fd, f) {
      const emp = f.dataset.emp, x = S.idp[emp], dec = fd.get('decision'), note = fd.get('note').trim();
      if (dec !== 'Document' && !note) { document.getElementById('hr-err').textContent = 'Add a note so the manager or Pillar Lead knows why.'; return; }
      const who = ['employee', 'manager', 'pillarLead'];
      if (dec === 'Document') { x.status = 'Documented'; x.documented = S.today; notify(who, `${P(emp).name}'s individual development plan has been documented with HR.`, '#/idp/' + emp);
        x.needs.filter(n => n.type !== 'Not applicable').forEach(n => S.tracked.push(Object.assign({}, n, { id: uid('t'), emp, plan: S.cycle.name, created: S.today, duration: null, start: null, stage: 'Duration to set', reviews: [], setup: {} }))); }
      if (dec === 'Tentative') { x.status = 'Tentative'; notify('manager', `HR has put ${P(emp).name}'s development plan in tentative: ${note}`, '#/idp/' + emp); }
      if (dec === 'Recommend') { x.status = 'Needs Changes'; x.hrNote = note; x.plNote = ''; notify('manager', `HR recommends a different approach for ${P(emp).name}: ${note}`, '#/idp/' + emp); }
      if (dec === 'Send back') { x.status = 'With Pillar Lead'; x.hrReturns++; x.hrReturnNote = note; notify('pillarLead', `HR sent back ${P(emp).name}'s development plan: ${note}`, '#/idp/' + emp); }
      if (dec === 'Reject') { x.status = 'Rejected'; notify(['manager', 'pillarLead'], `HR rejected ${P(emp).name}'s development plan: ${note}`, '#/idp/' + emp); }
      x.history.push({ at: S.today, by: me(), what: `${dec === 'Document' ? 'Documented for planning' : dec === 'Send back' ? `Sent back to the Pillar Lead (${x.hrReturns} of ${S.settings.hrReturnLimit})` : dec}${note ? ': ' + note : ''}` });
      log(`HR decision on ${P(emp).name}'s development plan: ${dec}`);
      ui.modal = null; renderModal(); commit('Decision recorded', `Status is now ${x.status}.`);
    },
    addAch(fd) {
      const cat = fd.get('cat'), err = m => { document.getElementById('ach-err').textContent = m; };
      if (!cat) return err('Choose a section.');
      const a = { id: uid('oa'), cat, date: S.today };
      ACH[cat].fields.forEach(k => { a[k] = String(fd.get(k) || '').trim(); });
      const file = fd.get('evidence'); a.evidence = file && file.name ? file.name : '';
      if (!a.contribution) return err('Add the contribution or key achievements.');
      if (ACH[cat].fields.includes('project') && !a.project) return err('Add the client or project.');
      const ap = S.appraisals.e1; (ap.other = ap.other || []).push(a);
      log(`Added an other key achievement (${ACH[cat].name})`);
      commit('Achievement added', ACH[cat].name);
    },
    setDuration(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id), dur = Number(fd.get('duration'));
      if ((CADENCE[t.cadence].months || 0) > dur) { document.getElementById('dur-err').textContent = `A ${t.cadence.toLowerCase()} cadence needs at least ${monthsTxt(CADENCE[t.cadence].months)}.`; return; }
      t.duration = dur; t.setup.hr = { by: me(), date: S.today, duration: dur }; delete t.setup.lm; delete t.setup.pl; t.stage = 'Duration with line manager';
      log(`Set ${monthsTxt(dur)} for "${t.title}" (${P(t.emp).name})`);
      notify('manager', `HR set ${monthsTxt(dur)} for ${P(t.emp).name}'s need "${t.title}". Please approve it.`, '#/need/' + t.id);
      commit('Duration set', `Sent to ${P(P(t.emp).manager).name} to approve.`);
    },
    returnDuration(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id);
      t.setup.returned = { by: me(), date: S.today, note: fd.get('note').trim() }; t.stage = 'Duration to set';
      log(`Asked HR to change the duration for "${t.title}" (${P(t.emp).name})`);
      notify('hr', `${P(me()).name} asked HR to change the duration for ${P(t.emp).name}'s need "${t.title}".`, '#/need/' + t.id);
      ui.modal = null; renderModal(); commit('Sent back to HR');
    },
    requestExt(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id);
      t.ext = { months: Number(fd.get('months')), reason: fd.get('reason').trim(), by: me(), date: S.today, stage: 'With Pillar Lead' };
      log(`Requested a ${monthsTxt(t.ext.months)} extension for "${t.title}" (${P(t.emp).name})`);
      notify('pillarLead', `${P(me()).name} requested ${monthsTxt(t.ext.months)} more for ${P(t.emp).name}'s need "${t.title}".`, '#/need/' + t.id);
      ui.modal = null; renderModal(); commit('Extension requested', 'Sent to the Pillar Lead.');
    },
    plExt(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id), dec = fd.get('decision'), comment = fd.get('comment').trim();
      if (dec === 'Decline' && !comment) { document.getElementById('ext-err').textContent = 'Add a comment so the line manager knows why.'; return; }
      if (dec === 'Approve') {
        t.ext.pl = { by: me(), date: S.today, comment }; t.ext.stage = 'With HR';
        notify('hr', `Extend ${P(t.emp).name}'s need "${t.title}" by ${monthsTxt(t.ext.months)}? The Pillar Lead has approved it.`, '#/need/' + t.id);
      } else {
        (t.extensions = t.extensions || []).push(Object.assign({}, t.ext, { declined: { role: 'the Pillar Lead', by: me(), date: S.today, note: comment } })); t.ext = null;
        notify('manager', `The Pillar Lead declined the extension for ${P(t.emp).name}'s need "${t.title}".`, '#/need/' + t.id);
      }
      log(`${dec === 'Approve' ? 'Approved' : 'Declined'} the extension request for "${t.title}" (${P(t.emp).name})`);
      commit(dec === 'Approve' ? 'Sent to HR' : 'Extension declined');
    },
    hrExt(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id), dec = fd.get('decision'), note = fd.get('note').trim(), months = Number(fd.get('months'));
      if (dec === 'Decline' && !note) { document.getElementById('ext-err').textContent = 'Add a note so the line manager and Pillar Lead know why.'; return; }
      const done = Object.assign({}, t.ext);
      if (dec === 'Extend') {
        done.hr = { by: me(), date: S.today, months }; t.duration += months;
        if (t.emp === 'e1') notify('employee', `HR extended your need "${t.title}" to ${fmt(needEnd(t))}.`, '#/need/' + t.id);
        notify(['manager', 'pillarLead'], `HR extended ${P(t.emp).name}'s need "${t.title}" by ${monthsTxt(months)}, to ${fmt(needEnd(t))}.`, '#/need/' + t.id);
      } else {
        done.declined = { role: 'HR', by: me(), date: S.today, note };
        notify(['manager', 'pillarLead'], `HR declined the extension for ${P(t.emp).name}'s need "${t.title}".`, '#/need/' + t.id);
      }
      (t.extensions = t.extensions || []).push(done); t.ext = null;
      log(`${dec === 'Extend' ? `Extended "${t.title}" by ${monthsTxt(months)}` : `Declined the extension for "${t.title}"`} (${P(t.emp).name})`);
      commit(dec === 'Extend' ? 'Duration extended' : 'Extension declined', dec === 'Extend' ? `Now runs to ${fmt(needEnd(t))}.` : '');
    },
    closeOut(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id);
      t.stage = 'With line manager';
      t.closeout = { submitted: S.today, evidence: fd.get('evidence').trim(), evidenceKind: fd.get('kind'), allReviews: !!fd.get('allReviews'), implementation: fd.get('implementation').trim() };
      log(`Submitted a close-out for "${t.title}"`, t.emp);
      notify('manager', `${P(t.emp).name} closed out "${t.title}". Your one-month observation runs to ${fmt(obsEnd(t))}.`, '#/need/' + t.id);
      ui.modal = null; renderModal(); commit('Close-out submitted', `Tari observes for a month, until ${fmt(obsEnd(t))}.`);
    },
    lmAssess(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id);
      t.closeout.lm = { date: S.today, evidenceOk: !!fd.get('evidenceOk'), reviewsOk: !!fd.get('reviewsOk'), implemented: fd.get('implemented'), comment: fd.get('comment').trim() };
      t.stage = 'With Pillar Lead';
      log(`Assessed the close-out of "${t.title}" for ${P(t.emp).name}: ${t.closeout.lm.implemented === 'Yes' ? 'implemented' : 'not implemented'}`);
      notify('pillarLead', `${P(t.emp).name}'s close-out of "${t.title}" is ready for your comment.`, '#/need/' + t.id);
      commit('Submitted to the Pillar Lead');
    },
    plClose(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id);
      t.closeout.pl = { date: S.today, comment: fd.get('comment').trim() }; t.stage = 'With HR';
      log(`Commented on the close-out of "${t.title}" for ${P(t.emp).name}`);
      notify('hr', `${P(t.emp).name}'s close-out of "${t.title}" is ready for a decision.`, '#/need/' + t.id);
      if (t.emp === 'e1') notify('employee', `Your development need "${t.title}" has been submitted to HR.`, '#/need/' + t.id);
      commit('Submitted to HR');
    },
    hrClose(fd, f) {
      const t = S.tracked.find(x => x.id === f.dataset.id), dec = fd.get('decision'), note = fd.get('note').trim();
      if (dec === 'Not approved' && !note) { document.getElementById('hrc-err').textContent = 'Add a note on how HR will follow this up.'; return; }
      t.closeout.hr = { date: S.today, decision: dec, note };
      if (dec === 'Approved') {
        t.stage = 'Closed out';
        if (t.emp === 'e1') notify('employee', `Email: your development need "${t.title}" has been approved by HR and closed out.`, '#/need/' + t.id, true);
        notify(['manager', 'pillarLead'], `HR approved and closed out "${t.title}" for ${P(t.emp).name}.`, '#/need/' + t.id);
      } else {
        t.stage = 'HR follow-up';
        if (t.emp === 'e1') notify('employee', `Your development need "${t.title}" is with HR. HR will reach out to you.`, '#/need/' + t.id);
        notify(['manager', 'pillarLead'], `HR did not approve the close-out of "${t.title}" for ${P(t.emp).name} and will follow up offline.`, '#/need/' + t.id);
      }
      log(`HR ${dec === 'Approved' ? 'approved and closed out' : 'did not approve'} "${t.title}" for ${P(t.emp).name}`);
      commit(dec === 'Approved' ? 'Closed out' : 'Marked for HR follow-up', dec === 'Approved' ? `${first(t.emp)} has been emailed.` : `${first(t.emp)} only sees that HR will reach out.`);
    },
    closeAction(fd, f) {
      const a = S.actions.find(x => x.id === f.dataset.id);
      a.status = f.dataset.status; a.reason = fd.get('reason').trim();
      log(`Closed action "${a.text}": ${a.reason}`);
      ui.modal = null; renderModal(); commit('Action closed');
    },
    settings(fd) {
      const s = S.settings, before = JSON.stringify(s);
      s.onTrack = Math.max(1, Number(fd.get('onTrack'))); s.attention = Math.min(s.onTrack - 1, Number(fd.get('attention')));
      s.staleDays = Number(fd.get('staleDays')); s.hrReturnLimit = Number(fd.get('hrReturnLimit'));
      s.checkinFrequency = fd.get('checkinFrequency'); s.snapshotFrequency = fd.get('snapshotFrequency');
      if (JSON.stringify(s) !== before) log(`Changed cycle settings: On Track ${s.onTrack}%, Needs Attention ${s.attention}%, stale after ${s.staleDays} days, check-ins ${s.checkinFrequency.toLowerCase()}`);
      commit('Settings saved', 'Statuses have been recalculated.');
    },
  };

  /* ---------- render ---------- */
  function route() {
    const [, a, b] = (location.hash || '#/home').split('/');
    switch (a) {
      case 'team': return [viewTeam(), '#/team'];
      case 'record': return [viewRecord(b), is('employee') ? '#/record/e1' : '#/team'];
      case 'goal': return [viewGoal(b), is('employee') ? '#/record/e1' : '#/team'];
      case 'checkins': return [viewCheckins(), '#/checkins'];
      case 'checkin': return [viewCheckin(b), '#/checkins'];
      case 'appraisal': return [b ? viewAppraisal(b) : viewAppraisals(), is('employee') ? '#/appraisal/e1' : '#/appraisal'];
      case 'idp': return [b ? viewIdp(b) : viewIdps(), is('employee') ? '#/idp/e1' : '#/idp'];
      case 'needs': return [viewNeeds(), is('employee') ? '#/idp/e1' : '#/needs'];
      case 'need': return [viewNeed(b), is('employee') ? '#/idp/e1' : '#/needs'];
      case 'planning': return [viewPlanning(), '#/planning'];
      case 'notifications': return [viewNotifications(), ''];
      case 'settings': return [viewSettings(), '#/settings'];
      case 'audit': return [viewAudit(), '#/audit'];
      default: return [viewHome(), '#/home'];
    }
  }
  function render() {
    const [html, active] = route();
    document.getElementById('app').innerHTML = shell(html, active);
    document.getElementById('dock').innerHTML = `<span class="overline">Prototype</span>${S.phase === 'monitoring' ? '<button class="btn sm" data-act="openReviewModal">Open Review</button>' : ''}<button class="btn sm" data-act="reset">Reset demo</button>`;
    document.title = 'pcl. One · ' + (document.querySelector('main h1')?.textContent.replace(/\.$/, '') || 'Prototype');
    renderToast();
  }
  function renderModal() { document.getElementById('modal').innerHTML = ui.modal || ''; }
  let toastTimer;
  function renderToast() {
    const el = document.getElementById('toast');
    if (!ui.toast) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="toast" role="status">${ic('check')}<div><b>${esc(ui.toast.msg)}</b>${ui.toast.sub ? `<span>${esc(ui.toast.sub)}</span>` : ''}</div></div>`;
    ui.toast = null; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.innerHTML = ''; }, 5000);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    if (t && ACT[t.dataset.act]) { if (t.dataset.act !== 'closeModalScrim') e.preventDefault(); ACT[t.dataset.act](t.dataset, t, e); return; }
    const row = e.target.closest('tr[data-href]');
    if (row && !e.target.closest('a,button,select')) go(row.dataset.href);
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-form]');
    if (!f) return; e.preventDefault();
    FORM[f.dataset.form](new FormData(f), f, e.submitter);
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'persona') { S.persona = t.value; save(); location.hash = '#/home'; render(); window.scrollTo(0, 0); return; }
    if (t.id === 'f-pillar') { ui.idpFilter.pillar = t.value; render(); return; }
    if (t.id === 'f-status') { ui.idpFilter.status = t.value; render(); return; }
    if (t.id === 'f-need') { ui.needFilter = t.value; render(); return; }
    if (t.id === 'ach-cat') {
      const keep = ACH[t.value].fields;
      document.getElementById('ach-fields').hidden = false;
      document.querySelectorAll('.ach-f').forEach(el => { const on = keep.includes(el.dataset.f); el.hidden = !on; el.querySelectorAll('input,select,textarea').forEach(i => { i.disabled = !on; }); });
      return;
    }
    if (t.id === 'ach-file') { document.getElementById('ach-file-name').textContent = t.files[0] ? t.files[0].name : 'No file chosen'; return; }
    if (t.name === 'duration' && t.closest('form[data-form="setDuration"]')) {
      const tr = S.tracked.find(x => x.id === t.closest('form').dataset.id), n = reviewsNeeded(t.value, tr.cadence);
      document.getElementById('dur-reviews').textContent = CADENCE[tr.cadence].months > Number(t.value) ? `A ${tr.cadence.toLowerCase()} cadence needs a longer duration.` : `That is ${n} ${tr.cadence.toLowerCase()} review${n === 1 ? '' : 's'} for ${first(tr.emp)} to tick.`;
      return;
    }
    if (t.classList.contains('act-status')) {
      const a = S.actions.find(x => x.id === t.dataset.id);
      if (t.value === 'Closed - no longer required') {
        const v = t.value; t.value = a.status;
        return modal('Close this action.', `<p class="muted" style="margin:0 0 16px;font-size:14px">${esc(a.text)}</p><label class="field"><span>Why is it no longer required?</span><textarea name="reason" required></textarea></label>`,
          `${cancel}<button class="btn primary">Close action</button>`, { name: 'closeAction', data: { id: a.id, status: v } });
      }
      a.status = t.value; a.reason = ''; log(`Set action "${a.text}" to ${a.status}`);
      return commit('Action updated');
    }
    if (t.dataset.kpi) {
      const ap = S.appraisals.e1, role = ap.stage;
      ((ap.reviews[t.dataset.kpi] = ap.reviews[t.dataset.kpi] || {})[role] = ap.reviews[t.dataset.kpi][role] || {}).rating = Number(t.value);
      save(); const y = window.scrollY; render(); window.scrollTo(0, y);
      document.querySelector(`input[name="r_${t.dataset.kpi}"][value="${t.value}"]`)?.focus();
      return;
    }
    if (t.name === 'type' && t.closest('form[data-form="need"]')) {
      document.getElementById('dev-fields').hidden = t.value !== 'Developmental';
      document.getElementById('need-main').hidden = t.value === 'Not applicable';
      document.getElementById('type-help').textContent = { Support: 'Help needed now, such as equipment or workload support.', Developmental: 'Something to grow, such as a course or a new skill.', 'Not applicable': 'There is no development need for this person this cycle.' }[t.value];
    }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.kpiComment) {
      const ap = S.appraisals.e1, role = ap.stage;
      ((ap.reviews[t.dataset.kpiComment] = ap.reviews[t.dataset.kpiComment] || {})[role] = ap.reviews[t.dataset.kpiComment][role] || {}).comment = t.value;
      save();
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ui.modal) ACT.closeModal(); });
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
  render();
})();
