---
tags:
  - rex-invictus/magic-system
  - rex-invictus/parzival
  - rex-invictus/doctrine
aliases:
  - Attuned Ward
  - Dynamic Ward
  - Dynamic Deflector
  - Attribute-Specific Shield
  - School-Specific Shield
updated: 2026-11-28
---

**[[Attuned Wards and Deflectors]]** is the doctrine of the modern standard defence in [[Parzival Thaumaturgy]]. A prepared mage no longer relies on a stack of generic wards or on one high-tier ward. Most now carry a ward tuned to one school or damage aspect, which scatters matching workings for a fraction of what absorbing them would cost and can feed part of what it scatters back into its own supply. The ward retunes when the attack changes. See [[Shields, Wards and Barriers]] for the full catalogue and for how wards interact with their surroundings.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - Doctrine
    - [[Practical Magical Combat]]
    - **Attuned Wards and Deflectors** (this note)
    - [[Shields, Wards and Barriers]]

---

## Three things a ward can do

| Action | What happens to the incoming working | Ward cost per Pz of incoming effect |
|---|---|---|
| Absorb | The ward soaks the effect into its capacity, as every corpus ward does (capacity no greater than the quantum paid in; see [[Parzival Energy Budget]]) | 1 |
| Scatter or deflect | The ward bends the working off its line and lets it spend itself elsewhere | φ(c) |
| Harvest | A second layer catches part of the scattered energy and banks it as supply | returns h(c) |

Here c is the cosine between the ward's tuning and the incoming working's aspect vector, the same measure used for combination links in [[Recast Tension and Combination Affinity]] and defined in [[Aspect Theory of Magic]]. A ward tuned to Radiant meets a radiant beam at c = 1 and a cold ray at c = −0.71.

## Cost model

- **Scatter cost:** φ(c) = 1 − 0.8·c for c ≥ 0, and 1 + 0.5·|c| for c < 0. A matched ward pays 0.2 Pz to turn 1 Pz aside. An opposed ward pays more than a plain ward would, because it fights the working's grain, the same penalty the off-element rule gives in [[Elemental Essence Conversion]].
- **Harvest:** h(c) = 0.10·c² for c ≥ 0, otherwise 0. At best a tenth of the incoming energy is banked.
- **Net cost:** φ − h, never below 0.10. A ward can never stop more than ten times its capacity, and it never runs on the attack alone, so [[Universal Legum of Metaphysic-Thaumological Utilization|ULMTU-X]] holds.
- **Endurance:** capacity ÷ (φ − h) is the amount of incoming effect the ward handles before it fails.

### Net cost per Pz by tuning

| Tuned to | Radiant | Fire | Lightning | Thunder | Cold | Necrotic | Force | Psychic | Acid | Piercing |
|---|---|---|---|---|---|---|---|---|---|---|
| Radiant (beam prism) | **0.10** | 0.57 | 0.47 | 0.83 | 1.35 | 1.18 | 1.00 | 1.25 | 1.00 | 1.25 |
| Fire (heat sink) | 0.57 | **0.10** | 0.28 | 0.66 | 1.18 | 1.00 | 0.66 | 1.25 | 0.83 | 1.00 |
| Cold | 1.35 | 1.18 | 1.29 | 1.29 | **0.10** | 0.58 | 1.00 | 1.00 | 1.00 | 0.70 |
| Force (kinetic deflector) | 1.00 | 0.66 | 0.72 | 0.72 | 1.00 | 1.00 | **0.10** | 0.83 | 1.00 | 0.47 |
| Necrotic | 1.18 | 1.00 | 1.00 | 1.00 | 0.58 | **0.10** | 1.00 | 1.00 | 0.23 | 1.00 |

A plain absorbing ward pays 1.00 against everything. Read across a row to see what a tuning buys and what it gives up: the beam prism turns radiant workings for a tenth of their energy, but pays 35% more than a plain ward against a cold ray.

## Retuning

A dynamic ward is retuned by hand or by a bound identification layer:

1. The incoming working is identified from its first trigram lines, about half a second on a spectrometer ([[Magical Countermeasures and Magical Intelligence (MCM-MINT)]]).
2. The ward is re-patterned to the new aspect for 0.01 × Q_T Pz per change.
3. Until the retune lands, the ward keeps its last tuning.

## School-specific forms in common use

| Form | Tuned to | Where the turned energy goes |
|---|---|---|
| Beam prism | Radiant and light beams | Sprayed as scattered light and heat; dazzles and starts fires downrange |
| Heat sink | Fire | Spread as warm air and radiant heat around the caster; also handles lightning well (net 0.28) |
| Grounding deflector | Lightning | Led into the earth; useless when the caster is airborne or on dry rock |
| Kinetic deflector | Force, and piercing at net 0.47 | Rounds and bolts are turned aside and ricochet |
| Frost screen | Cold | Cold is shed as fog and frost on the ground nearby |
| Rot screen | Necrotic, and acid at net 0.23 | Drained into the soil, killing plants under the ward |
| Mind ward | Enchantment and psychic workings | Reflected as noise; no physical spill |

## Weaknesses

- **The tuning is visible.** A spectrometer reads the attuned trigram and tells the enemy which aspect to avoid. An opposed attack then meets a ward that is weaker than a plain one.
- **Composite workings beat it.** A composite (X) working or a mixed barrage gives a low c against any single tuning. Firing several aspects together is the standard answer, as in [[Combat Combination Analysis]].
- **Decoys drain it.** Each feint in a new aspect forces a retune at 0.01 × Q_T, and an attack landing during the half-second retune meets the old tuning.
- **Scattered energy still lands somewhere.** A matched ward turns about 90% of a beam aside rather than absorbing it, so allies, buildings and civilians near the ward take the spill.
- **The harvest is capped.** A harvest layer can bank only up to its own capacity. Once it is full, it stops helping.

## Example

[[Prism Harvest Formation (DM-AW-AW-TI)|Prism Harvest Formation]] costs the layout from the author's reference panel. In that panel the outer formation scatters beams and filters a small amount of power into the inner formation, which absorbs it as an energy supply.

## Status

The forms of φ and h and their constants are proposals made on 2026-11-28 to fit the corpus ward rules, open to the author's ruling. The doctrine itself, that attuned dynamic wards are now standard, is the author's ruling of 2026-11-28.

---

## Related

[[Parzival Thaumaturgy]] · [[Shields, Wards and Barriers]] · [[Practical Magical Combat]] · [[Aspect Theory of Magic]] · [[Elemental Essence Conversion]] · [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] · [[Parzival Energy Budget]]
