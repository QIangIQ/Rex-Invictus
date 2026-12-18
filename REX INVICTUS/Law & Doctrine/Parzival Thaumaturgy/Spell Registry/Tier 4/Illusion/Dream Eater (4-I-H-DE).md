---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/illusion
  - source/wmw
aliases:
  - "4th Tier Spell: Dream Eater"
  - "Dream Eater"
  - "4-I-H-DE"
registry_id: 4-I-H-DE
attribute_code: "4·Ill·Psychic·None·60 feet·Up to 1 minute"
incantation: "Vaichar-’wynse"
tier: 4
school: Illusion
affinity: I
grade: H
pz_total: 9675.7
pz_quantum: 7029.9
t_e: 4.32
updated: 2026-11-28
---

**Dream Eater** (`4-I-H-DE`) is a 4th Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9,676 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 4.32 and its handling grade at **High**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Illusion]]
        - **Dream Eater** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-I-H-DE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Ill·Psychic·None·60 feet·Up to 1 minute` |
| Incantation | *Vaichar-’wynse* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Illusion]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | will; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

The caster enters a target's dream world, builds an illusion that wears down its truesoul, then devours the dream world and all in it. A target with a strong soul or that sees through the illusion can injure the caster. Usable once every 10 days.

### Mechanism

The field couples the caster's dreamforce to the target's dream world, degrades its soul with illusion, then absorbs the whole construct.

### Magus World record

| Field | Value |
|---|---|
| Source rank | bloodline ability (Nightmare Absorbing Body) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 956, 958, 1039, 1061 |
| Source figures | success_rate: risk of injury if the target's soul is too strong or sees through it; other: once every 10 days, limited by bloodline concentration |
| How it was derived or tested | Described from combat data; killed a Morning Star level legendary across the rank 3/4 gap. |
| Base working | [[Dream (5-I-L-DRM)]] |
| Consistency pass (2026-11-28) | Dream only carries messages, so the gap to its base is a gap in function. Trimmed to half the Tier 4 reservoir; the ten-day bloodline cooldown is its limit. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| truesoul dissolution | `1e4 Pz x (4 - 3), x 0.949 (consistency pass)` | 9,494 |
| lethal mental injury | `300 HP x kappa_psychic 0.02, x 0.949 (consistency pass)` | 5.7 |
| [upkeep] dreamscape illusion | `0.002 Pz/s per 1000 m^3 x 1 x 60 s + 0.005 Pz/s x 60 s, x 0.949 (consistency pass)` | 0.399 |
| Pattern cost | `0.01 × Q4 × (1 + 1.50)` | 176 |

| Quantity | Value |
|---|---|
| Effect energy | 9,500 Pz |
| Upkeep energy | 0.399 Pz (0.00665 Pz/s) |
| **Total draw** | **9,676 Pz** (14,513.6 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 1.38 |
| Energy-equivalent tier T_E | 4.32 |
| Handling points | 1.50 |
| Grade score | 1.66 → H |

**Handling flags:** concentration, fragile, save or suck.

**Assumptions:** Granted at the rank 3 to 4 boundary (rank 20 wizard compared to a Crystal Phase Magus), so tier 4. Target taken as about 300 of injury. Soul term uses the soul constant once.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Dream Eater (4-I-H-DE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | Psychic | 10 | `0000000010101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vaichar-’wynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivaichar-’wynse* · T6: *Rivaichar-’wynse* · T7: *Mivaichar-’wynse* · T8: *Nivaichar-’wynse* · T9: *Xyivaichar-’wynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 2→12 4→1 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#00b4ca`.

![[Dream Eater (4-I-H-DE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Psychic | 0.714 | 0.952 | `#004dff` (486 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.975 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.982 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.99. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·I·Psychic`; the k4 to k6 lines (None, 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·I·Psychic` |
| Standard spectrometer detection range | 9.84 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Dark, Potential, Introspection, Hopelessness and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `1F 2G 2h 1I` (Potential, 2x Introspection, 2x Flexibility, Hopelessness).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,613 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.38 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 4th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Precision Strikes]] |
| Element | [[Psychic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|High]] |

Similar workings: [[Dream (5-I-L-DRM)|Dream]] (base) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5).


---

## Tactical Assessment

An assassination tool that ignores rank gaps; the risk falls on the user if the target is too strong.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
