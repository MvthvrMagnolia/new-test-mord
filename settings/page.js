/* Settings: two cards, Security and Notifications. Each opens its own view. Built from pclOne components (window.PclOne). */
(function () {
  var X = window.PclOne, h = React.createElement, useState = React.useState;

  var KEY = 'pclone-settings-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function store(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }

  var MODE = { grouped: 'Grouped', each: 'Each update' };

  function Security(p) {
    var f = useState({ cur: '', next: '', confirm: '' }), v = f[0], setV = f[1];
    var e = useState({}), errs = e[0], setErrs = e[1];
    var set = function (k) { return function (ev) { var x = ev.target.value; setV(function (o) { var n = Object.assign({}, o); n[k] = x; return n; }); }; };
    function submit(ev) {
      ev.preventDefault();
      var bad = {};
      if (!v.cur) bad.cur = 'Enter your current password.';
      if (!(v.next.length >= 8 && /[a-z]/i.test(v.next) && /\d/.test(v.next))) bad.next = 'Use at least 8 characters, with a letter and a number.';
      else if (v.confirm !== v.next) bad.confirm = 'The passwords do not match.';
      setErrs(bad);
      if (Object.keys(bad).length) return;
      setV({ cur: '', next: '', confirm: '' });
      X.toast.success('Password updated');
      p.onBack();
    }
    return h('form', { className: 'st-form', onSubmit: submit, noValidate: true },
      h(X.TextField, { label: 'Current password', type: 'password', value: v.cur, onChange: set('cur'), error: errs.cur, autoComplete: 'current-password' }),
      h(X.TextField, { label: 'New password', type: 'password', value: v.next, onChange: set('next'), error: errs.next, hint: errs.next ? null : 'At least 8 characters, with a letter and a number', autoComplete: 'new-password' }),
      h(X.TextField, { label: 'Confirm new password', type: 'password', value: v.confirm, onChange: set('confirm'), error: errs.confirm, autoComplete: 'new-password' }),
      h('div', { className: 'st-actions' },
        h(X.Button, { type: 'submit' }, 'Update password'),
        h(X.Button, { type: 'button', variant: 'ghost', onClick: p.onBack }, 'Cancel')));
  }

  function Notifications(p) {
    return h('div', { className: 'st-form' },
      h(X.RadioGroup, { label: 'Send me', value: p.mode, onChange: function (m) { p.setMode(m); X.toast.success('Notifications updated'); },
        options: [
          { value: 'grouped', label: 'Grouped (firm default)', description: 'One notice when a whole step is complete' },
          { value: 'each', label: 'Each update', description: 'A notice every time a KPI or appraisal moves' }
        ] }),
      h('p', { className: 'st-note' }, 'Anything you need to act on, like a KPI sent back, always arrives straight away.'));
  }

  var VIEWS = {
    security: { title: 'Security.', icon: 'user', description: 'Change the password you sign in with.' },
    notifications: { title: 'Notifications.', icon: 'bell', description: 'How KPI and appraisal updates reach you, in the app and by email.' }
  };

  function App() {
    var nav = useState('settings');
    var v = useState(null), view = v[0], setView = v[1];
    var m = useState(function () { return load().notify || 'grouped'; }), mode = m[0];
    var setMode = function (x) { m[1](x); store({ notify: x }); };
    var back = function () { setView(null); };

    var body = !view
      ? h(React.Fragment, null,
          h(X.SectionHeader, { size: 'lg', as: 'h1', title: 'Settings.', description: 'Manage your account.' }),
          h('div', { className: 'st-cards' },
            h(X.Card, { onClick: function () { setView('security'); }, eyebrow: 'Password', title: 'Security.', description: 'Last changed 12 Aug 2026.',
              footer: h('span', { className: 'st-open' }, h(X.Icon, { name: 'user', size: 'sm' }), 'Change password', h(X.Icon, { name: 'chevron-right', size: 'sm' })) }),
            h(X.Card, { onClick: function () { setView('notifications'); }, eyebrow: 'Updates', title: 'Notifications.', description: MODE[mode] + (mode === 'grouped' ? ', the firm default.' : '.'),
              footer: h('span', { className: 'st-open' }, h(X.Icon, { name: 'bell', size: 'sm' }), 'Choose how', h(X.Icon, { name: 'chevron-right', size: 'sm' })) })))
      : h(React.Fragment, null,
          h(X.Breadcrumbs, { items: [{ label: 'Settings', onClick: function (e) { e.preventDefault(); back(); } }, { label: view === 'security' ? 'Security' : 'Notifications' }] }),
          h(X.SectionHeader, { size: 'lg', as: 'h1', title: VIEWS[view].title, description: VIEWS[view].description }),
          view === 'security' ? h(Security, { onBack: back }) : h(Notifications, { mode: mode, setMode: setMode }));

    return h('div', { className: 'st-shell' },
      h('div', { className: 'st-side' }, h(X.Sidebar, {
        value: nav[0], onChange: function (id) { nav[1](id); if (id === 'settings') back(); },
        items: [{ id: 'home', label: 'Home', icon: 'home' }, { id: 'goals', label: 'My goals', icon: 'chart' }, { id: 'checkins', label: 'Check-ins', icon: 'calendar' }, { id: 'appraisal', label: 'Appraisal', icon: 'file' }, { id: 'idp', label: 'Development plan', icon: 'briefcase' }, { id: 'settings', label: 'Settings', icon: 'settings' }],
        footer: h('div', { className: 'pc-row', style: { gap: 12 } }, h(X.Avatar, { name: 'Funke Ajayi', size: 32 }),
          h('div', { style: { display: 'flex', flexDirection: 'column' } }, h('span', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 500 } }, 'Funke Ajayi'), h('span', { style: { fontSize: 12, lineHeight: '16px', color: 'var(--ink-muted)' } }, 'Senior Associate')))
      })),
      h('main', { className: 'st-main' },
        h('div', { className: 'st-mobile-logo' }, h(X.Logo, { variant: 'product', height: 24 })),
        body),
      h(X.Toaster, null));
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
