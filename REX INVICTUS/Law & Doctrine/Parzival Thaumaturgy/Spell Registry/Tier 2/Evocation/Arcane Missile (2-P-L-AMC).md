---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Arcane Missile"
  - "Arcane Missile"
  - "2-P-L-AMC"
  - "Arcane Missile / Missile Storm"
registry_id: 2-P-L-AMC
attribute_code: "2·Evo·Force·None·120 feet·Instantaneous"
incantation: "Huton-’mul"
tier: 2
school: Evocation
affinity: P
grade: L
pz_total: 14.3
pz_quantum: 951.4
t_e: -2.19
updated: 2026-11-28
---

**Arcane Missile** (`2-P-L-AMC`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **14.3 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -2.19 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Arcane Missile** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-P-L-AMC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Force·None·120 feet·Instantaneous` |
| Incantation | *Huton-’mul* |
| Affinity | P (Pure field construct) |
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
| Injury | 3 x (2d4+2) force (mean 7) |
| Injury by tier | T2: 3 x (2d4+2) |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Three bolts of arcane force strike targets the caster can see, each dealing 2d4 + 2 force injury. Missile Storm fires many more bolts at once.

### Mechanism

Each bolt is a tight packet of arcane energy that penetrates further than a common missile and dents metal on impact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | arcane spell (Netheril) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 914, 945 |
| Source figures | cast_time: instant; cost: arcane energy; duration: instant; other: Missile Storm is the multi-missile version |
| How it was derived or tested | Arcanist model copied from the Netheril lab, with Arcane Amplification adding 10-20% power to arcane casts. |
| Base working | [[Magic Missile (1-P-L-MM)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| three force bolts | `3 x 7 HP x 0.40 x F 0.5` | 4.2 |
| arcane amplification | `15% of bolt energy` | 0.63 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 4.8 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **14.3 Pz** (21.5 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0151 |
| Energy-equivalent tier T_E | -2.19 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Base Arcane Missile modelled with 3 bolts of 2d4 + 2 force. Arcane Amplification taken as 15% (the source gives 10 to 20%). Level 2 chosen as a step above Magic Missile.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Arcane Missile (2-P-L-AMC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Huton-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihuton-’mul* · T4: *Vihuton-’mul* · T5: *Tihuton-’mul* · T6: *Rihuton-’mul* · T7: *Mihuton-’mul* · T8: *Nihuton-’mul* · T9: *Xyihuton-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a6bd22`.

![[Arcane Missile (2-P-L-AMC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.988 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 1.000 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.16. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Force`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Force` |
| Standard spectrometer detection range | 0.38 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (1.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Magic Missile (1-P-L-MM)|Magic Missile]] (base) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Mage Sword (7-P-L-MSG)|Mage Sword]] (7) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3).


---

## Tactical Assessment

Unerring point fire that defeats light armour and machinery, useful for disabling drones or sentries one by one.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
