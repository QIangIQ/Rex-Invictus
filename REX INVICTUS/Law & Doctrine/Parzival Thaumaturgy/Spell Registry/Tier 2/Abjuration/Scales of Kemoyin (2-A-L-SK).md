---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/abjuration
  - source/wmw
aliases:
  - "2nd Tier Spell: Scales of Kemoyin"
  - "Scales of Kemoyin"
  - "2-A-L-SK"
registry_id: 2-A-L-SK
attribute_code: "2·Abj·None·None·Self·until dismissed"
incantation: "Haporbis"
tier: 2
school: Abjuration
affinity: A
grade: L
pz_total: 104.5
pz_quantum: 951.4
t_e: -0.21
updated: 2026-11-28
---

**Scales of Kemoyin** (`2-A-L-SK`) is a 2nd Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **105 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.21 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Abjuration]]
        - **Scales of Kemoyin** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-A-L-SK` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Abj·None·None·Self·until dismissed` |
| Incantation | *Haporbis* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Abjuration]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | until dismissed |
| Components | somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

Black serpent scales cover the caster and block blows and spells below their rating. They can be kept up indefinitely at a small steady cost.

### Mechanism

The bloodline grows a layer of dense scales backed by a forcefield that absorbs incoming energy up to its rated degree.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 innate (Kemoyin's Pupil level 1) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 124, 127, 135, 179, 201, 287 |
| Source figures | degrees: physical defence 25, magic defence 27; cost: 1 spiritual force and 1 magic power every 5 hours; duration: can be kept up permanently for about 2 points |
| How it was derived or tested | Defence values and upkeep were computed by the chip; Leylin uses them as the benchmark against which the pendant became obsolete. |
| Base working | [[Mage Armor (1-P-L-MA)]] |
| Consistency pass (2026-11-28) | Stated cost is 1 spiritual force (100 Pz); the model ward came to 187 Pz. Scaled to the stated cost. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| ward rating, magic 27 and physical 25 (27 degrees) | `27 degrees x 1 Pz/degree, x 0.508 (consistency pass)` | 13.7 |
| [upkeep] scale field maintenance (1 spiritual force per 5 hours) | `0.005556 Pz/s x 28800 s (8 hours shown), x 0.508 (consistency pass)` | 81.3 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 13.7 Pz |
| Upkeep energy | 81.3 Pz (0.00282 Pz/s) |
| **Total draw** | **105 Pz** (156.8 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.11 |
| Energy-equivalent tier T_E | -0.21 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Ward term uses the higher of the two ratings. Upkeep converts 1 spiritual force (100 Pz) per 5 hours; 8 hours shown since the duration is open-ended.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Scales of Kemoyin (2-A-L-SK) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | until dismissed | 32 | `0000001000001` |

### Incantation

Spoken as **Haporbis** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihaporbis* · T4: *Vihaporbis* · T5: *Tihaporbis* · T6: *Rihaporbis* · T7: *Mihaporbis* · T8: *Nihaporbis* · T9: *Xyihaporbis*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 6→0 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#c05677`.

![[Scales of Kemoyin (2-A-L-SK) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Duration | until dismissed | 0.974 | 0.741 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·A·None`; the k4 to k6 lines (None, Self, until dismissed) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·A·None` |
| Standard spectrometer detection range | 1.02 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 111 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 17.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (11.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Mage Armor (1-P-L-MA)|Mage Armor]] (base) · [[Level Two Lock (1-A-L-LTL)|Level Two Lock]] (1) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Spirit Search (2-D-L-SSR)|Spirit Search]] (2) · [[Static Electricity Field (2-V-L-SEF)|Static Electricity Field]] (2) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1).


---

## Tactical Assessment

Always-on protection against small arms and minor workings; it outclasses issue body armour for a rank 1 Magus.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
