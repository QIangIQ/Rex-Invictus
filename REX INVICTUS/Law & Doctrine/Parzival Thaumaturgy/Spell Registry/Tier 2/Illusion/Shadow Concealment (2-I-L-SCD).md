---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/illusion
  - source/wmw
aliases:
  - "2nd Tier Spell: Shadow Concealment"
  - "Shadow Concealment"
  - "2-I-L-SCD"
registry_id: 2-I-L-SCD
attribute_code: "2·Ill·None·None·Self·Up to 1 minute"
incantation: "Haiporse"
tier: 2
school: Illusion
affinity: I
grade: L
pz_total: 81.6
pz_quantum: 951.4
t_e: -0.46
updated: 2026-11-28
---

**Shadow Concealment** (`2-I-L-SCD`) is a 2nd Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **81.6 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.46 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Illusion]]
        - **Shadow Concealment** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-I-L-SCD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Ill·None·None·Self·Up to 1 minute` |
| Incantation | *Haiporse* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Illusion]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock, Wizard |

### Effect

The caster's body turns semi-transparent and attacks aimed at them tend to pass through their shadow. Attackers have a chance to miss each time.

### Mechanism

Darkness energy thins the caster's optical presence and shifts their effective position into their shadow, so attacks meet less mass.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 180 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Bought with contribution points after the Black Horrall Snake fight showed the value of darkness stealth. |
| Base working | [[Invisibility (2-I-L-INV)]] |
| Consistency pass (2026-11-28) | Cost 15% of Invisibility at the same tier. Brought to one step below Invisibility, since it is only partial transparency. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Attacks avoided | `about 75 injury avoided x 0.20 Pz, x 4.41 (consistency pass)` | 66.1 |
| [upkeep] partial transparency (about 20 W) | `0.01333 Pz/s x 60 s, x 4.41 (consistency pass)` | 3.5 |
| Pattern cost | `0.01 × Q2 × (1 + 0.25)` | 11.9 |

| Quantity | Value |
|---|---|
| Effect energy | 66.1 Pz |
| Upkeep energy | 3.5 Pz (0.0588 Pz/s) |
| **Total draw** | **81.6 Pz** (122.4 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0857 |
| Energy-equivalent tier T_E | -0.46 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Half of 15 injury per round over 10 rounds assumed avoided; light power chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Concealment (2-I-L-SCD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Haiporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihaiporse* · T4: *Vihaiporse* · T5: *Tihaiporse* · T6: *Rihaiporse* · T7: *Mihaiporse* · T8: *Nihaiporse* · T9: *Xyihaiporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#45a1b9`.

![[Shadow Concealment (2-I-L-SCD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.914 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.889 | `#0074ff` (495 nm eq.) | source grid |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.91. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·I·None`; the k4 to k6 lines (None, Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·I·None` |
| Standard spectrometer detection range | 0.90 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.8 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 13.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (8.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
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

Similar workings: [[Invisibility (2-I-L-INV)|Invisibility]] (base) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Illusory Body (Second Stage) (3-I-L-IBSS)|Illusory Body (Second Stage)]] (3) · [[Ghost Sound (0-I-L-GS)|Ghost Sound]] (0) · [[Phantom Hologram (4-I-L-PHA)|Phantom Hologram]] (4) · [[Scales of Kemoyin (2-A-L-SK)|Scales of Kemoyin]] (2) · [[Spirit Search (2-D-L-SSR)|Spirit Search]] (2) · [[Static Electricity Field (2-V-L-SEF)|Static Electricity Field]] (2).


---

## Tactical Assessment

A defensive evasion during a close engagement; useful when a heavy hitter charges.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
