---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/abjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Scale Shield"
  - "Scale Shield"
  - "4-A-L-SSL"
registry_id: 4-A-L-SSL
attribute_code: "4·Abj·None·None·Self·10 minutes"
incantation: "Vapors"
tier: 4
school: Abjuration
affinity: A
grade: L
pz_total: 578.2
pz_quantum: 7029.9
t_e: 1.50
updated: 2026-11-28
---

**Scale Shield** (`4-A-L-SSL`) is a 4th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **578 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 1.50 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Abjuration]]
        - **Scale Shield** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-A-L-SSL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Abj·None·None·Self·10 minutes` |
| Incantation | *Vapors* |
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
| Duration | 10 minutes |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

With a snap of the fingers black crystals form a scaled shield on one side of the caster. The shield absorbs up to 300 points of incoming attack power before it shatters.

### Mechanism

The field grows a plate of darkness crystal faced with overlapping scales, which spreads each impact across many scales so the plate wears away gradually under repeated hits.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Leylin) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 485 |
| Source figures | no figures given |
| How it was derived or tested | Observed under attack; was close to breaking within minutes. |
| Base working | [[Shield (1-P-L-SHL)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ward capacity about 300 degrees (rank 3 band) | `300 degrees * 1 Pz/degree` | 300 |
| Black crystal shield body (about 40 kg) | `3 Pz/kg * 40 kg` | 120 |
| Pattern cost | `0.01 × Q4 × (1 + 1.25)` | 158 |

| Quantity | Value |
|---|---|
| Effect energy | 420 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **578 Pz** (867.3 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0822 |
| Energy-equivalent tier T_E | 1.50 |
| Handling points | 1.25 |
| Grade score | 0.25 → L |

**Handling flags:** reaction cast, fragile.

**Assumptions:** Ward capacity follows the conversion rule that a ward rated at D degrees absorbs D Pz; 300 degrees is chosen within the rank 3 band. Duration and crystal mass are chosen; the text shows it close to breaking within minutes.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Scale Shield (4-A-L-SSL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 10 minutes | 4 | `0000000001001` |

### Incantation

Spoken as **Vapors** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivapors* · T6: *Rivapors* · T7: *Mivapors* · T8: *Nivapors* · T9: *Xyivapors*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6d9848`.

![[Scale Shield (4-A-L-SSL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 10 minutes | 0.263 | 0.991 | `#bdff00` (621 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.76. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·A·None`; the k4 to k6 lines (None, Self, 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·A·None` |
| Standard spectrometer detection range | 2.40 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 96.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (8.2% of it). |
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

Similar workings: [[Shield (1-P-L-SHL)|Shield]] (base) · [[Thunderstorm Shield (4-A-L-TSN)|Thunderstorm Shield]] (4) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Soul Armour (5-A-L-SAU)|Soul Armour]] (5) · [[Protection of Andes (3-C-L-PAO)|Protection of Andes]] (3).


---

## Tactical Assessment

A fast directional shield for a caster under sustained fire, such as autocannon or a swarm of small attacks. It holds for minutes, giving time to find the source of a trap or break out of it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
