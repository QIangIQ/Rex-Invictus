---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Aurora Beam"
  - "Aurora Beam"
  - "4-V-L-ABR"
registry_id: 4-V-L-ABR
attribute_code: "4·Evo·Radiant·cone (60)·Self·Instantaneous"
incantation: "Vunat-Nopor"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 1887.2
pz_quantum: 7029.9
t_e: 2.68
updated: 2026-11-28
---

**Aurora Beam** (`4-V-L-ABR`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,887 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 2.68 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Aurora Beam** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-ABR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Radiant·cone (60)·Self·Instantaneous` |
| Incantation | *Vunat-Nopor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (60) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a necklace of coloured gems used as a focus (a high-grade magic artifact) |
| Ritual | no |
| Injury | 8d8 radiant (mean 36) |
| Injury by tier | T4: 8d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A multicoloured aurora bursts from the gem focus in a 60-foot cone. Each creature there makes a Dexterity resistance check, taking 8d8 radiant damage on a failure or half on a success; terrain in the cone caves under the torrent.

### Mechanism

The gem focus splits stored light energy into several coloured bands and releases them together as a broad torrent that heats and fractures whatever it washes over.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (via gem necklace) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 487 |
| Source figures | no figures given |
| How it was derived or tested | The chip detected it while it condensed and ordered a dodge of 3.7 m to the right. |
| Base working | [[Prismatic Spray (7-V-L-PSM)]] |
| Consistency pass (2026-11-28) | Cost 44% of Prismatic Spray, three tiers higher. Brought to the tier-scaled Prismatic Spray figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Aurora torrent, cone 60 ft | `36 HP * 0.5 Pz/HP * (0.666*(18.288 m)^2 = 222.7 m^2) / 0.7 m^2, x 0.314 (consistency pass)` | 1,799 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 1,799 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,887 Pz** (2,830.7 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.268 |
| Energy-equivalent tier T_E | 2.68 |
| Handling points | 0.25 |
| Grade score | -0.41 → L |

**Handling flags:** costly material.

**Assumptions:** Cone size and dice are chosen. The text says it was cast from a gem necklace artifact and detected while condensing, giving time to dodge 3.7 m.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Aurora Beam (4-V-L-ABR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Radiant | 11 | `0000000010111` |
| k4 Area | cone (60) | 4 | `0000000001001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vunat-Nopor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivunat-Nopor* · T6: *Rivunat-Nopor* · T7: *Mivunat-Nopor* · T8: *Nivunat-Nopor* · T9: *Xyivunat-Nopor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 4→1 | 4 |
| k4 Area | 0→9 3→12 | 2 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#577971`.

![[Aurora Beam (4-V-L-ABR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Radiant | 0.786 | 0.928 | `#1900ff` (464 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Area | cone (60) | 0.111 | 0.959 | `#ff6e00` (667 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.28. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Radiant`; the k4 to k6 lines (cone (60), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Radiant` |
| Standard spectrometer detection range | 4.34 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Life, Hope and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 1d 2f 1i 1j` (2x Heat, Light, Life, 2x Energy, Hope, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 315 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (26.8% of it). |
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
| Element | [[Radiant Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Prismatic Spray (7-V-L-PSM)|Prismatic Spray]] (base) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5).


---

## Tactical Assessment

A wide opener with a visible charge-up, so a sensor-assisted enemy can dodge it as the source shows. Best used against massed targets or as area denial.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
