---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-0
  - spell/abjuration
  - source/tfbw
aliases:
  - "Cantrip Spell: Blade Ward"
  - "Blade Ward"
  - "0-A-L-BW"
registry_id: 0-A-L-BW
attribute_code: "0·Abj·None·None·Self·1 round"
incantation: "Capori"
tier: 0
school: Abjuration
affinity: A
grade: L
pz_total: 2.8
pz_quantum: 128.8
t_e: -3.83
updated: 2026-12-23
---

**Blade Ward** (`0-A-L-BW`) is a Cantrip (Tier 0) working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **2.8 Pz** against a slot quantum of 129 Pz, which puts its energy-equivalent tier at T_E -3.83 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 0 Workings]]
      - [[Abjuration]]
        - **Blade Ward** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `0-A-L-BW` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `0·Abj·None·None·Self·1 round` |
| Incantation | *Capori* |
| Affinity | A (Abjuration) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | Cantrip (Tier 0) |
| School | [[Abjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | 1 round |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Hardens the caster against weapons for one round. Blades, bayonets and clubs do half their injury and tend to slide off.

### Mechanism

A sigil traced across the body turns the field at the skin side-on to an incoming edge, so part of each blow is spent along the surface.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Blade Ward |
| Reported circle | Cantrip (not stated in the text; registry filing) |
| Chapters | 12 |
| Use | [[Gabriel Jagdfeld]] learns it near Madrid and closes with a swordsman under it. |
| Rules reference | D&D 5e: abjuration cantrip, 1 action, self, V S, 1 round. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| half of 15 weapon points averted, one round | `0.20*0.5*15` | 1.5 |
| Pattern cost | `0.01 × Q0 × (1 + 0.00)` | 1.3 |

| Quantity | Value |
|---|---|
| Effect energy | 1.5 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.8 Pz** (4.2 kJ) |
| Slot quantum Q0 | 129 Pz |
| Field gain (draw / quantum) | 0.0216 |
| Energy-equivalent tier T_E | -3.83 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Incoming weapon injury taken as 15 points a round, the registry's usual reference; resistance halves it.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Blade Ward (0-A-L-BW) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 0 | 0 | `0000000000001` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 1 round | 2 | `0000000000101` |

### Incantation

Spoken as **Capori** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T1: *Sicapori* · T2: *Hicapori* · T3: *Licapori* · T4: *Vicapori* · T5: *Ticapori* · T6: *Ricapori* · T7: *Micapori* · T8: *Nicapori* · T9: *Xyicapori*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 | 1 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 2→9 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#ca3f4a`.

![[Blade Ward (0-A-L-BW) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 0 | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| School | Abjuration | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 1 round | 0.158 | 0.988 | `#ffae00` (653 nm eq.) | source grid |
| Range | Self | 0.706 | 0.779 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.45. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `0·A·None`; the k4 to k6 lines (None, Self, 1 round) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `0·A·None` |
| Standard spectrometer detection range | 0.17 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 6.4 Pz (0.05 × Q0) |
| Counter drawn cold (all six layers) | 12.9 Pz (0.10 × Q0) |
| Unravel after completion | 12.9 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.465 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the Cantrip (Tier 0) quantum of 129 Pz (2.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at Cantrip (Tier 0) up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 0 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Resistance (0-A-L-RSS)|Resistance]] (0) · [[Arcane Ward (1-A-L-AW)|Arcane Ward]] (1) · [[Mage Armor (1-P-L-MA)|Mage Armor]] (1) · [[Protection from Evil and Good (1-A-L-PEG)|Protection from Evil and Good]] (1) · [[Sanctuary (1-A-L-SNC)|Sanctuary]] (1) · [[Shield (1-P-L-SHL)|Shield]] (1) · [[Shield of Faith (1-A-L-SFI)|Shield of Faith]] (1) · [[Aid (2-A-L-AID)|Aid]] (2).


---

## Tactical Assessment

Cheap cover for closing with a man who holds a sword. It lasts one round and does nothing against fire or blast.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 0 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
