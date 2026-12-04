---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/conjuration
  - source/wmw
aliases:
  - "10th Tier Spell: Mass Summon Earth Elementals"
  - "Mass Summon Earth Elementals"
  - "10-C-L-MSEE"
registry_id: 10-C-L-MSEE
attribute_code: "10·Con·None·None·120 feet·Up to 1 hour"
incantation: "Zyemulsi"
tier: 10
school: Conjuration
affinity: C
grade: L
pz_total: 1167037.1
pz_quantum: 2836079.4
t_e: 9.11
updated: 2026-11-28
---

**Mass Summon Earth Elementals** (`10-C-L-MSEE`) is a 10th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1.17 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.11 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Conjuration]]
        - **Mass Summon Earth Elementals** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-C-L-MSEE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Con·None·None·120 feet·Up to 1 hour` |
| Incantation | *Zyemulsi* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Up to 1 hour (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A ring of brown light pulls elemental particles together and brings several earth elementals to the caster's side. They obey the caster and can help cast earth spells.

### Mechanism

The field gathers earth-element particles into a link and pulls several elementals through it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1188 |
| Source figures | other: several elementals at once |
| How it was derived or tested | None. |
| Base working | [[Conjure Elemental (5-C-M-CEN)]] |
| Consistency pass (2026-11-28) | Cost 8 times Conjure Elemental for five tiers' difference. Brought to one step below the tier-scaled figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| summoned elementals | `6 x 2000 kg x 10 Pz/kg, x 9.23 (consistency pass)` | 1.11 MPz |
| [upkeep] summon upkeep | `6 x 0.05 Pz/s x 3600 s, x 9.23 (consistency pass)` | 9,967 |
| Pattern cost | `0.01 × Q10 × (1 + 0.75)` | 49,631 |

| Quantity | Value |
|---|---|
| Effect energy | 1.11 MPz Pz |
| Upkeep energy | 9,967 Pz (2.8 Pz/s) |
| **Total draw** | **1.17 MPz Pz** (1,750,555.7 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.411 |
| Energy-equivalent tier T_E | 9.11 |
| Handling points | 0.75 |
| Grade score | 0.31 → L |

**Handling flags:** concentration, multi target control.

**Assumptions:** Six elementals of 2000 kg, 1 hour.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Mass Summon Earth Elementals (10-C-L-MSEE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 hour | 12 | `0000000011001` |

### Incantation

Spoken as **Zyemulsi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 3→10 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#b77b80`.

![[Mass Summon Earth Elementals (10-C-L-MSEE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.682 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 hour | 0.632 | 0.934 | `#00c0ff` (511 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.712 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.07. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·C·None`; the k4 to k6 lines (None, 120 feet, Up to 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·C·None` |
| Standard spectrometer detection range | 108.03 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 285,601 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 194,506 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (41.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Summoning and Conjured Creatures]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Conjure Elemental (5-C-M-CEN)|Conjure Elemental]] (base) · [[Summon Demonic Army (10-C-M-SDAM)|Summon Demonic Army]] (10) · [[Summon Companion (9-C-L-SCM)|Summon Companion]] (9) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10).


---

## Tactical Assessment

Mass engineering support: elementals harden swamp into stone and fight in the same action.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
