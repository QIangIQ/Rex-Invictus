---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/necromancy
  - source/wmw
aliases:
  - "3rd Tier Spell: Life Absorption"
  - "Life Absorption"
  - "3-N-L-LA"
  - "Life Absorption (spell)"
registry_id: 3-N-L-LA
attribute_code: "3·Nec·Necrotic·None·60 feet·Instantaneous"
incantation: "Lourho-’wyn"
tier: 3
school: Necromancy
affinity: N
grade: L
pz_total: 32.2
pz_quantum: 2586.2
t_e: -1.39
updated: 2026-11-28
---

**Life Absorption** (`3-N-L-LA`) is a 3rd Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **32.2 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E -1.39 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Necromancy]]
        - **Life Absorption** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-N-L-LA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Nec·Necrotic·None·60 feet·Instantaneous` |
| Incantation | *Lourho-’wyn* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 4d8 necrotic (mean 18) |
| Injury by tier | T3: 4d8 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Warlock |

### Effect

Green beams strike up to two creatures, which age visibly as their life force drains away. Each target makes a Constitution save, taking half on a success.

### Mechanism

The beams draw vital energy out of living tissue, accelerating ageing, and route part of it back to the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (Longbottom) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 355, 385 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. Handed over with the Dark Elven Crown. |
| Base working | [[Vampiric Touch (3-N-L-VT)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Necrotic damage, 2 targets | `18 HP x 0.2 Pz/HP x F 0.5 x 2` | 3.6 |
| Life force returned to the caster | `9 healed x 0.30 Pz` | 2.7 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 6.3 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **32.2 Pz** (48.2 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0124 |
| Energy-equivalent tier T_E | -1.39 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Target count from ch 355; dice and healing share chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Life Absorption (3-N-L-LA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Lourho-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilourho-’wyn* · T5: *Tilourho-’wyn* · T6: *Rilourho-’wyn* · T7: *Milourho-’wyn* · T8: *Nilourho-’wyn* · T9: *Xyilourho-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#4f9f87`.

![[Life Absorption (3-N-L-LA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.904 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.959 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.51. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·N·Necrotic`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·N·Necrotic` |
| Standard spectrometer detection range | 0.57 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 5.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (1.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Vampiric Touch (3-N-L-VT)|Vampiric Touch]] (base) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Wilting Domain (4-N-L-WDL)|Wilting Domain]] (4) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5).


---

## Tactical Assessment

Removes guards quietly at range; living crews and pilots are its targets.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
