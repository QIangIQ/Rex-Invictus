---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Whirlpool of Death"
  - "Whirlpool of Death"
  - "3-C-M-WD"
registry_id: 3-C-M-WD
attribute_code: "3·Con·Acid·cylinder (15)·Self·Up to 1 minute"
incantation: "Lecid-Xeiporse"
tier: 3
school: Conjuration
affinity: C
grade: M
pz_total: 4501.6
pz_quantum: 2586.2
t_e: 3.55
updated: 2026-11-28
---

**Whirlpool of Death** (`3-C-M-WD`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **4,502 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 3.55 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Whirlpool of Death** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-M-WD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·Acid·cylinder (15)·Self·Up to 1 minute` |
| Incantation | *Lecid-Xeiporse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | cylinder (15) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a rank 2 spell scroll, consumed |
| Ritual | no |
| Injury | 6d6 acid (mean 21) |
| Injury by tier | T3: 6d6 |
| Resistance check | strength; on success: half injury |
| Practitioner lineages | Wizard |

### Effect

Green corrosive liquid forms a whirlpool around the caster that grows when fed energy and gives off a dangerous aura. Creatures within 15 feet make a Strength save each round or take damage and are drawn in.

### Mechanism

A spinning body of corrosive fluid pulls targets toward its centre and spreads corrosion ripples outward.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (scroll) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 376 |
| Source figures | cost: spell scroll |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Acid damage over 15 ft radius, 10 ft high | `21 HP x 0.25 Pz/HP x 153.2 m^2 / 0.7 m^2 x 3 triggers` | 3,448 |
| Conjured corrosive liquid | `1000 kg x 1 Pz/kg` | 1,000 |
| Spinning the whirlpool | `0.5 x 1000 kg x (5 m/s)^2 / 1500` | 8.3 |
| Pattern cost | `0.01 × Q3 × (1 + 0.75)` | 45.3 |

| Quantity | Value |
|---|---|
| Effect energy | 4,456 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **4,502 Pz** (6,752.4 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 1.74 |
| Energy-equivalent tier T_E | 3.55 |
| Handling points | 0.75 |
| Grade score | 1.03 → M |

**Handling flags:** concentration, costly material, consumed material.

**Assumptions:** Dimensions, liquid mass and dice chosen; observed once (ch 376).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Whirlpool of Death (3-C-M-WD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | cylinder (15) | 36 | `0000001001001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Lecid-Xeiporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilecid-Xeiporse* · T5: *Tilecid-Xeiporse* · T6: *Rilecid-Xeiporse* · T7: *Milecid-Xeiporse* · T8: *Nilecid-Xeiporse* · T9: *Xyilecid-Xeiporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 3→12 6→2 | 3 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6e9765`.

![[Whirlpool of Death (3-C-M-WD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.974 | `#ff3700` (679 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (15) | 0.486 | 0.983 | `#00ff76` (554 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.65. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·Acid`; the k4 to k6 lines (cylinder (15), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·Acid` |
| Standard spectrometer detection range | 6.71 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 1D 1E 1F 1j` (Beyond, Heat, Death, Diminutive, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 750 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.74 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 3rd Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Area Destruction]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Flaming Cloud of Afterlife (1-C-M-FCA)|Flaming Cloud of Afterlife]] (1) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Toxic Bile (3-C-L-TBX)|Toxic Bile]] (3).


---

## Tactical Assessment

A close defence and area attack; runed armour that disperses energy can break it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
