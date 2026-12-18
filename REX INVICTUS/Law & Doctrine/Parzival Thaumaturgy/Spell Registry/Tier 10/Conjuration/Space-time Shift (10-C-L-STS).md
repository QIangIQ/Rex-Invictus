---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/conjuration
  - source/wmw
aliases:
  - "10th Tier Spell: Space-time Shift"
  - "Space-time Shift"
  - "10-C-L-STS"
registry_id: 10-C-L-STS
attribute_code: "10·Con·None·None·120 feet·Instantaneous"
incantation: "Zyemul"
tier: 10
school: Conjuration
affinity: C
grade: L
pz_total: 577896.4
pz_quantum: 2836079.4
t_e: 8.41
updated: 2026-11-28
---

**Space-time Shift** (`10-C-L-STS`) is a 10th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **577,896 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 8.41 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Conjuration]]
        - **Space-time Shift** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-C-L-STS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Con·None·None·120 feet·Instantaneous` |
| Incantation | *Zyemul* |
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
| Duration | Instantaneous |
| Components | spoken (incantation). Material: the casting avatar (destroyed) |
| Ritual | no |
| Resistance check | presence; on success: no effect |
| Practitioner lineages | Cleric |

### Effect

Throws one creature across space to a place it has been before. A Charisma resistance check resists.

### Mechanism

The field reads a place from the target's own past and moves the target there.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine ability (intermediate god) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1018 |
| Source figures | cast_time: instant; cost: divine force (avatar destroyed in the cast); duration: instant; other: cast by Waukeen's avatar |
| How it was derived or tested | None. |
| Base working | [[Teleport (7-C-L-TLP)]] |
| Consistency pass (2026-11-28) | Priced at 51 Pz against Teleport's 73,412 Pz three tiers lower. Brought to one band step below the tier-scaled Teleport figure; divine force pays for it. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| translocation | `0.01 x 100 kg x 15 x 5000 m / 1500, x 1.06e+04 (consistency pass)` | 531,809 |
| location recall | `instant information, x 1.06e+04 (consistency pass)` | 10,636 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 542,445 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **577,896 Pz** (866,844.6 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.204 |
| Energy-equivalent tier T_E | 8.41 |
| Handling points | 0.25 |
| Grade score | -0.55 → L |

**Handling flags:** consumed material.

**Assumptions:** Target 100 kg, jump 5 km. The casting avatar was destroyed, treated as a consumed component. Divine ability set at tier 10.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Space-time Shift (10-C-L-STS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyemul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#ff4d47`.

![[Space-time Shift (10-C-L-STS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.682 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.712 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.76. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·C·None`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·C·None` |
| Standard spectrometer detection range | 76.02 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 96,316 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (20.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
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
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Teleport (7-C-L-TLP)|Teleport]] (base) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9) · [[Fall of Seven Sins (10-E-L-FSSL)|Fall of Seven Sins]] (10) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[Mass Summon Earth Elementals (10-C-L-MSEE)|Mass Summon Earth Elementals]] (10).


---

## Tactical Assessment

Removes a commander from the fight and drops him somewhere known, possibly into danger.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
