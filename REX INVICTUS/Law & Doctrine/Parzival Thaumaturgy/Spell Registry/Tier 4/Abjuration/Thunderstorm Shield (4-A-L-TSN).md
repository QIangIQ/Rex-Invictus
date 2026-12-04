---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/abjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Thunderstorm Shield"
  - "Thunderstorm Shield"
  - "4-A-L-TSN"
registry_id: 4-A-L-TSN
attribute_code: "4·Abj·None·None·Self·1 minute"
incantation: "Vapore"
tier: 4
school: Abjuration
affinity: A
grade: L
pz_total: 438.2
pz_quantum: 7029.9
t_e: 1.22
updated: 2026-11-28
---

**Thunderstorm Shield** (`4-A-L-TSN`) is a 4th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **438 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 1.22 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Abjuration]]
        - **Thunderstorm Shield** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-A-L-TSN` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Abj·None·None·Self·1 minute` |
| Incantation | *Vapore* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Abjuration]] |
| Casting time | 1 reaction |
| Range | Self |
| Area | single point or target |
| Duration | 1 minute |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Sparks gather into a large blue shield crackling with current in front of the caster. It absorbs up to 250 points of incoming attack power before it fails.

### Mechanism

The field spreads a sheet of moving current in front of the caster; incoming energy is drawn into the current and bled off as arcs, until the sheet saturates.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 486 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Shield (1-P-L-SHL)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ward capacity about 250 degrees | `250 degrees * 1 Pz/degree` | 250 |
| [upkeep] crackling current across the shield face | `0.5 Pz/s * 60 s` | 30.0 |
| Pattern cost | `0.01 × Q4 × (1 + 1.25)` | 158 |

| Quantity | Value |
|---|---|
| Effect energy | 250 Pz |
| Upkeep energy | 30.0 Pz (0.5 Pz/s) |
| **Total draw** | **438 Pz** (657.3 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0623 |
| Energy-equivalent tier T_E | 1.22 |
| Handling points | 1.25 |
| Grade score | 0.25 → L |

**Handling flags:** reaction cast, fragile.

**Assumptions:** Ward capacity follows the D degrees = D Pz rule and is chosen; the text shows it holding briefly against death rays. Duration and upkeep rate are chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Thunderstorm Shield (4-A-L-TSN) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 1 minute | 1 | `0000000000011` |

### Incantation

Spoken as **Vapore** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivapore* · T6: *Rivapore* · T7: *Mivapore* · T8: *Nivapore* · T9: *Xyivapore*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7d7149`.

![[Thunderstorm Shield (4-A-L-TSN) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 1 minute | 0.105 | 0.957 | `#ff6300` (668 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.64. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·A·None`; the k4 to k6 lines (None, Self, 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·A·None` |
| Standard spectrometer detection range | 2.09 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 709 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 73.0 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (6.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shield (1-P-L-SHL)|Shield]] (base) · [[Scale Shield (4-A-L-SSL)|Scale Shield]] (4) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Soul Armour (5-A-L-SAU)|Soul Armour]] (5) · [[Protection of Andes (3-C-L-PAO)|Protection of Andes]] (3).


---

## Tactical Assessment

An emergency stopgap against directed energy, beams and lancing spells. The source shows it buying just enough time for backup, so it suits a caster waiting for support.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
