---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/abjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Soul Armour"
  - "Soul Armour"
  - "5-A-L-SAU"
registry_id: 5-A-L-SAU
attribute_code: "5·Abj·None·None·Self·Up to 10 minutes"
incantation: "Taporly"
tier: 5
school: Abjuration
affinity: A
grade: L
pz_total: 1090.0
pz_quantum: 19109.4
t_e: 2.14
updated: 2026-11-28
---

**Soul Armour** (`5-A-L-SAU`) is a 5th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,090 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.14 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Abjuration]]
        - **Soul Armour** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-A-L-SAU` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Abj·None·None·Self·Up to 10 minutes` |
| Incantation | *Taporly* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Abjuration]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

Translucent full-body armour of soul force covers the caster. It absorbs up to 600 points of incoming attack power and lets the caster trade blows hand to hand with a stronger foe.

### Mechanism

The caster pushes soul force out of the body into a close-fitting shell that hardens on impact and spreads force over the whole surface.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 Morning Star (Azure Mountain King) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 489 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Mage Armor (1-P-L-MA)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ward capacity about 600 degrees (Morning Star band) | `600 degrees * 1 Pz/degree` | 600 |
| [upkeep] soul force circulation through the armour | `0.1 Pz/s * 600 s` | 60.0 |
| Pattern cost | `0.01 × Q5 × (1 + 1.25)` | 430 |

| Quantity | Value |
|---|---|
| Effect energy | 600 Pz |
| Upkeep energy | 60.0 Pz (0.1 Pz/s) |
| **Total draw** | **1,090 Pz** (1,634.9 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.057 |
| Energy-equivalent tier T_E | 2.14 |
| Handling points | 1.25 |
| Grade score | 0.25 → L |

**Handling flags:** concentration, fragile.

**Assumptions:** Capacity, duration and upkeep are chosen within the Morning Star band; the text shows it used for a prolonged close fight.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Soul Armour (5-A-L-SAU) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Taporly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritaporly* · T7: *Mitaporly* · T8: *Nitaporly* · T9: *Xyitaporly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#4259ae`.

![[Soul Armour (5-A-L-SAU) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.959 | `#1e00ff` (463 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.04. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·A·None`; the k4 to k6 lines (None, Self, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·A·None` |
| Standard spectrometer detection range | 3.30 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,923 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 182 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (5.7% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]], [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Mage Armor (1-P-L-MA)|Mage Armor]] (base) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Soul Guard (5-A-L-SGU)|Soul Guard]] (5) · [[Scale Shield (4-A-L-SSL)|Scale Shield]] (4) · [[Thunderstorm Shield (4-A-L-TSN)|Thunderstorm Shield]] (4) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Soul Web (5-T-L-SWU)|Soul Web]] (5).


---

## Tactical Assessment

A melee survival tool for demigod-class brawling, where the fight is decided at contact range. It does nothing against attacks that strike the soul directly.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
