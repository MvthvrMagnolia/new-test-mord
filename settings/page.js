/* Settings page, decluttered, built from pclOne components (window.PclOne). */
(function () {
  var X = window.PclOne, h = React.createElement, useState = React.useState;

  var KEY = 'pclone-settings-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function store(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }

  function Password() {
    var o = useState(false), open = o[0], setOpen = o[1];
    var f = useState({ cur: '', next: '', confirm: '' }), v = f[0], setV = f[1];
    var e = useState({}), errs = e[0], setErrs = e[1];
    var s = useState(false), show = s[0], setShow = s[1];
    var set = function (k) { return function (ev) { var x = ev.target.value; setV(function (p) { var n = Object.assign({}, p); n[k] = x; return n; }); }; };
    function reset() { setV({ cur: '', next: '', confirm: '' }); setErrs({}); setShow(false); setOpen(false); }
    function submit(ev) {
      ev.preventDefault();
      var bad = {};
      if (!v.cur) bad.cur = 'Enter your current password.';
      if (!(v.next.length >= 8 && /[a-z]/i.test(v.next) && /\d/.test(v.next))) bad.next = 'Use at least 8 characters, with a letter and a number.';
      else if (v.confirm !== v.next) bad.confirm = 'The passwords do not match.';
      setErrs(bad);
      if (Object.keys(bad).length) return;
      reset();
      X.toast.success('Password updated');
    }
    var type = show ? 'text' : 'password';
    return h('section', { className: 'st-block' },
      h('div', { className: 'st-row' },
        h(X.SectionHeader, { title: 'Password.', description: 'Last changed 3 months ago.' }),
        !open && h(X.Button, { variant: 'secondary', onClick: function () { setOpen(true); } }, 'Change password')),
      open && h('form', { className: 'st-form', onSubmit: submit, noValidate: true },
        h(X.TextField, { label: 'Current password', type: type, value: v.cur, onChange: set('cur'), error: errs.cur, autoComplete: 'current-password' }),
        h(X.TextField, { label: 'New password', type: type, value: v.next, onChange: set('next'), error: errs.next, hint: errs.next ? null : 'At least 8 characters, with a letter and a number', autoComplete: 'new-password' }),
        h(X.TextField, { label: 'Confirm new password', type: type, value: v.confirm, onChange: set('confirm'), error: errs.confirm, autoComplete: 'new-password' }),
        h(X.Checkbox, { label: 'Show passwords', checked: show, onChange: function (x) { setShow(typeof x === 'boolean' ? x : x.target.checked); } }),
        h('div', { className: 'st-actions' },
          h(X.Button, { type: 'submit' }, 'Update password'),
          h(X.Button, { type: 'button', variant: 'ghost', onClick: reset }, 'Cancel'))));
  }

  function Notifications() {
    var s = useState(function () { return load().notify || 'grouped'; }), mode = s[0], setMode = s[1];
    return h('section', { className: 'st-block' },
      h(X.SectionHeader, { title: 'Notifications.', description: 'How KPI and appraisal updates reach you, in the app and by email.' }),
      h(X.RadioGroup, { value: mode, onChange: function (m) { setMode(m); store({ notify: m }); X.toast.success('Notifications saved'); },
        options: [
          { value: 'grouped', label: 'Grouped (firm default)', description: 'One notice when a whole step is complete' },
          { value: 'each', label: 'Each update', description: 'A notice every time a KPI or appraisal moves' }
        ] }),
      h('p', { className: 'st-muted' }, 'Anything you need to act on, like a KPI sent back, always arrives straight away.'));
  }

  function App() {
    var nav = useState('settings');
    return h('div', { className: 'st-shell' },
      h('div', { className: 'st-side' }, h(X.Sidebar, {
        value: nav[0], onChange: nav[1],
        items: [{ id: 'home', label: 'Home', icon: 'home' }, { id: 'goals', label: 'My goals', icon: 'chart' }, { id: 'checkins', label: 'Check-ins', icon: 'calendar' }, { id: 'appraisal', label: 'Appraisal', icon: 'file' }, { id: 'idp', label: 'Development plan', icon: 'briefcase' }, { id: 'settings', label: 'Settings', icon: 'settings' }],
        footer: h('div', { className: 'pc-row', style: { gap: 12 } }, h(X.Avatar, { name: 'Funke Ajayi', size: 32 }),
          h('div', { style: { display: 'flex', flexDirection: 'column' } }, h('span', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 500 } }, 'Funke Ajayi'), h('span', { style: { fontSize: 12, lineHeight: '16px', color: 'var(--ink-muted)' } }, 'Senior Associate')))
      })),
      h('main', { className: 'st-main' },
        h('div', { className: 'st-mobile-logo' }, h(X.Logo, { variant: 'product', height: 24 })),
        h(X.SectionHeader, { size: 'lg', as: 'h1', title: 'Settings.', description: 'Manage your account.' }),
        h(Password), h(Notifications)),
      h(X.Toaster, null));
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
