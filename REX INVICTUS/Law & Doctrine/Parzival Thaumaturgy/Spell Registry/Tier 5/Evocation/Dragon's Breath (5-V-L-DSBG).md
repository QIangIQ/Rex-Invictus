---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Dragon's Breath"
  - "Dragon's Breath"
  - "5-V-L-DSBG"
registry_id: 5-V-L-DSBG
attribute_code: "5·Evo·Acid·cone (30)·Self·Instantaneous"
incantation: "Tucid-Nepor"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 887.2
pz_quantum: 19109.4
t_e: 1.93
updated: 2026-11-28
---

**Dragon's Breath** (`5-V-L-DSBG`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **887 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 1.93 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Dragon's Breath** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-DSBG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Acid·cone (30)·Self·Instantaneous` |
| Incantation | *Tucid-Nepor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (30) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 10d6 acid (mean 35) |
| Injury by tier | T5: 10d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster exhales a sweeping corrosive blast in a 30-foot cone. Each creature in it takes 10d6 acid injury, halved on a successful Dexterity resistance check.

### Mechanism

The field releases a dense corrosive aerosol that sweeps outward from the caster's palm and burns exposed tissue.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 5 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 897 |
| Source figures | range: about ten metres area |
| How it was derived or tested | No measurement. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| acid cone | `35 HP x 0.25 x 0.666 x (9.144 m)^2 / 0.7` | 696 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 696 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **887 Pz** (1,330.8 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0464 |
| Energy-equivalent tier T_E | 1.93 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Area set by the source's ten metres; cone 30 ft. Damage 10d6 chosen to match a rank 5 area spell.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Dragon's Breath (5-V-L-DSBG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | cone (30) | 2 | `0000000000101` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tucid-Nepor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritucid-Nepor* · T7: *Mitucid-Nepor* · T8: *Nitucid-Nepor* · T9: *Xyitucid-Nepor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 2→11 | 2 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#797763`.

![[Dragon's Breath (5-V-L-DSBG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.912 | `#ff3700` (679 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | cone (30) | 0.056 | 0.906 | `#ff2200` (683 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.95. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Acid`; the k4 to k6 lines (cone (30), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Acid` |
| Standard spectrometer detection range | 2.98 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1D 2E 2f 1j` (2x Heat, Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 148 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (4.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3).


---

## Tactical Assessment

Clears a crowded entrance or trench section at close range; a protected leader can survive it while the troops around him fall.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
