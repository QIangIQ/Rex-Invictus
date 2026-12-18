---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/transmutation
  - source/wmw
aliases:
  - "2nd Tier Spell: Eye of Petrification"
  - "Eye of Petrification"
  - "2-T-L-EPE"
registry_id: 2-T-L-EPE
attribute_code: "2·Tra·None·None·60 feet·Instantaneous"
incantation: "Hiewyn"
tier: 2
school: Transmutation
affinity: T
grade: L
pz_total: 106.9
pz_quantum: 951.4
t_e: -0.19
updated: 2026-11-28
---

**Eye of Petrification** (`2-T-L-EPE`) is a 2nd Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **107 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.19 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Transmutation]]
        - **Eye of Petrification** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-T-L-EPE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Tra·None·None·60 feet·Instantaneous` |
| Incantation | *Hiewyn* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | somatic (glyph kata) |
| Ritual | no |
| Resistance check | constitution; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

The caster's eyes turn to slits and send out a petrifying gaze at one creature, which makes a Constitution save. On a failure it turns to stone; stronger beings are only made rigid for a moment.

### Mechanism

A narrow beam of bloodline energy restructures tissue into a stone-like mineral lattice, starting at the eyes and surface and spreading inward.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 innate (Kemoyin's Pupil level 1) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 124, 145, 179, 201, 248, 267, 421, 428, 429, 431, 445, 471, 499, 505 |
| Source figures | cast time: instant; cost: 1 spiritual force, 1 magic power |
| How it was derived or tested | Chip calculated the cost after Leylin probed the innate crystal; roughly one tenth of a model-cast spell. Tower benchmark in ch 445 put its power at the apex of rank 2 after bloodline strengthening. |
| Base working | [[Flesh to Stone (6-T-L-FSE)]] |
| Consistency pass (2026-11-28) | Stated cost is 1 spiritual force (100 Pz); the model priced full petrification of an 80 kg body at 240 Pz. Scaled to the stated cost; the rank 2 apex rating belongs to the later augmented form. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Converting an 80 kg body surface-inward to stone | `80 kg x 3 Pz/kg, x 0.396 (consistency pass)` | 95.0 |
| Pattern cost | `0.01 × Q2 × (1 + 0.25)` | 11.9 |

| Quantity | Value |
|---|---|
| Effect energy | 95.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **107 Pz** (160.3 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.112 |
| Energy-equivalent tier T_E | -0.19 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** save or suck.

**Assumptions:** Range chosen; mass at standard 80 kg. Cast cost of 1 spiritual force (ch 124). The rank 2 apex rating of ch 445 is the later augmented form.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Eye of Petrification (2-T-L-EPE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Hiewyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihiewyn* · T4: *Vihiewyn* · T5: *Tihiewyn* · T6: *Rihiewyn* · T7: *Mihiewyn* · T8: *Nihiewyn* · T9: *Xyihiewyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]]. This attribute set is shared with other workings, so the glyph carries 1 centre dot(s) to tell it apart.

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a87e81`.

![[Eye of Petrification (2-T-L-EPE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.796 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.927 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.03. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·T·None`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·T·None` |
| Standard spectrometer detection range | 1.03 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 17.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (11.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Transformation]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Flesh to Stone (6-T-L-FSE)|Flesh to Stone]] (base) · [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1) · [[Basic Transfiguration (1-T-L-BTS)|Basic Transfiguration]] (1) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1).


---

## Tactical Assessment

A single-target kill or capture tool against anything up to heavy infantry; armoured vehicles and higher grades only stall for a moment.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
