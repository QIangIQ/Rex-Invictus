---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/enchantment
  - source/wmw
aliases:
  - "10th Tier Spell: Fall of Seven Sins"
  - "Fall of Seven Sins"
  - "10-E-L-FSSL"
registry_id: 10-E-L-FSSL
attribute_code: "10·Enc·None·None·Sight·Up to 1 hour"
incantation: "Zyotorsi"
tier: 10
school: Enchantment
affinity: E
grade: L
pz_total: 42560.2
pz_quantum: 2836079.4
t_e: 5.80
updated: 2026-11-28
---

**Fall of Seven Sins** (`10-E-L-FSSL`) is a 10th Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **42,560 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 5.80 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Enchantment]]
        - **Fall of Seven Sins** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-E-L-FSSL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Enc·None·None·Sight·Up to 1 hour` |
| Incantation | *Zyotorsi* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Enchantment]] |
| Casting time | 1 action |
| Range | Sight |
| Area | single point or target |
| Duration | Up to 1 hour (concentration) |
| Components | spoken (incantation) |
| Ritual | no |
| Resistance check | will; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

The user turns a target's negative emotions against it, bending its mind with nightmares until it becomes a slave. It works on beings of law. A Wisdom resistance check resists.

### Mechanism

The field amplifies the target's own desires and fears into nightmares that override its will.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine ability / domain (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1176 |
| Source figures | other: works on beings of law |
| How it was derived or tested | Chip readout after the seventh sin law was taken. |
| Base working | [[Dominate Monster (8-E-L-DMM)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| instant information | `fixed` | 1.0 |
| [upkeep] domination | `0.005 Pz/s x 3600 s` | 18.0 |
| Pattern cost | `0.01 × Q10 × (1 + 0.50)` | 42,541 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 18.0 Pz (0.005 Pz/s) |
| **Total draw** | **42,560 Pz** (63,840.3 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.015 |
| Energy-equivalent tier T_E | 5.80 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** concentration, save or suck.

**Assumptions:** Duration set at 1 hour as for Dominate Monster. Divine domain set at tier 10.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Fall of Seven Sins (10-E-L-FSSL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Sight | 13 | `0000000011011` |
| k6 Duration | Up to 1 hour | 12 | `0000000011001` |

### Incantation

Spoken as **Zyotorsi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 4→12 | 4 |
| k6 Duration | 0→7 3→10 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#4b6ab5`.

![[Fall of Seven Sins (10-E-L-FSSL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Enchantment | 0.375 | 0.823 | `#20ff00` (588 nm eq.) | source grid |
| Duration | Up to 1 hour | 0.632 | 0.934 | `#00c0ff` (511 nm eq.) | source grid |
| Range | Sight | 0.765 | 0.973 | `#0007ff` (471 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.63. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·E·None`; the k4 to k6 lines (None, Sight, Up to 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·E·None` |
| Standard spectrometer detection range | 20.63 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,612 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1G 1h 1i 1J` (Within, Light, Life, Potential, Introspection, Flexibility, Hope, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 7,093 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (1.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Dominate Monster (8-E-L-DMM)|Dominate Monster]] (base) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7).


---

## Tactical Assessment

Turns enemy commanders and even peak powers with flaws into agents.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
