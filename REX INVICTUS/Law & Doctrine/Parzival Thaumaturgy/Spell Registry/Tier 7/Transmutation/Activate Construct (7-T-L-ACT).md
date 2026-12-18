---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-7
  - spell/transmutation
  - source/wmw
aliases:
  - "7th Tier Spell: Activate Construct"
  - "Activate Construct"
  - "7-T-L-ACT"
registry_id: 7-T-L-ACT
attribute_code: "7·Tra·None·None·Touch·permanent"
incantation: "Mielixbi"
tier: 7
school: Transmutation
affinity: T
grade: L
pz_total: 41765.0
pz_quantum: 141200.1
t_e: 5.78
updated: 2026-11-28
---

**Activate Construct** (`7-T-L-ACT`) is a 7th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **41,765 Pz** against a slot quantum of 141,200 Pz, which puts its energy-equivalent tier at T_E 5.78 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 7 Workings]]
      - [[Transmutation]]
        - **Activate Construct** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `7-T-L-ACT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `7·Tra·None·None·Touch·permanent` |
| Incantation | *Mielixbi* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 7th Tier |
| School | [[Transmutation]] |
| Casting time | 1 hour |
| Range | Touch |
| Area | single point or target |
| Duration | permanent |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: the tower's control crystal |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Chanted through a wizard tower's control crystal, the spell awakens the tower and gives birth to its genie, a guardian intelligence bound to the caster.

### Mechanism

The field seeds an anchored intelligence in the tower's structure and binds its control channels to the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 7 arcane spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 925 |
| Source figures | cast_time: chanted through a crystal; range: wizard tower; cost: rank 7 slot; duration: permanent; other: judged better than the rank 7 wizard spell Activate Intellect |
| How it was derived or tested | Chosen by comparing the arcanist model with the wizard version. |
| Base working | [[Awaken (5-T-H-AWK)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| genie birth (soul work) | `1e4 Pz x (7 - 3)` | 40,000 |
| Pattern cost | `0.01 × Q7 × (1 + 0.25)` | 1,765 |

| Quantity | Value |
|---|---|
| Effect energy | 40,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **41,765 Pz** (62,647.5 kJ) |
| Slot quantum Q7 | 141,200 Pz |
| Field gain (draw / quantum) | 0.296 |
| Energy-equivalent tier T_E | 5.78 |
| Handling points | 0.25 |
| Grade score | -0.36 → L |

**Handling flags:** long cast.

**Assumptions:** Genie birth costed with the soul constant. Casting time set at 1 hour. Rank 7 arcane spell read as level 7.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Activate Construct (7-T-L-ACT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 7 | 7 | `0000000001111` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | permanent | 29 | `0000000111011` |

### Incantation

Spoken as **Mielixbi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T8: *Nimielixbi* · T9: *Xyimielixbi*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 3→2 | 4 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 1→8 3→10 4→11 5→12 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8a17f7`.

![[Activate Construct (7-T-L-ACT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 7 | 0.700 | 1.000 | `#005eff` (490 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.985 | `#9600ff` (438 nm eq.) | source grid |
| Duration | permanent | 0.974 | 0.963 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Touch | 0.882 | 0.984 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.62. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `7·T·None`; the k4 to k6 lines (None, Touch, permanent) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `7·T·None` |
| Standard spectrometer detection range | 20.44 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 7,060 Pz (0.05 × Q7) |
| Counter drawn cold (all six layers) | 14,120 Pz (0.10 × Q7) |
| Unravel after completion | 14,120 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 6,961 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 7th Tier quantum of 141,200 Pz (29.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 7th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 7 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Awaken (5-T-H-AWK)|Awaken]] (base) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[Permanency (5-T-L-PRM)|Permanency]] (5) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Distorted Labyrinth (5-C-M-DLS)|Distorted Labyrinth]] (5) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[Shadow Wings (3-T-L-SWA)|Shadow Wings]] (3).


---

## Tactical Assessment

Turns a fortified building into a self-defending, self-managing base with its own mind.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 7 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
