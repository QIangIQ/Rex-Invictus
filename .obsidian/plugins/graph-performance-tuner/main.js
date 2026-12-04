"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// graph-performance-tuner/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => GraphPerformanceTuner
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// shared/graph-internals.ts
var GRAPH_VIEW_TYPES = ["graph", "localgraph"];
function getRenderer(leaf) {
  if (!leaf) return null;
  const view = leaf.view;
  if (!view || !GRAPH_VIEW_TYPES.includes(view.getViewType())) {
    return null;
  }
  const r = view.renderer;
  if (!r || !Array.isArray(r.nodes) || !Array.isArray(r.links)) return null;
  return r;
}
function getGraphLeaves(app, includeLocal) {
  const leaves = [...app.workspace.getLeavesOfType("graph")];
  if (includeLocal) leaves.push(...app.workspace.getLeavesOfType("localgraph"));
  return leaves;
}
function pickGraphLeaf(app) {
  const active = app.workspace.getMostRecentLeaf();
  if (getRenderer(active)) return active;
  for (const leaf of getGraphLeaves(app, true)) {
    if (getRenderer(leaf)) return leaf;
  }
  return null;
}
function degreeOf(node) {
  let d = 0;
  for (const k in node.forward) if (Object.prototype.hasOwnProperty.call(node.forward, k)) d++;
  for (const k in node.reverse) if (Object.prototype.hasOwnProperty.call(node.reverse, k)) d++;
  return d;
}

// graph-performance-tuner/main.ts
var DEFAULT_SETTINGS = {
  enabled: true,
  includeLocalGraph: true,
  maxFps: 30,
  renderScale: 1,
  labelMode: "top",
  labelTopN: 150,
  hideLabelsWhileMoving: true,
  hideLinksWhileMoving: false,
  hideLinksBelowZoom: 0,
  maxLinks: 0,
  minDegree: 0,
  showFpsOverlay: false
};
var PRESETS = {
  balanced: {
    name: "Balanced",
    desc: "30 FPS cap, top 150 labels, labels hidden while moving.",
    values: {
      maxFps: 30,
      renderScale: 1,
      labelMode: "top",
      labelTopN: 150,
      hideLabelsWhileMoving: true,
      hideLinksWhileMoving: false,
      hideLinksBelowZoom: 0,
      maxLinks: 0,
      minDegree: 0
    }
  },
  potato: {
    name: "Maximum speed",
    desc: "20 FPS cap, 75% resolution, labels on hover only, links hidden while moving and when zoomed far out, 4000 link cap.",
    values: {
      maxFps: 20,
      renderScale: 0.75,
      labelMode: "hover",
      labelTopN: 50,
      hideLabelsWhileMoving: true,
      hideLinksWhileMoving: true,
      hideLinksBelowZoom: 0.05,
      maxLinks: 4e3,
      minDegree: 1
    }
  },
  quality: {
    name: "Full quality",
    desc: "No limits. Same look as stock Obsidian, but you keep the FPS overlay if enabled.",
    values: {
      maxFps: 0,
      renderScale: 1,
      labelMode: "obsidian",
      hideLabelsWhileMoving: false,
      hideLinksWhileMoving: false,
      hideLinksBelowZoom: 0,
      maxLinks: 0,
      minDegree: 0
    }
  }
};
var has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var GraphPerformanceTuner = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    this.states = /* @__PURE__ */ new Map();
    this.settingsVersion = 0;
  }
  async onload() {
    await this.loadSettings();
    this.addSettingTab(new TunerSettingTab(this.app, this));
    this.app.workspace.onLayoutReady(() => this.scan());
    this.registerEvent(this.app.workspace.on("layout-change", () => this.scan()));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.scan()));
    this.registerInterval(window.setInterval(() => this.tick(), 1e3));
    this.addCommand({
      id: "toggle",
      name: "Toggle graph performance tuning",
      callback: async () => {
        this.settings.enabled = !this.settings.enabled;
        await this.saveSettings();
        new import_obsidian.Notice(`Graph performance tuning ${this.settings.enabled ? "on" : "off"}`);
      }
    });
    for (const [key, preset] of Object.entries(PRESETS)) {
      this.addCommand({
        id: `preset-${key}`,
        name: `Use preset: ${preset.name}`,
        callback: () => this.applyPreset(key)
      });
    }
    this.addCommand({
      id: "toggle-fps-overlay",
      name: "Toggle FPS overlay",
      callback: async () => {
        this.settings.showFpsOverlay = !this.settings.showFpsOverlay;
        await this.saveSettings();
      }
    });
    this.addCommand({
      id: "apply-light-filters",
      name: "Hide orphans, tags, attachments, unresolved links and arrows in the open graph",
      callback: () => this.applyLightFilters()
    });
  }
  onunload() {
    for (const st of this.states.values()) this.unpatch(st);
    this.states.clear();
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
    this.settingsVersion++;
    this.scan();
    for (const st of this.states.values()) {
      this.applyResolution(st);
      this.syncOverlay(st);
      st.renderer.changed?.();
    }
  }
  async applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    Object.assign(this.settings, p.values);
    this.settings.enabled = true;
    await this.saveSettings();
    new import_obsidian.Notice(`Graph preset: ${p.name}`);
  }
  applyLightFilters() {
    const leaf = pickGraphLeaf(this.app);
    const view = leaf?.view;
    if (!view?.dataEngine?.setOptions) {
      new import_obsidian.Notice("Open a graph view first.");
      return;
    }
    view.dataEngine.setOptions({
      showOrphans: false,
      showTags: false,
      showAttachments: false,
      hideUnresolved: true,
      showArrow: false
    });
    view.onOptionsChange?.();
    new import_obsidian.Notice("Graph filters set. Undo them from the graph's own Filters panel.");
  }
  // ------------------------------------------------------------------ patching
  scan() {
    const live = /* @__PURE__ */ new Set();
    for (const leaf of getGraphLeaves(this.app, true)) {
      const r = getRenderer(leaf);
      if (!r) continue;
      const isLocal = leaf.view.getViewType() === "localgraph";
      if (isLocal && !this.settings.includeLocalGraph) continue;
      live.add(r);
      this.ensurePatched(r);
    }
    for (const [r, st] of this.states) {
      if (!live.has(r)) {
        this.unpatch(st);
        this.states.delete(r);
      }
    }
  }
  tick() {
    this.scan();
    for (const st of this.states.values()) {
      st.fps = st.frames;
      st.frames = 0;
      this.updateOverlay(st);
    }
  }
  ensurePatched(r) {
    let st = this.states.get(r);
    if (!st) {
      st = {
        renderer: r,
        origCallback: null,
        wrappedCallback: null,
        px: null,
        origPxRender: null,
        origOnResize: null,
        lastFrame: -Infinity,
        frames: 0,
        fps: 0,
        overlay: null,
        sig: "",
        degree: /* @__PURE__ */ new Map(),
        labelSet: /* @__PURE__ */ new Set(),
        linkRank: /* @__PURE__ */ new Map(),
        lastScale: r.scale,
        lastPanX: r.panX,
        lastPanY: r.panY,
        movingUntil: 0
      };
      this.states.set(r, st);
    }
    const cb = r.renderCallback;
    if (typeof cb === "function" && cb !== st.wrappedCallback) {
      st.origCallback = cb;
      st.wrappedCallback = this.makeThrottledCallback(st, cb);
      r.renderCallback = st.wrappedCallback;
    }
    const px = r.px;
    if (px && px !== st.px) {
      st.px = px;
      const orig = px.render;
      st.origPxRender = orig;
      px.render = () => {
        try {
          this.beforeDraw(st);
        } catch (e) {
          console.error("[graph-performance-tuner]", e);
        }
        st.frames++;
        orig.call(px);
      };
      this.applyResolution(st);
    }
    if (!st.origOnResize && typeof r.onResize === "function") {
      const origResize = r.onResize;
      st.origOnResize = origResize;
      r.onResize = function() {
        const app = this.px;
        const dpr = window.devicePixelRatio;
        const bw = app?.renderer.width ?? 0;
        const bh = app?.renderer.height ?? 0;
        const lw = this.width * dpr;
        const lh = this.height * dpr;
        origResize.call(this);
        if (app && lw > 0 && lh > 0 && (bw !== lw || bh !== lh)) {
          const self = this;
          self.setPan?.(this.panX + (bw - lw) / 2, this.panY + (bh - lh) / 2);
        }
      };
    }
    this.syncOverlay(st);
  }
  makeThrottledCallback(st, orig) {
    const r = st.renderer;
    const wrapped = () => {
      const s = this.settings;
      if (s.enabled && s.maxFps > 0) {
        const now = performance.now();
        const wait = 1e3 / s.maxFps - (now - st.lastFrame);
        if (wait > 1) {
          const win = r.containerEl.win ?? window;
          let id = 0;
          const cancel = () => win.clearTimeout(id);
          id = win.setTimeout(() => {
            if (r.cancelRender !== cancel) return;
            r.cancelRender = null;
            wrapped();
          }, wait);
          r.cancelRender = cancel;
          return;
        }
        st.lastFrame = now;
      }
      orig();
    };
    return wrapped;
  }
  unpatch(st) {
    const r = st.renderer;
    if (st.wrappedCallback && r.renderCallback === st.wrappedCallback && st.origCallback) {
      r.renderCallback = st.origCallback;
    }
    if (st.px && st.origPxRender) {
      delete st.px.render;
      if (st.px.render !== st.origPxRender) st.px.render = st.origPxRender;
    }
    if (st.origOnResize) {
      delete r.onResize;
      if (r.onResize !== st.origOnResize) r.onResize = st.origOnResize;
    }
    if (r.px && r.px.renderer.resolution !== 1) {
      r.px.renderer.resolution = 1;
      r.onResize();
    }
    st.overlay?.remove();
    st.overlay = null;
    try {
      r.changed();
    } catch {
    }
  }
  // ------------------------------------------------------------- resolution
  applyResolution(st) {
    const r = st.renderer;
    const px = r.px;
    if (!px) return;
    const target = this.settings.enabled ? clamp(this.settings.renderScale, 0.25, 1) : 1;
    if (Math.abs(px.renderer.resolution - target) < 1e-3) return;
    px.renderer.resolution = target;
    r.onResize();
  }
  // ------------------------------------------------------------- per-frame
  refreshRankings(st) {
    const r = st.renderer;
    const sig = `${r.nodes.length}:${r.links.length}:${this.settingsVersion}`;
    if (sig === st.sig) return;
    st.sig = sig;
    st.degree.clear();
    for (const n of r.nodes) st.degree.set(n, degreeOf(n));
    const sorted = [...r.nodes].sort((a, b) => (st.degree.get(b) ?? 0) - (st.degree.get(a) ?? 0));
    st.labelSet = new Set(sorted.slice(0, Math.max(0, this.settings.labelTopN)));
    st.linkRank.clear();
    if (this.settings.maxLinks > 0) {
      const score = (l) => (st.degree.get(l.source) ?? 0) + (st.degree.get(l.target) ?? 0);
      const links = [...r.links].sort((a, b) => score(b) - score(a));
      links.forEach((l, i) => st.linkRank.set(l, i));
    }
  }
  beforeDraw(st) {
    const s = this.settings;
    if (!s.enabled) return;
    const r = st.renderer;
    this.refreshRankings(st);
    const now = performance.now();
    if (r.panning || r.dragNode || Math.abs(r.scale - st.lastScale) > r.scale * 1e-4 || Math.abs(r.panX - st.lastPanX) > 0.5 || Math.abs(r.panY - st.lastPanY) > 0.5) {
      st.movingUntil = now + 150;
    }
    st.lastScale = r.scale;
    st.lastPanX = r.panX;
    st.lastPanY = r.panY;
    const moving = now < st.movingUntil;
    const hl = r.getHighlightNode?.() ?? null;
    const isNear = (n) => !!hl && (n === hl || has(n.forward, hl.id) || has(n.reverse, hl.id));
    const minDeg = s.minDegree;
    const hideLabelsNow = moving && s.hideLabelsWhileMoving;
    for (const n of r.nodes) {
      if (!n.rendered) continue;
      const keep = n.type === "focused" || isNear(n);
      if (!keep && minDeg > 0 && (st.degree.get(n) ?? 0) < minDeg) {
        if (n.circle) n.circle.visible = false;
        if (n.text) n.text.visible = false;
        continue;
      }
      const t = n.text;
      if (!t || !t.visible || keep) continue;
      if (hideLabelsNow || s.labelMode === "hover" || s.labelMode === "top" && !st.labelSet.has(n)) {
        t.visible = false;
      }
    }
    const hideAllLinks = moving && s.hideLinksWhileMoving || s.hideLinksBelowZoom > 0 && r.scale < s.hideLinksBelowZoom;
    const capLinks = s.maxLinks > 0;
    if (!hideAllLinks && !capLinks && minDeg <= 0) return;
    for (const l of r.links) {
      if (!l.rendered) continue;
      if (hl && (l.source === hl || l.target === hl)) continue;
      let hide = hideAllLinks;
      if (!hide && capLinks) hide = (st.linkRank.get(l) ?? 0) >= s.maxLinks;
      if (!hide && minDeg > 0) {
        hide = (st.degree.get(l.source) ?? 0) < minDeg && l.source.type !== "focused" || (st.degree.get(l.target) ?? 0) < minDeg && l.target.type !== "focused";
      }
      if (hide) {
        if (l.line) l.line.visible = false;
        if (l.arrow) l.arrow.visible = false;
      }
    }
  }
  // ---------------------------------------------------------------- overlay
  syncOverlay(st) {
    const want = this.settings.showFpsOverlay;
    if (want && !st.overlay) {
      st.overlay = st.renderer.containerEl.createDiv({ cls: "gpt-fps-overlay" });
      this.updateOverlay(st);
    } else if (!want && st.overlay) {
      st.overlay.remove();
      st.overlay = null;
    }
  }
  updateOverlay(st) {
    if (!st.overlay) return;
    const r = st.renderer;
    const res = r.px?.renderer.resolution ?? 1;
    const tag = this.settings.enabled ? "" : " (tuning off)";
    st.overlay.setText(
      `${st.fps} fps \xB7 ${r.nodes.length} nodes \xB7 ${r.links.length} links \xB7 ${Math.round(res * 100)}% res${tag}`
    );
  }
  /** WebGL renderer string for the first open graph, for the diagnostics row. */
  getGpuInfo() {
    for (const st of this.states.values()) {
      const gl = st.renderer.px?.renderer?.gl;
      if (!gl) continue;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      return String(name);
    }
    return null;
  }
  getStats() {
    for (const st of this.states.values()) {
      return { nodes: st.renderer.nodes.length, links: st.renderer.links.length, fps: st.fps };
    }
    return null;
  }
};
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
var TunerSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const p = this.plugin;
    const s = p.settings;
    const save = async () => {
      await p.saveSettings();
    };
    containerEl.empty();
    containerEl.addClass("gpt-settings");
    const diag = containerEl.createDiv({ cls: "gpt-diagnostics" });
    const stats = p.getStats();
    const gpu = p.getGpuInfo();
    if (stats) {
      diag.createDiv({
        text: `Open graph: ${stats.nodes} nodes, ${stats.links} links, ${stats.fps} fps in the last second.`
      });
    } else {
      diag.createDiv({ text: "Open the graph view to see live stats here." });
    }
    if (gpu) {
      diag.createDiv({ text: `GPU: ${gpu}` });
      if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) {
        diag.createDiv({
          cls: "gpt-warning",
          text: "The graph is being drawn in software, not on your graphics card. Turn on Settings > Appearance > Hardware acceleration and restart Obsidian. That alone is usually a 10x speedup."
        });
      }
    }
    new import_obsidian.Setting(containerEl).setName("Enable tuning").setDesc("Master switch. When off, the graph renders exactly as stock Obsidian.").addToggle((t) => t.setValue(s.enabled).onChange(async (v) => (s.enabled = v, await save())));
    new import_obsidian.Setting(containerEl).setName("Apply to local graph").setDesc("Also tune the local graph sidebar pane.").addToggle(
      (t) => t.setValue(s.includeLocalGraph).onChange(async (v) => (s.includeLocalGraph = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Presets").setHeading();
    for (const [key, preset] of Object.entries(PRESETS)) {
      new import_obsidian.Setting(containerEl).setName(preset.name).setDesc(preset.desc).addButton(
        (b) => b.setButtonText("Apply").onClick(async () => {
          await p.applyPreset(key);
          this.display();
        })
      );
    }
    new import_obsidian.Setting(containerEl).setName("Rendering").setHeading();
    new import_obsidian.Setting(containerEl).setName("Frame rate cap").setDesc("Upper limit on redraws per second while the graph is moving. 0 means unlimited.").addSlider(
      (sl) => sl.setLimits(0, 60, 5).setValue(s.maxFps).setDynamicTooltip().onChange(async (v) => (s.maxFps = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Render resolution").setDesc(
      "Draw the graph at a fraction of screen resolution and let the browser upscale it. Big win on high-DPI screens and weak GPUs, at the cost of softer edges."
    ).addDropdown(
      (d) => d.addOptions({ "1": "100% (native)", "0.75": "75%", "0.5": "50%", "0.35": "35%" }).setValue(String(s.renderScale)).onChange(async (v) => (s.renderScale = Number(v), await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Labels").setHeading();
    new import_obsidian.Setting(containerEl).setName("Which labels to draw").setDesc(
      "Text labels are the most expensive part of the graph. The hovered note and its neighbours always keep their labels."
    ).addDropdown(
      (d) => d.addOptions({
        obsidian: "All (Obsidian's own fade rules)",
        top: "Only the most-linked notes",
        hover: "Only on hover"
      }).setValue(s.labelMode).onChange(async (v) => {
        s.labelMode = v;
        await save();
        this.display();
      })
    );
    if (s.labelMode === "top") {
      new import_obsidian.Setting(containerEl).setName("Number of labelled notes").setDesc("How many of the most-linked notes keep their labels.").addText(
        (t) => t.setValue(String(s.labelTopN)).onChange(async (v) => {
          const n = parseInt(v, 10);
          if (!isNaN(n) && n >= 0) {
            s.labelTopN = n;
            await save();
          }
        })
      );
    }
    new import_obsidian.Setting(containerEl).setName("Hide labels while moving").setDesc("Drop labels during pan, zoom and drag; they come back as soon as the view settles.").addToggle(
      (t) => t.setValue(s.hideLabelsWhileMoving).onChange(async (v) => (s.hideLabelsWhileMoving = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Links and nodes").setHeading();
    new import_obsidian.Setting(containerEl).setName("Hide links while moving").setDesc("Draw only the nodes during pan, zoom and drag.").addToggle(
      (t) => t.setValue(s.hideLinksWhileMoving).onChange(async (v) => (s.hideLinksWhileMoving = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Hide links when zoomed out past").setDesc(
      "Zoom level below which links are not drawn at all. 0 turns this off. Your graph usually sits around 0.05, so try 0.06 to 0.1."
    ).addText(
      (t) => t.setValue(String(s.hideLinksBelowZoom)).onChange(async (v) => {
        const n = parseFloat(v);
        if (!isNaN(n) && n >= 0) {
          s.hideLinksBelowZoom = n;
          await save();
        }
      })
    );
    new import_obsidian.Setting(containerEl).setName("Maximum links drawn").setDesc("Keep only the links between the most-connected notes. 0 means no limit.").addText(
      (t) => t.setValue(String(s.maxLinks)).onChange(async (v) => {
        const n = parseInt(v, 10);
        if (!isNaN(n) && n >= 0) {
          s.maxLinks = n;
          await save();
        }
      })
    );
    new import_obsidian.Setting(containerEl).setName("Minimum links per note").setDesc(
      "Hide notes with fewer links than this, plus their links. 1 hides orphans. They still take part in the layout, so the graph shape stays the same."
    ).addSlider(
      (sl) => sl.setLimits(0, 10, 1).setValue(s.minDegree).setDynamicTooltip().onChange(async (v) => (s.minDegree = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Diagnostics").setHeading();
    new import_obsidian.Setting(containerEl).setName("Show FPS overlay").setDesc("Small counter in the corner of each graph view.").addToggle(
      (t) => t.setValue(s.showFpsOverlay).onChange(async (v) => (s.showFpsOverlay = v, await save()))
    );
  }
};
