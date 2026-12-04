---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/conjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Ophidian Gnaw"
  - "Ophidian Gnaw"
  - "4-C-L-OG"
registry_id: 4-C-L-OG
attribute_code: "4·Con·Necrotic·None·120 feet·Up to 1 minute"
incantation: "Verho-’mulse"
tier: 4
school: Conjuration
affinity: C
grade: L
pz_total: 170.9
pz_quantum: 7029.9
t_e: 0.28
updated: 2026-11-28
---

**Ophidian Gnaw** (`4-C-L-OG`) is a 4th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **171 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 0.28 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Conjuration]]
        - **Ophidian Gnaw** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-C-L-OG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Con·Necrotic·None·120 feet·Up to 1 minute` |
| Incantation | *Verho-’mulse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 10d10 necrotic (mean 55) |
| Injury by tier | T4: 10d10 |
| Resistance check | agility; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

Streams of black air form a huge phantom snake that swallows one creature and gnaws it apart. The target makes a Dexterity save or is swallowed, taking damage each round.

### Mechanism

Darkness gathers air into a serpent form that encloses the target and wears it away from every side.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Robin, Kemoyin Warlock) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 423 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Phantom snake from dense dark air | `50 kg x 1 Pz/kg` | 50.0 |
| Necrotic damage, 3 rounds | `55 HP x 0.2 Pz/HP x F 1.0 x 3` | 33.0 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 83.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **171 Pz** (256.3 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0243 |
| Energy-equivalent tier T_E | 0.28 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Mass, dice and 3 rounds chosen; observed once (ch 423).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Ophidian Gnaw (4-C-L-OG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Verho-’mulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tiverho-’mulse* · T6: *Riverho-’mulse* · T7: *Miverho-’mulse* · T8: *Niverho-’mulse* · T9: *Xyiverho-’mulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#64c04e`.

![[Ophidian Gnaw (4-C-L-OG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.963 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.23. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·C·Necrotic`; the k4 to k6 lines (None, 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·C·Necrotic` |
| Standard spectrometer detection range | 1.31 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 2D 1E 1F 1j` (Beyond, 2x Death, Diminutive, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 28.5 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (2.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Dream Eater (4-I-H-DE)|Dream Eater]] (4).


---

## Tactical Assessment

Removes a single large enemy, such as a beast or shaman, in seconds.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
