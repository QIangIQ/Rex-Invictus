---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Shadow Ball"
  - "Shadow Ball"
  - "2-V-L-SBA"
registry_id: 2-V-L-SBA
attribute_code: "2·Evo·Necrotic·None·120 feet·Instantaneous"
incantation: "Hurho-’mul"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 10.9
pz_quantum: 951.4
t_e: -2.47
updated: 2026-11-28
---

**Shadow Ball** (`2-V-L-SBA`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **10.9 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -2.47 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Shadow Ball** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-SBA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Necrotic·None·120 feet·Instantaneous` |
| Incantation | *Hurho-’mul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 3d8 necrotic (mean 13.5) |
| Injury by tier | T2: 3d8 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A ball of shadow energy strikes one target for 3d8 necrotic injury on a ranged spell attack.

### Mechanism

The field throws a packet of shadow energy that drains vitality where it hits.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 Shadow Weave spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1075 |
| Source figures | cost: 3000 Seres per use; other: authorisation tied to Rapid Shadow device tier |
| How it was derived or tested | Sold as a pay-per-use download. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| shadow strike | `13.5 HP x 0.20 x F 0.5` | 1.4 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 1.4 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **10.9 Pz** (16.3 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0114 |
| Energy-equivalent tier T_E | -2.47 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Damage 3d8 necrotic chosen. Rank 2 Shadow Weave spell read as level 2; the 3000 Seres fee is a licence charge.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Ball (2-V-L-SBA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Hurho-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihurho-’mul* · T4: *Vihurho-’mul* · T5: *Tihurho-’mul* · T6: *Rihurho-’mul* · T7: *Mihurho-’mul* · T8: *Nihurho-’mul* · T9: *Xyihurho-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#9bbc3e`.

![[Shadow Ball (2-V-L-SBA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 1.000 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.04. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Necrotic`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Necrotic` |
| Standard spectrometer detection range | 0.33 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 2D 2E 2f 1j` (Heat, 2x Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (1.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4).


---

## Tactical Assessment

A licensed, pay-per-use attack that any trained citizen can download and fire.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
