---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/transmutation
  - source/wmw
aliases:
  - "5th Tier Spell: Permanency"
  - "Permanency"
  - "5-T-L-PRM"
registry_id: 5-T-L-PRM
attribute_code: "5·Tra·None·None·Touch·permanent"
incantation: "Tielixbi"
tier: 5
school: Transmutation
affinity: T
grade: L
pz_total: 1194.3
pz_quantum: 19109.4
t_e: 2.23
updated: 2026-11-28
---

**Permanency** (`5-T-L-PRM`) is a 5th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,194 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.23 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Transmutation]]
        - **Permanency** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-T-L-PRM` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Tra·None·None·Touch·permanent` |
| Incantation | *Tielixbi* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Touch |
| Area | single point or target |
| Duration | permanent |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: the enchantment formation and item materials being fixed |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Fixes the pattern of another spell or an enchantment formation so that its effect lasts without end. It is the required final step for any lasting magic item.

### Mechanism

The field welds the host pattern into the matter of the item so it no longer needs a caster to sustain it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 5 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 887, 889 |
| Source figures | duration: permanent; other: Needed for all lasting magic items; rank 10 wizard threshold |
| How it was derived or tested | Used as one step of the Glove of Strength procedure. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| pattern lock-in (order of magnitude) | `0.05 x Q5` | 955 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 955 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,194 Pz** (1,791.5 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0625 |
| Energy-equivalent tier T_E | 2.23 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** costly material.

**Assumptions:** No energy given. Lock-in taken as 5% of the tier 5 field return, a reasoned order of magnitude. Cast after the enchantment formation is drawn, so the formation materials count as the costly component.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Permanency (5-T-L-PRM) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | permanent | 29 | `0000000111011` |

### Incantation

Spoken as **Tielixbi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritielixbi* · T7: *Mitielixbi* · T8: *Nitielixbi* · T9: *Xyitielixbi*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 1→8 3→10 4→11 5→12 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8843d8`.

![[Permanency (5-T-L-PRM) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.932 | `#9600ff` (438 nm eq.) | source grid |
| Duration | permanent | 0.974 | 0.894 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Touch | 0.882 | 0.930 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.08. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·T·None`; the k4 to k6 lines (None, Touch, permanent) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·T·None` |
| Standard spectrometer detection range | 3.46 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 199 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (6.3% of it). |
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
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7) · [[Distorted Labyrinth (5-C-M-DLS)|Distorted Labyrinth]] (5) · [[Shadow Wings (3-T-L-SWA)|Shadow Wings]] (3) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Phantom Hologram (4-I-L-PHA)|Phantom Hologram]] (4).


---

## Tactical Assessment

The bottleneck skill of any magic-item industry: whoever can fix patterns controls the supply of permanent kit for elite troops.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
