---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/divination
  - source/tfbw
aliases:
  - "3rd Tier Spell: Eagle Eye"
  - "Eagle Eye"
  - "3-D-L-EE"
registry_id: 3-D-L-EE
attribute_code: "3·Div·None·None·Self·Up to 10 minutes"
incantation: "Liporly"
tier: 3
school: Divination
affinity: D
grade: L
pz_total: 93.3
pz_quantum: 2586.2
t_e: -0.32
updated: 2026-12-23
---

**Eagle Eye** (`3-D-L-EE`) is a 3rd Tier working of the [[Divination]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **93.3 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E -0.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Divination]]
        - **Eagle Eye** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-D-L-EE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Div·None·None·Self·Up to 10 minutes` |
| Incantation | *Liporly* |
| Affinity | D (Divination) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Divination]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Opens a magnified view of a distant point, which hangs in the air in front of the caster. The caster can follow a target with it for as long as attention is held. It needs a line of sight and does not see through cover.

### Mechanism

The field gathers light along the line of sight over an aperture far wider than the eye and re-forms it as an image near the caster.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Eagle Eye |
| Reported circle | 3rd Circle |
| Chapters | 3, 30, 32 |
| Use | Considered by [[Ainsley (Avalonic High Mentor)\|High Mentor Ainsley]], used by Professor Max Planck at the Jormungandr test and by [[Ewan (Avalonic mage)\|Ewan]]. |
| Rules reference | Pathfinder, Advanced Player's Guide: a 2nd-level druid and ranger divination that places a sensor above the caster. The Third Circle stated in the story stands. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| instant information | `fixed` | 1.0 |
| [upkeep] remote view at 5 km, 600 s | `0.1 Pz/s*600  [C2]` | 60.0 |
| Pattern cost | `0.01 × Q3 × (1 + 0.25)` | 32.3 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 60.0 Pz (0.1 Pz/s) |
| **Total draw** | **93.3 Pz** (140.0 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0361 |
| Energy-equivalent tier T_E | -0.32 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Neither range nor duration is stated in the text. 5 km and 10 minutes are registry estimates from its use for gunnery observation. Beyond 1 km the view is charged at the flat rate of rule C2.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Eagle Eye (3-D-L-EE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Divination | 2 | `0000000000101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Liporly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Viliporly* · T5: *Tiliporly* · T6: *Riliporly* · T7: *Miliporly* · T8: *Niliporly* · T9: *Xyiliporly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 2→0 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#619b79`.

![[Eagle Eye (3-D-L-EE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| School | Divination | 0.250 | 0.999 | `#cdff00` (625 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.887 | `#1e00ff` (463 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.97. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·D·None`; the k4 to k6 lines (None, Self, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·D·None` |
| Standard spectrometer detection range | 0.97 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 271 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Light, 2x Extraspection. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 2c 1d 1F 2g 1J` (Beyond, 2x Light, Life, Potential, 2x Extraspection, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 15.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (3.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Divination school with aspect lean Beyond, Light, 2x Extraspection. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Divination]] |
| Affinity | [[Divination]] (D) |
| Function | [[Divination and Sensing]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Clairvoyance (3-D-L-CLR)|Clairvoyance]] (3) · [[Shannon's Coding Theorem (3-D-L-SSCT)|Shannon's Coding Theorem]] (3) · [[Tongues (3-D-L-TNG)|Tongues]] (3) · [[Arcane Eye (4-D-L-AE)|Arcane Eye]] (4) · [[Augury (2-D-L-AGR)|Augury]] (2) · [[Detect Thoughts (2-D-L-DT)|Detect Thoughts]] (2) · [[Devil Detection (2-D-L-DDV)|Devil Detection]] (2) · [[Divination (4-D-L-DVN)|Divination]] (4).


---

## Tactical Assessment

Artillery observation and ranging without optics. It can also be built into a structure: the combat mode of the Eiffel Tower carries it permanently, beside its lightning workings.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Divination]] · [[Spell Breakdown Procedure]] · [[Parzival]]
