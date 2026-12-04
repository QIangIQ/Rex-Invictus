---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Icy Blades"
  - "Icy Blades"
  - "4-V-L-IB"
registry_id: 4-V-L-IB
attribute_code: "4·Evo·Slashing·cylinder (10)·60 feet·Instantaneous"
incantation: "Vusih-Xewyn"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 3154.3
pz_quantum: 7029.9
t_e: 3.20
updated: 2026-11-28
---

**Icy Blades** (`4-V-L-IB`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **3,154 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 3.20 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Icy Blades** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-IB` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Slashing·cylinder (10)·60 feet·Instantaneous` |
| Incantation | *Vusih-Xewyn* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | cylinder (10) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 10d6 slashing (mean 35) |
| Injury by tier | T4: 10d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Many ice blades spin into a tornado around a target in a 10-foot radius, 20 feet high, and grind it down. Creatures in the area make a Dexterity save, taking half on a success.

### Mechanism

Ice is formed into many thin blades and driven in a tight vortex around a point.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Green-skinned Barbarian) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 429 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |
| Base working | [[Blade Barrier (6-V-L-BB)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Conjured ice blades | `50 kg x 3 Pz/kg` | 150 |
| Spinning the blades | `0.5 x 50 kg x (30 m/s)^2 / 1500` | 15.0 |
| Slashing damage over 10 ft radius, 20 ft high | `35 HP x 0.4 Pz/HP x 145.9 m^2 / 0.7 m^2` | 2,919 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 3,084 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **3,154 Pz** (4,731.4 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.449 |
| Energy-equivalent tier T_E | 3.20 |
| Handling points | 0.00 |
| Grade score | -0.40 → L |

**Handling flags:** none.

**Assumptions:** Dimensions, blade mass, speed and dice chosen; observed once (ch 429).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Icy Blades (4-V-L-IB) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Slashing | 12 | `0000000011001` |
| k4 Area | cylinder (10) | 17 | `0000000100011` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vusih-Xewyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivusih-Xewyn* · T6: *Rivusih-Xewyn* · T7: *Mivusih-Xewyn* · T8: *Nivusih-Xewyn* · T9: *Xyivusih-Xewyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 4→1 | 3 |
| k4 Area | 0→9 1→10 5→1 | 3 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#3bae81`.

![[Icy Blades (4-V-L-IB) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Slashing | 0.857 | 0.901 | `#7b00ff` (443 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | cylinder (10) | 0.472 | 0.997 | `#00ff60` (558 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.982 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.50. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Slashing`; the k4 to k6 lines (cylinder (10), 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Slashing` |
| Standard spectrometer detection range | 5.62 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Cold, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2f 1H 3j` (2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 526 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (44.9% of it). |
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
| Element | [[Slashing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Blade Barrier (6-V-L-BB)|Blade Barrier]] (base) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5).


---

## Tactical Assessment

Finishes petrified, frozen or armoured targets by grinding them away.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
