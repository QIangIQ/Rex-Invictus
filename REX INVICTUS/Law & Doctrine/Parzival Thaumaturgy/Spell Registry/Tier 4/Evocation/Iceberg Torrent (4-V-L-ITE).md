---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Iceberg Torrent"
  - "Iceberg Torrent"
  - "4-V-L-ITE"
registry_id: 4-V-L-ITE
attribute_code: "4·Evo·Cold·sphere (20)·120 feet·Instantaneous"
incantation: "Vulod-Somul"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 19070.3
pz_quantum: 7029.9
t_e: 5.00
updated: 2026-11-28
---

**Iceberg Torrent** (`4-V-L-ITE`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **19,070 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 5.00 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Iceberg Torrent** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-ITE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Cold·sphere (20)·120 feet·Instantaneous` |
| Incantation | *Vulod-Somul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action (two casters acting together) |
| Range | 120 feet |
| Area | sphere (20) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d6 cold (mean 21) |
| Injury by tier | T4: 6d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard |

### Effect

A combination working: one caster forms a large ball of water and a second freezes it with arctic wind, and the resulting ball of ice falls like a meteor on a point within range. Creatures within 20 feet of the impact make a Dexterity resistance check, taking 6d6 cold damage on a failure or half on a success.

### Mechanism

One field gathers water into a large sphere while a second strips its heat with a cold air stream, freezing the surface into a hard shell before the mass is thrown. Most of the cost is the heat that must be removed to freeze water.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 combination (Water Elemental Rite + Arctic Draft) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 487 |
| Source figures | other: two casters |
| How it was derived or tested | Observed only. |
| Base working | [[Freezing Sphere (6-V-M-FSZ)]] |
| Consistency pass (2026-11-28) | The model charged 81,000 Pz for a two-caster spell. Capped at two half Tier 4 reservoirs. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Conjured water ball, radius 1 m (about 4189 kg) | `1 Pz/kg * 4189 kg, x 0.235 (consistency pass)` | 983 |
| Freezing a 2 cm outer crust (about 251 kg, cooling 10 K then latent heat) | `251 kg * (4186*10 + 334000) J/kg / 1500, x 0.235 (consistency pass)` | 14,762 |
| Driving the ball at 30 m/s | `0.5 * 4189 kg * (30 m/s)^2 / 1500, x 0.235 (consistency pass)` | 295 |
| Cold impact, sphere 20 ft | `21 HP * 0.9 Pz/HP * (4*pi*(6.096 m)^2 = 467.0 m^2) / 0.7 m^2, x 0.235 (consistency pass)` | 2,959 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 19,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **19,070 Pz** (28,605.4 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 2.71 |
| Energy-equivalent tier T_E | 5.00 |
| Handling points | 0.00 |
| Grade score | 0.50 → L |

**Handling flags:** none.

**Assumptions:** Ball size, frozen-crust depth, speed and dice are chosen; the text gives only a huge water ball frozen by a second caster and dropped like a meteor. Full freezing of a ball this size would cost about 1.2 MPz, so only a shell is assumed frozen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Iceberg Torrent (4-V-L-ITE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Cold | 2 | `0000000000101` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vulod-Somul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivulod-Somul* · T6: *Rivulod-Somul* · T7: *Mivulod-Somul* · T8: *Nivulod-Somul* · T9: *Xyivulod-Somul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 | 2 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8da446`.

![[Iceberg Torrent (4-V-L-ITE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Cold | 0.214 | 0.983 | `#fffa00` (636 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.910 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.28. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Cold`; the k4 to k6 lines (sphere (20), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Cold` |
| Standard spectrometer detection range | 13.81 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Cold, 2x Death and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 2D 2f 1j` (Cold, 2x Death, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 3,178 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 2.71 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 4th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Cold and Ice Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Freezing Sphere (6-V-M-FSZ)|Freezing Sphere]] (base) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5).


---

## Tactical Assessment

A two-person heavy strike that can crush a bunker roof or light armour and chill everything near the impact. Coordination needs make it a set-piece tool for trained pairs.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
