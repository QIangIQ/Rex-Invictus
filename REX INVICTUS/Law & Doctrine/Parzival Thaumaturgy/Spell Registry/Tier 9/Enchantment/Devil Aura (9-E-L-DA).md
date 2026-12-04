---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-9
  - spell/enchantment
  - source/wmw
aliases:
  - "9th Tier Spell: Devil Aura"
  - "Devil Aura"
  - "9-E-L-DA"
registry_id: 9-E-L-DA
attribute_code: "9·Enc·None·sphere (60)·Self·permanent (passive)"
incantation: "Xyo’-Siporboy"
tier: 9
school: Enchantment
affinity: E
grade: L
pz_total: 18289.4
pz_quantum: 1043335.3
t_e: 4.96
updated: 2026-11-28
---

**Devil Aura** (`9-E-L-DA`) is a 9th Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **18,289 Pz** against a slot quantum of 1.04 MPz Pz, which puts its energy-equivalent tier at T_E 4.96 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 9 Workings]]
      - [[Enchantment]]
        - **Devil Aura** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `9-E-L-DA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `9·Enc·None·sphere (60)·Self·permanent (passive)` |
| Incantation | *Xyo’-Siporboy* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 9th Tier |
| School | [[Enchantment]] |
| Casting time | Passive |
| Range | Self |
| Area | sphere (60) |
| Duration | permanent (passive) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | will; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

Lesser devils within 60 feet fall under the user's control, confusion and fear. A devil that already has a master prompts a negotiation with that master, and powerful devils grow hostile.

### Mechanism

The aura projects pure infernal authority that overrides the will of lesser devils nearby.

### Magus World record

| Field | Value |
|---|---|
| Source rank | archdevil passive domain (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1020 |
| Source figures | cast_time: passive; range: vicinity; other: owned devils trigger a negotiation |
| How it was derived or tested | Worked less than predicted in hell; could not vanquish devils on sight. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| instant information | `fixed` | 1.0 |
| [upkeep] fear and control | `0.005 Pz/s x 10 devils x 600 s` | 30.0 |
| Pattern cost | `0.01 × Q9 × (1 + 0.75)` | 18,258 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 30.0 Pz (0.05 Pz/s) |
| **Total draw** | **18,289 Pz** (27,434.1 kJ) |
| Slot quantum Q9 | 1.04 MPz Pz |
| Field gain (draw / quantum) | 0.0175 |
| Energy-equivalent tier T_E | 4.96 |
| Handling points | 0.75 |
| Grade score | -0.25 → L |

**Handling flags:** multi target control, save or suck.

**Assumptions:** Radius 60 feet and 10 devils over 10 minutes assumed. Archdevil passive set at tier 9.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Devil Aura (9-E-L-DA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 9 | 9 | `0000000010011` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | permanent (passive) | 30 | `0000000111101` |

### Incantation

Spoken as **Xyo’-Siporboy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 2→9 3→10 4→11 5→12 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#943fc5`.

![[Devil Aura (9-E-L-DA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 9 | 0.900 | 1.000 | `#b600ff` (430 nm eq.) | source grid |
| School | Enchantment | 0.375 | 0.871 | `#20ff00` (588 nm eq.) | source grid |
| Duration | permanent (passive) | 0.974 | 0.997 | `#ff00df` (408 nm eq.) | RI half-step |
| Area | sphere (60) | 0.972 | 0.997 | `#ff00e5` (408 nm eq.) | source grid |
| Range | Self | 0.706 | 0.981 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.26. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `9·E·None`; the k4 to k6 lines (sphere (60), Self, permanent (passive)) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `9·E·None` |
| Standard spectrometer detection range | 13.52 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 52,167 Pz (0.05 × Q9) |
| Counter drawn cold (all six layers) | 104,334 Pz (0.10 × Q9) |
| Unravel after completion | 104,340 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1G 1h 1i 1J` (Within, Light, Life, Potential, Introspection, Flexibility, Hope, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 3,048 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 9th Tier quantum of 1.04 MPz Pz (1.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 9th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 9 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fall of Seven Sins (10-E-L-FSSL)|Fall of Seven Sins]] (10) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7).


---

## Tactical Assessment

Turns infernal auxiliaries against their handlers; less reliable on their home ground.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 9 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
