---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/divination
  - source/wmw
aliases:
  - "2nd Tier Spell: Spirit Search"
  - "Spirit Search"
  - "2-D-L-SSR"
  - "Spirit search spell"
registry_id: 2-D-L-SSR
attribute_code: "2·Div·None·None·Touch·Up to 10 minutes"
incantation: "Hilixly"
tier: 2
school: Divination
affinity: D
grade: L
pz_total: 27.8
pz_quantum: 951.4
t_e: -1.53
updated: 2026-11-28
---

**Spirit Search** (`2-D-L-SSR`) is a 2nd Tier working of the [[Divination]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **27.8 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -1.53 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Divination]]
        - **Spirit Search** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-D-L-SSR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Div·None·None·Touch·Up to 10 minutes` |
| Incantation | *Hilixly* |
| Affinity | D (Divination) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Divination]] |
| Casting time | 1 minute |
| Range | Touch |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard |

### Effect

The caster pulls memories out of a captive's mind. It works only on beings weaker than an official Magus who do not resist.

### Mechanism

The field couples to the subject's spirit and copies stored memory patterns into the caster's mind while the subject stays passive.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Magus spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 291 |
| Source figures | other: only works on beings weaker than official Magi who do not resist |
| How it was derived or tested | Chip recorded the meditation technique in Aaron's memories and compared it with stored data. |
| Base working | [[Detect Thoughts (2-D-L-DT)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Memory read | `instant information` | 1.0 |
| [upkeep] holding the link to one mind | `0.005 Pz/s x 600 s` | 3.0 |
| Pattern cost | `0.01 × Q2 × (1 + 1.50)` | 23.8 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 3.0 Pz (0.005 Pz/s) |
| **Total draw** | **27.8 Pz** (41.7 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0292 |
| Energy-equivalent tier T_E | -1.53 |
| Handling points | 1.50 |
| Grade score | 0.50 → L |

**Handling flags:** concentration, fragile, long cast.

**Assumptions:** Cast time and duration chosen; tier set for a rank 1 working.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Spirit Search (2-D-L-SSR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Divination | 2 | `0000000000101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Hilixly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihilixly* · T4: *Vihilixly* · T5: *Tihilixly* · T6: *Rihilixly* · T7: *Mihilixly* · T8: *Nihilixly* · T9: *Xyihilixly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 2→0 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a78672`.

![[Spirit Search (2-D-L-SSR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Divination | 0.250 | 0.999 | `#cdff00` (625 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.841 | `#1e00ff` (463 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.792 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.44. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·D·None`; the k4 to k6 lines (None, Touch, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·D·None` |
| Standard spectrometer detection range | 0.53 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.7 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Light, 2x Extraspection. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 2c 1d 1F 2g 1J` (Beyond, 2x Light, Life, Potential, 2x Extraspection, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 4.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (2.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Divination school with aspect lean Beyond, Light, 2x Extraspection. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Divination]] |
| Affinity | [[Divination]] (D) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Detect Thoughts (2-D-L-DT)|Detect Thoughts]] (base) · [[Scales of Kemoyin (2-A-L-SK)|Scales of Kemoyin]] (2) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Static Electricity Field (2-V-L-SEF)|Static Electricity Field]] (2) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3) · [[Illusory Body (Second Stage) (3-I-L-IBSS)|Illusory Body (Second Stage)]] (3).


---

## Tactical Assessment

Interrogation of captured low-grade personnel; useless against trained resisters or anyone of Magus grade.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Divination]] · [[Spell Breakdown Procedure]] · [[Parzival]]
