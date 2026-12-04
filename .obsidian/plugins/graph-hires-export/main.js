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

// graph-hires-export/main.ts
var main_exports = {};
__export(main_exports, {
  __internals: () => __internals,
  default: () => GraphHiresExport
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
function rgbToCss(rgb, a = 1) {
  const r = rgb >> 16 & 255;
  const g = rgb >> 8 & 255;
  const b = rgb & 255;
  return a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${+a.toFixed(3)})`;
}

// graph-hires-export/main.ts
var DEFAULT_SETTINGS = {
  multiplier: 4,
  scope: "viewport",
  defaultFormat: "png",
  background: "theme",
  customBackground: "#1e1e1e",
  labels: "screen",
  includeLinks: true,
  includeArrows: true,
  exportFolder: "Graph exports",
  openAfterExport: true,
  padding: 40
};
var MAX_SIDE = 16384;
var MAX_AREA = 16384 * 16384;
var FONT_FAMILY = 'ui-sans-serif, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, "Inter", "Microsoft YaHei Light", sans-serif';
function fillColorOf(r, n) {
  const c = r.colors;
  if (n.type === "focused" && c.fillFocused && c.fillFocused.a > 0) return c.fillFocused;
  if (n.color) return n.color;
  if (n.type === "tag" && c.fillTag) return c.fillTag;
  if (n.type === "unresolved" && c.fillUnresolved) return c.fillUnresolved;
  if (n.type === "attachment" && c.fillAttachment) return c.fillAttachment;
  return c.fill ?? { a: 1, rgb: 8947848 };
}
function themeBackground(el) {
  let cur = el;
  while (cur) {
    const bg = getComputedStyle(cur).backgroundColor;
    if (bg && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg)) return bg;
    cur = cur.parentElement;
  }
  const v = getComputedStyle(document.body).getPropertyValue("--background-primary").trim();
  return v || "#1e1e1e";
}
function buildScene(r, s, multiplier) {
  const dpr = window.devicePixelRatio || 1;
  const nodes = r.nodes.filter((n) => n.x != null && n.y != null && isFinite(n.x) && isFinite(n.y));
  let Z;
  let left;
  let top;
  let width;
  let height;
  if (s.scope === "viewport") {
    Z = r.scale;
    const vw = r.width * dpr;
    const vh = r.height * dpr;
    left = -r.panX / Z;
    top = -r.panY / Z;
    width = Math.round(vw * multiplier);
    height = Math.round(vh * multiplier);
  } else {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of nodes) {
      minX = Math.min(minX, n.x);
      maxX = Math.max(maxX, n.x);
      minY = Math.min(minY, n.y);
      maxY = Math.max(maxY, n.y);
    }
    if (!isFinite(minX)) {
      minX = minY = -1;
      maxX = maxY = 1;
    }
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const longOut = Math.max(r.width, r.height) * dpr * multiplier;
    const pad = s.padding * multiplier;
    const P2 = Math.max(1e-6, (longOut - 2 * pad) / Math.max(bw, bh));
    Z = P2 / multiplier;
    const nodeScale2 = Math.sqrt(1 / Z);
    const extra = 40 * nodeScale2;
    left = minX - extra - pad / P2;
    top = minY - extra - pad / P2;
    width = Math.round((bw + 2 * extra) * P2 + 2 * pad);
    height = Math.round((bh + 2 * extra + 40 * nodeScale2) * P2 + 2 * pad);
  }
  const P = Z * multiplier;
  const nodeScale = Math.sqrt(1 / Z);
  const toX = (x) => (x - left) * P;
  const toY = (y) => (y - top) * P;
  const marginX = 300;
  const inView = (x, y, rad) => toX(x + rad + marginX) >= 0 && toX(x - rad - marginX) <= width && toY(y + rad + 200) >= 0 && toY(y - rad) <= height;
  const circles = [];
  const labels = [];
  const textColor = r.colors.text ?? { a: 1, rgb: 14540253 };
  const screenTextAlpha = clamp(Math.log2(Z) + 1 - (r.fTextShowMult ?? 1), 0, 1);
  const labelAlpha = s.labels === "all" ? 1 : s.labels === "none" ? 0 : screenTextAlpha;
  for (const n of nodes) {
    const size = n.getSize();
    const rad = size * nodeScale;
    if (!inView(n.x, n.y, rad)) continue;
    circles.push({ x: toX(n.x), y: toY(n.y), r: rad * P, color: fillColorOf(r, n) });
    if (labelAlpha > 1e-3) {
      const text = safeText(n);
      if (text) {
        labels.push({
          x: toX(n.x),
          y: toY(n.y + (size + 5) * nodeScale),
          size: (14 + size / 4) * nodeScale * P,
          alpha: labelAlpha,
          wrap: 300 * nodeScale * P,
          text
        });
      }
    }
  }
  const lines = [];
  const arrows = [];
  const lineW = (r.fLineSizeMult ?? 1) / Z;
  const arrowColor = r.colors.arrow ?? textColor;
  const arrowAlpha = clamp((Z - 0.3) * 2, 0, 1) * arrowColor.a;
  const drawArrows = s.includeArrows && r.fShowArrow && arrowAlpha > 1e-3;
  if (s.includeLinks) {
    for (const l of r.links) {
      const a = l.source;
      const b = l.target;
      if (a.x == null || b.x == null) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.sqrt(dx * dx + dy * dy);
      if (len < 1e-6) continue;
      const ra = a.getSize() * nodeScale;
      const rb = b.getSize() * nodeScale;
      const x1 = toX(a.x), y1 = toY(a.y), x2 = toX(b.x), y2 = toY(b.y);
      if (Math.max(x1, x2) < 0 || Math.min(x1, x2) > width || Math.max(y1, y2) < 0 || Math.min(y1, y2) > height)
        continue;
      const mutual = Object.prototype.hasOwnProperty.call(a.reverse, b.id) && a.id.localeCompare(b.id) < 0;
      if (!mutual && len > ra + rb) {
        lines.push({
          x1: toX(a.x + dx * ra / len),
          y1: toY(a.y + dy * ra / len),
          x2: toX(b.x - dx * rb / len),
          y2: toY(b.y - dy * rb / len),
          w: lineW * P
        });
      }
      if (drawArrows && len > lineW) {
        const off = rb + 1;
        arrows.push({
          x: toX(b.x - dx * off / len),
          y: toY(b.y - dy * off / len),
          angle: Math.atan2(dy, dx),
          s: 2 * Math.sqrt(r.fLineSizeMult ?? 1) / Z * P
        });
      }
    }
  }
  let background = null;
  if (s.background === "theme") background = themeBackground(r.containerEl);
  else if (s.background === "custom") background = s.customBackground || "#000000";
  return {
    width,
    height,
    scale: P,
    background,
    lineColor: r.colors.line ?? { a: 1, rgb: 8947848 },
    arrowColor,
    arrowAlpha,
    textColor,
    lines,
    arrows,
    circles,
    labels,
    multiplier
  };
}
function safeText(n) {
  try {
    return String(n.getDisplayText() ?? "");
  } catch {
    return n.id;
  }
}
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const out = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    const next = cur + " " + words[i];
    if (ctx.measureText(next).width > maxWidth) {
      out.push(cur);
      cur = words[i];
    } else cur = next;
  }
  out.push(cur);
  return out;
}
function labelFont(size) {
  return `${size}px ${FONT_FAMILY}`;
}
function renderPng(scene) {
  const canvas = document.createElement("canvas");
  canvas.width = scene.width;
  canvas.height = scene.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create a drawing surface of that size.");
  if (scene.background) {
    ctx.fillStyle = scene.background;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }
  ctx.strokeStyle = rgbToCss(scene.lineColor.rgb, scene.lineColor.a);
  ctx.lineCap = "butt";
  const byWidth = /* @__PURE__ */ new Map();
  for (const l of scene.lines) {
    const key = Math.round(l.w * 100) / 100;
    let arr = byWidth.get(key);
    if (!arr) byWidth.set(key, arr = []);
    arr.push(l);
  }
  for (const [w, ls] of byWidth) {
    ctx.lineWidth = w;
    ctx.beginPath();
    for (const l of ls) {
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
    }
    ctx.stroke();
  }
  if (scene.arrows.length) {
    ctx.fillStyle = rgbToCss(scene.arrowColor.rgb, scene.arrowAlpha);
    for (const a of scene.arrows) {
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.rotate(a.angle);
      ctx.scale(a.s, a.s);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-4, -2);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-4, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  for (const c of scene.circles) {
    ctx.fillStyle = rgbToCss(c.color.rgb, c.color.a);
    ctx.beginPath();
    ctx.arc(c.x, c.y, Math.max(0.5, c.r), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (const t of scene.labels) {
    if (t.size < 1) continue;
    ctx.font = labelFont(t.size);
    ctx.fillStyle = rgbToCss(scene.textColor.rgb, t.alpha * scene.textColor.a);
    const lines = wrapLines(ctx, t.text, t.wrap);
    const lh = t.size * 1.25;
    lines.forEach((line, i) => ctx.fillText(line, t.x, t.y + i * lh));
  }
  return canvas;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function renderSvg(scene) {
  const k = 1 / scene.multiplier;
  const f = (v) => +(v * k).toFixed(2);
  const W = f(scene.width);
  const H = f(scene.height);
  const out = [];
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
  );
  if (scene.background) out.push(`<rect width="100%" height="100%" fill="${esc(scene.background)}"/>`);
  if (scene.lines.length) {
    out.push(
      `<g stroke="${rgbToCss(scene.lineColor.rgb)}" stroke-opacity="${scene.lineColor.a}" fill="none">`
    );
    for (const l of scene.lines) {
      out.push(
        `<line x1="${f(l.x1)}" y1="${f(l.y1)}" x2="${f(l.x2)}" y2="${f(l.y2)}" stroke-width="${f(l.w)}"/>`
      );
    }
    out.push(`</g>`);
  }
  if (scene.arrows.length) {
    out.push(`<g fill="${rgbToCss(scene.arrowColor.rgb)}" fill-opacity="${scene.arrowAlpha}">`);
    for (const a of scene.arrows) {
      const deg = +(a.angle * 180 / Math.PI).toFixed(2);
      out.push(
        `<path d="M0 0L-4 -2L-3 0L-4 2Z" transform="translate(${f(a.x)} ${f(a.y)}) rotate(${deg}) scale(${f(a.s)})"/>`
      );
    }
    out.push(`</g>`);
  }
  out.push(`<g>`);
  for (const c of scene.circles) {
    const op = c.color.a < 1 ? ` fill-opacity="${c.color.a}"` : "";
    out.push(`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${f(Math.max(0.5, c.r))}" fill="${rgbToCss(c.color.rgb)}"${op}/>`);
  }
  out.push(`</g>`);
  if (scene.labels.length) {
    const measure = document.createElement("canvas").getContext("2d");
    out.push(
      `<g fill="${rgbToCss(scene.textColor.rgb)}" text-anchor="middle" dominant-baseline="hanging" font-family="${esc(FONT_FAMILY)}">`
    );
    for (const t of scene.labels) {
      if (t.size < 1) continue;
      measure.font = labelFont(t.size);
      const lines = wrapLines(measure, t.text, t.wrap);
      const lh = t.size * 1.25;
      const op = t.alpha * scene.textColor.a;
      const tspans = lines.map((line, i) => `<tspan x="${f(t.x)}" y="${f(t.y + i * lh)}">${esc(line)}</tspan>`).join("");
      out.push(`<text font-size="${f(t.size)}" fill-opacity="${+op.toFixed(3)}">${tspans}</text>`);
    }
    out.push(`</g>`);
  }
  out.push(`</svg>`);
  return out.join("\n");
}
var GraphHiresExport = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
  }
  async onload() {
    await this.loadSettings();
    this.addSettingTab(new ExportSettingTab(this.app, this));
    this.addRibbonIcon("image-down", "Export graph as high-res image", () => this.run(this.settings.defaultFormat));
    this.addCommand({
      id: "export-png",
      name: "Export graph as PNG",
      checkCallback: (checking) => this.guard(checking, () => this.run("png"))
    });
    this.addCommand({
      id: "export-svg",
      name: "Export graph as SVG",
      checkCallback: (checking) => this.guard(checking, () => this.run("svg"))
    });
    this.addCommand({
      id: "copy-png",
      name: "Copy graph as PNG to clipboard",
      checkCallback: (checking) => this.guard(checking, () => this.run("png", true))
    });
    this.addCommand({
      id: "export-png-whole",
      name: "Export whole graph as PNG (ignores current view)",
      checkCallback: (checking) => this.guard(checking, () => this.run("png", false, "graph"))
    });
  }
  guard(checking, fn) {
    const ok = !!getRenderer(pickGraphLeaf(this.app));
    if (ok && !checking) fn();
    return ok;
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  async run(format, toClipboard = false, scopeOverride) {
    const leaf = pickGraphLeaf(this.app);
    const r = getRenderer(leaf);
    if (!r) {
      new import_obsidian.Notice("Open a graph view first.");
      return;
    }
    const s = { ...this.settings, scope: scopeOverride ?? this.settings.scope };
    try {
      let mult = Math.max(0.5, s.multiplier);
      let scene = buildScene(r, s, mult);
      if (format === "png") {
        const fit = Math.min(
          1,
          MAX_SIDE / scene.width,
          MAX_SIDE / scene.height,
          Math.sqrt(MAX_AREA / (scene.width * scene.height))
        );
        if (fit < 1) {
          mult = Math.floor(mult * fit * 100) / 100;
          scene = buildScene(r, s, mult);
          new import_obsidian.Notice(`Image would exceed ${MAX_SIDE}px, so the multiplier was reduced to ${mult}x.`);
        }
      }
      const notice = new import_obsidian.Notice(`Rendering ${scene.width} x ${scene.height} graph image...`, 0);
      await new Promise((res) => setTimeout(res, 30));
      try {
        if (format === "svg") {
          const svg = renderSvg(scene);
          const file2 = await this.writeFile("svg", new TextEncoder().encode(svg).buffer);
          this.done(file2, scene);
          return;
        }
        const canvas = renderPng(scene);
        const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
        if (!blob) throw new Error("The browser could not encode an image that large. Try a lower multiplier.");
        if (toClipboard) {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
          new import_obsidian.Notice(`Copied ${scene.width} x ${scene.height} graph image to the clipboard.`);
          return;
        }
        const file = await this.writeFile("png", await blob.arrayBuffer());
        this.done(file, scene);
      } finally {
        notice.hide();
      }
    } catch (e) {
      console.error("[graph-hires-export]", e);
      new import_obsidian.Notice(`Graph export failed: ${e.message}`);
    }
  }
  async writeFile(ext, data) {
    const folder = (0, import_obsidian.normalizePath)(this.settings.exportFolder.trim() || "/");
    if (folder !== "/" && !this.app.vault.getAbstractFileByPath(folder)) {
      await this.app.vault.createFolder(folder);
    }
    const stamp = (0, import_obsidian.moment)().format("YYYY-MM-DD HHmmss");
    const base = folder === "/" ? "" : folder + "/";
    let path = (0, import_obsidian.normalizePath)(`${base}Graph ${stamp}.${ext}`);
    let i = 2;
    while (this.app.vault.getAbstractFileByPath(path)) {
      path = (0, import_obsidian.normalizePath)(`${base}Graph ${stamp} ${i++}.${ext}`);
    }
    return this.app.vault.createBinary(path, data);
  }
  done(file, scene) {
    new import_obsidian.Notice(`Saved ${file.path} (${scene.width} x ${scene.height}).`);
    if (this.settings.openAfterExport) {
      this.app.workspace.getLeaf("tab").openFile(file);
    }
  }
};
var ExportSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const s = this.plugin.settings;
    const save = () => this.plugin.saveSettings();
    containerEl.empty();
    new import_obsidian.Setting(containerEl).setName("Resolution multiplier").setDesc(
      "Output size relative to the graph on screen. 4x of a 1920 px wide graph gives a 7680 px image. Very large images are capped at 16384 px per side."
    ).addDropdown(
      (d) => d.addOptions({ "1": "1x", "2": "2x", "3": "3x", "4": "4x", "6": "6x", "8": "8x" }).setValue(String(s.multiplier)).onChange(async (v) => (s.multiplier = Number(v), await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Area").setDesc("What part of the graph to export.").addDropdown(
      (d) => d.addOptions({ viewport: "What is on screen now", graph: "The whole graph" }).setValue(s.scope).onChange(async (v) => (s.scope = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Ribbon button format").setDesc("PNG for sharing, SVG for infinitely sharp vector output that you can edit.").addDropdown(
      (d) => d.addOptions({ png: "PNG", svg: "SVG" }).setValue(s.defaultFormat).onChange(async (v) => (s.defaultFormat = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Background").addDropdown(
      (d) => d.addOptions({ theme: "Current theme", transparent: "Transparent", custom: "Custom colour" }).setValue(s.background).onChange(async (v) => {
        s.background = v;
        await save();
        this.display();
      })
    );
    if (s.background === "custom") {
      new import_obsidian.Setting(containerEl).setName("Custom background colour").addColorPicker(
        (c) => c.setValue(s.customBackground).onChange(async (v) => (s.customBackground = v, await save()))
      );
    }
    new import_obsidian.Setting(containerEl).setName("Labels").setDesc("Same as screen follows your graph's text-fade setting at the current zoom.").addDropdown(
      (d) => d.addOptions({ screen: "Same as screen", all: "Label every note", none: "No labels" }).setValue(s.labels).onChange(async (v) => (s.labels = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Include links").addToggle((t) => t.setValue(s.includeLinks).onChange(async (v) => (s.includeLinks = v, await save())));
    new import_obsidian.Setting(containerEl).setName("Include arrows").setDesc("Only drawn when arrows are switched on in the graph's display settings.").addToggle((t) => t.setValue(s.includeArrows).onChange(async (v) => (s.includeArrows = v, await save())));
    new import_obsidian.Setting(containerEl).setName("Padding around whole graph").setDesc("Margin in screen pixels when exporting the whole graph.").addText(
      (t) => t.setValue(String(s.padding)).onChange(async (v) => {
        const n = parseInt(v, 10);
        if (!isNaN(n) && n >= 0) {
          s.padding = n;
          await save();
        }
      })
    );
    new import_obsidian.Setting(containerEl).setName("Export folder").setDesc("Vault folder for exported images. Created if missing.").addText(
      (t) => t.setValue(s.exportFolder).onChange(async (v) => (s.exportFolder = v, await save()))
    );
    new import_obsidian.Setting(containerEl).setName("Open image after export").addToggle(
      (t) => t.setValue(s.openAfterExport).onChange(async (v) => (s.openAfterExport = v, await save()))
    );
  }
};
var __internals = { buildScene, renderPng, renderSvg };
