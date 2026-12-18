---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/necromancy
  - source/wmw
aliases:
  - "1st Tier Spell: Umbra's Hand"
  - "Umbra's Hand"
  - "1-N-L-USH"
registry_id: 1-N-L-USH
attribute_code: "1·Nec·Necrotic·None·30 feet·1 round"
incantation: "Sourho-’usini"
tier: 1
school: Necromancy
affinity: N
grade: L
pz_total: 11.0
pz_quantum: 350.0
t_e: -2.46
updated: 2026-11-28
---

**Umbra's Hand** (`1-N-L-USH`) is a 1st Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **11.0 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -2.46 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Necromancy]]
        - **Umbra's Hand** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-N-L-USH` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Nec·Necrotic·None·30 feet·1 round` |
| Incantation | *Sourho-’usini* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | 1 round |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 1d10 necrotic (mean 5.5) |
| Injury by tier | T1: 1d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Warlock |

### Effect

A hand of negative energy rises from a shadow within 10 metres and strikes or grips one creature, holding it for a few seconds. The hand gives off little energy and is hard to notice before it acts.

### Mechanism

Negative energy is packed into the target's own shadow and given a hand shape, which drains warmth and can clamp a limb briefly.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (level 2 acolyte) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 29, 30, 31, 34, 46, 115, 359 |
| Source figures | degrees: 4 (energy attack); cast time: 4 seconds; range: 10 m; cost: 2 spiritual force, 2 magic power; other: prerequisites Shadow Studies, Basic Evocation |
| How it was derived or tested | Measured at 4 degrees in the test room; judged weaker than Acidic Aqua Shot but harder to detect (ch 31). Observed only. |
| Base working | [[Chill Touch (0-N-L-CT)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| delivered effect (4 degrees) | `4 degrees x 1 Pz/degree` | 4.0 |
| Pattern cost | `0.01 × Q1 × (1 + 1.00)` | 7.0 |

| Quantity | Value |
|---|---|
| Effect energy | 4.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **11.0 Pz** (16.5 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.0314 |
| Energy-equivalent tier T_E | -2.46 |
| Handling points | 1.00 |
| Grade score | 0.00 → L |

**Handling flags:** fragile.

**Assumptions:** Energy from the measured 4 degrees. Grip of a few seconds (ch 34) set to 1 round; 10 m rounded to 30 feet.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Umbra's Hand (1-N-L-USH) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | 1 round | 2 | `0000000000101` |

### Incantation

Spoken as **Sourho-’usini** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisourho-’usini* · T3: *Lisourho-’usini* · T4: *Visourho-’usini* · T5: *Tisourho-’usini* · T6: *Risourho-’usini* · T7: *Misourho-’usini* · T8: *Nisourho-’usini* · T9: *Xyisourho-’usini*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 2→9 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8aa347`.

![[Umbra's Hand (1-N-L-USH) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.923 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.810 | `#0017ff` (475 nm eq.) | source grid |
| Duration | 1 round | 0.158 | 0.998 | `#ffae00` (653 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.981 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.04. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·N·Necrotic`; the k4 to k6 lines (None, 30 feet, 1 round) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·N·Necrotic` |
| Standard spectrometer detection range | 0.33 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (3.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Chill Touch (0-N-L-CT)|Chill Touch]] (base) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Ground Spear (1-T-L-GSO)|Ground Spear]] (1).


---

## Tactical Assessment

A covert opener or a brief restraint; the low emission makes it suited to assassination and to pinning a single pursuer.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
