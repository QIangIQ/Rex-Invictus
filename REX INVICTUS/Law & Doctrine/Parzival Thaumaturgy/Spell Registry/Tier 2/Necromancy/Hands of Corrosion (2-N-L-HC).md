---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/necromancy
  - source/wmw
aliases:
  - "2nd Tier Spell: Hands of Corrosion"
  - "Hands of Corrosion"
  - "2-N-L-HC"
registry_id: 2-N-L-HC
attribute_code: "2·Nec·Necrotic·None·30 feet·Instantaneous"
incantation: "Hourho-’usin"
tier: 2
school: Necromancy
affinity: N
grade: L
pz_total: 19.2
pz_quantum: 951.4
t_e: -1.90
updated: 2026-11-28
---

**Hands of Corrosion** (`2-N-L-HC`) is a 2nd Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **19.2 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -1.90 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Necromancy]]
        - **Hands of Corrosion** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-N-L-HC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Nec·Necrotic·None·30 feet·Instantaneous` |
| Incantation | *Hourho-’usin* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 3d10 necrotic (mean 16.5) |
| Injury by tier | T2: 3d10 |
| Delivery | aimed melee working |
| Practitioner lineages | Wizard, Warlock |

### Effect

Several black hands reach out of the air at up to three creatures. A touch withers flesh and blood; the caster makes a melee spell attack for each hand.

### Mechanism

Negative energy forms grasping hands that strip moisture and life from what they touch.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (Underground Winter Spider vice-captain) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 356 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only; killed a level 3 acolyte on contact. |
| Base working | [[Inflict Wounds (1-N-L-IW)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Necrotic damage, 3 hands | `16.5 HP x 0.2 Pz/HP x F 0.5 x 3` | 5.0 |
| Pattern cost | `0.01 × Q2 × (1 + 0.50)` | 14.3 |

| Quantity | Value |
|---|---|
| Effect energy | 5.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **19.2 Pz** (28.8 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0202 |
| Energy-equivalent tier T_E | -1.90 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** multi target control.

**Assumptions:** Hand count, range and dice chosen; observed once (ch 356).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Hands of Corrosion (2-N-L-HC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Hourho-’usin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihourho-’usin* · T4: *Vihourho-’usin* · T5: *Tihourho-’usin* · T6: *Rihourho-’usin* · T7: *Mihourho-’usin* · T8: *Nihourho-’usin* · T9: *Xyihourho-’usin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#879c51`.

![[Hands of Corrosion (2-N-L-HC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.860 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.996 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.28. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·N·Necrotic`; the k4 to k6 lines (None, 30 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·N·Necrotic` |
| Standard spectrometer detection range | 0.44 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 3.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (2.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Inflict Wounds (1-N-L-IW)|Inflict Wounds]] (base) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2).


---

## Tactical Assessment

A close-range killer for weakly warded troops; a proper defensive field resists it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
