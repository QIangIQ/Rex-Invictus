---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/illusion
  - source/wmw
aliases:
  - "2nd Tier Spell: Shadow Stealth"
  - "Shadow Stealth"
  - "2-I-L-SSD"
registry_id: 2-I-L-SSD
attribute_code: "2·Ill·None·None·Self·Up to 1 hour"
incantation: "Haiporsi"
tier: 2
school: Illusion
affinity: I
grade: L
pz_total: 74.0
pz_quantum: 951.4
t_e: -0.55
updated: 2026-11-28
---

**Shadow Stealth** (`2-I-L-SSD`) is a 2nd Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **74.0 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.55 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Illusion]]
        - **Shadow Stealth** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-I-L-SSD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Ill·None·None·Self·Up to 1 hour` |
| Incantation | *Haiporsi* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Illusion]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 hour (concentration) |
| Components | somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

The caster sinks into nearby shadow, turns translucent and withdraws all outward energy waves. They remain hidden until they attack or the effect ends.

### Mechanism

The bloodline field absorbs and redirects the little light falling on the caster in shadow and pulls their emission back inside the body.

### Magus World record

| Field | Value |
|---|---|
| Source rank | bloodline ability (Black Horrall Snake, Kemoyin line) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 111, 191, 202, 245, 281, 289, 426, 427, 429 |
| Source figures | other: combined with spiritual force compression; much stronger at rank 2 |
| How it was derived or tested | Recorded by the chip as a racial ability of the snake; Leylin pairs it with compression as computed by the chip. Pushed past rank 2 power by Vapour Phase spiritual force; later boosted to rank 3 strength by the Shadow Technique (ch 427). |
| Base working | [[Invisibility (2-I-L-INV)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Initial emission withdrawal | `instant change of state` | 1.0 |
| [upkeep] dimming and bending light around the body (about 20 W) | `0.01333 Pz/s x 3600 s (1 hour)` | 48.0 |
| [upkeep] suppressing outward energy waves | `0.001 Pz/s x 3600 s` | 3.6 |
| Pattern cost | `0.01 × Q2 × (1 + 1.25)` | 21.4 |

| Quantity | Value |
|---|---|
| Effect energy | 1.0 Pz |
| Upkeep energy | 51.6 Pz (0.0143 Pz/s) |
| **Total draw** | **74.0 Pz** (111.0 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0778 |
| Energy-equivalent tier T_E | -0.55 |
| Handling points | 1.25 |
| Grade score | 0.25 → L |

**Handling flags:** concentration, fragile.

**Assumptions:** Light power assumes dim surroundings; duration chosen. Tier set by the rank 1 bloodline in which the caster first used it.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Stealth (2-I-L-SSD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 hour | 12 | `0000000011001` |

### Incantation

Spoken as **Haiporsi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihaiporsi* · T4: *Vihaiporsi* · T5: *Tihaiporsi* · T6: *Rihaiporsi* · T7: *Mihaiporsi* · T8: *Nihaiporsi* · T9: *Xyihaiporsi*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#44b3ba`.

![[Shadow Stealth (2-I-L-SSD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.914 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 hour | 0.632 | 0.911 | `#00c0ff` (511 nm eq.) | source grid |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.87. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·I·None`; the k4 to k6 lines (None, Self, Up to 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·I·None` |
| Standard spectrometer detection range | 0.86 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 105 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 12.3 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (7.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Invisibility (2-I-L-INV)|Invisibility]] (base) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Illusory Body (Second Stage) (3-I-L-IBSS)|Illusory Body (Second Stage)]] (3) · [[Ghost Sound (0-I-L-GS)|Ghost Sound]] (0) · [[Phantom Hologram (4-I-L-PHA)|Phantom Hologram]] (4) · [[Scales of Kemoyin (2-A-L-SK)|Scales of Kemoyin]] (2) · [[Spirit Search (2-D-L-SSR)|Spirit Search]] (2) · [[Static Electricity Field (2-V-L-SEF)|Static Electricity Field]] (2).


---

## Tactical Assessment

An assassin's approach in low light; pairs with spiritual force compression to defeat both optical and energy sensing.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
