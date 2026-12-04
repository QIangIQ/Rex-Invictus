---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-6
  - spell/enchantment
  - source/wmw
aliases:
  - "6th Tier Spell: Distrait Dream"
  - "Distrait Dream"
  - "6-E-L-DDS"
registry_id: 6-E-L-DDS
attribute_code: "6·Enc·None·sphere (20)·60 feet·Up to 1 minute"
incantation: "Ro’-Sowynse"
tier: 6
school: Enchantment
affinity: E
grade: L
pz_total: 1080.7
pz_quantum: 51944.6
t_e: 2.13
updated: 2026-11-28
---

**Distrait Dream** (`6-E-L-DDS`) is a 6th Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,081 Pz** against a slot quantum of 51,945 Pz, which puts its energy-equivalent tier at T_E 2.13 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 6 Workings]]
      - [[Enchantment]]
        - **Distrait Dream** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `6-E-L-DDS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `6·Enc·None·sphere (20)·60 feet·Up to 1 minute` |
| Incantation | *Ro’-Sowynse* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 6th Tier |
| School | [[Enchantment]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | sphere (20) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | will; on success: negates |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

Dark red waves spread from the caster over a 20-foot radius and the area falls silent. Each creature there makes a Wisdom resistance check; on a failure its truesoul sinks into its own dream and it is incapacitated and unaware of the outside world until it succeeds on a repeat check at the end of its turn. Stronger beings shake it off faster, and the spell weakens with repeated use on the same target.

### Mechanism

Dreamforce reaches the truesoul directly and pulls it into its own dream realm, cutting it off from the body's senses; resistance depends on soul strength more than physical defence.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 5 Radiant Moon dream spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 647, 648, 661, 665, 947 |
| Source figures | cost: dreamforce (stock allows rank 5 casts 3 times or less); duration: held a rank 6 for 3 seconds; success rate: 90% vs Radiant Moon truesoul; above 50% vs higher ranks; other: Effect weakens slightly with repeated use |
| How it was derived or tested | Chip fused dreamforce with illusion magic (deduction time 3h 41min 12s) and tested it in full VR against a reconstructed rank 6 spider before live use. Chip-converted Dreamscape model. |
| Base working | [[Confusion (4-E-L-CNF)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Breaking the truesoul's hold on its senses (Radiant Moon resistance, estimated) | `reasoned estimate` | 300 |
| Dream lock on up to 5 creatures | `0.005 Pz/s * 5 * 60 s` | 1.5 |
| Pattern cost | `0.01 × Q6 × (1 + 0.50)` | 779 |

| Quantity | Value |
|---|---|
| Effect energy | 302 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,081 Pz** (1,621.0 kJ) |
| Slot quantum Q6 | 51,945 Pz |
| Field gain (draw / quantum) | 0.0208 |
| Energy-equivalent tier T_E | 2.13 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** concentration, save or suck.

**Assumptions:** The source gives 90% success against a Radiant Moon truesoul, above 50% against rank 6, a 3 second hold on a rank 6, and weakening with repeated use. The 300 Pz soul term, radius and duration are chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Distrait Dream (6-E-L-DDS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 6 | 6 | `0000000001101` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Ro’-Sowynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T7: *Miro’-Sowynse* · T8: *Niro’-Sowynse* · T9: *Xyiro’-Sowynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#18abcc`.

![[Distrait Dream (6-E-L-DDS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 6 | 0.600 | 1.000 | `#00ebff` (520 nm eq.) | source grid |
| School | Enchantment | 0.375 | 0.975 | `#20ff00` (588 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.996 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.973 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 1.000 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.03. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `6·E·None`; the k4 to k6 lines (sphere (20), 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `6·E·None` |
| Standard spectrometer detection range | 3.29 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 2,597 Pz (0.05 × Q6) |
| Counter drawn cold (all six layers) | 5,194 Pz (0.10 × Q6) |
| Unravel after completion | 5,194 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1G 1h 1i 1J` (Within, Light, Life, Potential, Introspection, Flexibility, Hope, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 180 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 6th Tier quantum of 51,945 Pz (2.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 6th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 6 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Mind and Will]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Confusion (4-E-L-CNF)|Confusion]] (base) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5) · [[Illusory Terror (3-I-L-IT)|Illusory Terror]] (3) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Crimson Throne (4-E-L-CTI)|Crimson Throne]] (4) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Explosive Cloudkill (6-C-L-EC)|Explosive Cloudkill]] (6) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6).


---

## Tactical Assessment

A rare tool that can stop even a stronger demigod for a few seconds, enough for a kill shot or an escape. It is the opening move of choice against a single superior foe.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 6 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
