---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/evocation
  - source/wmw
aliases:
  - "1st Tier Spell: Shadow Sphere"
  - "Shadow Sphere"
  - "1-V-L-SSA"
registry_id: 1-V-L-SSA
attribute_code: "1·Evo·Necrotic·None·30 feet·Instantaneous"
incantation: "Surho-’usin"
tier: 1
school: Evocation
affinity: V
grade: L
pz_total: 4.9
pz_quantum: 350.0
t_e: -3.27
updated: 2026-11-28
---

**Shadow Sphere** (`1-V-L-SSA`) is a 1st Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **4.9 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -3.27 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Evocation]]
        - **Shadow Sphere** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-V-L-SSA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Evo·Necrotic·None·30 feet·Instantaneous` |
| Incantation | *Surho-’usin* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 4d6 necrotic (mean 14) |
| Injury by tier | T1: 4d6 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Warlock |

### Effect

The caster forms a dim sphere of shadow energy and sends it at one creature. The sphere is hard to see and gives little warning.

### Mechanism

Shadow energy is gathered into a compact low-emission sphere that releases its draining charge on contact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 29 |
| Source figures | other: prerequisites Necromancy Studies, Transfiguration |
| How it was derived or tested | Only listed in the academy catalogue; never tested. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Necrotic damage, 1 target | `14 HP x 0.2 Pz/HP x F 0.5` | 1.4 |
| Pattern cost | `0.01 × Q1 × (1 + 0.00)` | 3.5 |

| Quantity | Value |
|---|---|
| Effect energy | 1.4 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **4.9 Pz** (7.4 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.014 |
| Energy-equivalent tier T_E | -3.27 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** The text only names it in a catalogue. Range, damage (average 14) and single-target delivery chosen to sit with the other rank 0 shadow attacks.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Sphere (1-V-L-SSA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Surho-’usin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisurho-’usin* · T3: *Lisurho-’usin* · T4: *Visurho-’usin* · T5: *Tisurho-’usin* · T6: *Risurho-’usin* · T7: *Misurho-’usin* · T8: *Nisurho-’usin* · T9: *Xyisurho-’usin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#86a83d`.

![[Shadow Sphere (1-V-L-SSA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.923 | `#00ff8b` (550 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.923 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.995 | `#ff0028` (700 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.981 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.69. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·V·Necrotic`; the k4 to k6 lines (None, 30 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·V·Necrotic` |
| Standard spectrometer detection range | 0.22 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 2D 2E 2f 1j` (Heat, 2x Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.817 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (1.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2).


---

## Tactical Assessment

A quiet acolyte attack for ambush work; weak against any proper ward.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
