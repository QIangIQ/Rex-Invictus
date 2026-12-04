---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-6
  - spell/conjuration
  - source/wmw
aliases:
  - "6th Tier Spell: Explosive Cloudkill"
  - "Explosive Cloudkill"
  - "6-C-L-EC"
registry_id: 6-C-L-EC
attribute_code: "6·Con·Poison·sphere (20)·120 feet·Up to 10 minutes"
incantation: "Renis-Somully"
tier: 6
school: Conjuration
affinity: C
grade: L
pz_total: 6375.7
pz_quantum: 51944.6
t_e: 3.90
updated: 2026-11-28
---

**Explosive Cloudkill** (`6-C-L-EC`) is a 6th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **6,376 Pz** against a slot quantum of 51,945 Pz, which puts its energy-equivalent tier at T_E 3.90 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 6 Workings]]
      - [[Conjuration]]
        - **Explosive Cloudkill** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `6-C-L-EC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `6·Con·Poison·sphere (20)·120 feet·Up to 10 minutes` |
| Incantation | *Renis-Somully* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 6th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (20) |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 5d8 poison (mean 22.5) |
| Injury by tier | T6: 5d8 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A 20-foot-radius cloud of poison gas deals 5d8 poison injury to creatures that end a turn in it (Constitution resistance check halves). The gas then collapses into a black tornado that deals 4d6 acid injury and dissolves fallen bodies.

### Mechanism

The field makes a dense toxic gas, then pulls it inward into a spinning corrosive column over the fallen.

### Magus World record

| Field | Value |
|---|---|
| Source rank | arcane spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 945 |
| Source figures | cast_time: instant, paired with Missile Storm; cost: arcane energy |
| How it was derived or tested | Arcanist upgrade of a Weave spell; no testing shown. |
| Base working | [[Cloudkill (5-C-L-CLD)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| poison cloud, 3 triggers | `3 x 22.5 HP x 0.05 x 4 pi (6.096 m)^2 / 0.7` | 2,252 |
| acid tornado | `14 HP x 0.25 x 4 pi (6.096 m)^2 / 0.7` | 2,335 |
| conjured gas | `950 m^3 x 1.2 kg/m^3 x 1 Pz/kg` | 1,140 |
| Pattern cost | `0.01 × Q6 × (1 + 0.25)` | 649 |

| Quantity | Value |
|---|---|
| Effect energy | 5,726 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **6,376 Pz** (9,563.6 kJ) |
| Slot quantum Q6 | 51,945 Pz |
| Field gain (draw / quantum) | 0.123 |
| Energy-equivalent tier T_E | 3.90 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Cloud taken from Cloudkill (5d8, 20-foot radius, 3 triggers). Acid stage taken as 4d6 once. Level 6 as an upgraded level 5 spell.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Explosive Cloudkill (6-C-L-EC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 6 | 6 | `0000000001101` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Poison | 9 | `0000000010011` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Renis-Somully** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T7: *Mirenis-Somully* · T8: *Nirenis-Somully* · T9: *Xyirenis-Somully*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 3→2 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 4→1 | 3 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#647baf`.

![[Explosive Cloudkill (6-C-L-EC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 6 | 0.600 | 1.000 | `#00ebff` (520 nm eq.) | source grid |
| Damage | Poison | 0.643 | 0.999 | `#00afff` (507 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.893 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.982 | `#1e00ff` (463 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.973 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.914 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.80. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `6·C·Poison`; the k4 to k6 lines (sphere (20), 120 feet, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `6·C·Poison` |
| Standard spectrometer detection range | 7.98 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 2,597 Pz (0.05 × Q6) |
| Counter drawn cold (all six layers) | 5,194 Pz (0.10 × Q6) |
| Unravel after completion | 5,194 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Cold, Death, Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 1D 1F 1j` (Cold, Death, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,063 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 6th Tier quantum of 51,945 Pz (12.3% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 6th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 6 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Area Destruction]] |
| Element | [[Poison Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Cloudkill (5-C-L-CLD)|Cloudkill]] (base) · [[Toxic Bile (3-C-L-TBX)|Toxic Bile]] (3) · [[Ivory Devourer (5-C-L-IDO)|Ivory Devourer]] (5) · [[Void Devourer (5-P-L-VDI)|Void Devourer]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Thorned Thundercry (6-V-L-TT)|Thorned Thundercry]] (6) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5).


---

## Tactical Assessment

Area denial that also destroys remains and evidence; gas masks blunt the first stage but not the acid column.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 6 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
