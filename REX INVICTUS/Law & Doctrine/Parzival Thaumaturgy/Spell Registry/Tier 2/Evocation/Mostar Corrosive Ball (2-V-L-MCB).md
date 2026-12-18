---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Mostar Corrosive Ball"
  - "Mostar Corrosive Ball"
  - "2-V-L-MCB"
registry_id: 2-V-L-MCB
attribute_code: "2·Evo·Acid·None·120 feet·Instantaneous"
incantation: "Hucid-’mul"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 31.4
pz_quantum: 951.4
t_e: -1.41
updated: 2026-11-28
---

**Mostar Corrosive Ball** (`2-V-L-MCB`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **31.4 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -1.41 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Mostar Corrosive Ball** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-MCB` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Acid·None·120 feet·Instantaneous` |
| Incantation | *Hucid-’mul* |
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
| Injury | 4d4 acid (mean 10) |
| Injury by tier | T2: 4d4 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard |

### Effect

After an incantation, the caster throws a large blue ball that arcs onto one target and bursts into hot, sky-blue acid that keeps eating downward. The target takes further damage at the end of its next turn.

### Mechanism

The pattern condenses a mass of heat-releasing acid and lobs it; once burst, the liquid keeps reacting with tissue as it sinks.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (James, official Magus) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 301 |
| Source figures | other: incantation then a thrown ball |
| How it was derived or tested | No test data; observed in a hunt on the Goat-Horned Earth Dragon. |
| Base working | [[Acid Arrow (2-V-L-AA)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Conjured acid liquid | `20 kg x 1 Pz/kg` | 20.0 |
| Acid damage, 1 target | `15 HP x 0.25 Pz/HP x F 0.5` | 1.9 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 21.9 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **31.4 Pz** (47.1 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.033 |
| Energy-equivalent tier T_E | -1.41 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Liquid mass, range and damage (10 now, 5 later) chosen; only observed in ch 301.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Mostar Corrosive Ball (2-V-L-MCB) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Hucid-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihucid-’mul* · T4: *Vihucid-’mul* · T5: *Tihucid-’mul* · T6: *Rihucid-’mul* · T7: *Mihucid-’mul* · T8: *Nihucid-’mul* · T9: *Xyihucid-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#cd9422`.

![[Mostar Corrosive Ball (2-V-L-MCB) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.992 | `#ff3700` (679 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 1.000 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.50. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Acid`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Acid` |
| Standard spectrometer detection range | 0.56 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1D 2E 2f 1j` (2x Heat, Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 5.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (3.3% of it). |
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
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Acid Arrow (2-V-L-AA)|Acid Arrow]] (base) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2).


---

## Tactical Assessment

Opens thick hide or armour for follow-up strikes; good against large beasts and parked vehicles.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
