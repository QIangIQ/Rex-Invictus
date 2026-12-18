---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/transmutation
  - source/wmw
aliases:
  - "1st Tier Spell: Hastening"
  - "Hastening"
  - "1-T-L-HSTT"
  - "Hastening spell"
registry_id: 1-T-L-HSTT
attribute_code: "1·Tra·None·None·Self·Up to 10 minutes"
incantation: "Sieporly"
tier: 1
school: Transmutation
affinity: T
grade: L
pz_total: 90.4
pz_quantum: 350.0
t_e: -0.35
updated: 2026-11-28
---

**Hastening** (`1-T-L-HSTT`) is a 1st Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **90.4 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -0.35 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Transmutation]]
        - **Hastening** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-T-L-HSTT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Tra·None·None·Self·Up to 10 minutes` |
| Incantation | *Sieporly* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Transmutation]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

A sheath of driven wind wraps the caster and pushes each stride, letting them cover several hundred metres in moments. The same pattern can be carved into a minor artifact as a hastening formation.

### Mechanism

The field forms a moving pressure envelope behind the caster and feeds it a small steady power, so each push-off carries extra thrust.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (also carved as a formation on low-grade artifacts) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 15, 90, 185 |
| Source figures | other: broken artifact with hastening formation valued at 15 magic crystals |
| How it was derived or tested | No measurement given. |
| Base working | [[Expeditious Retreat (1-T-L-ER)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Accelerating 80 kg caster to a 15 m/s sprint | `0.5 x 80 kg x (15 m/s)^2 / 1500` | 6.0 |
| [upkeep] wind sheath assisting locomotion (about 200 W) | `0.1333 Pz/s x 600 s (10 minutes)` | 80.0 |
| Pattern cost | `0.01 × Q1 × (1 + 0.25)` | 4.4 |

| Quantity | Value |
|---|---|
| Effect energy | 6.0 Pz |
| Upkeep energy | 80.0 Pz (0.133 Pz/s) |
| **Total draw** | **90.4 Pz** (135.6 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.258 |
| Energy-equivalent tier T_E | -0.35 |
| Handling points | 0.25 |
| Grade score | -0.43 → L |

**Handling flags:** concentration.

**Assumptions:** Sprint speed 15 m/s and assist power 200 W chosen, since the text only says hundreds of metres in moments; duration matched to the base working.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Hastening (1-T-L-HSTT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Sieporly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisieporly* · T3: *Lisieporly* · T4: *Visieporly* · T5: *Tisieporly* · T6: *Risieporly* · T7: *Misieporly* · T8: *Nisieporly* · T9: *Xyisieporly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7331b3`.

![[Hastening (1-T-L-HSTT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.741 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.788 | `#1e00ff` (463 nm eq.) | source grid |
| Range | Self | 0.706 | 0.832 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.96. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·T·None`; the k4 to k6 lines (None, Self, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·T·None` |
| Standard spectrometer detection range | 0.95 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 51.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 15.1 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (25.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Movement and Flight]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Expeditious Retreat (1-T-L-ER)|Expeditious Retreat]] (base) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1) · [[Basic Transfiguration (1-T-L-BTS)|Basic Transfiguration]] (1) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1) · [[Ground Spear (1-T-L-GSO)|Ground Spear]] (1) · [[Shapeshifting (1-T-L-SHPP)|Shapeshifting]] (1).


---

## Tactical Assessment

A cheap escape and courier tool; in a modern theatre it lets an unarmoured operator cross open ground faster than aimed fire can track.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
