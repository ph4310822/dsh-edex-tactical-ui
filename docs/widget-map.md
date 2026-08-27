# TACTICAL — Widget Map

This variant reconciles the reference's tactical-console elements into the
eDEX shell widget registry (per `analysis.json` `widgets.*`).

## Registry changes

| Slot | Original widget | TACTICAL widget | Reference match |
|---|---|---|---|
| `info` | InfoWidget (clock/specs) | InfoWidget (NODE GRAPH) | NODE GRAPH (partial) |
| `cpu` | CpuWidget (per-core sparklines) | **ENERGY RING** | ENERGY RING (high) |
| `processes` | ProcessWidget | ProcessWidget | — |
| `network-status` | NetworkStatusWidget | **STATUS LIST** | STATUS LIST (high) |
| `globe` | GlobeWidget (WORLD VIEW) | **MAIN DISC** | MAIN DISC (featured) |
| `traffic` | TrafficWidget (sparkline) | **CHART PANEL** | CHART PANEL (high) |
| `files` / `preview` / `terminal` | unchanged | unchanged | — |

## New widget file
- `right-bar/widgets/MainDiscWidget.tsx` / `.module.css` — multi-ring
  compass/radar disc (concentric rings, tick marks, glow arc segments,
  crosshair, rotating needle)

The GlobeWidget folder is no longer referenced by the registry (replaced by
the featured MAIN DISC).
