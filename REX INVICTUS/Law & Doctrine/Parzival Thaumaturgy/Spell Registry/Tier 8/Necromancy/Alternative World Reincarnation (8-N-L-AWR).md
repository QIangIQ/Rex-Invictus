---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-8
  - spell/necromancy
  - source/wmw
aliases:
  - "8th Tier Spell: Alternative World Reincarnation"
  - "Alternative World Reincarnation"
  - "8-N-L-AWR"
registry_id: 8-N-L-AWR
attribute_code: "8·Nec·None·None·Another world·permanent until dismissed"
incantation: "Noubaxbiy"
tier: 8
school: Necromancy
affinity: N
grade: L
pz_total: 154897.8
pz_quantum: 383821.6
t_e: 7.09
updated: 2026-11-28
---

**Alternative World Reincarnation** (`8-N-L-AWR`) is a 8th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **154,898 Pz** against a slot quantum of 383,822 Pz, which puts its energy-equivalent tier at T_E 7.09 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 8 Workings]]
      - [[Necromancy]]
        - **Alternative World Reincarnation** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `8-N-L-AWR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `8·Nec·None·None·Another world·permanent until dismissed` |
| Incantation | *Noubaxbiy* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 8th Tier |
| School | [[Necromancy]] |
| Casting time | 1 hour |
| Range | Another world |
| Area | single point or target |
| Duration | permanent until dismissed |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard |

### Effect

The caster splits off a clone of their truesoul and projects it into another world, where it is reborn as a native. The clone is tuned to that world's origin force so even gods there see it as native, and the caster keeps full control of it.

### Mechanism

The working cuts a share of the truesoul away from the main body, hides it, and fits it to the frequency of a foreign world's origin force so it can be born there without leaving a trace of its source.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 7 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 787, 788, 789 |
| Source figures | range: into another world; other: Sources: Soul Splitting Technique, How to control your soul by Enoja, Exploring the mysteries of the world, Truesoul concealment for Devils |
| How it was derived or tested | Built from four source texts after years of experiments and chip simulation; carried a chip subroutine through. |
| Base working | [[Reincarnate (5-T-M-RNC)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Soul re-anchoring (1e4 Pz per tier above 3) | `1e4 Pz * (8 - 3)` | 50,000 |
| Projecting the clone across one world boundary (1 kg soul-mass equivalent) | `0.01 * 1 kg * 15 * 1e6 m / 1500` | 100 |
| Tuning the clone to the new world's origin force (order of magnitude) | `reasoned estimate` | 100,000 |
| Pattern cost | `0.01 × Q8 × (1 + 0.25)` | 4,798 |

| Quantity | Value |
|---|---|
| Effect energy | 150,100 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **154,898 Pz** (232,346.7 kJ) |
| Slot quantum Q8 | 383,822 Pz |
| Field gain (draw / quantum) | 0.404 |
| Energy-equivalent tier T_E | 7.09 |
| Handling points | 0.25 |
| Grade score | -0.20 → L |

**Handling flags:** long cast.

**Assumptions:** Casting time and the 1 kg soul-mass equivalent are chosen; the origin-force tuning term is an order-of-magnitude estimate. The text gives that it is a rank 7 spell built from four source texts and carried a chip subroutine across.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Alternative World Reincarnation (8-N-L-AWR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 8 | 8 | `0000000010001` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Another world | 21 | `0000000101011` |
| k6 Duration | permanent until dismissed | 31 | `0000000111111` |

### Incantation

Spoken as **Noubaxbiy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T9: *Xyinoubaxbiy*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 4→3 | 2 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 5→0 | 4 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 5→12 | 6 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#4925f7`.

![[Alternative World Reincarnation (8-N-L-AWR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 8 | 0.800 | 1.000 | `#2900ff` (460 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.999 | `#0017ff` (475 nm eq.) | source grid |
| Duration | permanent until dismissed | 0.974 | 0.985 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Another world | 0.676 | 0.992 | `#007eff` (497 nm eq.) | RI half-step |

Relative luminosity scales with initial energy: log10(E) = 5.19. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `8·N·None`; the k4 to k6 lines (None, Another world, permanent until dismissed) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `8·N·None` |
| Standard spectrometer detection range | 39.36 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 19,191 Pz (0.05 × Q8) |
| Counter drawn cold (all six layers) | 38,382 Pz (0.10 × Q8) |
| Unravel after completion | 38,382 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1D 1F 1J` (Within, Death, Potential, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 25,816 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 8th Tier quantum of 383,822 Pz (40.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 8th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 8 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Reincarnate (5-T-M-RNC)|Reincarnate]] (base) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Warp Reality (10-T-L-WRR)|Warp Reality]] (10) · [[Soul Armour (5-A-L-SAU)|Soul Armour]] (5) · [[Soul Guard (5-A-L-SGU)|Soul Guard]] (5) · [[Soul Web (5-T-L-SWU)|Soul Web]] (5) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10) · [[Lance of Longinus (8-V-L-LL)|Lance of Longinus]] (8).


---

## Tactical Assessment

An infiltration method for operating in hostile realms or divine domains under cover as a native, with a link back to the main body.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 8 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
