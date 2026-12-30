(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // rd.js
  var require_rd = __commonJS({
    "rd.js"(exports, module) {
      module.exports = window.ReactDOM;
    }
  });

  // r.js
  var require_r = __commonJS({
    "r.js"(exports, module) {
      module.exports = window.React;
    }
  });

  // contact-dock.jsx
  var import_client = __toESM(require_rd());
  var import_react3 = __toESM(require_r());

  // Dock.jsx
  var import_react = __toESM(require_r());
  var import_react_dom = __toESM(require_rd());

  // jsx.js
  var R = window.React;
  var j = (t, p, k) => R.createElement(t, k === void 0 ? p : { ...p, key: k });
  var jsx = j;
  var jsxs = j;
  var Fragment = R.Fragment;

  // Dock.jsx
  var SIDES = ["bottom", "top", "left", "right"];
  var EDGE = 12;
  var HOP = 0.4;
  var HOP_TIME = 0.38;
  var HOLD_TIME = 450;
  var TAIL = 9;
  var TAIL_HALF = 9;
  var MENU_RADIUS = 10;
  var MENU_GAP = 8;
  var MARGIN = 8;
  var POP = "cubic-bezier(0.2, 1.25, 0.4, 1)";
  var THEMES = {
    dark: {
      "--dock-panel": "rgba(38, 35, 46, 0.66)",
      "--dock-panel-edge": "rgba(255, 255, 255, 0.08)",
      "--dock-panel-highlight": "rgba(255, 255, 255, 0.07)",
      "--dock-panel-shadow": "0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)",
      "--dock-tile": "linear-gradient(180deg, #3a3644 0%, #27242f 100%)",
      "--dock-tile-edge": "rgba(255, 255, 255, 0.07)",
      "--dock-tile-highlight": "rgba(255, 255, 255, 0.12)",
      "--dock-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
      "--dock-ink": "#f4f4f5",
      "--dock-label": "#2a2731",
      "--dock-label-ink": "#f4f4f5",
      "--dock-dot": "rgba(255, 255, 255, 0.72)",
      "--dock-separator": "rgba(255, 255, 255, 0.12)",
      "--dock-press": "brightness(0.75)",
      "--dock-menu": "rgba(40, 37, 47, 0.8)",
      "--dock-menu-edge": "rgba(255, 255, 255, 0.13)",
      "--dock-menu-ink": "#f4f4f5",
      "--dock-menu-muted": "rgba(244, 244, 245, 0.42)",
      "--dock-menu-separator": "rgba(255, 255, 255, 0.1)",
      "--dock-menu-shadow": "0 18px 40px -12px rgba(0, 0, 0, 0.65), 0 3px 10px rgba(0, 0, 0, 0.3)"
    },
    light: {
      "--dock-panel": "rgba(240, 240, 243, 0.8)",
      "--dock-panel-edge": "rgba(24, 24, 27, 0.07)",
      "--dock-panel-highlight": "rgba(255, 255, 255, 0.95)",
      "--dock-panel-shadow": "0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)",
      "--dock-tile": "linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)",
      "--dock-tile-edge": "rgba(24, 24, 27, 0.08)",
      "--dock-tile-highlight": "rgba(255, 255, 255, 1)",
      "--dock-tile-shadow": "0 4px 10px -5px rgba(24, 24, 27, 0.25)",
      "--dock-ink": "#27272a",
      "--dock-label": "#ffffff",
      "--dock-label-ink": "#18181b",
      "--dock-dot": "rgba(24, 24, 27, 0.55)",
      "--dock-separator": "rgba(24, 24, 27, 0.12)",
      "--dock-press": "brightness(0.9)",
      "--dock-menu": "rgba(248, 248, 250, 0.86)",
      "--dock-menu-edge": "rgba(24, 24, 27, 0.1)",
      "--dock-menu-ink": "#18181b",
      "--dock-menu-muted": "rgba(24, 24, 27, 0.4)",
      "--dock-menu-separator": "rgba(24, 24, 27, 0.1)",
      "--dock-menu-shadow": "0 18px 40px -14px rgba(24, 24, 27, 0.3), 0 3px 10px rgba(24, 24, 27, 0.1)"
    }
  };
  var useIsomorphicLayoutEffect = typeof window === "undefined" ? import_react.useEffect : import_react.useLayoutEffect;
  var hasBadge = (badge) => badge !== void 0 && badge !== null && badge !== false;
  var usable = (row) => !!row && !row.separator && !row.disabled;
  var clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
  var menuPath = (width, height, side, at) => {
    const r = MENU_RADIUS;
    const p = (x, y) => `${(x + TAIL).toFixed(2)} ${(y + TAIL).toFixed(2)}`;
    const tail = (x, y, dx, dy, nx, ny) => {
      const q = (u, v) => p(x + dx * u + nx * v, y + dy * u + ny * v);
      return `L ${q(-TAIL_HALF, 0)} L ${q(-TAIL_HALF * 0.18, TAIL * 0.82)} Q ${q(0, TAIL)} ${q(TAIL_HALF * 0.18, TAIL * 0.82)} L ${q(TAIL_HALF, 0)}`;
    };
    return [
      `M ${p(r, 0)}`,
      side === "top" ? tail(at, 0, 1, 0, 0, -1) : "",
      `L ${p(width - r, 0)} A ${r} ${r} 0 0 1 ${p(width, r)}`,
      side === "right" ? tail(width, at, 0, 1, 1, 0) : "",
      `L ${p(width, height - r)} A ${r} ${r} 0 0 1 ${p(width - r, height)}`,
      side === "bottom" ? tail(at, height, -1, 0, 0, 1) : "",
      `L ${p(r, height)} A ${r} ${r} 0 0 1 ${p(0, height - r)}`,
      side === "left" ? tail(0, at, 0, -1, -1, 0) : "",
      `L ${p(0, r)} A ${r} ${r} 0 0 1 ${p(r, 0)} Z`
    ].join(" ");
  };
  var CheckGlyph = () => /* @__PURE__ */ jsx("svg", { viewBox: "0 0 16 16", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsx("path", { d: "M3.5 8.5l3 3 6-7", strokeLinecap: "round", strokeLinejoin: "round" }) });
  var ChevronGlyph = () => /* @__PURE__ */ jsx("svg", { viewBox: "0 0 16 16", width: "10", height: "10", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsx("path", { d: "M6 3.5L10.5 8 6 12.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
  function DockMenu({
    rows,
    label,
    side = null,
    point,
    edge,
    tokens,
    nested = false,
    focusFirst = false,
    closing = false,
    pressingRef,
    onSelect,
    onDismiss,
    onBack,
    onEnter,
    onExited
  }) {
    const outerRef = (0, import_react.useRef)(null);
    const listRef = (0, import_react.useRef)(null);
    const glassRef = (0, import_react.useRef)(null);
    const shapeRef = (0, import_react.useRef)(null);
    const pathRef = (0, import_react.useRef)(null);
    const highlightRef = (0, import_react.useRef)(null);
    const rowRefs = (0, import_react.useRef)([]);
    const frameRef = (0, import_react.useRef)(null);
    const timerRef = (0, import_react.useRef)(0);
    const aliveRef = (0, import_react.useRef)(true);
    const reduceRef = (0, import_react.useRef)(false);
    const callbacks = (0, import_react.useRef)({});
    const [active, setActive] = (0, import_react.useState)(-1);
    const [sub, setSub] = (0, import_react.useState)(null);
    const [blink, setBlink] = (0, import_react.useState)(false);
    const [chosen, setChosen] = (0, import_react.useState)(false);
    const checks = rows.some((row) => row && !row.separator && row.checked !== void 0);
    callbacks.current = { onSelect, onDismiss, onBack, onExited };
    useIsomorphicLayoutEffect(() => {
      const outer = outerRef.current;
      const list = listRef.current;
      const glass = glassRef.current;
      const shape = pathRef.current;
      if (!outer || !list || !glass || !shape) return void 0;
      aliveRef.current = true;
      const layers = [outer.firstElementChild, glass, shapeRef.current, list].filter(Boolean);
      const { x, y } = point ?? { x: 0, y: 0 };
      const box = edge ?? { left: 0, right: 0, top: 0 };
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      reduceRef.current = reduce;
      const width = list.offsetWidth;
      const height = list.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      let left;
      let top;
      let at = 0;
      let origin;
      if (side === "bottom" || side === "top") {
        left = clamp(x - width / 2, MARGIN, vw - MARGIN - width);
        top = side === "bottom" ? y - TAIL - height : y + TAIL;
        at = clamp(x - left, MENU_RADIUS + TAIL_HALF, width - MENU_RADIUS - TAIL_HALF);
        origin = `${at}px ${side === "bottom" ? height + TAIL : -TAIL}px`;
      } else if (side === "left" || side === "right") {
        top = clamp(y - height / 2, MARGIN, vh - MARGIN - height);
        left = side === "right" ? x - TAIL - width : x + TAIL;
        at = clamp(y - top, MENU_RADIUS + TAIL_HALF, height - MENU_RADIUS - TAIL_HALF);
        origin = `${side === "right" ? width + TAIL : -TAIL}px ${at}px`;
      } else {
        const flip = box.right - 4 + width > vw - MARGIN && box.left + 4 - width >= MARGIN;
        left = flip ? box.left + 4 - width : box.right - 4;
        top = clamp(box.top - 5, MARGIN, vh - MARGIN - height);
        origin = flip ? "right top" : "left top";
      }
      const path = menuPath(width, height, side, at);
      frameRef.current = { left, top, width, height };
      outer.style.left = `${left}px`;
      outer.style.top = `${top}px`;
      outer.style.transformOrigin = origin;
      outer.style.visibility = "visible";
      glass.style.clipPath = `path('${path}')`;
      shape.setAttribute("d", path);
      if (reduce) {
        layers.forEach((layer) => layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: "ease-out" }));
      } else {
        outer.animate([{ transform: `scale(${nested ? 0.94 : 0.82})` }, { transform: "scale(1)" }], {
          duration: nested ? 220 : 340,
          easing: POP
        });
        layers.forEach(
          (layer) => layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: nested ? 120 : 160, easing: "ease-out" })
        );
      }
      const first = rows.findIndex(usable);
      if (focusFirst && first >= 0) {
        setActive(first);
        rowRefs.current[first]?.focus({ preventScroll: true });
      } else {
        list.focus({ preventScroll: true });
      }
      return () => {
        aliveRef.current = false;
        window.clearTimeout(timerRef.current);
      };
    }, []);
    (0, import_react.useEffect)(() => {
      if (!closing) return void 0;
      const outer = outerRef.current;
      const layers = [outer?.firstElementChild, glassRef.current, shapeRef.current, listRef.current].filter(Boolean);
      const duration = reduceRef.current ? 100 : 150;
      let done = false;
      const finish = () => {
        if (done || !aliveRef.current) return;
        done = true;
        callbacks.current.onExited?.();
      };
      if (outer && !reduceRef.current) {
        outer.animate([{ transform: "scale(1)" }, { transform: "scale(0.96)" }], {
          duration,
          easing: "ease-in",
          fill: "forwards"
        });
      }
      layers.forEach(
        (layer) => layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: "ease-in", fill: "forwards" })
      );
      const timer = window.setTimeout(finish, duration);
      return () => window.clearTimeout(timer);
    }, [closing]);
    useIsomorphicLayoutEffect(() => {
      const highlight = highlightRef.current;
      if (!highlight) return;
      const row = rowRefs.current[active];
      if (!row || blink) {
        if (blink) highlight.style.transition = "none";
        highlight.style.opacity = "0";
        return;
      }
      const jump = highlight.style.opacity !== "1" || reduceRef.current;
      if (jump) highlight.style.transition = "none";
      highlight.style.transform = `translateY(${row.offsetTop}px)`;
      highlight.style.height = `${row.offsetHeight}px`;
      highlight.style.opacity = "1";
      if (jump) {
        void highlight.offsetHeight;
        highlight.style.transition = "";
      }
    }, [active, blink]);
    const activate = (index) => {
      setActive(index);
      rowRefs.current[index]?.focus({ preventScroll: true });
    };
    const openSub = (index, keyboard) => {
      window.clearTimeout(timerRef.current);
      const frame = frameRef.current;
      const row = rowRefs.current[index];
      if (!frame || !row) return;
      setSub({
        index,
        keyboard,
        edge: { left: frame.left, right: frame.left + frame.width, top: frame.top + row.offsetTop }
      });
    };
    const closeSub = () => {
      window.clearTimeout(timerRef.current);
      setSub(null);
    };
    const choose = (index, keyboard) => {
      if (chosen) return;
      const row = rows[index];
      setChosen(true);
      setActive(index);
      window.clearTimeout(timerRef.current);
      if (reduceRef.current) {
        callbacks.current.onSelect?.(row, keyboard);
        return;
      }
      setBlink(true);
      window.setTimeout(() => aliveRef.current && setBlink(false), 70);
      window.setTimeout(() => aliveRef.current && callbacks.current.onSelect?.(row, keyboard), 150);
    };
    const enterRow = (index) => {
      if (chosen || active === index || !usable(rows[index])) return;
      activate(index);
      window.clearTimeout(timerRef.current);
      if (rows[index].items?.length) {
        if (sub?.index !== index) timerRef.current = window.setTimeout(() => openSub(index, false), 120);
      } else if (sub) {
        timerRef.current = window.setTimeout(closeSub, 220);
      }
    };
    const onKeyDown = (event) => {
      if (chosen) return;
      const { key } = event;
      const order = rows.flatMap((row, i) => usable(row) ? [i] : []);
      let handled = true;
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
        if (order.length) {
          const at = order.indexOf(active);
          let next = order[0];
          if (key === "End") next = order[order.length - 1];
          else if (key === "ArrowDown") next = order[(at + 1) % order.length];
          else if (key === "ArrowUp") next = order[at <= 0 ? order.length - 1 : at - 1];
          if (sub) closeSub();
          activate(next);
        }
      } else if (key === "ArrowRight" && rows[active]?.items?.length) {
        openSub(active, true);
      } else if ((key === "ArrowLeft" || key === "Escape") && nested) {
        callbacks.current.onBack?.();
      } else if (key === "Escape" || key === "Tab") {
        callbacks.current.onDismiss?.(true);
      } else {
        handled = false;
      }
      if (handled) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const subRow = sub ? rows[sub.index] : null;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      (0, import_react_dom.createPortal)(
        /* @__PURE__ */ jsxs("div", { ref: outerRef, className: "dock-menu", style: tokens, "data-dock-menu": "", children: [
          /* @__PURE__ */ jsx("span", { className: "dock-menu-shadow" }),
          /* @__PURE__ */ jsx("span", { ref: glassRef, className: "dock-menu-glass" }),
          /* @__PURE__ */ jsx("svg", { ref: shapeRef, className: "dock-menu-shape", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { ref: pathRef }) }),
          /* @__PURE__ */ jsxs(
            "div",
            {
              ref: listRef,
              className: "dock-menu-list",
              role: "menu",
              "aria-label": label,
              tabIndex: -1,
              onKeyDown,
              onPointerEnter: () => onEnter?.(),
              onPointerLeave: () => {
                if (sub || chosen) return;
                setActive(-1);
                listRef.current?.focus({ preventScroll: true });
              },
              children: [
                /* @__PURE__ */ jsx("span", { ref: highlightRef, className: "dock-menu-highlight" }),
                rows.map((row, index) => {
                  if (!row) return null;
                  if (row.separator) return /* @__PURE__ */ jsx("span", { className: "dock-menu-separator", role: "separator" }, index);
                  const lit = index === active && !blink;
                  const submenu = Boolean(row.items?.length);
                  return /* @__PURE__ */ jsxs(
                    "button",
                    {
                      ref: (node) => {
                        rowRefs.current[index] = node;
                      },
                      type: "button",
                      className: "dock-menu-row",
                      role: row.checked !== void 0 ? "menuitemcheckbox" : "menuitem",
                      "aria-checked": row.checked !== void 0 ? Boolean(row.checked) : void 0,
                      "aria-disabled": row.disabled ? true : void 0,
                      "aria-haspopup": submenu ? "menu" : void 0,
                      "aria-expanded": submenu ? sub?.index === index : void 0,
                      tabIndex: -1,
                      "data-dock-row": index,
                      "data-active": lit ? "" : void 0,
                      onPointerMove: () => enterRow(index),
                      onPointerUp: () => {
                        if (!pressingRef?.current || !usable(row) || submenu) return;
                        pressingRef.current = false;
                        choose(index, false);
                      },
                      onClick: (event) => {
                        if (chosen || !usable(row)) return;
                        if (submenu) openSub(index, event.detail === 0);
                        else choose(index, event.detail === 0);
                      },
                      children: [
                        checks ? /* @__PURE__ */ jsx("span", { className: "dock-menu-check", children: row.checked ? /* @__PURE__ */ jsx(CheckGlyph, {}) : null }) : null,
                        row.icon ? /* @__PURE__ */ jsx("span", { className: "dock-menu-icon", children: row.icon }) : null,
                        /* @__PURE__ */ jsx("span", { className: "dock-menu-text", children: row.label }),
                        row.shortcut ? /* @__PURE__ */ jsx("span", { className: "dock-menu-shortcut", children: row.shortcut }) : null,
                        submenu ? /* @__PURE__ */ jsx("span", { className: "dock-menu-chevron", children: /* @__PURE__ */ jsx(ChevronGlyph, {}) }) : null
                      ]
                    },
                    index
                  );
                })
              ]
            }
          )
        ] }),
        document.body
      ),
      sub ? /* @__PURE__ */ jsx(
        DockMenu,
        {
          rows: subRow?.items ?? [],
          label: typeof subRow?.label === "string" ? subRow.label : void 0,
          edge: sub.edge,
          tokens,
          nested: true,
          focusFirst: sub.keyboard,
          closing,
          pressingRef,
          onSelect: (row, keyboard) => callbacks.current.onSelect?.(row, keyboard),
          onDismiss: (restore) => callbacks.current.onDismiss?.(restore),
          onBack: () => {
            const index = sub.index;
            closeSub();
            activate(index);
          },
          onEnter: () => {
            window.clearTimeout(timerRef.current);
            setActive(sub.index);
          }
        },
        sub.index
      ) : null
    ] });
  }
  function Dock({
    items: items2 = [],
    position = "bottom",
    theme = "dark",
    baseItemSize = 50,
    magnification = 70,
    distance = 200,
    panelHeight = 68,
    gap = 10,
    roundness = 0.5,
    spring = { mass: 0.1, stiffness: 150, damping: 12 },
    bounce = true,
    autoHide = false,
    tiles = true,
    showLabels = true,
    showIndicators = true,
    showBadges = true,
    badgeColor = "#ff453a",
    accentColor = "#0a84ff",
    className = "",
    style
  }) {
    const rootRef = (0, import_react.useRef)(null);
    const itemRefs = (0, import_react.useRef)([]);
    const wakeRef = (0, import_react.useRef)(null);
    const actionsRef = (0, import_react.useRef)(null);
    const menuRef = (0, import_react.useRef)(null);
    const serialRef = (0, import_react.useRef)(0);
    const pressRef = (0, import_react.useRef)(null);
    const pressingRef = (0, import_react.useRef)(false);
    const skipRef = (0, import_react.useRef)(-1);
    const [fit, setFit] = (0, import_react.useState)(1);
    const [menu, setMenu] = (0, import_react.useState)(null);
    const side = SIDES.includes(position) ? position : "bottom";
    const vertical = side === "left" || side === "right";
    const rawBase = Math.max(16, baseItemSize);
    const rawPeak = Math.max(rawBase, magnification);
    const rawThickness = Math.max(rawBase, panelHeight);
    const rawGap = Math.max(0, gap);
    const length = items2.reduce((sum, item) => sum + (item?.separator ? 1 : rawBase), 0) + rawGap * Math.max(0, items2.length - 1) + rawThickness - rawBase;
    const base = rawBase * fit;
    const peak = rawPeak * fit;
    const thickness = rawThickness * fit;
    const tokens = { ...THEMES[theme] ?? THEMES.dark, "--dock-accent": accentColor, "--dock-badge": badgeColor };
    const settings = {
      items: items2,
      side,
      vertical,
      length: length + rawPeak - rawBase,
      base,
      peak,
      thickness,
      gap: rawGap * fit,
      distance: Math.max(1, distance) * fit,
      mass: Math.max(0.01, spring?.mass ?? 0.1),
      stiffness: Math.max(1, spring?.stiffness ?? 150),
      damping: Math.max(0, spring?.damping ?? 12),
      bounce,
      autoHide
    };
    const settingsRef = (0, import_react.useRef)(settings);
    settingsRef.current = settings;
    menuRef.current = menu;
    (0, import_react.useEffect)(() => {
      wakeRef.current?.();
    });
    useIsomorphicLayoutEffect(() => {
      if (autoHide) rootRef.current?.setAttribute("data-hidden", "");
    }, []);
    useIsomorphicLayoutEffect(() => {
      const root = rootRef.current;
      if (!root) return void 0;
      const host = root.offsetParent ?? document.documentElement;
      const measure = () => {
        const s = settingsRef.current;
        const room = (s.vertical ? host.clientHeight : host.clientWidth) - EDGE * 2;
        const next = s.length > 0 ? Math.min(1, Math.max(0.4, room / s.length)) : 1;
        setFit(Math.round(next * 1e3) / 1e3);
      };
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(host);
      return () => observer.disconnect();
    }, [length, vertical, rawPeak, rawBase]);
    (0, import_react.useEffect)(() => {
      const root = rootRef.current;
      if (!root) return void 0;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const motion = /* @__PURE__ */ new Map();
      const pointer = { x: 0, y: 0, inside: false };
      let focused = -1;
      let held = null;
      let lastFocus = null;
      let lastRest = [];
      let lastBase = settingsRef.current.base;
      let hidden = root.hasAttribute("data-hidden");
      let hiding = settingsRef.current.autoHide;
      let hideTimer = 0;
      let raf = 0;
      let last = 0;
      let alive = true;
      const entry = (index) => {
        let state = motion.get(index);
        if (!state) {
          state = {
            size: settingsRef.current.base,
            velocity: 0,
            lift: 0,
            rise: 0,
            launch: 0,
            gravity: 0,
            hopping: false,
            drawn: "",
            node: null
          };
          motion.set(index, state);
        }
        return state;
      };
      const tick = (now) => {
        raf = 0;
        if (!alive) return;
        const s = settingsRef.current;
        const dt = Math.min(1 / 30, Math.max(1e-3, (now - last) / 1e3));
        last = now;
        if (s.base !== lastBase) {
          const ratio = s.base / lastBase;
          motion.forEach((state) => {
            state.size *= ratio;
            state.velocity *= ratio;
          });
          lastBase = s.base;
        }
        const rect = root.getBoundingClientRect();
        const center = s.vertical ? rect.top + rect.height / 2 : rect.left + rect.width / 2;
        const spans = s.items.map((item) => item?.separator ? 1 : s.base);
        let cursor = -(spans.reduce((sum, span) => sum + span, 0) + s.gap * Math.max(0, spans.length - 1)) / 2;
        const rest = spans.map((span) => {
          const middle = cursor + span / 2;
          cursor += span + s.gap;
          return middle;
        });
        let focus = null;
        if (held !== null) focus = held;
        else if (pointer.inside) focus = (s.vertical ? pointer.y : pointer.x) - center;
        else if (rest[focused] !== void 0) focus = rest[focused];
        lastFocus = focus;
        lastRest = rest;
        const steps = Math.max(1, Math.ceil(dt * 240));
        const h = dt / steps;
        const k = s.stiffness / s.mass;
        const c = s.damping / s.mass;
        let moving = false;
        s.items.forEach((item, index) => {
          const node = itemRefs.current[index];
          if (!node || item?.separator) return;
          const state = entry(index);
          const reach = focus === null ? 1 : Math.abs(focus - rest[index]) / s.distance;
          const target = s.base + (s.peak - s.base) * (reach < 1 ? Math.cos(reach * Math.PI / 2) ** 2 : 0);
          if (reduce) {
            state.size = target;
            state.velocity = 0;
          } else {
            for (let i = 0; i < steps; i++) {
              state.velocity = (state.velocity + h * k * (target - state.size)) / (1 + h * c + h * h * k);
              state.size += state.velocity * h;
              if (!state.hopping) continue;
              state.rise -= state.gravity * h;
              state.lift += state.rise * h;
              if (state.lift > 0) continue;
              state.lift = 0;
              state.rise *= -0.36;
              if (state.rise < state.launch * 0.2) {
                state.rise = 0;
                state.hopping = false;
                node.removeAttribute("data-hop");
              }
            }
          }
          if (Math.abs(state.velocity) < 0.01 && Math.abs(target - state.size) < 0.01) {
            state.size = target;
            state.velocity = 0;
          } else {
            moving = true;
          }
          if (state.hopping) moving = true;
          const size = Math.max(1, state.size);
          const drawn = `${size.toFixed(2)} ${state.lift.toFixed(2)} ${s.side}`;
          if (drawn === state.drawn && node === state.node) return;
          state.drawn = drawn;
          state.node = node;
          const lift = s.side === "bottom" || s.side === "right" ? -state.lift : state.lift;
          const tile = node.firstElementChild;
          node.style.width = `${size}px`;
          node.style.height = `${size}px`;
          if (tile)
            tile.style.transform = `translate(${s.vertical ? `${lift}px, 0` : `0, ${lift}px`}) scale(${size / s.base})`;
        });
        if (moving) raf = requestAnimationFrame(tick);
      };
      const wake = () => {
        if (raf || !alive) return;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      };
      const show = () => {
        window.clearTimeout(hideTimer);
        hideTimer = 0;
        if (!hidden) return;
        hidden = false;
        root.removeAttribute("data-hidden");
      };
      const hide = () => {
        window.clearTimeout(hideTimer);
        hideTimer = 0;
        const blocked = pointer.inside || held !== null || root.contains(document.activeElement);
        if (hidden || !settingsRef.current.autoHide || blocked) return;
        hidden = true;
        root.setAttribute("data-hidden", "");
      };
      const hideLater = () => {
        if (hidden || hideTimer || !settingsRef.current.autoHide) return;
        hideTimer = window.setTimeout(hide, 600);
      };
      wakeRef.current = () => {
        const enabled = settingsRef.current.autoHide;
        if (enabled !== hiding) {
          hiding = enabled;
          if (enabled) hide();
          else show();
        }
        wake();
      };
      actionsRef.current = {
        hop: (index) => {
          const node = itemRefs.current[index];
          if (reduce || !settingsRef.current.bounce || !node) return;
          const state = entry(index);
          if (state.hopping) return;
          const height = state.size * HOP;
          state.gravity = 8 * height / (HOP_TIME * HOP_TIME);
          state.launch = state.gravity * HOP_TIME / 2;
          state.rise = state.launch;
          state.hopping = true;
          node.setAttribute("data-hop", "");
          wake();
        },
        focus: (index) => {
          focused = index;
          wake();
        },
        hold: (index) => {
          if (index === null) {
            held = null;
            wake();
            hideLater();
            return;
          }
          held = lastFocus ?? lastRest[index] ?? 0;
          show();
          wake();
        }
      };
      const onMove = (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.inside = true;
        show();
        wake();
      };
      const onLeave = () => {
        pointer.inside = false;
        wake();
        hideLater();
      };
      const onFocusOut = (event) => {
        if (!root.contains(event.relatedTarget)) hideLater();
      };
      const onWindowMove = (event) => {
        const s = settingsRef.current;
        if (!s.autoHide || pointer.inside) return;
        const host = root.offsetParent;
        const rect = host ? host.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
        const zone = EDGE + s.thickness * 0.6;
        const x = event.clientX;
        const y = event.clientY;
        const within = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        const near = {
          bottom: y >= rect.bottom - zone,
          top: y <= rect.top + zone,
          left: x <= rect.left + zone,
          right: x >= rect.right - zone
        }[s.side];
        if (within && near) show();
        else hideLater();
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerdown", onMove);
      root.addEventListener("pointerleave", onLeave);
      root.addEventListener("pointercancel", onLeave);
      root.addEventListener("focusin", show);
      root.addEventListener("focusout", onFocusOut);
      window.addEventListener("pointermove", onWindowMove);
      window.addEventListener("pointerdown", onWindowMove);
      wake();
      return () => {
        alive = false;
        cancelAnimationFrame(raf);
        window.clearTimeout(hideTimer);
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerdown", onMove);
        root.removeEventListener("pointerleave", onLeave);
        root.removeEventListener("pointercancel", onLeave);
        root.removeEventListener("focusin", show);
        root.removeEventListener("focusout", onFocusOut);
        window.removeEventListener("pointermove", onWindowMove);
        window.removeEventListener("pointerdown", onWindowMove);
        wakeRef.current = null;
        actionsRef.current = null;
        const press = pressRef.current;
        if (press) {
          window.clearTimeout(press.timer);
          press.cleanup();
        }
      };
    }, []);
    const closeMenu = (0, import_react.useCallback)((restore) => {
      const current = menuRef.current;
      if (!current || current.closing) return;
      const rows = settingsRef.current.items[current.index]?.menu ?? [];
      const next = { ...current, closing: true, restore, rows };
      menuRef.current = next;
      setMenu(next);
    }, []);
    const finishMenu = (0, import_react.useCallback)(() => {
      const current = menuRef.current;
      menuRef.current = null;
      setMenu(null);
      actionsRef.current?.hold(null);
      if (current?.restore) itemRefs.current[current.index]?.focus({ preventScroll: true });
    }, []);
    (0, import_react.useEffect)(() => {
      if (!menu || menu.closing) return void 0;
      const owner = itemRefs.current[menu.index];
      const onDown = (event) => {
        const target = event.target;
        if (target instanceof Element && (target.closest("[data-dock-menu]") || owner?.contains(target))) return;
        closeMenu(false);
      };
      const onScroll = (event) => {
        if (event.target instanceof Element && event.target.closest("[data-dock-menu]")) return;
        closeMenu(false);
      };
      const onAway = () => closeMenu(false);
      document.addEventListener("pointerdown", onDown, true);
      window.addEventListener("scroll", onScroll, true);
      window.addEventListener("resize", onAway);
      window.addEventListener("blur", onAway);
      return () => {
        document.removeEventListener("pointerdown", onDown, true);
        window.removeEventListener("scroll", onScroll, true);
        window.removeEventListener("resize", onAway);
        window.removeEventListener("blur", onAway);
      };
    }, [menu, closeMenu]);
    const openMenu = (index, mode) => {
      const node = itemRefs.current[index];
      if (!node || !items2[index]?.menu?.length) return false;
      const current = menuRef.current;
      if (current && current.index === index && !current.closing) return true;
      actionsRef.current?.hold(index);
      const rect = node.getBoundingClientRect();
      const point = {
        bottom: { x: rect.left + rect.width / 2, y: rect.top - MENU_GAP },
        top: { x: rect.left + rect.width / 2, y: rect.bottom + MENU_GAP },
        left: { x: rect.right + MENU_GAP, y: rect.top + rect.height / 2 },
        right: { x: rect.left - MENU_GAP, y: rect.top + rect.height / 2 }
      }[side];
      serialRef.current += 1;
      const next = {
        id: serialRef.current,
        index,
        point,
        keyboard: mode === "keyboard",
        closing: false,
        restore: false
      };
      menuRef.current = next;
      setMenu(next);
      return true;
    };
    const endPress = () => {
      const press = pressRef.current;
      if (!press) return;
      window.clearTimeout(press.timer);
      press.cleanup();
      pressRef.current = null;
    };
    const startPress = (event, index) => {
      endPress();
      const target = event.currentTarget;
      const press = { id: event.pointerId, x: event.clientX, y: event.clientY, timer: 0, cleanup: () => {
      } };
      if (target.hasPointerCapture?.(event.pointerId)) target.releasePointerCapture(event.pointerId);
      const onMove = (moved) => {
        if (moved.pointerId !== press.id) return;
        if (Math.hypot(moved.clientX - press.x, moved.clientY - press.y) > 8) endPress();
      };
      const onUp = (released) => {
        if (released.pointerId === press.id) endPress();
      };
      press.cleanup = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
      press.timer = window.setTimeout(() => {
        press.cleanup();
        pressRef.current = null;
        if (!openMenu(index, "press")) return;
        skipRef.current = index;
        pressingRef.current = true;
        window.addEventListener(
          "pointerup",
          () => {
            pressingRef.current = false;
          },
          { once: true }
        );
      }, HOLD_TIME);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      pressRef.current = press;
    };
    const onItemKeyDown = (event, index) => {
      const toward = { bottom: "ArrowUp", top: "ArrowDown", left: "ArrowRight", right: "ArrowLeft" }[side];
      if (event.key === "ContextMenu" || event.shiftKey && event.key === "F10" || event.key === toward) {
        if (openMenu(index, "keyboard")) event.preventDefault();
        return;
      }
      const order = items2.flatMap((item, i) => item?.separator ? [] : [i]);
      const at = order.indexOf(index);
      const keys = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
      let next;
      if (event.key === keys[0]) next = order[(at - 1 + order.length) % order.length];
      else if (event.key === keys[1]) next = order[(at + 1) % order.length];
      else if (event.key === "Home") next = order[0];
      else if (event.key === "End") next = order[order.length - 1];
      if (next === void 0) return;
      event.preventDefault();
      itemRefs.current[next]?.focus();
    };
    const openIndex = menu && !menu.closing ? menu.index : -1;
    return /* @__PURE__ */ jsxs(
      "div",
      {
        ref: rootRef,
        className: `dock dock--${side}${tiles ? "" : " dock--bare"}${className ? ` ${className}` : ""}`,
        role: "toolbar",
        "aria-label": "Dock",
        "aria-orientation": vertical ? "vertical" : "horizontal",
        style: {
          ...tokens,
          "--dock-base": `${base}px`,
          "--dock-thickness": `${thickness}px`,
          "--dock-gap": `${rawGap * fit}px`,
          "--dock-pad": `${(thickness - base) / 2}px`,
          "--dock-reach": `${peak - base}px`,
          "--dock-round": clamp(roundness, 0, 1),
          ...style
        },
        children: [
          items2.map(
            (item, index) => item?.separator ? /* @__PURE__ */ jsx("span", { className: "dock-separator", "aria-hidden": "true" }, index) : /* @__PURE__ */ jsxs(
              "button",
              {
                ref: (node) => {
                  itemRefs.current[index] = node;
                },
                type: "button",
                className: `dock-item${item.className ? ` ${item.className}` : ""}`,
                "aria-label": item.label,
                "aria-haspopup": item.menu?.length ? "menu" : void 0,
                "aria-expanded": item.menu?.length ? openIndex === index : void 0,
                "data-open": openIndex === index ? "" : void 0,
                onPointerDown: (event) => {
                  skipRef.current = -1;
                  const current = menuRef.current;
                  if (current && !current.closing) {
                    if (event.button === 2 || event.ctrlKey) return;
                    skipRef.current = index;
                    closeMenu(false);
                    return;
                  }
                  if (item.menu?.length && event.button === 0 && !event.ctrlKey) startPress(event, index);
                },
                onContextMenu: (event) => {
                  if (!item.menu?.length) return;
                  event.preventDefault();
                  endPress();
                  openMenu(index, "pointer");
                },
                onClick: () => {
                  if (skipRef.current === index) {
                    skipRef.current = -1;
                    return;
                  }
                  actionsRef.current?.hop(index);
                  item.onClick?.();
                },
                onFocus: (event) => {
                  if (event.currentTarget.matches(":focus-visible")) actionsRef.current?.focus(index);
                },
                onBlur: () => actionsRef.current?.focus(-1),
                onKeyDown: (event) => onItemKeyDown(event, index),
                children: [
                  /* @__PURE__ */ jsxs("span", { className: "dock-tile", children: [
                    /* @__PURE__ */ jsx("span", { className: "dock-face", children: item.icon }),
                    showBadges && hasBadge(item.badge) ? /* @__PURE__ */ jsx("span", { className: "dock-badge", children: item.badge === true ? null : item.badge }) : null
                  ] }),
                  showIndicators && item.active ? /* @__PURE__ */ jsx("span", { className: "dock-dot", "aria-hidden": "true" }) : null,
                  showLabels && item.label && !menu ? /* @__PURE__ */ jsx("span", { className: "dock-label", "aria-hidden": "true", children: item.label }) : null
                ]
              },
              index
            )
          ),
          menu ? /* @__PURE__ */ jsx(
            DockMenu,
            {
              rows: menu.rows ?? items2[menu.index]?.menu ?? [],
              label: items2[menu.index]?.label,
              side,
              point: menu.point,
              tokens,
              focusFirst: menu.keyboard,
              closing: menu.closing,
              pressingRef,
              onSelect: (row, keyboard) => {
                closeMenu(keyboard || Boolean(menuRef.current?.keyboard));
                row.onClick?.();
              },
              onDismiss: closeMenu,
              onExited: finishMenu
            },
            menu.id
          ) : null
        ]
      }
    );
  }

  // node_modules/@hugeicons/react/dist/esm/HugeiconsIcon.js
  var import_react2 = __toESM(require_r(), 1);
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none"
  };
  var HugeiconsIcon = (0, import_react2.forwardRef)(({ color = "currentColor", size = 24, strokeWidth, absoluteStrokeWidth = false, className = "", altIcon, showAlt = false, icon, primaryColor, secondaryColor, disableSecondaryOpacity = false, ...rest }, ref) => {
    const calculatedStrokeWidth = strokeWidth !== void 0 ? absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth : void 0;
    const strokeProps = calculatedStrokeWidth !== void 0 ? {
      strokeWidth: calculatedStrokeWidth,
      stroke: "currentColor"
    } : {};
    const elementProps = {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      color: primaryColor || color,
      className,
      ...strokeProps,
      ...rest
    };
    const currentIcon = showAlt && altIcon ? altIcon : icon;
    const svgChildren = [...currentIcon].sort(([, a], [, b]) => {
      const hasOpacityA = a.opacity !== void 0;
      const hasOpacityB = b.opacity !== void 0;
      return hasOpacityB ? 1 : hasOpacityA ? -1 : 0;
    }).map(([tag, attrs]) => {
      const isSecondaryPath = attrs.opacity !== void 0;
      const pathOpacity = isSecondaryPath && !disableSecondaryOpacity ? attrs.opacity : void 0;
      const fillProps = secondaryColor ? {
        ...attrs.stroke !== void 0 ? {
          stroke: isSecondaryPath ? secondaryColor : primaryColor || color
        } : {
          fill: isSecondaryPath ? secondaryColor : primaryColor || color
        }
      } : {};
      return (0, import_react2.createElement)(tag, {
        ...attrs,
        ...strokeProps,
        ...fillProps,
        opacity: pathOpacity,
        key: attrs.key
      });
    });
    return (0, import_react2.createElement)("svg", elementProps, svgChildren);
  });
  HugeiconsIcon.displayName = "HugeiconsIcon";

  // node_modules/@hugeicons/core-free-icons/dist/esm/index.js
  var GithubIcon = [
    ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
    ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
  ];
  var Linkedin01Icon = [
    ["path", { d: "M7 10V17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
    ["path", { d: "M11 13V17M11 13C11 11.3431 12.3431 10 14 10C15.6569 10 17 11.3431 17 13V17M11 13V10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
    ["path", { d: "M7.125 6.75H7M7.25 6.75C7.25 6.88807 7.13807 7 7 7C6.86193 7 6.75 6.88807 6.75 6.75C6.75 6.61193 6.86193 6.5 7 6.5C7.13807 6.5 7.25 6.61193 7.25 6.75Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
    ["path", { d: "M3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
  ];
  var Mail01Icon = [
    ["path", { d: "M21.5 7.99976L14.0518 11.5596C12.747 12.1468 11.253 12.1468 9.94818 11.5596L2.5 7.99976", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
    ["path", { d: "M9 4H15C18.2998 4 19.9497 4 20.9749 5.02513C22 6.05025 22 7.70017 22 11V13C22 16.2998 22 17.9497 20.9749 18.9749C19.9497 20 18.2998 20 15 20H9C5.70017 20 4.05025 20 3.02513 18.9749C2 17.9497 2 16.2998 2 13V11C2 7.70017 2 6.05025 3.02513 5.02513C4.05025 4 5.70017 4 9 4Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
  ];

  // contact-dock.jsx
  var GITHUB_URL = "https://github.com/RamaALbashir";
  var glyph = (icon) => /* @__PURE__ */ jsx(HugeiconsIcon, { icon, size: "1em", strokeWidth: 1.8 });
  var open = (url) => window.open(url, "_blank", "noopener");
  var items = [
    { icon: glyph(Mail01Icon), label: "Gmail", onClick: () => open("https://mail.google.com/mail/?view=cm&to=albasheerrama@gmail.com") },
    { icon: glyph(Linkedin01Icon), label: "LinkedIn", onClick: () => open("https://www.linkedin.com/in/rama-albashir-705b48396/") },
    { icon: glyph(GithubIcon), label: "GitHub", onClick: () => open(GITHUB_URL) }
  ];
  function ContactDock() {
    const read = () => document.documentElement.dataset.mode;
    const [theme, setTheme] = (0, import_react3.useState)(read);
    (0, import_react3.useEffect)(() => {
      const watcher = new MutationObserver(() => setTheme(read()));
      watcher.observe(document.documentElement, { attributeFilter: ["data-mode"] });
      return () => watcher.disconnect();
    }, []);
    return /* @__PURE__ */ jsx(Dock, { items, theme, accentColor: "#d9772b", baseItemSize: 52, magnification: 76 });
  }
  (0, import_client.createRoot)(document.getElementById("dock")).render(/* @__PURE__ */ jsx(ContactDock, {}));
})();
