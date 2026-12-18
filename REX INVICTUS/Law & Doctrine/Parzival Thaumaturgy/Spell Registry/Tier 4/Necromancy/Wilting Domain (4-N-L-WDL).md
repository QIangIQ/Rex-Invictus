---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/necromancy
  - source/wmw
aliases:
  - "4th Tier Spell: Wilting Domain"
  - "Wilting Domain"
  - "4-N-L-WDL"
registry_id: 4-N-L-WDL
attribute_code: "4·Nec·Necrotic·sphere (60)·Self·Up to 1 minute"
incantation: "Vourho-Siporse"
tier: 4
school: Necromancy
affinity: N
grade: L
pz_total: 9587.9
pz_quantum: 7029.9
t_e: 4.31
updated: 2026-11-28
---

**Wilting Domain** (`4-N-L-WDL`) is a 4th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9,588 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 4.31 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Necromancy]]
        - **Wilting Domain** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-N-L-WDL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Nec·Necrotic·sphere (60)·Self·Up to 1 minute` |
| Incantation | *Vourho-Siporse* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (60) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 4d6 necrotic (mean 14) |
| Injury by tier | T4: 4d6 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Warlock, Wizard |

### Effect

A grey field spreads from the caster, draining plants and animals to ash. Allies inside fight more boldly, while enemies age and lose life force; enemies make a Constitution save each round for half.

### Mechanism

A partial domain draws life force from enemies and channels part of it into allies' resolve.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 false domain (Anya) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 379 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only; called a false domain. |
| Consistency pass (2026-11-28) | The model charged 50,400 Pz, 2.6 times a rank 3 Magus's reservoir. Capped at half the Tier 4 reservoir. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Necrotic damage over 60 ft sphere | `14 HP x 0.2 Pz/HP x 4202.8 m^2 / 0.7 m^2 x 3 triggers, x 0.188 (consistency pass)` | 9,497 |
| [upkeep] emboldening about 50 allies | `0.25 Pz/s x 60 s, x 0.188 (consistency pass)` | 2.8 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 9,497 Pz |
| Upkeep energy | 2.8 Pz (0.0471 Pz/s) |
| **Total draw** | **9,588 Pz** (14,381.8 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 1.36 |
| Energy-equivalent tier T_E | 4.31 |
| Handling points | 0.25 |
| Grade score | 0.41 → L |

**Handling flags:** concentration.

**Assumptions:** Radius, dice, ally count and duration chosen; observed once (ch 379).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Wilting Domain (4-N-L-WDL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vourho-Siporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivourho-Siporse* · T6: *Rivourho-Siporse* · T7: *Mivourho-Siporse* · T8: *Nivourho-Siporse* · T9: *Xyivourho-Siporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#257fba`.

![[Wilting Domain (4-N-L-WDL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.941 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (60) | 0.972 | 0.849 | `#ff00e5` (408 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.98. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·N·Necrotic`; the k4 to k6 lines (sphere (60), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·N·Necrotic` |
| Standard spectrometer detection range | 9.79 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 704 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,598 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.36 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 4th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Area Destruction]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4).


---

## Tactical Assessment

A battlefield aura for a commander leading troops; a true domain can push it back.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
