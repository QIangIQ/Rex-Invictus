---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/abjuration
  - source/wmw
aliases:
  - "10th Tier Spell: Dimensional Imprisonment"
  - "Dimensional Imprisonment"
  - "10-A-L-DI"
registry_id: 10-A-L-DI
attribute_code: "10·Abj·None·None·120 feet·Up to 1 minute"
incantation: "Zyamulse"
tier: 10
school: Abjuration
affinity: A
grade: L
pz_total: 67541.2
pz_quantum: 2836079.4
t_e: 6.26
updated: 2026-11-28
---

**Dimensional Imprisonment** (`10-A-L-DI`) is a 10th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **67,541 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.26 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Abjuration]]
        - **Dimensional Imprisonment** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-A-L-DI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Abj·None·None·120 feet·Up to 1 minute` |
| Incantation | *Zyamulse* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Abjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | presence; on success: no effect |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Dimensional force locks one creature of any size in place. It cannot move or teleport while the spell lasts; a Charisma resistance check each round lets it strain against the hold.

### Mechanism

The field pins the space around the target so that neither its body nor any jump through space can carry it out.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary sorcerer spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 911 |
| Source figures | cast_time: instant; other: cast by Tiff with Absorption to stall a red dragon |
| How it was derived or tested | None. |
| Base working | [[Forcecage (7-P-L-FRC)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| restraint against a dragon | `1e6 N x 3 m per round x 10 rounds / 1500` | 20,000 |
| teleport lock | `0.01 x 50000 kg x 15 x 1000 m / 1500` | 5,000 |
| Pattern cost | `0.01 × Q10 × (1 + 0.50)` | 42,541 |

| Quantity | Value |
|---|---|
| Effect energy | 25,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **67,541 Pz** (101,311.8 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0238 |
| Energy-equivalent tier T_E | 6.26 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** concentration, save or suck.

**Assumptions:** Red dragon taken as 50 t with 1e6 N of thrust. Teleport lock costed as a 1 km jump. Legendary spell, so tier 10.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Dimensional Imprisonment (10-A-L-DI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Zyamulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#b44d8c`.

![[Dimensional Imprisonment (10-A-L-DI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.951 | `#0074ff` (495 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.712 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.83. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·A·None`; the k4 to k6 lines (None, 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·A·None` |
| Standard spectrometer detection range | 25.99 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 11,257 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (2.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Teleportation and Planar Travel]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Forcecage (7-P-L-FRC)|Forcecage]] (base) · [[Dimensional Banishment (10-A-L-DBM)|Dimensional Banishment]] (10) · [[Greater Disjunction (10-A-L-GD)|Greater Disjunction]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Dream of the Blue Veil (7-C-M-DBV)|Dream of the Blue Veil]] (7) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10).


---

## Tactical Assessment

Holds a single heavy threat in place so melee and anti-armour teams can work on it; the obvious answer to a teleporting demigod.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
