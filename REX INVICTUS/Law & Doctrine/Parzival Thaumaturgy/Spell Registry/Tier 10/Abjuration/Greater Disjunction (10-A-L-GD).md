---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/abjuration
  - source/wmw
aliases:
  - "10th Tier Spell: Greater Disjunction"
  - "Greater Disjunction"
  - "10-A-L-GD"
  - "Greater Disjunction (Great Disjunction)"
registry_id: 10-A-L-GD
attribute_code: "10·Abj·None·sphere (40)·60 feet·Instantaneous"
incantation: "Zya’-Soewyn"
tier: 10
school: Abjuration
affinity: A
grade: L
pz_total: 54026.8
pz_quantum: 2836079.4
t_e: 6.04
updated: 2026-11-28
---

**Greater Disjunction** (`10-A-L-GD`) is a 10th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **54,027 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.04 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Abjuration]]
        - **Greater Disjunction** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-A-L-GD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Abj·None·sphere (40)·60 feet·Instantaneous` |
| Incantation | *Zya’-Soewyn* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Abjuration]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | sphere (40) |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Magic items in a 40-foot radius are broken outright; even divine weapons suffer. Ongoing spell effects there are ended.

### Mechanism

The field tears the bound patterns out of enchanted objects, and the stress of the release shatters the objects.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary arcane spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 983, 985, 1017 |
| Source figures | cast_time: prepared in advance; near instant; cost: legendary arcane slot; duration: instant; other: even divine weapons suffer from it |
| How it was derived or tested | Chip ran a trajectory simulation of Malar's avatar so the spell could be aimed (985). |
| Base working | [[Dispel Magic (3-A-L-DM)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| pattern unbinding | `6 items x 0.10 x Q5` | 11,466 |
| fracture | `6 items x 5000 J / 1500` | 20.0 |
| Pattern cost | `0.01 × Q10 × (1 + 0.50)` | 42,541 |

| Quantity | Value |
|---|---|
| Effect energy | 11,486 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **54,027 Pz** (81,040.2 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.019 |
| Energy-equivalent tier T_E | 6.04 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** multi target control.

**Assumptions:** Six items assumed, each holding about a tier 5 enchantment, with 10% of that stored pattern needing to be overcome. Radius from Mage's Disjunction.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Greater Disjunction (10-A-L-GD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (40) | 33 | `0000001000011` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zya’-Soewyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 6→2 | 3 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#b937b0`.

![[Greater Disjunction (10-A-L-GD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (40) | 0.917 | 0.997 | `#cc00ff` (425 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.919 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.73. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·A·None`; the k4 to k6 lines (sphere (40), 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·A·None` |
| Standard spectrometer detection range | 23.24 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 9,004 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (1.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Divination and Sensing]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Dispel Magic (3-A-L-DM)|Dispel Magic]] (base) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10) · [[Warp Reality (10-T-L-WRR)|Warp Reality]] (10) · [[Dimensional Banishment (10-A-L-DBM)|Dimensional Banishment]] (10) · [[Dimensional Imprisonment (10-A-L-DI)|Dimensional Imprisonment]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10).


---

## Tactical Assessment

Strips a hero or demigod of artifacts in one cast; devastating against forces that rely on enchanted gear.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
