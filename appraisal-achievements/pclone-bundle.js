/* @ds-bundle: {"format":4,"namespace":"PclOne","components":[{"name":"Logo"},{"name":"SectionHeader"},{"name":"Icon"},{"name":"Button"},{"name":"IconButton"},{"name":"TextLink"},{"name":"TextField"},{"name":"Textarea"},{"name":"Select"},{"name":"SearchField"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"Toast"},{"name":"Alert"},{"name":"Badge"},{"name":"Tag"},{"name":"Tooltip"},{"name":"ProgressBar"},{"name":"Spinner"},{"name":"Skeleton"},{"name":"EmptyState"},{"name":"Modal"},{"name":"Menu"},{"name":"TopNav"},{"name":"Sidebar"},{"name":"Tabs"},{"name":"Breadcrumbs"},{"name":"Pagination"},{"name":"Stepper"},{"name":"Card"},{"name":"StatCard"},{"name":"Table"},{"name":"Avatar"},{"name":"Accordion"}]} */
(function () {
  var React = window.React, h = React.createElement, F = React.Fragment;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  function omit(p, keys) { var o = {}; for (var k in p) if (keys.indexOf(k) < 0) o[k] = p[k]; return o; }
  var uid = 0;
  function useId(id) { var r = useRef(id || "pc-" + (++uid)); return r.current; }
  function useControlled(value, def, onChange) {
    var s = useState(def), ctrl = value !== undefined;
    return [ctrl ? value : s[0], function (v) { if (!ctrl) s[1](v); if (onChange) onChange(v); }];
  }

  /* Logo assets copied from the Phillips Consulting system. */
  var LOGO = {
    wordmark: { ink: "/_blob/c2e0f0fc86c6e8ee4d580c730c955162", white: "/_blob/16832f718962a85941c9fdcb8a70a537" },
    identifier: { ink: "/_blob/c7702d6785e4291a2923c668d54963d0", white: "/_blob/ee988ab93470f56817411b1de387a499" }
  };

  /* ── Icons: 24px grid, 1.5px stroke, square caps and mitred joins to match the brand's squareness. ── */
  var P = {
    check: "M5 12.5l4.5 4.5L19 7.5", x: "M6 6l12 12M18 6L6 18", plus: "M12 5v14M5 12h14", minus: "M5 12h14",
    "chevron-right": "M9 5l7 7-7 7", "chevron-left": "M15 5l-7 7 7 7", "chevron-down": "M5 9l7 7 7-7", "chevron-up": "M5 15l7-7 7 7",
    "arrow-right": "M4 12h16M14 6l6 6-6 6", "arrow-up": "M12 20V4M6 10l6-6 6 6", "arrow-down": "M12 4v16M6 14l6 6 6-6",
    search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20",
    info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5",
    success: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l2.7 2.7L16 9.8",
    warning: "M12 3.5l9.5 17h-19L12 3.5zM12 10v4.5M12 17.2v.3",
    danger: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6",
    home: "M4 10.5L12 4l8 6.5V20h-5.5v-6h-5v6H4z", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    folder: "M3.5 6.5h6l2 2h9v11h-17z", users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.7.8 2.7 2.6 3 5.2",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6",
    chart: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3M20 16V6", file: "M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12.5h6M9 16h6",
    calendar: "M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7", bell: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5h4",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1",
    upload: "M12 15.5V4M7 9l5-5 5 5M4 15v5h16v-5", download: "M12 4v11.5M7 10.5l5 5 5-5M4 15v5h16v-5",
    edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
    more: "M5 12h.01M12 12h.01M19 12h.01", menu: "M4 7h16M4 12h16M4 17h16", filter: "M4 5h16l-6 7.5V19l-4 1.5v-8z",
    eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    logout: "M15 4h5v16h-5M10 8l-4 4 4 4M6 12h10", link: "M10 14l4-4M8.5 11.5L6 14a3.5 3.5 0 0 0 5 5l2.5-2.5M15.5 12.5L18 10a3.5 3.5 0 0 0-5-5l-2.5 2.5",
    mail: "M3.5 5.5h17v13h-17zM3.5 6l8.5 7 8.5-7", briefcase: "M3.5 8h17v12h-17zM9 8V5h6v3M3.5 13h17", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2"
  };
  function Icon(p) {
    var d = P[p.name] || P.info, dot = p.name === "more";
    return h("svg", { className: cx("pc-icon", p.size === "sm" && "pc-icon-sm", p.className), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: dot ? 2.5 : 1.5, strokeLinecap: dot ? "round" : "square", strokeLinejoin: "miter", "aria-hidden": p.label ? undefined : true, role: p.label ? "img" : undefined, "aria-label": p.label, style: p.style },
      h("path", { d: d }));
  }
  Icon.names = Object.keys(P);

  /* ── Brand ── */
  function Logo(p) {
    var variant = p.variant || "wordmark", height = p.height || (variant === "identifier" ? 28 : 20);
    var tone = p.tone || "auto";
    var src = LOGO[variant === "product" ? "identifier" : variant];
    var imgs = tone === "auto"
      ? [h("img", { key: "i", className: "pc-logo-ink", src: src.ink, alt: "" }), h("img", { key: "w", className: "pc-logo-white", src: src.white, alt: "" })]
      : [h("img", { key: "x", src: src[tone === "white" ? "white" : "ink"], alt: "", style: { display: "block" } })];
    var label = variant === "product" ? "pclOne" : variant === "identifier" ? "pcl." : "Phillips Consulting.";
    return h(p.href ? "a" : "span", { className: cx("pc-logo", p.className), href: p.href, "aria-label": label, role: p.href ? undefined : "img", style: { height: height, color: tone === "white" ? "#ffffff" : tone === "ink" ? "#231f20" : undefined } },
      h("span", { style: { height: "100%", display: "flex" } }, imgs),
      variant === "product" && h(F, null, h("span", { className: "pc-logo-rule" }), h("span", { className: "pc-logo-product", style: { fontSize: Math.round(height * 0.82) } }, p.product || "One")));
  }

  function SectionHeader(p) {
    return h("header", { className: "pc-sh" },
      h("div", { className: "pc-sh-text" },
        p.eyebrow && h("span", { className: "pc-cap" }, p.eyebrow),
        h(p.as || "h2", { className: cx("pc-sh-title", p.size === "lg" && "pc-lg") }, p.title),
        p.dash !== false && h("span", { className: "pc-sh-dash", "aria-hidden": true }),
        p.description && h("p", { className: "pc-sh-desc" }, p.description)),
      p.actions && h("div", { className: "pc-row" }, p.actions));
  }

  /* ── Actions ── */
  function Spinner(p) {
    var s = p.size || 20;
    return h("span", { className: "pc-spinner", role: p.label ? "status" : undefined, "aria-label": p.label, style: { width: s, height: s } });
  }
  function Button(p) {
    var v = p.variant || "primary", size = p.size || "md";
    var rest = omit(p, ["variant", "size", "iconLeft", "iconRight", "loading", "block", "className", "children", "href"]);
    var ic = function (n) { return n ? h(Icon, { name: n, size: size === "sm" ? "sm" : undefined }) : null; };
    var inner = [ic(p.iconLeft), p.children != null ? h("span", { key: "l" }, p.children) : null, ic(p.iconRight), p.loading ? h(Spinner, { key: "s", size: 18 }) : null];
    return h(p.href ? "a" : "button", Object.assign(p.href ? { href: p.href } : { type: "button" }, rest, {
      className: cx("pc-btn", "pc-btn-" + v, size !== "md" && "pc-btn-" + size, p.block && "pc-btn-block", p.className),
      "aria-busy": p.loading ? "true" : undefined, disabled: p.href ? undefined : p.disabled, onClick: p.loading ? function (e) { e.preventDefault(); } : p.onClick
    }), inner);
  }
  function IconButton(p) {
    var rest = omit(p, ["icon", "label", "variant", "size", "className", "tooltip"]);
    var btn = h("button", Object.assign({ type: "button", "aria-label": p.label }, rest, { className: cx("pc-ibtn", p.variant === "secondary" && "pc-ibtn-secondary", p.size === "sm" && "pc-ibtn-sm", p.className) }), h(Icon, { name: p.icon }));
    return p.tooltip === false ? btn : h(Tooltip, { content: p.label }, btn);
  }
  function TextLink(p) {
    var rest = omit(p, ["chevrons", "className", "children"]);
    return h(p.href ? "a" : "button", Object.assign(p.href ? {} : { type: "button" }, rest, { className: cx("pc-tlink", p.className) }),
      p.children, p.chevrons && h("span", { className: "pc-tlink-chev", "aria-hidden": true }, "›››"));
  }

  /* ── Forms ── */
  function FieldShell(p, id, control) {
    var desc = p.error ? id + "-err" : p.hint ? id + "-hint" : undefined;
    return h("div", { className: cx("pc-field", p.className) },
      p.label && h("label", { className: "pc-label", htmlFor: id }, p.label, p.required && h("span", { className: "pc-req", "aria-hidden": true }, "*"), p.optional && h("span", { className: "pc-opt" }, "(optional)")),
      control(desc),
      p.error ? h("span", { className: "pc-err", id: id + "-err" }, h(Icon, { name: "danger", size: "sm" }), p.error)
        : p.hint ? h("span", { className: "pc-hint", id: id + "-hint" }, p.hint) : null,
      p.after || null);
  }
  var FIELD_KEYS = ["label", "hint", "error", "id", "optional", "icon", "className", "after"];
  function TextField(p) {
    var id = useId(p.id), rest = omit(p, FIELD_KEYS);
    return FieldShell(p, id, function (desc) {
      return h("div", { className: "pc-control" }, p.icon && h(Icon, { name: p.icon }),
        h("input", Object.assign({ className: "pc-input", id: id, "aria-invalid": p.error ? "true" : undefined, "aria-describedby": desc }, rest)));
    });
  }
  function Textarea(p) {
    var id = useId(p.id), rest = omit(p, FIELD_KEYS.concat(["onChange", "value", "defaultValue"]));
    var st = useControlled(p.value, p.defaultValue || "", undefined), val = st[0];
    var max = p.maxLength;
    return FieldShell(Object.assign({}, p, { after: max ? h("span", { className: cx("pc-count", val.length >= max && "pc-over"), "aria-live": "polite" }, val.length + " / " + max) : null }), id, function (desc) {
      return h("textarea", Object.assign({ className: "pc-textarea", id: id, value: val, "aria-invalid": p.error ? "true" : undefined, "aria-describedby": desc, onChange: function (e) { st[1](e.target.value); if (p.onChange) p.onChange(e); } }, rest));
    });
  }
  function Select(p) {
    var id = useId(p.id), rest = omit(p, FIELD_KEYS.concat(["options", "placeholder"]));
    return FieldShell(p, id, function (desc) {
      return h("div", { className: "pc-control" },
        h("select", Object.assign({ className: "pc-select", id: id, "aria-describedby": desc }, rest),
          p.placeholder && h("option", { value: "", disabled: true }, p.placeholder),
          (p.options || []).map(function (o) { var v = typeof o === "string" ? o : o.value; return h("option", { key: v, value: v, disabled: o.disabled }, typeof o === "string" ? o : o.label); })),
        h(Icon, { name: "chevron-down" }));
    });
  }
  function SearchField(p) {
    var id = useId(p.id), st = useControlled(p.value, p.defaultValue || "", p.onChange);
    var ref = useRef(null);
    useEffect(function () {
      if (!p.shortcut) return;
      function k(e) { if (e.key === "/" && document.activeElement && ["INPUT", "TEXTAREA"].indexOf(document.activeElement.tagName) < 0) { e.preventDefault(); ref.current && ref.current.focus(); } }
      document.addEventListener("keydown", k); return function () { document.removeEventListener("keydown", k); };
    }, [p.shortcut]);
    return h("div", { className: cx("pc-field pc-search", p.className), role: "search" },
      p.label ? h("label", { className: "pc-label", htmlFor: id }, p.label) : h("label", { className: "pc-sr", htmlFor: id }, p.placeholder || "Search"),
      h("div", { className: "pc-control" }, h(Icon, { name: "search" }),
        h("input", { ref: ref, className: "pc-input", id: id, type: "search", placeholder: p.placeholder || "Search", value: st[0], onChange: function (e) { st[1](e.target.value); }, onKeyDown: function (e) { if (e.key === "Escape") st[1](""); if (e.key === "Enter" && p.onSubmit) p.onSubmit(st[0]); } }),
        h("span", { className: "pc-search-end" },
          st[0] ? h("button", { type: "button", className: "pc-ibtn pc-ibtn-sm", "aria-label": "Clear search", onClick: function () { st[1](""); ref.current && ref.current.focus(); } }, h(Icon, { name: "x", size: "sm" }))
            : p.shortcut && h("kbd", { className: "pc-kbd" }, "/"))));
  }
  function Checkbox(p) {
    var ref = useRef(null), rest = omit(p, ["label", "description", "indeterminate", "className"]);
    useEffect(function () { if (ref.current) ref.current.indeterminate = !!p.indeterminate; }, [p.indeterminate]);
    return h("label", { className: cx("pc-check", p.className) }, h("input", Object.assign({ ref: ref, type: "checkbox" }, rest)),
      (p.label || p.description) && h("span", { className: "pc-check-text" }, p.label, p.description && h("small", null, p.description)));
  }
  function RadioGroup(p) {
    var name = useId(p.name), st = useControlled(p.value, p.defaultValue, p.onChange);
    return h("fieldset", { className: cx("pc-radios", p.inline && "pc-inline") }, p.label && h("legend", null, p.label),
      (p.options || []).map(function (o) {
        return h("label", { key: o.value, className: "pc-check" },
          h("input", { type: "radio", name: name, value: o.value, checked: st[0] === o.value, disabled: o.disabled, onChange: function () { st[1](o.value); } }),
          h("span", { className: "pc-check-text" }, o.label, o.description && h("small", null, o.description)));
      }));
  }
  function Switch(p) {
    var st = useControlled(p.checked, !!p.defaultChecked, p.onChange), on = st[0];
    return h("label", { className: cx("pc-switch", p.className) },
      h("button", { type: "button", role: "switch", "aria-checked": on ? "true" : "false", disabled: p.disabled, onClick: function () { st[1](!on); } }),
      p.label && h("span", { style: p.disabled ? { color: "var(--ink-disabled)" } : null }, p.label));
  }

  /* ── Feedback ── */
  var TONE_ICON = { info: "info", success: "success", warning: "warning", danger: "danger" };
  function Alert(p) {
    var tone = p.tone || "info";
    return h("div", { className: cx("pc-alert", "pc-alert-" + tone, p.className), role: tone === "danger" ? "alert" : "status" },
      h(Icon, { name: TONE_ICON[tone] }),
      h("div", { className: "pc-alert-body" },
        p.title && h("div", { className: "pc-alert-title" }, p.title),
        p.children && h("div", { className: "pc-alert-text" }, p.children),
        p.actions && h("div", { className: "pc-alert-actions" }, p.actions)),
      p.onDismiss && h("button", { type: "button", className: "pc-ibtn", "aria-label": "Dismiss", onClick: p.onDismiss }, h(Icon, { name: "x", size: "sm" })));
  }

  /* Toast store: call PclOne.toast({...}) anywhere; render <PclOne.Toaster/> once near the root. */
  var store = { list: [], subs: [], n: 0 };
  function emit() { store.subs.forEach(function (f) { f(store.list.slice()); }); }
  function toast(o) {
    if (typeof o === "string") o = { title: o };
    var id = o.id || "t" + (++store.n);
    var t = Object.assign({ tone: "info", duration: o.tone === "danger" ? Infinity : 5000 }, o, { id: id });
    store.list = store.list.filter(function (x) { return x.id !== id; }).concat([t]).slice(-3);
    emit(); return id;
  }
  toast.dismiss = function (id) { store.list = store.list.filter(function (x) { return id && x.id !== id; }); emit(); };
  ["success", "warning", "danger", "info"].forEach(function (k) { toast[k] = function (title, o) { return toast(Object.assign({ title: title, tone: k }, o)); }; });

  function Toast(p) {
    var tone = p.tone || "info", lv = useState(false), leaving = lv[0];
    var timed = p.duration !== Infinity && p.duration > 0 && !p.paused;
    function close() { lv[1](true); setTimeout(function () { if (p.onDismiss) p.onDismiss(p.id); }, 160); }
    return h("div", { className: cx("pc-toast", "pc-toast-" + tone, leaving && "pc-leaving", p.className), role: tone === "danger" ? "alert" : "status", "aria-live": tone === "danger" ? "assertive" : "polite" },
      h(Icon, { name: TONE_ICON[tone] }),
      h("div", { className: "pc-toast-body" },
        h("div", { className: "pc-toast-title" }, p.title),
        p.description && h("div", { className: "pc-toast-text" }, p.description),
        p.action && h("button", { type: "button", className: "pc-toast-action", onClick: function () { p.action.onClick && p.action.onClick(); close(); } }, p.action.label)),
      h("button", { type: "button", className: "pc-toast-close", "aria-label": "Dismiss notification", onClick: close }, h(Icon, { name: "x", size: "sm" })),
      (timed || p.paused) && h("span", { className: "pc-toast-timer", style: { animationDuration: (p.duration || 5000) + "ms", animationPlayState: p.paused ? "paused" : undefined, transform: p.paused ? "scaleX(" + (p.progress == null ? .6 : p.progress) + ")" : undefined, animationName: p.paused ? "none" : undefined }, onAnimationEnd: close, "aria-hidden": true }));
  }
  function Toaster(p) {
    var s = useState(store.list), list = s[0];
    useEffect(function () { store.subs.push(s[1]); return function () { store.subs = store.subs.filter(function (f) { return f !== s[1]; }); }; }, []);
    useEffect(function () { function k(e) { if (e.key === "Escape" && store.list.length) toast.dismiss(store.list[store.list.length - 1].id); } document.addEventListener("keydown", k); return function () { document.removeEventListener("keydown", k); }; }, []);
    return h("section", { className: cx("pc-toaster", p.position === "top" && "pc-top", p.inline && "pc-inline"), "aria-label": "Notifications" },
      list.map(function (t) { return h(Toast, Object.assign({ key: t.id }, t, { onDismiss: function (id) { toast.dismiss(id); } })); }));
  }
  Toast.Toaster = Toaster;

  function Badge(p) {
    var tone = p.tone || "neutral";
    return h("span", { className: cx("pc-badge", tone !== "neutral" && "pc-badge-" + tone, p.dot && "pc-badge-dot", p.className) }, p.children);
  }
  function Tag(p) {
    var sel = p.selected;
    return h(p.onRemove ? "span" : "button", Object.assign(p.onRemove ? {} : { type: "button", "aria-pressed": sel === undefined ? undefined : (sel ? "true" : "false"), onClick: p.onClick }, { className: cx("pc-tag", p.className) }),
      sel && !p.onRemove && h(Icon, { name: "check", size: "sm" }), p.children,
      p.onRemove && h("button", { type: "button", className: "pc-tag-x", "aria-label": "Remove " + (typeof p.children === "string" ? p.children : ""), onClick: p.onRemove }, h(Icon, { name: "x", size: "sm" })));
  }
  function Tooltip(p) {
    var id = useId();
    var child = React.Children.only(p.children);
    return h("span", { className: "pc-tip-wrap" }, React.cloneElement(child, { "aria-describedby": id }),
      h("span", { role: "tooltip", id: id, className: cx("pc-tip", p.side === "bottom" && "pc-bottom", p.open && "pc-open") }, p.content));
  }
  function ProgressBar(p) {
    var v = Math.max(0, Math.min(100, p.value || 0)), indet = p.value == null;
    return h("div", { className: cx("pc-progress", p.tone && "pc-progress-" + p.tone, indet && "pc-progress-indet") },
      (p.label || !indet) && h("div", { className: "pc-progress-top" }, h("b", null, p.label), !indet && p.showValue !== false && h("span", null, p.valueLabel || Math.round(v) + "%")),
      h("div", { className: "pc-progress-track", role: "progressbar", "aria-label": p.label, "aria-valuenow": indet ? undefined : v, "aria-valuemin": 0, "aria-valuemax": 100 },
        h("div", { className: "pc-progress-bar", style: { width: v + "%" } })));
  }
  function Skeleton(p) {
    if (p.lines) return h("div", { className: "pc-skel-lines", "aria-hidden": true }, Array.from({ length: p.lines }, function (_, i) {
      return h("span", { key: i, className: "pc-skel", style: { height: 12, width: i === p.lines - 1 ? "60%" : "100%" } });
    }));
    return h("span", { className: cx("pc-skel", p.circle && "pc-skel-circle"), "aria-hidden": true, style: { width: p.width || "100%", height: p.height || 16 } });
  }
  function EmptyState(p) {
    return h("div", { className: "pc-empty" },
      h("span", { className: "pc-empty-icon" }, h(Icon, { name: p.icon || "folder" })),
      h("h3", { className: "pc-empty-title" }, p.title),
      p.description && h("p", { className: "pc-empty-text" }, p.description),
      p.actions && h("div", { className: "pc-row" }, p.actions));
  }

  /* ── Overlays ── */
  function Modal(p) {
    var ref = useRef(null), id = useId();
    useEffect(function () {
      if (!p.open || p.inline) return;
      var prev = document.activeElement;
      var f = ref.current && ref.current.querySelector("input, select, textarea, button:not(.pc-ibtn), [href]");
      if (f) f.focus();
      function k(e) {
        if (e.key === "Escape" && p.onClose) p.onClose();
        if (e.key === "Tab" && ref.current) {
          var all = ref.current.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
          if (!all.length) return; var a = all[0], z = all[all.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener("keydown", k);
      return function () { document.removeEventListener("keydown", k); if (prev && prev.focus) prev.focus(); };
    }, [p.open]);
    if (!p.open) return null;
    return h("div", { className: cx("pc-scrim", p.inline && "pc-inline"), onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose && p.dismissible !== false) p.onClose(); } },
      h("div", { ref: ref, className: cx("pc-modal", p.size === "lg" && "pc-modal-lg"), role: p.tone === "danger" ? "alertdialog" : "dialog", "aria-modal": "true", "aria-labelledby": id },
        h("div", { className: "pc-modal-head" },
          h("div", null, h("h2", { className: "pc-modal-title", id: id }, p.title), p.description && h("p", { className: "pc-modal-desc" }, p.description)),
          p.onClose && h("button", { type: "button", className: "pc-ibtn", "aria-label": "Close", onClick: p.onClose }, h(Icon, { name: "x" }))),
        p.children && h("div", { className: "pc-modal-body" }, p.children),
        p.footer && h("div", { className: "pc-modal-foot" }, p.footer)));
  }
  function Menu(p) {
    var st = useControlled(p.open, false, p.onOpenChange), open = st[0], wrap = useRef(null), list = useRef(null);
    useEffect(function () {
      if (!open || p.static) return;
      function out(e) { if (wrap.current && !wrap.current.contains(e.target)) st[1](false); }
      function k(e) { if (e.key === "Escape") st[1](false); }
      document.addEventListener("mousedown", out); document.addEventListener("keydown", k);
      var first = list.current && list.current.querySelector(".pc-menu-item:not(:disabled)"); if (first && !p.static) first.focus();
      return function () { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", k); };
    }, [open]);
    function nav(e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; e.preventDefault();
      var items = Array.prototype.slice.call(list.current.querySelectorAll(".pc-menu-item:not(:disabled)"));
      var i = items.indexOf(document.activeElement), n = e.key === "ArrowDown" ? i + 1 : i - 1;
      items[(n + items.length) % items.length].focus();
    }
    var trigger = p.trigger || h(Button, { variant: "secondary", iconRight: "chevron-down" }, p.label || "Options");
    return h("div", { ref: wrap, className: cx("pc-menu-wrap", p.static && "pc-menu-wrap-static") },
      React.cloneElement(trigger, { "aria-haspopup": "menu", "aria-expanded": open ? "true" : "false", onClick: function () { st[1](!open); } }),
      open && h("div", { ref: list, role: "menu", className: cx("pc-menu", p.align === "end" && "pc-end", p.static && "pc-static"), onKeyDown: nav },
        (p.items || []).map(function (it, i) {
          if (it.divider) return h("div", { key: i, className: "pc-menu-sep", role: "separator" });
          if (it.heading) return h("div", { key: i, className: "pc-menu-label" }, it.heading);
          return h("button", { key: i, type: "button", role: "menuitem", disabled: it.disabled, className: cx("pc-menu-item", it.danger && "pc-danger", it.hover && "is-hover"), onClick: function () { if (it.onSelect) it.onSelect(); st[1](false); } },
            it.icon && h(Icon, { name: it.icon }), it.label, it.shortcut && h("kbd", { className: "pc-kbd" }, it.shortcut));
        })));
  }

  /* ── Navigation ── */
  function TopNav(p) {
    var st = useControlled(p.value, p.defaultValue || (p.items && p.items[0] && p.items[0].id), p.onChange);
    var dark = p.tone !== "light";
    return h("nav", { className: cx("pc-nav", dark && "pc-dark pc-on-dark"), "aria-label": "Main" },
      h("div", { className: "pc-nav-logo" }, p.logo || h(Logo, { variant: "product", height: 24, tone: dark ? "white" : "auto" })),
      h("ul", { className: "pc-nav-links" }, (p.items || []).map(function (it) {
        return h("li", { key: it.id, style: { display: "flex" } }, h("button", { type: "button", className: cx("pc-nav-link", it.hover && "is-hover"), "aria-current": st[0] === it.id ? "page" : undefined, onClick: function () { st[1](it.id); } }, it.label));
      })),
      p.actions && h("div", { className: "pc-nav-actions" }, p.actions));
  }
  function Sidebar(p) {
    var st = useControlled(p.value, p.defaultValue, p.onChange);
    return h("nav", { className: "pc-side", "aria-label": p.label || "Sections" },
      h("div", { className: "pc-side-logo" }, p.logo || h(Logo, { variant: "product", height: 24 })),
      (p.groups || [{ items: p.items || [] }]).map(function (g, gi) {
        return h("div", { key: gi, className: "pc-side-group" }, g.label && h("div", { className: "pc-side-label" }, g.label),
          g.items.map(function (it) {
            return h("button", { key: it.id, type: "button", className: cx("pc-side-item", it.hover && "is-hover"), "aria-current": st[0] === it.id ? "page" : undefined, onClick: function () { st[1](it.id); } },
              it.icon && h(Icon, { name: it.icon }), it.label, it.count != null && h("span", { className: "pc-badge pc-badge-count" }, it.count));
          }));
      }),
      p.footer && h("div", { className: "pc-side-foot" }, p.footer));
  }
  function Tabs(p) {
    var items = p.items || [], st = useControlled(p.value, p.defaultValue || (items[0] && items[0].id), p.onChange);
    function key(e) {
      var i = items.findIndex(function (t) { return t.id === st[0]; });
      if (e.key === "ArrowRight") st[1](items[(i + 1) % items.length].id);
      if (e.key === "ArrowLeft") st[1](items[(i - 1 + items.length) % items.length].id);
    }
    return h("div", { className: p.variant === "segmented" ? "pc-seg" : "pc-tabs", role: "tablist", onKeyDown: key }, items.map(function (t) {
      var sel = t.id === st[0];
      return h("button", { key: t.id, type: "button", role: "tab", className: cx("pc-tab", t.hover && "is-hover"), "aria-selected": sel ? "true" : "false", tabIndex: sel ? 0 : -1, onClick: function () { st[1](t.id); } },
        t.label, t.count != null && h(Badge, null, t.count));
    }));
  }
  function Breadcrumbs(p) {
    var items = p.items || [];
    return h("nav", { "aria-label": "Breadcrumb" }, h("ol", { className: "pc-crumbs" }, items.map(function (it, i) {
      var last = i === items.length - 1;
      return h("li", { key: i, style: { display: "flex", alignItems: "center", gap: 8 } },
        last ? h("span", { "aria-current": "page" }, it.label) : h("a", { href: it.href || "#", onClick: it.onClick }, it.label),
        !last && h(Icon, { name: "chevron-right", size: "sm" }));
    })));
  }
  function pageList(cur, total) {
    if (total <= 7) return Array.from({ length: total }, function (_, i) { return i + 1; });
    var out = [1], a = Math.max(2, cur - 1), b = Math.min(total - 1, cur + 1);
    if (cur <= 3) { a = 2; b = 4; } if (cur >= total - 2) { a = total - 3; b = total - 1; }
    if (a > 2) out.push("…"); for (var i = a; i <= b; i++) out.push(i); if (b < total - 1) out.push("…"); out.push(total); return out;
  }
  function Pagination(p) {
    var total = p.pageCount || 1, st = useControlled(p.page, p.defaultPage || 1, p.onChange), cur = st[0];
    return h("nav", { className: "pc-pages", "aria-label": "Pagination" },
      p.total != null && h("span", { className: "pc-pages-info" }, "Showing " + ((cur - 1) * (p.pageSize || 10) + 1) + "–" + Math.min(cur * (p.pageSize || 10), p.total) + " of " + p.total),
      h("button", { type: "button", className: "pc-page", "aria-label": "Previous page", disabled: cur <= 1, onClick: function () { st[1](cur - 1); } }, h(Icon, { name: "chevron-left", size: "sm" })),
      pageList(cur, total).map(function (n, i) {
        return n === "…" ? h("span", { key: "g" + i, className: "pc-page-gap" }, "…")
          : h("button", { key: n, type: "button", className: "pc-page", "aria-current": n === cur ? "page" : undefined, onClick: function () { st[1](n); } }, n);
      }),
      h("button", { type: "button", className: "pc-page", "aria-label": "Next page", disabled: cur >= total, onClick: function () { st[1](cur + 1); } }, h(Icon, { name: "chevron-right", size: "sm" })));
  }
  function Stepper(p) {
    var cur = p.current || 0;
    return h("ol", { className: "pc-steps" }, (p.steps || []).map(function (s, i) {
      return h("li", { key: i, className: cx("pc-step", i < cur && "pc-done", i === cur && "pc-current"), "aria-current": i === cur ? "step" : undefined },
        h("span", { className: "pc-step-n" }), h("span", { className: "pc-step-label" }, typeof s === "string" ? s : s.label));
    }));
  }

  /* ── Data display ── */
  function Card(p) {
    var interactive = !!(p.onClick || p.href);
    var body = [
      p.media && h("div", { key: "m", className: "pc-card-media", style: { backgroundImage: "url(" + p.media + ")" }, role: "img", "aria-label": p.mediaAlt || "" }),
      h("div", { key: "b", className: "pc-card-body" },
        p.eyebrow && h("span", { className: "pc-card-eyebrow" }, p.eyebrow),
        p.title && h("h3", { className: "pc-card-title" }, p.title),
        p.description && h("p", { className: "pc-card-desc" }, p.description),
        p.children),
      p.footer && h("div", { key: "f", className: "pc-card-foot" }, p.footer)];
    return h(p.href ? "a" : interactive ? "button" : "section", Object.assign({ className: cx("pc-card", interactive && "pc-card-interactive", p.tone === "dark" && "pc-dark pc-on-dark", p.className) }, p.href ? { href: p.href, style: { textDecoration: "none" } } : interactive ? { type: "button", onClick: p.onClick } : {}), body);
  }
  function Spark(p) {
    var d = p.data || [], w = 96, hh = 32; if (d.length < 2) return null;
    var mn = Math.min.apply(null, d), mx = Math.max.apply(null, d), r = mx - mn || 1;
    var pts = d.map(function (v, i) { return [i * w / (d.length - 1), hh - 2 - (v - mn) / r * (hh - 4)]; });
    var last = pts[pts.length - 1];
    return h("svg", { className: "pc-spark", viewBox: "0 0 " + w + " " + hh, "aria-hidden": true },
      h("path", { d: "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L") }),
      h("circle", { cx: last[0], cy: last[1], r: 2.5 }));
  }
  function StatCard(p) {
    var up = p.trend === "up" || (p.trend == null && p.delta && String(p.delta).charAt(0) !== "-");
    return h("div", { className: "pc-stat" },
      h("span", { className: "pc-stat-label" }, p.label),
      h("div", { className: "pc-stat-row" }, h("span", { className: "pc-stat-value" }, p.value), h(Spark, { data: p.spark })),
      (p.delta || p.caption) && h("div", { className: "pc-row", style: { gap: 8 } },
        p.delta && h("span", { className: cx("pc-stat-delta", (p.good === false ? !up : up) ? "pc-up" : "pc-down") }, h(Icon, { name: up ? "arrow-up" : "arrow-down", size: "sm" }), p.delta),
        p.caption && h("span", { className: "pc-stat-cap" }, p.caption)));
  }
  function Table(p) {
    var cols = p.columns || [], ss = useState(p.defaultSort || null), sort = ss[0];
    var sel = useControlled(p.selected, [], p.onSelectionChange), chosen = sel[0];
    var rows = (p.rows || []).slice();
    if (sort) { var c = cols.find(function (x) { return x.key === sort.key; }); rows.sort(function (a, b) { var x = c && c.sortValue ? c.sortValue(a) : a[sort.key], y = c && c.sortValue ? c.sortValue(b) : b[sort.key]; return (x > y ? 1 : x < y ? -1 : 0) * (sort.dir === "asc" ? 1 : -1); }); }
    function toggleSort(k) { ss[1](!sort || sort.key !== k ? { key: k, dir: "asc" } : sort.dir === "asc" ? { key: k, dir: "desc" } : null); }
    var allIds = rows.map(function (r) { return r.id; }), all = allIds.length && allIds.every(function (i) { return chosen.indexOf(i) >= 0; });
    return h("div", { className: "pc-table-wrap" }, h("table", { className: "pc-table" },
      p.caption && h("caption", { className: "pc-sr" }, p.caption),
      h("thead", null, h("tr", null,
        p.selectable && h("th", { className: "pc-chk" }, h(Checkbox, { "aria-label": "Select all rows", checked: !!all, indeterminate: !all && chosen.length > 0, onChange: function () { sel[1](all ? [] : allIds); } })),
        cols.map(function (c) {
          var dir = sort && sort.key === c.key ? sort.dir : null;
          return h("th", { key: c.key, className: c.align === "right" ? "pc-num" : null, "aria-sort": dir ? (dir === "asc" ? "ascending" : "descending") : undefined },
            c.sortable ? h("button", { type: "button", className: "pc-th-sort", "data-dir": dir || undefined, onClick: function () { toggleSort(c.key); } }, c.label, h(Icon, { name: dir === "desc" ? "arrow-down" : dir === "asc" ? "arrow-up" : "chevron-down", size: "sm", style: { opacity: dir ? 1 : .5 } })) : c.label);
        }))),
      h("tbody", null, rows.map(function (r, i) {
        var on = chosen.indexOf(r.id) >= 0;
        return h("tr", { key: r.id || i, "aria-selected": p.selectable ? (on ? "true" : "false") : undefined, className: r.hover ? "is-hover" : undefined },
          p.selectable && h("td", { className: "pc-chk" }, h(Checkbox, { "aria-label": "Select row", checked: on, onChange: function () { sel[1](on ? chosen.filter(function (x) { return x !== r.id; }) : chosen.concat([r.id])); } })),
          cols.map(function (c) { return h("td", { key: c.key, className: c.align === "right" ? "pc-num" : null }, c.render ? c.render(r) : r[c.key]); }));
      })),
      !rows.length && h("tbody", null, h("tr", null, h("td", { colSpan: cols.length + (p.selectable ? 1 : 0), style: { textAlign: "center", color: "var(--ink-muted)", height: 96 } }, p.emptyText || "No results.")))));
  }
  function Avatar(p) {
    var size = p.size || 40, name = p.name || "";
    var ini = name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
    var n = 0; for (var i = 0; i < name.length; i++) n += name.charCodeAt(i);
    return h("span", { className: cx("pc-avatar", !p.src && "pc-avatar-" + (n % 4), p.className), role: "img", "aria-label": name + (p.status ? ", " + p.status : ""), title: name, style: { width: size, height: size, fontSize: Math.round(size * .36) } },
      p.src ? h("img", { src: p.src, alt: "" }) : ini,
      p.status && h("span", { className: cx("pc-avatar-status", "pc-" + p.status) }));
  }
  Avatar.Group = function (p) {
    var names = p.names || [], max = p.max || 4, size = p.size || 32, shown = names.slice(0, max);
    return h("span", { className: "pc-avatars" }, shown.map(function (nm) { return h(Avatar, { key: nm, name: nm, size: size }); }),
      names.length > max && h("span", { className: "pc-avatar pc-avatar-more", style: { width: size, height: size, fontSize: Math.round(size * .34) }, "aria-label": (names.length - max) + " more" }, "+" + (names.length - max)));
  };
  function Accordion(p) {
    var s = useState(p.defaultOpen || []), open = s[0];
    function tog(id) { s[1](open.indexOf(id) >= 0 ? open.filter(function (x) { return x !== id; }) : p.multiple ? open.concat([id]) : [id]); }
    return h("div", { className: "pc-acc" }, (p.items || []).map(function (it) {
      var on = open.indexOf(it.id) >= 0, pid = "acc-" + it.id;
      return h("div", { key: it.id, className: "pc-acc-item" },
        h("h3", { style: { margin: 0 } }, h("button", { type: "button", className: "pc-acc-btn", "aria-expanded": on ? "true" : "false", "aria-controls": pid, onClick: function () { tog(it.id); } }, it.title, h(Icon, { name: "chevron-down" }))),
        h("div", { id: pid, role: "region", className: cx("pc-acc-panel", on && "pc-open") }, h("div", null, h("p", null, it.content))));
    }));
  }

  var api = { Logo: Logo, SectionHeader: SectionHeader, Icon: Icon, Button: Button, IconButton: IconButton, TextLink: TextLink,
    TextField: TextField, Textarea: Textarea, Select: Select, SearchField: SearchField, Checkbox: Checkbox, RadioGroup: RadioGroup, Switch: Switch,
    Toast: Toast, Toaster: Toaster, toast: toast, Alert: Alert, Badge: Badge, Tag: Tag, Tooltip: Tooltip, ProgressBar: ProgressBar, Spinner: Spinner, Skeleton: Skeleton, EmptyState: EmptyState,
    Modal: Modal, Menu: Menu, TopNav: TopNav, Sidebar: Sidebar, Tabs: Tabs, Breadcrumbs: Breadcrumbs, Pagination: Pagination, Stepper: Stepper,
    Card: Card, StatCard: StatCard, Table: Table, Avatar: Avatar, AvatarGroup: Avatar.Group, Accordion: Accordion };
  window.PclOne = Object.assign(window.PclOne || {}, api);
})();
