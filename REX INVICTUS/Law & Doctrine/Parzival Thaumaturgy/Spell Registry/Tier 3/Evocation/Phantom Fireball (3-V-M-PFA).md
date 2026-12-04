---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/evocation
  - source/wmw
aliases:
  - "3rd Tier Spell: Phantom Fireball"
  - "Phantom Fireball"
  - "3-V-M-PFA"
  - "Phantom Fireball (Shadow Fireball)"
registry_id: 3-V-M-PFA
attribute_code: "3·Evo·Fire·sphere (20)·150 feet·Instantaneous"
incantation: "Luire-Sonosin"
tier: 3
school: Evocation
affinity: V
grade: M
pz_total: 13101.3
pz_quantum: 2586.2
t_e: 4.62
updated: 2026-11-28
---

**Phantom Fireball** (`3-V-M-PFA`) is a 3rd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **13,101 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 4.62 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Evocation]]
        - **Phantom Fireball** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-V-M-PFA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Evo·Fire·sphere (20)·150 feet·Instantaneous` |
| Incantation | *Luire-Sonosin* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 150 feet |
| Area | sphere (20) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d6 fire (mean 28) |
| Injury by tier | T3: 8d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A dark red, very stable fireball bursts in a 20-foot radius for 8d6 fire injury (Dexterity resistance check halves). It is one of the easiest Shadow Weave spells to control.

### Mechanism

The Shadow Weave forms a dense, steady fireball and releases it at the target point.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Shadow Weave low rank (exam spell) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1078, 1079 |
| Source figures | cast_time: cast through an exam spell formation; cost: spiritual force drawn by the Shadow Weave; success_rate: called one of the easiest Shadow Weave spells to control; other: Leylin's version is mocked as a Shadow Fireball |
| How it was derived or tested | Used as a scored exam spell, graded by judges and the Empire's central neural network. |
| Base working | [[Fireball (3-V-M-FRB)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| fire burst | `28 HP x 0.70 x 4 pi (6.096 m)^2 / 0.7` | 13,075 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 13,075 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **13,101 Pz** (19,652.0 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 5.07 |
| Energy-equivalent tier T_E | 4.62 |
| Handling points | 0.00 |
| Grade score | 0.81 → M |

**Handling flags:** none.

**Assumptions:** Modelled on Fireball (8d6, 20-foot radius). Low-rank exam spell read as level 3.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Phantom Fireball (3-V-M-PFA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 150 feet | 4 | `0000000001001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Luire-Sonosin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Viluire-Sonosin* · T5: *Tiluire-Sonosin* · T6: *Riluire-Sonosin* · T7: *Miluire-Sonosin* · T8: *Niluire-Sonosin* · T9: *Xyiluire-Sonosin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 3→11 | 2 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#91ae44`.

![[Phantom Fireball (3-V-M-PFA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Fire | 0.286 | 1.000 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.867 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 150 feet | 0.235 | 0.998 | `#e3ff00` (629 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.12. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·V·Fire`; the k4 to k6 lines (sphere (20), 150 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·V·Fire` |
| Standard spectrometer detection range | 11.45 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2,184 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 5.07 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 3rd Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Fireball (3-V-M-FRB)|Fireball]] (base) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2) · [[Latent Fireball (2-V-L-LF)|Latent Fireball]] (2) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6).


---

## Tactical Assessment

Entry-level area fire for conscript casters; easy to field in quantity.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
