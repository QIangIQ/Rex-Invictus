---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/abjuration
  - source/wmw
aliases:
  - "10th Tier Spell: Dimensional Banishment"
  - "Dimensional Banishment"
  - "10-A-L-DBM"
registry_id: 10-A-L-DBM
attribute_code: "10·Abj·None·None·30 feet·Instantaneous"
incantation: "Zyausin"
tier: 10
school: Abjuration
affinity: A
grade: L
pz_total: 2242541.2
pz_quantum: 2836079.4
t_e: 9.77
updated: 2026-11-28
---

**Dimensional Banishment** (`10-A-L-DBM`) is a 10th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2.24 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.77 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Abjuration]]
        - **Dimensional Banishment** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-A-L-DBM` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Abj·None·None·30 feet·Instantaneous` |
| Incantation | *Zyausin* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Abjuration]] |
| Casting time | 1 hour |
| Range | 30 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a teleportation spell formation |
| Ritual | no |
| Resistance check | presence; on success: no effect |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Laid in advance as a trap formation. When triggered, teleportation rays envelop one creature and send it to another plane. A Charisma resistance check resists. The trap works once and is then spent.

### Mechanism

The formation wraps the target in teleport rays and throws it across a plane boundary.

### Magus World record

| Field | Value |
|---|---|
| Source rank | high-ranked legendary arcane spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 973 |
| Source figures | cast_time: trap formation; other: rays come from a teleportation spell formation |
| How it was derived or tested | None; set as a trap by Rogero's master. |
| Base working | [[Banishment (4-A-M-BNS)]] |
| Consistency pass (2026-11-28) | Priced at a fifth of Banishment despite being six tiers higher. Raised toward the tier-scaled Banishment figure and capped at half the Tier 10 reservoir; the trap formation supplies it. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| plane transfer | `0.01 x 80 kg x 15 x 1e6 m / 1500, x 275 (consistency pass)` | 2.20 MPz |
| Pattern cost | `0.01 × Q10 × (1 + 0.50)` | 42,541 |

| Quantity | Value |
|---|---|
| Effect energy | 2.20 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.24 MPz Pz** (3,363,811.8 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.791 |
| Energy-equivalent tier T_E | 9.77 |
| Handling points | 0.50 |
| Grade score | 0.38 → L |

**Handling flags:** save or suck, long cast.

**Assumptions:** One 80 kg target, one plane boundary. Setting the formation taken as 1 hour.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Dimensional Banishment (10-A-L-DBM) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyausin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#e24250`.

![[Dimensional Banishment (10-A-L-DBM) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.779 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.35. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·A·None`; the k4 to k6 lines (None, 30 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·A·None` |
| Standard spectrometer detection range | 149.75 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 373,757 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (79.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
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
| Function | [[Teleportation and Planar Travel]], [[Negation and Counterspell]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Banishment (4-A-M-BNS)|Banishment]] (base) · [[Dimensional Imprisonment (10-A-L-DI)|Dimensional Imprisonment]] (10) · [[Greater Disjunction (10-A-L-GD)|Greater Disjunction]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Dream of the Blue Veil (7-C-M-DBV)|Dream of the Blue Veil]] (7) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10).


---

## Tactical Assessment

A one-shot defence for vaults and command rooms that removes an intruder without fighting.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
