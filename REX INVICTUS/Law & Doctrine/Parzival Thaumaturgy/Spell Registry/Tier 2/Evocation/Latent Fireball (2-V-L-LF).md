---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Latent Fireball"
  - "Latent Fireball"
  - "2-V-L-LF"
registry_id: 2-V-L-LF
attribute_code: "2·Evo·Fire·sphere (10)·120 feet·Instantaneous"
incantation: "Huire-Semul"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 65.9
pz_quantum: 951.4
t_e: -0.67
updated: 2026-11-28
---

**Latent Fireball** (`2-V-L-LF`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **65.9 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.67 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Latent Fireball** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-LF` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Fire·sphere (10)·120 feet·Instantaneous` |
| Incantation | *Huire-Semul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (10) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d6 fire (mean 21) |
| Injury by tier | T2: 6d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

Black fireballs leap from nearby shadows at chosen targets, or merge into one mass about ten times larger. A ball can be left hanging latent in the air and triggered later; creatures in a 10-foot burst make a Dexterity save for half.

### Mechanism

Darkness-laced flame is condensed in shadow and launched, burning with a corrosive edge; latent balls are held as stable charges until released.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (self-created) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 141, 142, 152, 179, 230, 247, 267, 310, 338 |
| Source figures | degrees: 51 with conversion bonus (ch 179); 30+ breaks most rank 1 forcefields; other: stronger and cheaper after conversion reaches 35% |
| How it was derived or tested | The chip built it by repurposing a defensive model simulation and feeding in Serholm's rank 1 Darkness and Fire models; tested live on Kary Vultures. Leylin's own rank 1 spell; the chip later evolved it into Shadow Flames (ch 358). |
| Base working | [[Fireball (3-V-M-FRB)]] |
| Consistency pass (2026-11-28) | Kept at the measured 51 degrees. Corpus Fireball (13,101 Pz) is itself priced above its Tier 3 reservoir; Latent Fireball sits inside the rank 1 band of 20 to 80 degrees, so it is a lesser cousin, not an equal. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| delivered effect (51 degrees) | `51 degrees x 1 Pz/degree` | 51.0 |
| [upkeep] holding a ball latent until triggered | `0.01 Pz/s x 60 s (up to 1 minute)` | 0.6 |
| Pattern cost | `0.01 × Q2 × (1 + 0.50)` | 14.3 |

| Quantity | Value |
|---|---|
| Effect energy | 51.0 Pz |
| Upkeep energy | 0.6 Pz (0.01 Pz/s) |
| **Total draw** | **65.9 Pz** (98.8 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0692 |
| Energy-equivalent tier T_E | -0.67 |
| Handling points | 0.50 |
| Grade score | -0.50 → L |

**Handling flags:** multi target control.

**Assumptions:** Energy from 51 degrees with the conversion bonus (ch 179). Burst radius, range and latent hold time chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Latent Fireball (2-V-L-LF) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (10) | 27 | `0000000110111` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Huire-Semul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihuire-Semul* · T4: *Vihuire-Semul* · T5: *Tihuire-Semul* · T6: *Rihuire-Semul* · T7: *Mihuire-Semul* · T8: *Nihuire-Semul* · T9: *Xyihuire-Semul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 2→11 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#9ea443`.

![[Latent Fireball (2-V-L-LF) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.996 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.980 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (10) | 0.750 | 0.860 | `#0017ff` (475 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 1.000 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.82. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Fire`; the k4 to k6 lines (sphere (10), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Fire` |
| Standard spectrometer detection range | 0.81 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.3 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 11.0 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (6.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fireball (3-V-M-FRB)|Fireball]] (base) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6).


---

## Tactical Assessment

Mines and ambush charges that can be left in the air; merged, it breaches most rank 1 forcefields and light armour.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
