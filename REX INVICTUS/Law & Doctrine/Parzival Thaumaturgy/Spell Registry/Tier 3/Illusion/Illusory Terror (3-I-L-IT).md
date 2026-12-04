---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/illusion
  - source/wmw
aliases:
  - "3rd Tier Spell: Illusory Terror"
  - "Illusory Terror"
  - "3-I-L-IT"
registry_id: 3-I-L-IT
attribute_code: "3·Ill·None·cube (30)·60 feet·Up to 1 minute"
incantation: "Lai’-Borwynse"
tier: 3
school: Illusion
affinity: I
grade: L
pz_total: 55.2
pz_quantum: 2586.2
t_e: -0.85
updated: 2026-11-28
---

**Illusory Terror** (`3-I-L-IT`) is a 3rd Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **55.2 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E -0.85 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Illusion]]
        - **Illusory Terror** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-I-L-IT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Ill·None·cube (30)·60 feet·Up to 1 minute` |
| Incantation | *Lai’-Borwynse* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Illusion]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | cube (30) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | will; on success: no effect |
| Practitioner lineages | Wizard, Warlock |

### Effect

Formless thin lines like a giant web trap a group of creatures in a 30-foot cube, filled with strange laughter. Each creature makes a Wisdom save or is restrained and frightened.

### Mechanism

An illusion field links the targets' perception to a web pattern so they feel bound and hear mocking sound.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2-3 (Noah's party) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 421 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Initial binding | `instant information` | 1.0 |
| [upkeep] illusion volume | `0.00153 Pz/s x 60 s` | 0.0918 |
| [upkeep] holding about 8 minds | `0.04 Pz/s x 60 s` | 2.4 |
| Pattern cost | `0.01 × Q3 × (1 + 1.00)` | 51.7 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 2.5 Pz (0.0415 Pz/s) |
| **Total draw** | **55.2 Pz** (82.8 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0214 |
| Energy-equivalent tier T_E | -0.85 |
| Handling points | 1.00 |
| Grade score | 0.00 → L |

**Handling flags:** concentration, multi target control, save or suck.

**Assumptions:** Area, duration and target count chosen; tier set at rank 2; observed once (ch 421).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Illusory Terror (3-I-L-IT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cube (30) | 12 | `0000000011001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Lai’-Borwynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilai’-Borwynse* · T5: *Tilai’-Borwynse* · T6: *Rilai’-Borwynse* · T7: *Milai’-Borwynse* · T8: *Nilai’-Borwynse* · T9: *Xyilai’-Borwynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 3→12 4→0 | 3 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#2fd895`.

![[Illusory Terror (3-I-L-IT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.949 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Area | cube (30) | 0.333 | 0.999 | `#5bff00` (600 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.959 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.74. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·I·None`; the k4 to k6 lines (cube (30), 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·I·None` |
| Standard spectrometer detection range | 0.74 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 9.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (2.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Mind and Will]], [[Concealment and Illusion]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fog Giant (3-C-M-FG)|Fog Giant]] (3) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Misted Leap (2-C-L-ML)|Misted Leap]] (2) · [[Illusory Body (Second Stage) (3-I-L-IBSS)|Illusory Body (Second Stage)]] (3) · [[Reveal All (1-D-L-RA)|Reveal All]] (1) · [[Distrait Dream (6-E-L-DDS)|Distrait Dream]] (6).


---

## Tactical Assessment

A rearguard delaying action for a retreating party.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
