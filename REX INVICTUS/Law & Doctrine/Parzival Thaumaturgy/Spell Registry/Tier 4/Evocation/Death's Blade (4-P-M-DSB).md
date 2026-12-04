---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Death's Blade"
  - "Death's Blade"
  - "4-P-M-DSB"
registry_id: 4-P-M-DSB
attribute_code: "4·Evo·Force·line (500)·Self·Instantaneous"
incantation: "Vuton-Lapor"
tier: 4
school: Evocation
affinity: P
grade: M
pz_total: 9605.4
pz_quantum: 7029.9
t_e: 4.31
updated: 2026-11-28
---

**Death's Blade** (`4-P-M-DSB`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9,605 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 4.31 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Death's Blade** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-P-M-DSB` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Force·line (500)·Self·Instantaneous` |
| Incantation | *Vuton-Lapor* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | line (500) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: several prepared potions, which the spell consumes |
| Ritual | no |
| Injury | 10d10 force (mean 55) |
| Injury by tier | T4: 10d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Alchemist |

### Effect

Several potions combine in the air into a thin black arc that sweeps out in a 500-foot line, 5 feet wide. Creatures in the line make a Dexterity resistance check, taking 10d10 force damage on a failure or half on a success, and stone, trees and small hills in its path are cut cleanly in two.

### Mechanism

The potions are mixed in flight so their stored energies react into a planar cutting field one thin layer wide. The field separates matter along that plane, leaving mirror-smooth faces on whatever it crosses.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (formed from combined potions) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 485 |
| Source figures | cost: several potions, no spiritual force |
| How it was derived or tested | Potion-combination spell like Divine Prairie Flames. |
| Consistency pass (2026-11-28) | The model charged 28,000 Pz. The source pays with several potions, but gives no amount, so it is capped at half the Tier 4 reservoir. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Black arc against creatures, line 500 ft by 5 ft | `55 HP * 0.4 Pz/HP * (2*152.400 m*1.524 m = 464.5 m^2) / 0.7 m^2, x 0.34 (consistency pass)` | 4,965 |
| Cutting a thin kerf through rock (0.2 m^3 at 1e8 J/m^3) | `0.2 m^3 * 1e8 J/m^3 / 1500, x 0.34 (consistency pass)` | 4,535 |
| Pattern cost | `0.01 × Q4 × (1 + 0.50)` | 105 |

| Quantity | Value |
|---|---|
| Effect energy | 9,500 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **9,605 Pz** (14,408.2 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 1.37 |
| Energy-equivalent tier T_E | 4.31 |
| Handling points | 0.50 |
| Grade score | 0.66 → M |

**Handling flags:** costly material, consumed material.

**Assumptions:** Line length, width, dice and kerf volume are chosen. The text gives that it is a rank 3 spell built from several potions with no spiritual force cost and that it halved stones, trees and small hills.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Death's Blade (4-P-M-DSB) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | line (500) | 47 | `0000001011111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vuton-Lapor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivuton-Lapor* · T6: *Rivuton-Lapor* · T7: *Mivuton-Lapor* · T8: *Nivuton-Lapor* · T9: *Xyivuton-Lapor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 1→10 2→11 3→12 4→0 6→2 | 6 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#32a571`.

![[Death's Blade (4-P-M-DSB) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.999 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | line (500) | 0.681 | 0.961 | `#0079ff` (496 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.98. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Force`; the k4 to k6 lines (line (500), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Force` |
| Standard spectrometer detection range | 9.80 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,601 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.37 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 4th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Area Destruction]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Void Devourer (5-P-L-VDI)|Void Devourer]] (5) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4).


---

## Tactical Assessment

A battlefield clearing and flushing tool: it cuts cover, trees and earthworks across a whole front so hidden troops are exposed. Because it draws on potions rather than the caster's reserve, a tired caster can still use it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
