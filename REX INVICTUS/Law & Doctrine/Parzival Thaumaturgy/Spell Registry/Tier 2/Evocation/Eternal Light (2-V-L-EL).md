---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Eternal Light"
  - "Eternal Light"
  - "2-V-L-EL"
registry_id: 2-V-L-EL
attribute_code: "2·Evo·None·sphere (20)·Touch·about 50 years"
incantation: "Hu’-Solixbol"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 209.5
pz_quantum: 951.4
t_e: 0.49
updated: 2026-11-28
---

**Eternal Light** (`2-V-L-EL`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **210 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E 0.49 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Eternal Light** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-EL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·None·sphere (20)·Touch·about 50 years` |
| Incantation | *Hu’-Solixbol* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Touch |
| Area | sphere (20) |
| Duration | about 50 years |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A milky white flame or a dazzling white light forms on the caster's finger or a touched object and sheds bright light in a 20-foot radius. It burns away dream fog and similar contaminated mist that enters its light, keeping a clear zone. It lasts about 50 years.

### Mechanism

A dream spell fused with arcane light magic: dreamforce stored in the pattern keeps the light burning for decades without drawing on the caster, and its light dissolves dreamforce fog.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 dream spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 647, 946 |
| Source figures | degrees: 100-300; cost: dreamforce from sluice gate No. 1; duration: estimated 50 years 8 months; other: A normal rank 1 spell is 20-80 degrees and normal light magic lasts a few years at most |
| How it was derived or tested | First dream spell cast and measured; chip compared its 100-300 degrees and 50 year duration with normal rank 1 values to show dreamforce amplification. Chip converted a Dreamscape spell model by fusing it with arcane spell data. |
| Base working | [[Continual Flame (2-V-M-CF)]] |
| Consistency pass (2026-11-28) | Kept at the measured 100 to 300 degrees. Its 50 year duration is paid from dreamforce, which is why it costs less than Continual Flame. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Dream-amplified light pattern, stated power 200 degrees (100 to 300 degrees) | `200 degrees * 1 Pz/degree` | 200 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 200 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **210 Pz** (314.3 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.22 |
| Energy-equivalent tier T_E | 0.49 |
| Handling points | 0.00 |
| Grade score | -0.76 → L |

**Handling flags:** none.

**Assumptions:** Energy is the stated 100 to 300 degree band, midpoint 200. The 50-year glow is treated as carried by stored dreamforce, so no caster upkeep is counted; normal light at this brightness for 50 years would need about 1e8 Pz. Radius is chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Eternal Light (2-V-L-EL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | about 50 years | 28 | `0000000111001` |

### Incantation

Spoken as **Hu’-Solixbol** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihu’-Solixbol* · T4: *Vihu’-Solixbol* · T5: *Tihu’-Solixbol* · T6: *Rihu’-Solixbol* · T7: *Mihu’-Solixbol* · T8: *Nihu’-Solixbol* · T9: *Xyihu’-Solixbol*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 3→10 4→11 5→12 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#946ea4`.

![[Eternal Light (2-V-L-EL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | about 50 years | 0.974 | 0.741 | `#ff00df` (408 nm eq.) | RI half-step |
| Area | sphere (20) | 0.833 | 0.818 | `#5a00ff` (450 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.792 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.32. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·None`; the k4 to k6 lines (sphere (20), Touch, about 50 years) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·None` |
| Standard spectrometer detection range | 1.45 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 1c 1d 1f` (Heat, Light, Life, Energy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 34.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (22.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Light and Radiance]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Continual Flame (2-V-M-CF)|Continual Flame]] (base) · [[Flare (0-V-L-FLR)|Flare]] (0) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Magelight (0-V-L-MGL)|Magelight]] (0) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Floating Light (3-A-L-FLO)|Floating Light]] (3) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2).


---

## Tactical Assessment

A long-term light source and a field cleaner against mind-affecting fog or dream contamination. It can mark a safe zone for troops in contaminated terrain.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
