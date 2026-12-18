---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Lightning Spear"
  - "Lightning Spear"
  - "4-V-L-LS"
registry_id: 4-V-L-LS
attribute_code: "4·Evo·Lightning·sphere (5)·120 feet·Instantaneous"
incantation: "Vunin-Sumul"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 1211.2
pz_quantum: 7029.9
t_e: 2.24
updated: 2026-11-28
---

**Lightning Spear** (`4-V-L-LS`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,211 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 2.24 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Lightning Spear** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-LS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Lightning·sphere (5)·120 feet·Instantaneous` |
| Incantation | *Vunin-Sumul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (5) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d10 lightning (mean 33) |
| Injury by tier | T4: 6d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Two spears wrapped in blue arcs form in the caster's hands and are hurled at one or two targets within range as ranged attacks. Each spear deals 6d10 lightning damage on a hit and then bursts, dealing 2d6 thunder damage to creatures within 5 feet of the target.

### Mechanism

The field binds lightning into two spear-shaped channels that hold together in flight and release their charge in a small explosion on contact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 486 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Lightning Bolt (3-V-L-LB)]] |
| Consistency pass (2026-11-28) | Cost 38% of Lightning Bolt a tier lower. Brought level with Lightning Bolt. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Two lightning spears | `33 HP * 0.3 Pz/HP * F 0.5 * 2, x 3.17 (consistency pass)` | 31.4 |
| Contact burst of each spear, sphere 5 ft | `7 HP * 0.6 Pz/HP * (4*pi*(1.524 m)^2 = 29.2 m^2) / 0.7 m^2 * 2 triggers, x 3.17 (consistency pass)` | 1,110 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 1,141 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,211 Pz** (1,816.8 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.172 |
| Energy-equivalent tier T_E | 2.24 |
| Handling points | 0.00 |
| Grade score | -0.88 → L |

**Handling flags:** none.

**Assumptions:** Dice and burst size are chosen; the text shows two spears and a slight explosion on contact.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Lightning Spear (4-V-L-LS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | sphere (5) | 34 | `0000001000101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vunin-Sumul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivunin-Sumul* · T6: *Rivunin-Sumul* · T7: *Mivunin-Sumul* · T8: *Nivunin-Sumul* · T9: *Xyivunin-Sumul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 2→11 6→2 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#78a64b`.

![[Lightning Spear (4-V-L-LS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 1.000 | `#00ff25` (571 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (5) | 0.944 | 0.862 | `#f200ff` (417 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.08. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Lightning`; the k4 to k6 lines (sphere (5), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Lightning` |
| Standard spectrometer detection range | 3.48 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1c 2f 2j` (3x Heat, Light, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 202 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (17.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Light and Radiance]], [[Area Destruction]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Lightning Bolt (3-V-L-LB)|Lightning Bolt]] (base) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0).


---

## Tactical Assessment

A two-target strike that is good against decoys and paired threats, such as two drones or two officers. The contact burst also clears close escorts.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
