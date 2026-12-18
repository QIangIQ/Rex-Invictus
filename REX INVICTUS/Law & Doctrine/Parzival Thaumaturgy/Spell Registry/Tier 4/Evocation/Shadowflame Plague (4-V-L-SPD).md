---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Shadowflame Plague"
  - "Shadowflame Plague"
  - "4-V-L-SPD"
registry_id: 4-V-L-SPD
attribute_code: "4·Evo·Fire·line (60)·120 feet·Instantaneous"
incantation: "Vuire-Lemul"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 6090.4
pz_quantum: 7029.9
t_e: 3.86
updated: 2026-11-28
---

**Shadowflame Plague** (`4-V-L-SPD`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **6,090 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 3.86 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Shadowflame Plague** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-SPD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Fire·line (60)·120 feet·Instantaneous` |
| Incantation | *Vuire-Lemul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | line (60) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d8 fire (mean 27) |
| Injury by tier | T4: 6d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

A scarlet-black wall of dense flame 60 feet long and 20 feet high surges across the battlefield. Each creature it engulfs makes a Dexterity resistance check, taking 6d8 fire damage on a failure or half on a success; the dark flame burns through crystal and elemental defences.

### Mechanism

The field mixes darkness particles into a fire front so the flame clings and eats into energy structures as well as matter. The whole wall is thrown forward at once and drowns what it reaches.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Leylin) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 449, 450, 451, 484, 487 |
| Source figures | no figures given |
| How it was derived or tested | Used in the Toram fight that the chip recorded as a Crystal Phase benchmark. |
| Base working | [[Wall of Fire (4-V-M-WF)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Darkness-fire wall surge, line 60 ft long, 20 ft high | `27 HP * 0.7 Pz/HP * (2*18.288 m*6.096 m = 223.0 m^2) / 0.7 m^2` | 6,020 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 6,020 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **6,090 Pz** (9,135.6 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.866 |
| Energy-equivalent tier T_E | 3.86 |
| Handling points | 0.00 |
| Grade score | -0.07 → L |

**Handling flags:** none.

**Assumptions:** Wall size, dice and the one-pass instantaneous delivery are chosen; the source shows it engulfing two charging Magi in a flash and burning through crystal defences, with no figures.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadowflame Plague (4-V-L-SPD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | line (60) | 25 | `0000000110011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vuire-Lemul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivuire-Lemul* · T6: *Rivuire-Lemul* · T7: *Mivuire-Lemul* · T8: *Nivuire-Lemul* · T9: *Xyivuire-Lemul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 4→0 5→1 | 4 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6db547`.

![[Shadowflame Plague (4-V-L-SPD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.993 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | line (60) | 0.694 | 0.958 | `#0069ff` (492 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.78. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Fire`; the k4 to k6 lines (line (60), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Fire` |
| Standard spectrometer detection range | 7.80 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,015 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (86.6% of it). |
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
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Wall of Fire (4-V-M-WF)|Wall of Fire]] (base) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Latent Fireball (2-V-L-LF)|Latent Fireball]] (2).


---

## Tactical Assessment

A line-clearing sweep against infantry, light vehicles and hasty defensive formations. Its darkness component makes it a good opener against crystal-type or elemental shields that ignore ordinary incendiaries.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
