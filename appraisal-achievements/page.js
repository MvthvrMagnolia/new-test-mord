/* Appraisal page with the Other key achievements card, built from pclOne components (window.PclOne). */
(function () {
  var X = window.PclOne, h = React.createElement, useState = React.useState, useRef = React.useRef;

  // Sections and columns come from the firm's appraisal form.
  var SECTIONS = {
    delivery: { name: 'Delivery', cols: ['project', 'duration', 'role', 'contribution', 'objectives'] },
    people: { name: 'Business & People Management', cols: ['area', 'contribution'] },
    knowledge: { name: 'Knowledge Development and Innovation', cols: ['contribution'] },
    client: { name: 'Client Development (revenue generation on/off project)', cols: ['project', 'duration', 'role', 'contribution', 'sales', 'sellon'] }
  };
  var LABELS = { project: 'Client / project', duration: 'Duration', role: 'Role', area: 'Role', contribution: 'Contribution / key achievements', objectives: 'Achievement of objectives', sales: 'Sales (direct / indirect)', sellon: 'Extend / sell-on' };
  var AREAS = ['Self Development', 'Colleagues Development', 'Talent Recruitment', 'Business Management'];
  var REQUIRED = { project: 'Add the client or project.', contribution: 'Add the contribution or key achievements.' };

  var KPIS = [
    { title: 'Achieve monthly sales of ₦50,000,000.', eyebrow: 'Monthly · CRM sales report', weight: 25, status: ['danger', 'Off track'], result: '₦33.0m · 66%' },
    { title: 'Maintain a client satisfaction score of 85%.', eyebrow: 'Quarterly · client survey', weight: 40, status: ['success', 'On track'], result: '88% · 104%' },
    { title: 'Deliver 4 product releases each quarter.', eyebrow: 'Quarterly · release log', weight: 35, status: ['warning', 'Needs attention'], result: '2 of 4 · 72%' }
  ];

  var KEY = 'pclone-other-achievements-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function store(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage blocked: keep in memory */ } }

  function AchievementForm(props) {
    var empty = { section: '', project: '', duration: '', role: '', area: AREAS[0], contribution: '', objectives: '', sales: '', sellon: '' };
    var s = useState(empty), f = s[0], setF = s[1];
    var e = useState({}), errs = e[0], setErrs = e[1];
    var ev = useState(null), file = ev[0], setFile = ev[1];
    var fileRef = useRef(null);
    var sec = SECTIONS[f.section];
    var set = function (k) { return function (event) { var v = event.target.value; setF(function (o) { var n = Object.assign({}, o); n[k] = v; return n; }); }; };
    var shown = function (k) { return sec && sec.cols.indexOf(k) >= 0; };

    function submit(event) {
      event.preventDefault();
      var bad = {};
      if (!sec) bad.section = 'Choose a section.';
      else Object.keys(REQUIRED).forEach(function (k) { if (shown(k) && !String(f[k]).trim()) bad[k] = REQUIRED[k]; });
      setErrs(bad);
      if (Object.keys(bad).length) return;
      var item = { id: 'a' + Date.now(), section: f.section, evidence: file };
      sec.cols.forEach(function (k) { item[k] = String(f[k]).trim(); });
      props.onAdd(item);
      setF(Object.assign({}, empty, { section: f.section })); setFile(null); setErrs({});
      if (fileRef.current) fileRef.current.value = '';
      X.toast.success('Achievement added', { description: 'It now shows under ' + sec.name + '.' });
    }

    return h(X.Card, { title: 'Add an achievement.', description: 'Choose the area of the appraisal form it speaks to, then fill in its columns.' },
      h('form', { className: 'oka-form', onSubmit: submit, noValidate: true },
        h(X.Select, { label: 'Section', placeholder: 'Choose a section', value: f.section, onChange: set('section'), error: errs.section,
          options: Object.keys(SECTIONS).map(function (k) { return { value: k, label: SECTIONS[k].name }; }) }),
        sec && h(React.Fragment, null,
          (shown('project') || shown('duration')) && h('div', { className: 'oka-pair' },
            shown('project') && h(X.TextField, { label: LABELS.project, value: f.project, onChange: set('project'), error: errs.project, placeholder: 'e.g. NigerBev Strategy Retreat' }),
            shown('duration') && h(X.TextField, { label: LABELS.duration, value: f.duration, onChange: set('duration'), optional: true, placeholder: 'e.g. 2 months' })),
          shown('role') && h(X.TextField, { label: LABELS.role, value: f.role, onChange: set('role'), optional: true, placeholder: 'e.g. Project Director, Proposal Lead' }),
          shown('area') && h(X.Select, { label: LABELS.area, value: f.area, onChange: set('area'), options: AREAS }),
          h(X.Textarea, { label: LABELS.contribution, value: f.contribution, onChange: set('contribution'), error: errs.contribution, rows: 5, hint: 'One achievement per line.' }),
          shown('objectives') && h(X.TextField, { label: LABELS.objectives, value: f.objectives, onChange: set('objectives'), optional: true, placeholder: 'e.g. Met objectives successfully' }),
          (shown('sales') || shown('sellon')) && h('div', { className: 'oka-pair' },
            h(X.TextField, { label: LABELS.sales, value: f.sales, onChange: set('sales'), optional: true, placeholder: 'e.g. ₦38m direct' }),
            h(X.TextField, { label: LABELS.sellon, value: f.sellon, onChange: set('sellon'), optional: true })),
          h('div', { className: 'oka-evidence' },
            h('span', { className: 'oka-label' }, 'Evidence'),
            h('div', { className: 'pc-row' },
              h('input', { ref: fileRef, type: 'file', className: 'pc-sr', tabIndex: -1, 'aria-hidden': 'true', onChange: function (event) { var x = event.target.files[0]; setFile(x ? x.name : null); } }),
              h(X.Button, { type: 'button', variant: 'secondary', iconLeft: 'upload', onClick: function () { fileRef.current.click(); } }, file ? 'Replace evidence' : 'Attach evidence'),
              file ? h(X.Tag, { onRemove: function () { setFile(null); fileRef.current.value = ''; } }, file) : h('span', { className: 'oka-muted' }, 'A file such as a report, email or client feedback'))),
          h('div', null, h(X.Button, { type: 'submit', iconLeft: 'plus' }, 'Add achievement')))));
  }

  function SectionTable(props) {
    var sec = SECTIONS[props.id];
    var cols = sec.cols.map(function (k) {
      return { key: k, label: LABELS[k], render: function (r) { return k === 'contribution' ? h('div', { className: 'oka-lines' }, r[k]) : (r[k] || '—'); } };
    });
    cols.push({ key: 'evidence', label: 'Evidence', render: function (r) { return r.evidence ? h('span', { className: 'oka-file' }, h(X.Icon, { name: 'file', size: 'sm' }), r.evidence) : h('span', { className: 'oka-muted' }, 'None'); } });
    cols.push({ key: 'remove', label: h('span', { className: 'pc-sr' }, 'Remove'), align: 'right', render: function (r) { return h(X.IconButton, { icon: 'trash', label: 'Remove', size: 'sm', onClick: function () { props.onRemove(r.id); } }); } });
    return h('div', { className: 'oka-group' },
      h('div', { className: 'oka-group-head' }, h('span', { className: 'pc-cap' }, sec.name), h(X.Badge, null, props.rows.length + (props.rows.length === 1 ? ' entry' : ' entries'))),
      h('div', { className: 'oka-table' }, h(X.Table, { columns: cols, rows: props.rows, caption: sec.name })));
  }

  function App() {
    var a = useState(load), list = a[0], setList = a[1];
    var nav = useState('appraisal');
    var update = function (next) { setList(next); store(next); };
    var add = function (item) { update(list.concat([item])); };
    var remove = function (id) {
      var gone = list.filter(function (x) { return x.id === id; })[0];
      update(list.filter(function (x) { return x.id !== id; }));
      X.toast('Achievement removed', { action: { label: 'Undo', onClick: function () { setList(function (cur) { var n = cur.concat([gone]); store(n); return n; }); } } });
    };
    var used = Object.keys(SECTIONS).filter(function (k) { return list.some(function (x) { return x.section === k; }); });

    return h('div', { className: 'oka-shell' },
      h('div', { className: 'oka-side' }, h(X.Sidebar, {
        value: nav[0], onChange: nav[1],
        items: [{ id: 'home', label: 'Home', icon: 'home' }, { id: 'goals', label: 'My goals', icon: 'chart' }, { id: 'checkins', label: 'Check-ins', icon: 'calendar' }, { id: 'appraisal', label: 'Appraisal', icon: 'file' }, { id: 'idp', label: 'Development plan', icon: 'briefcase' }],
        footer: h('div', { className: 'pc-row', style: { gap: 12 } }, h(X.Avatar, { name: 'Funke Ajayi', size: 32 }),
          h('div', { style: { display: 'flex', flexDirection: 'column' } }, h('span', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 500 } }, 'Funke Ajayi'), h('span', { style: { fontSize: 12, lineHeight: '16px', color: 'var(--ink-muted)' } }, 'Senior Associate')))
      })),
      h('main', { className: 'oka-main' },
        h('div', { className: 'oka-mobile-logo' }, h(X.Logo, { variant: 'product', height: 24 })),
        h(X.Breadcrumbs, { items: [{ label: 'Home', href: '#' }, { label: 'Appraisal' }] }),
        h(X.SectionHeader, { size: 'lg', as: 'h1', eyebrow: 'H2 2026 appraisal', title: 'Your appraisal.', description: 'Review period 1 Jul to 31 Dec 2026. Rate each KPI, then add any other key achievements before you submit.', actions: h(X.Badge, { tone: 'info', dot: true }, 'Self-rating') }),
        h(X.Stepper, { current: 0, steps: ['Employee', 'Line manager', 'Pillar Lead', 'Complete'] }),
        h(X.Card, { tone: 'dark', eyebrow: 'Section I · Background', title: 'Funke Ajayi.', description: 'Senior Associate · Client Market Engine · Public Sector. Line manager Tari Benson, Pillar Lead Adaeze Nwosu.' }),

        h('section', { className: 'oka-section' },
          h(X.SectionHeader, { title: 'Performance targets.', description: 'Section II. Your KPIs, with where monitoring closed.' }),
          h('div', { className: 'oka-kpis' }, KPIS.map(function (k, i) {
            return h(X.Card, { key: i, eyebrow: k.eyebrow, title: k.title, description: 'Weight ' + k.weight + '% · result at close ' + k.result,
              footer: h(React.Fragment, null, h(X.Badge, { tone: k.status[0], dot: true }, k.status[1]), h(X.TextLink, null, 'Rate')) });
          }))),

        h('section', { className: 'oka-section' },
          h(X.SectionHeader, { title: 'Other key achievements.', description: 'Other major contributions or work done within the firm, outside the KPIs above.',
            actions: list.length ? h(X.Badge, null, list.length + ' added') : null }),
          list.length
            ? h('div', { className: 'oka-groups' }, used.map(function (k) { return h(SectionTable, { key: k, id: k, rows: list.filter(function (x) { return x.section === k; }), onRemove: remove }); }))
            : h(X.EmptyState, { icon: 'file', title: 'No other achievements yet.', description: 'Choose a section below, such as Delivery, and add what you did.' }),
          h(AchievementForm, { onAdd: add }))),
      h(X.Toaster, null));
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
