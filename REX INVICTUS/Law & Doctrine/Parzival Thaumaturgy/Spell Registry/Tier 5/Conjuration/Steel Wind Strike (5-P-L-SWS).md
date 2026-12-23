---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/conjuration
  - source/tfbw
aliases:
  - "5th Tier Spell: Steel Wind Strike"
  - "Steel Wind Strike"
  - "5-P-L-SWS"
registry_id: 5-P-L-SWS
attribute_code: "5·Con·Force·None·30 feet·Instantaneous"
incantation: "Teton-’usin"
tier: 5
school: Conjuration
affinity: P
grade: L
pz_total: 196.7
pz_quantum: 19109.4
t_e: 0.42
updated: 2026-12-23
---

**Steel Wind Strike** (`5-P-L-SWS`) is a 5th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **197 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 0.42 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Conjuration]]
        - **Steel Wind Strike** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-P-L-SWS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Con·Force·None·30 feet·Instantaneous` |
| Incantation | *Teton-’usin* |
| Affinity | P (Pure field construct) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | somatic (glyph kata), material focus. Material: a melee weapon |
| Ritual | no |
| Injury | 6d10 force (mean 33) |
| Injury by tier | T5: 6d10 |
| Delivery | aimed melee working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster vanishes and strikes up to five targets within 30 feet with the weapon in hand, then reappears beside one of them. Each target hit takes 6d10 force injury. To a bystander the blows make one sound.

### Mechanism

A chain of short folds carries the caster from target to target faster than the body could run. Each arrival lays a blade of force along the weapon's edge.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Steel Wind Strike |
| Reported circle | 5th Circle |
| Chapters | 29 |
| Use | Used by the Sentinels of the [[Gallic Republic]] against the General's Guard, one cast by each of two men. |
| Rules reference | D&D 5e, Xanathar's Guide to Everything: 5th-level conjuration, 30 feet, S M, 6d10 force on up to five targets. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| five focused strikes, 33 injury each | `5*33*0.40*0.08` | 5.3 |
| five short folds, one 80 kg body, 9.1 m each | `5*0.01*80*15*9.144/1500` | 0.366 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 5.6 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **197 Pz** (295.1 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0103 |
| Energy-equivalent tier T_E | 0.42 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Average 6d10 = 33; five targets; weapon-like focused delivery factor 0.08.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Steel Wind Strike (5-P-L-SWS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Teton-’usin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Riteton-’usin* · T7: *Miteton-’usin* · T8: *Niteton-’usin* · T9: *Xyiteton-’usin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8ab724`.

![[Steel Wind Strike (5-P-L-SWS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.990 | `#3bff00` (593 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.932 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.979 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.29. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·C·Force`; the k4 to k6 lines (None, 30 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·C·Force` |
| Standard spectrometer detection range | 1.40 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2a 1e 1F 1G 3j` (2x Beyond, Prodigious, Potential, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 32.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (1.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]], [[Teleportation and Planar Travel]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Dimension Door (4-P-L-DD)|Dimension Door]] (4) · [[Singularity (7-P-L-SNG)|Singularity]] (7) · [[Tidal Force (4-P-L-TF)|Tidal Force]] (4) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Arcane Sword (7-P-L-ASC)|Arcane Sword]] (7) · [[Mage Sword (7-P-L-MSG)|Mage Sword]] (7) · [[Teleportation Circle (5-C-M-TC)|Teleportation Circle]] (5) · [[Tree Stride (5-C-L-TSE)|Tree Stride]] (5).


---

## Tactical Assessment

Breaks a line of heavy infantry before it can answer. The caster ends the working inside the enemy formation, in reach of whoever is left.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
