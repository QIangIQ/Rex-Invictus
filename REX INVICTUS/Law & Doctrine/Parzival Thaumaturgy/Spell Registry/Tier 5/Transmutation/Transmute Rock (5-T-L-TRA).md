---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/transmutation
  - source/tfbw
aliases:
  - "5th Tier Spell: Transmute Rock"
  - "Transmute Rock"
  - "5-T-L-TRA"
  - "Transmute Rock to Mud"
  - "Transmute Mud to Rock"
registry_id: 5-T-L-TRA
attribute_code: "5·Tra·None·cube (40)·120 feet·Until dispelled"
incantation: "Tie’-Boemulis"
tier: 5
school: Transmutation
affinity: T
grade: L
pz_total: 41873.5
pz_quantum: 19109.4
t_e: 5.78
updated: 2026-12-23
---

**Transmute Rock** (`5-T-L-TRA`) is a 5th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **41,873 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.78 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Transmutation]]
        - **Transmute Rock** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-T-L-TRA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Tra·None·cube (40)·120 feet·Until dispelled` |
| Incantation | *Tie’-Boemulis* |
| Affinity | T (Transmutation) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cube (40) |
| Duration | Until dispelled |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: clay and water |
| Ritual | no |
| Resistance check | strength; on success: no effect |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Turns rock or packed ground in a 40-foot cube into deep mud, or turns mud of the same volume into soft rock. Men and machines standing on it sink, and the ground can be closed over them by the reverse change.

### Mechanism

The field releases the bonds between grains and lets ground water into the gaps. The mass stays where it is, so the draw pays only for the change of state.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Transmute Rock, Transmute Rock to Mud, Transmute Mud to Rock |
| Reported circle | 5th Circle |
| Chapters | 5, 12 |
| Use | Cast by [[Ainsley (Avalonic High Mentor)\|High Mentor Ainsley]] on the Teutonic Knights at Seville and by an unnamed mage on the trench outside Madrid. [[Stoyan Marinov]] also knows it. |
| Rules reference | D&D 5e, Xanathar's Guide to Everything: 5th-level transmutation, 120 feet, 40-foot cube, V S M, until dispelled. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| cohesion released through 1,812 m^3 of ground | `0.01 Pz/kg*4.17e6` | 41,682 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 41,682 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **41,873 Pz** (62,810.2 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 2.19 |
| Energy-equivalent tier T_E | 5.78 |
| Handling points | 0.00 |
| Grade score | 0.39 → L |

**Handling flags:** none.

**Assumptions:** Ground at 2,300 kg/m^3; loosening priced at 0.01 Pz/kg, a tenth of the property imprint rate, because the ground gains no new property. One entry covers both directions, so the report name Transmute Rock to Mud carries this tag.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Transmute Rock (5-T-L-TRA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cube (40) | 13 | `0000000011011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Until dispelled | 11 | `0000000010111` |

### Incantation

Spoken as **Tie’-Boemulis** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritie’-Boemulis* · T7: *Mitie’-Boemulis* · T8: *Nitie’-Boemulis* · T9: *Xyitie’-Boemulis*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 3→12 4→0 | 4 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 2→9 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#59c37f`.

![[Transmute Rock (5-T-L-TRA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.932 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Until dispelled | 0.579 | 0.997 | `#00fff7` (526 nm eq.) | source grid |
| Area | cube (40) | 0.361 | 0.990 | `#36ff00` (592 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.62. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·T·None`; the k4 to k6 lines (cube (40), 120 feet, Until dispelled) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·T·None` |
| Standard spectrometer detection range | 20.46 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 6,979 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 2.19 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Endures independently once set, which places it under the decay clause of ULMTU-XIII. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIII]] | Lex Impermanentiae | Long-lived patterns drift toward reversion unless refreshed from a source that satisfies ULMTU-I. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Terrain and Matter Shaping]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Passwall (5-T-L-PSS)|Passwall]] (5) · [[Soul Web (5-T-L-SWU)|Soul Web]] (5) · [[Control Water (4-T-H-CWN)|Control Water]] (4) · [[Fabricate (4-T-L-FBR)|Fabricate]] (4) · [[Freefall (4-T-L-FRF)|Freefall]] (4) · [[Move Earth (6-T-M-ME)|Move Earth]] (6) · [[Stone Shape (4-T-M-SSO)|Stone Shape]] (4) · [[Creation (5-I-L-CRT)|Creation]] (5).


---

## Tactical Assessment

Swallows a trench line, bogs armour and closes roads. Reports of it covering a kilometre of front describe several mages casting along the line or a caster far above the Fifth Circle.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
