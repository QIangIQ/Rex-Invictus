---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/transmutation
  - source/wmw
aliases:
  - "1st Tier Spell: Shapeshifting"
  - "Shapeshifting"
  - "1-T-L-SHPP"
registry_id: 1-T-L-SHPP
attribute_code: "1·Tra·None·None·Self·8 hours"
incantation: "Sieporiy"
tier: 1
school: Transmutation
affinity: T
grade: L
pz_total: 13.3
pz_quantum: 350.0
t_e: -2.27
updated: 2026-11-28
---

**Shapeshifting** (`1-T-L-SHPP`) is a 1st Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **13.3 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -2.27 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Transmutation]]
        - **Shapeshifting** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-T-L-SHPP` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Tra·None·None·Self·8 hours` |
| Incantation | *Sieporiy* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | 8 hours |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster changes height, face and voice and lowers the energy waves they give off, appearing as a weaker acolyte. Official Magi see through it unless the spell is re-optimised at a higher rank.

### Mechanism

Muscle and skin are drawn into a new outline while the field bleeds off part of the caster's emission so it reads two levels lower.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 89, 92, 98, 103, 130, 239 |
| Source figures | cost: part of 5 spiritual force and 5 magic power together with Ground Spear; other: fools acolytes only until re-optimised at rank 1 |
| How it was derived or tested | Chip-modified once Leylin reached level 3, modified several times, then re-optimised after rank 1 to fool a Magus; spell rank caps what modification can achieve. |
| Base working | [[Disguise Self (1-I-L-DS)]] |
| Consistency pass (2026-11-28) | Eight hours of emission masking made it nine times the price of Disguise Self at the same tier. Brought to one band step above Disguise Self. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Reshaping about 3 kg of tissue and frame | `3 kg x 10 Pz/kg x 0.1, x 0.308 (consistency pass)` | 0.923 |
| [upkeep] lowering apparent energy waves | `0.001 Pz/s x 28800 s (8 hours), x 0.308 (consistency pass)` | 8.9 |
| Pattern cost | `0.01 × Q1 × (1 + 0.00)` | 3.5 |

| Quantity | Value |
|---|---|
| Effect energy | 0.923 Pz |
| Upkeep energy | 8.9 Pz (0.000308 Pz/s) |
| **Total draw** | **13.3 Pz** (19.9 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.038 |
| Energy-equivalent tier T_E | -2.27 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Duration 8 hours chosen (used for days with recasting); reshaped mass chosen; joint 5 spiritual force cost with Ground Spear not split.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shapeshifting (1-T-L-SHPP) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 8 hours | 8 | `0000000010001` |

### Incantation

Spoken as **Sieporiy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisieporiy* · T3: *Lisieporiy* · T4: *Visieporiy* · T5: *Tisieporiy* · T6: *Risieporiy* · T7: *Misieporiy* · T8: *Nisieporiy* · T9: *Xyisieporiy*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 4→11 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#68738d`.

![[Shapeshifting (1-T-L-SHPP) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.741 | `#9600ff` (438 nm eq.) | source grid |
| Duration | 8 hours | 0.474 | 0.933 | `#00ff66` (558 nm eq.) | source grid |
| Range | Self | 0.706 | 0.832 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.12. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·T·None`; the k4 to k6 lines (None, Self, 8 hours) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·T·None` |
| Standard spectrometer detection range | 0.36 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 36.8 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (3.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Disguise Self (1-I-L-DS)|Disguise Self]] (base) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1) · [[Level Two Lock (1-A-L-LTL)|Level Two Lock]] (1) · [[Shadow Wings (3-T-L-SWA)|Shadow Wings]] (3) · [[Ghost Sound (0-I-L-GS)|Ghost Sound]] (0) · [[Scales of Kemoyin (2-A-L-SK)|Scales of Kemoyin]] (2) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2).


---

## Tactical Assessment

Long-duration cover identity for deep infiltration; the rank cap means it fails against any trained or instrumented observer of higher grade.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
