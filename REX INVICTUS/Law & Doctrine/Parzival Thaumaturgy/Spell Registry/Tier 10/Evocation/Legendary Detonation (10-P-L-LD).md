---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Legendary Detonation"
  - "Legendary Detonation"
  - "10-P-L-LD"
registry_id: 10-P-L-LD
attribute_code: "10·Evo·Force·sphere (20)·120 feet·Instantaneous"
incantation: "Zyuton-Somul"
tier: 10
school: Evocation
affinity: P
grade: L
pz_total: 65719.3
pz_quantum: 2836079.4
t_e: 6.24
updated: 2026-11-28
---

**Legendary Detonation** (`10-P-L-LD`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **65,719 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.24 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Legendary Detonation** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-P-L-LD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·Force·sphere (20)·120 feet·Instantaneous` |
| Incantation | *Zyuton-Somul* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (20) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 40d6 force (mean 140) |
| Injury by tier | T10: 40d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A legendary blast bursts at a point in a 20-foot radius for 40d6 force injury (Dexterity resistance check halves). It is cast after its target's defences have been stripped.

### Mechanism

The field releases a compact force burst that tears apart whatever lies at its centre.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 986 |
| Source figures | cast_time: near instant; cost: legendary slot; duration: instant |
| How it was derived or tested | None. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| force blast | `140 HP x 0.40 x 4 pi (6.096 m)^2 / 0.7` | 37,359 |
| Pattern cost | `0.01 × Q10 × (1 + 0.00)` | 28,361 |

| Quantity | Value |
|---|---|
| Effect energy | 37,359 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **65,719 Pz** (98,579.0 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0232 |
| Energy-equivalent tier T_E | 6.24 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** No figures given. 40d6 force in a 20-foot radius chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Legendary Detonation (10-P-L-LD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyuton-Somul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#917375`.

![[Legendary Detonation (10-P-L-LD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.813 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.986 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.712 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.82. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·Force`; the k4 to k6 lines (sphere (20), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·Force` |
| Standard spectrometer detection range | 25.64 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 10,953 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (2.3% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Area Destruction]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Shattering Fist (9-P-L-SFT)|Shattering Fist]] (9) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[War God's Possession (10-T-M-WGSP)|War God's Possession]] (10).


---

## Tactical Assessment

The finishing strike after the shield is gone; in the source it removed a god's avatar's head.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
