---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/transmutation
  - source/wmw
aliases:
  - "2nd Tier Spell: Crimson Palm"
  - "Crimson Palm"
  - "2-T-L-CPI"
registry_id: 2-T-L-CPI
attribute_code: "2·Tra·Slashing·None·Self·Up to 1 minute"
incantation: "Hiesih-’porse"
tier: 2
school: Transmutation
affinity: T
grade: L
pz_total: 34.3
pz_quantum: 951.4
t_e: -1.32
updated: 2026-11-28
---

**Crimson Palm** (`2-T-L-CPI`) is a 2nd Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **34.3 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -1.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Transmutation]]
        - **Crimson Palm** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-T-L-CPI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Tra·Slashing·None·Self·Up to 1 minute` |
| Incantation | *Hiesih-’porse* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Transmutation]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: red powder spread on the hands, consumed |
| Ritual | no |
| Injury | 3d8 slashing (mean 13.5) |
| Injury by tier | T2: 3d8 |
| Delivery | aimed melee working |
| Practitioner lineages | Warlock, Sorcerer |

### Effect

The caster's hands become sharp translucent claws sheathed in crimson light and blood-red flame. Melee strikes tear through defensive spells, and a kill restores some of the caster's power.

### Mechanism

The field hardens the nails into thin blades and coats them with blood-fire that disrupts forcefield lattices on contact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (Blood Rogue signature) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 165, 166, 177, 222, 224, 241, 247, 265 |
| Source figures | other: tears innate defence spells like paper; replenishes power when it kills |
| How it was derived or tested | Used as a load on a defence formation so the chip could read its energy waves and find the weak point 3 cm below the door centre (ch 241). |
| Base working | [[Flame Blade (2-V-L-FBA)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| delivered effect (20 degrees) | `20 degrees x 1 Pz/degree` | 20.0 |
| Pattern cost | `0.01 × Q2 × (1 + 0.50)` | 14.3 |

| Quantity | Value |
|---|---|
| Effect energy | 20.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **34.3 Pz** (51.4 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.036 |
| Energy-equivalent tier T_E | -1.32 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** concentration, consumed material.

**Assumptions:** Energy from the stated 20 or so degrees (ch 165). Duration and dice chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Crimson Palm (2-T-L-CPI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | Slashing | 12 | `0000000011001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Hiesih-’porse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihiesih-’porse* · T4: *Vihiesih-’porse* · T5: *Tihiesih-’porse* · T6: *Rihiesih-’porse* · T7: *Mihiesih-’porse* · T8: *Nihiesih-’porse* · T9: *Xyihiesih-’porse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 3→0 4→1 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6c5ec4`.

![[Crimson Palm (2-T-L-CPI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Slashing | 0.857 | 0.806 | `#7b00ff` (443 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.796 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.889 | `#0074ff` (495 nm eq.) | source grid |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.53. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·T·Slashing`; the k4 to k6 lines (None, Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·T·Slashing` |
| Standard spectrometer detection range | 0.59 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Cold, Rigidity, 2x Movement and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 1d 1h 3j` (Cold, Life, Flexibility, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 5.7 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (3.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Precision Strikes]] |
| Element | [[Slashing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Flame Blade (2-V-L-FBA)|Flame Blade]] (base) · [[Ground Spear (1-T-L-GSO)|Ground Spear]] (1) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Derkoff Spirit Enticing Spell (2-E-M-DSES)|Derkoff Spirit Enticing Spell]] (2) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1).


---

## Tactical Assessment

A close-quarters ward breaker; it opens defended personnel and doors for follow-up.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
