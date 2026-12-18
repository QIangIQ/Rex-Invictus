---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Tornado"
  - "Tornado"
  - "10-V-M-TRN"
  - "Tornado (legendary fusion spell)"
registry_id: 10-V-M-TRN
attribute_code: "10·Evo·Slashing·cylinder (300)·1 mile·Up to 1 minute"
incantation: "Zyusih-Xieypse"
tier: 10
school: Evocation
affinity: V
grade: M
pz_total: 2279694.3
pz_quantum: 2836079.4
t_e: 9.78
updated: 2026-11-28
---

**Tornado** (`10-V-M-TRN`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2.28 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.78 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Tornado** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-V-M-TRN` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·Slashing·cylinder (300)·1 mile·Up to 1 minute` |
| Incantation | *Zyusih-Xieypse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 1 minute |
| Range | 1 mile |
| Area | cylinder (300) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a giant spell formation |
| Ritual | no |
| Injury | 10d6 slashing (mean 35) |
| Injury by tier | T10: 10d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Many minor wind spells fuse into a tornado of air blades 300 feet in radius and 300 feet high that sucks in everything around it. Creatures there take 10d6 slashing injury (Dexterity resistance check halves) and water is thrown skyward.

### Mechanism

A large formation fuses many small wind fields into one vortex that cuts and lifts all in its path.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary fusion spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1188 |
| Source figures | range: huge swamp; other: needs a giant formation plus legendary might; product of hundreds of years of arcane study |
| How it was derived or tested | Alustriel's centuries of research into fusing minor spells. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| air blades | `35 HP x 0.40 x (2 pi r h + pi r^2) / 0.7` | 1.58 MPz |
| water lift | `2e6 kg x 9.81 x 50 m / 1500` | 654,000 |
| Pattern cost | `0.01 × Q10 × (1 + 0.75)` | 49,631 |

| Quantity | Value |
|---|---|
| Effect energy | 2.23 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.28 MPz Pz** (3,419,541.5 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.804 |
| Energy-equivalent tier T_E | 9.78 |
| Handling points | 0.75 |
| Grade score | 0.64 → M |

**Handling flags:** concentration, costly material, long cast.

**Assumptions:** Size, damage and 2000 t of water lifted 50 m chosen. The giant formation is treated as a costly, reusable component.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Tornado (10-V-M-TRN) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Slashing | 12 | `0000000011001` |
| k4 Area | cylinder (300) | 46 | `0000001011101` |
| k5 Range | 1 mile | 0 | `0000000000001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Zyusih-Xieypse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 4→1 | 3 |
| k4 Area | 0→9 2→11 3→12 4→0 6→2 | 5 |
| k5 Range | 0→8 | 1 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6369b6`.

![[Tornado (10-V-M-TRN) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Slashing | 0.857 | 0.990 | `#7b00ff` (443 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.951 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (300) | 0.514 | 0.889 | `#00ff9b` (546 nm eq.) | RI half-step |
| Range | 1 mile | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.36. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·Slashing`; the k4 to k6 lines (cylinder (300), 1 mile, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·Slashing` |
| Standard spectrometer detection range | 150.99 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Cold, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2f 1H 3j` (2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 379,949 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (80.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Slashing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[War God's Possession (10-T-M-WGSP)|War God's Possession]] (10) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7).


---

## Tactical Assessment

Clears a large area of light units and terrain cover; the formation means it must be prepared in advance.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
