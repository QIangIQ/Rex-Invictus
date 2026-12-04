---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Static Electricity Field"
  - "Static Electricity Field"
  - "2-V-L-SEF"
registry_id: 2-V-L-SEF
attribute_code: "2·Evo·None·sphere (60)·Self·Up to 1 minute"
incantation: "Hu’-Siporse"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 93.4
pz_quantum: 951.4
t_e: -0.32
updated: 2026-11-28
---

**Static Electricity Field** (`2-V-L-SEF`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **93.4 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Static Electricity Field** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-SEF` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·None·sphere (60)·Self·Up to 1 minute` |
| Incantation | *Hu’-Siporse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (60) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | strength; on success: negates |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

A static electricity force field fills a 60-foot radius around the caster. Creatures inside move at half speed, and a creature trying to leave must succeed on a Strength resistance check. Fields from several casters overlap and strengthen each other: each additional caster adds 1 to the resistance check difficulty.

### Mechanism

Each caster raises a weak, wide static field from the body; the fields are in phase, so several casters together build a much stronger enclosure than any one alone.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (Thorned Thunderbird) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 688 |
| Source figures | range: large area domain; cost: minimum energy; other: Fields from several casters merge and amplify each other |
| How it was derived or tested | Chip identified it and its stacking from observation of the group cast. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Charging the field volume (25,600 m^3 at 1e6 V/m, 4.4 J/m^3) | `0.5 * 8.85e-12 * (1e6)^2 J/m^3 * 25,600 m^3 / 1500` | 75.5 |
| [upkeep] charge leakage | `0.1 Pz/s * 60 s` | 6.0 |
| Pattern cost | `0.01 × Q2 × (1 + 0.25)` | 11.9 |

| Quantity | Value |
|---|---|
| Effect energy | 75.5 Pz |
| Upkeep energy | 6.0 Pz (0.1 Pz/s) |
| **Total draw** | **93.4 Pz** (140.1 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0982 |
| Energy-equivalent tier T_E | -0.32 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Radius, field strength and the stacking rule are chosen; the text gives minimum energy consumption, large scale, and mutual amplification between casters.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Static Electricity Field (2-V-L-SEF) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Hu’-Siporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihu’-Siporse* · T4: *Vihu’-Siporse* · T5: *Tihu’-Siporse* · T6: *Rihu’-Siporse* · T7: *Mihu’-Siporse* · T8: *Nihu’-Siporse* · T9: *Xyihu’-Siporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6393a8`.

![[Static Electricity Field (2-V-L-SEF) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.889 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (60) | 0.972 | 0.742 | `#ff00e5` (408 nm eq.) | source grid |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.97. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·None`; the k4 to k6 lines (sphere (60), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·None` |
| Standard spectrometer detection range | 0.97 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 96.3 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 1c 1d 1f` (Heat, Light, Life, Energy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 15.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (9.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Scales of Kemoyin (2-A-L-SK)|Scales of Kemoyin]] (2) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Sonic Snap (0-V-L-SSI)|Sonic Snap]] (0) · [[Spirit Search (2-D-L-SSR)|Spirit Search]] (2) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3).


---

## Tactical Assessment

A group containment tool for a squad of low-rank casters to hold a stronger target in place. It degrades fliers and fast movers and costs very little.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
