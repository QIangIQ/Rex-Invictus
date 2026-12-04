---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-combination
  - source/rex-invictus
aliases:
  - "Hush Cell"
  - "SI-INV-SH-TI-GW"
registry_id: "X-2-SI-INV-SH-TI-GW"
pz_total: 283
updated: 2026-11-28
---

**Hush Cell** (`SI-INV-SH-TI-GW`) is a sound-isolation combination that seals a caster, or a small team, inside two force shells 3 mm apart with the air pumped out of the gap. Silence and Invisibility sit on top as the first layers, and the vacuum carries the load once it is drawn. Status: proposal, open to the author's ruling. It is costed under [[Recast Tension and Combination Affinity]] and draws about **283 Pz** per use.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Combat Combination Analysis]]
    - **Hush Cell** (this note)

---

## How it works

[[Invisibility (2-I-L-INV)|Invisibility]] goes on each occupant first, because the shells are clear and anyone inside them stays visible. Two [[Shield (1-P-L-SHL)|Shields]] are cast at Tier 2 and reshaped into domes 2.5 m in radius. The outer dome seals to the floor. The inner one is a full shell with its own floor, held 3 mm off the slab, so the occupants stand on force and never touch the building. [[Transfiguration Inheritance (2-T-L-TI)|Transfiguration Inheritance]] binds both shells into one standing working and holds the spacing. [[Gust of Wind (2-V-M-GW)|Gust of Wind]] is then reshaped into a pump that pushes the 177 L of gap air out through a port in the outer dome, down to about 1 Pa, and the port closes. [[Silence (2-I-L-SLN)|Silence]] goes up last over a 20 ft sphere, because voiced workings fail inside it.

Sound needs a medium. Once the gap is a vacuum, the only way through is a solid contact between the shells. Each shell is a massless force plane, so it stops sound by stiffness alone. It must be stiff enough to keep its flex under 0.5 mm while carrying a full atmosphere across it (2 × 10^8 Pa/m), and that stiffness is what gives the figures below. Both shells are paper thin by construction, since a force plane has no thickness.

## Cost breakdown

| Order | Member | Cast at tier | Base Pz | N_eff | Tension ×R | Charged Pz | Role |
|---|---|---|---|---|---|---|---|
| 1 | [[Invisibility (2-I-L-INV)\|Invisibility]] | 2 | 49.4 | 0.00 | 1.000 | 49.4 | caster unseen for 10 minutes (optical redirection around one body) |
| 2 | [[Shield (1-P-L-SHL)\|Shield]] | 2 | 51.1 | 0.24 | 1.012 | 51.7 | inner shell: dome plus floating floor, 59 m^2, holds 1 atm outward at under 0.5 mm flex |
| 3 | [[Shield (1-P-L-SHL)\|Shield]] | 2 | 39.1 | 1.20 | 1.060 | 41.5 | outer shell: dome sealed to the floor, 39 m^2, 3 mm outside the inner one |
| 4 | [[Transfiguration Inheritance (2-T-L-TI)\|Transfiguration Inheritance]] | 2 | 56.4 | 0.70 | 1.035 | 58.3 | binds both shells into one standing working and holds the 3 mm spacing |
| 5 | [[Gust of Wind (2-V-M-GW)\|Gust of Wind]] | 2 | 26.2 | 0.92 | 1.046 | 27.4 | reshaped as a pump: vents 177 L of gap air through a port, then the port closes (to about 1 Pa) |
| 6 | [[Silence (2-I-L-SLN)\|Silence]] | 2 | 17.2 | 1.34 | 1.068 | 18.3 | last layer, 20 ft sphere; cast last because voiced workings fail inside it |

| Link | cos θ | χ | Binder | Λ (Pz) |
|---|---|---|---|---|
| SH1 to TI | +0.20 | 0.060 | yes | 12.4 |
| SH2 to TI | +0.20 | 0.060 | yes | 12.7 |
| TI to GW | +0.32 | 0.051 | yes | 11.6 |

| Total | Pz |
|---|---|
| Members (with tension) | 247 |
| Links | 36.8 |
| **Combination draw** | **283** |
| Energy-equivalent tier | 0.79 |

Share of a full caster reservoir ([[Caster Capacity and Tiers]]): Tier 1 reservoir 40%, Tier 2 reservoir 9%, Tier 3 reservoir 3%, Tier 5 reservoir 1%.

### Variants

| Variant | Draw (Pz) | Per round fired |
|---|---|---|
| Vacuum only: Silence left out (speech and voiced casting work inside) | 265 | |
| Air gap only: no pump (cheaper, about 36 to 66 dB) | 244 | |
| Team of four: three more Invisibilities | 456 | |
| One-hour vigil: shells held 1 h, Invisibility 1 h, Silence recast every 10 min | 821 | |

## Acoustic performance

Transmission loss computed with a transfer-matrix model: massless force planes of stiffness 2 × 10^8 Pa/m, a 3 mm gap, normal incidence.

| Layout | 125 Hz | 500 Hz | 2 kHz | 4 kHz |
|---|---|---|---|---|
| One shell | 50 dB | 38 dB | 26 dB | 20 dB |
| Two shells, air in the gap | 66 dB | 54 dB | 42 dB | 36 dB |
| Two shells, gap pumped to 100 Pa | 123 dB | 111 dB | 99 dB | 93 dB |
| Two shells, gap pumped to 1 Pa | 163 dB | 151 dB | 139 dB | 133 dB |
| [[Silence (2-I-L-SLN)\|Silence]] alone | absorbs up to about 90 dB at its boundary; louder sound leaks the excess | | | |

A massless plane is stiffness-controlled, so it blocks low notes better than high ones, the opposite of a brick wall. The vacuum rows assume no contact between the shells. If they touch, or the inner floor rests on the slab, the path turns solid and the cell falls back toward the one-shell figures. These are model figures for an ideal cell; nothing in the corpus has tested them.

Speech at 60 dB comes through an air-gap cell at whisper level or below, and is gone once the gap is pumped. A pistol shot inside (about 150 dB at 1 m) still reaches the outside at about 100 dB through an air gap. It is lost below the street noise once the gap is pumped.

## Tactical use

The cell beats the sensors that Silence alone cannot: a laser microphone on the outer face, a contact microphone on the floor, and noise loud enough to overrun Silence's paid damping. In the corpus Silence is costed to absorb about 10^-3 W/m² at its boundary, roughly 90 dB, so a gunshot or a breaching charge inside it leaks the excess. Inside a pumped cell the same shot reaches the outside below 30 dB. The cell also outlives its Silence: if an enemy counters the Silence, the vacuum still holds, which is why the vacuum-only variant drops Silence to free a concentration slot and let the caster speak and cast inside.

The cell has costs a planner must budget. The vacuum is also a Dewar flask, so body heat stays inside, apart from the infrared that leaves through the clear shells (which is exactly what a thermal sight sees). For a team of four that leaves about 120 W in a 32.6 m³ cell, so the air warms by about 11 K an hour, and CO2 reaches 1% in about five hours. One person warms it by about 3 K an hour. Each shell carries the full 101 kPa load, a net 2 MN on the outer dome, so neither shell may be cast weaker than this stiffness.

## Countermeasures

To ears and eyes the cell is silent and empty. To a spectrometer it is a bright, steady target, because two load-bearing `2·P·None` planes and a `2·T·None` binder burn a constant 0.1 Pz/s. Countering the binder drops both shells at once. The air rushes back into the gap with a sharp crack of about 18 kJ (about 4 g of TNT), the occupants are exposed, and the noise gives their position away. A cheaper counter is to make the shells touch: a heavy blow that flexes the outer dome by 3 mm bridges the gap for as long as they stay in contact. A thermal sight also finds the occupants unless their Invisibility covers infrared, which the corpus does not settle. See [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]].

## ULMTU notes

| Lex | Application |
|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | One binder carries both shells and the spacing; cutting it ends the cell. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | The pump pays the full P·V work to push the gap air out (about 12 Pz); nothing is evacuated for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Every member sits inside its Tier 2 quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Invisibility acts on sight and stays resistible; the vacuum acts on physics and has no resistance check. |

## Related

[[Combat Combination Analysis]] · [[Recast Tension and Combination Affinity]] · [[Parzival Thaumaturgy]] · [[Gust of Wind (2-V-M-GW)|Gust of Wind]] · [[Invisibility (2-I-L-INV)|Invisibility]] · [[Shield (1-P-L-SHL)|Shield]] · [[Silence (2-I-L-SLN)|Silence]] · [[Transfiguration Inheritance (2-T-L-TI)|Transfiguration Inheritance]]
