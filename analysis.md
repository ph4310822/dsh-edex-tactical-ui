# TACTICAL — Reference Analysis

## Reference
`sci-fi-interface-hud-download-videohive-15089902-free-hunterae-com-9.jpg` — Tactical command console with central multi-ring compass/radar disc

## Theme
| Property | Value | Notes |
|----------|-------|-------|
| Background | `#0a0410` | Deep purple-navy near-black |
| Panel tone | `#1d1c24` | Dark blue-gray |
| Primary accent | `#4dd0f4` | Cyan-blue |
| Secondary accent | `#144c5c` | Dark teal |
| Text primary | `#e8f7ff` | Light blue-white |
| Semantic | warn `#f0b429`, error `#f43f5e` | Red alerts, amber warns |

## Border Language
- **Cards**: corner brackets / L-shape line frames with cut corners, 1px `#144c5c`, 0px radius, subtle cyan glow — thin line frames, not thick rectangles
- **Frame**: thin 1px line rectangles with corner-bracket/cut edges, micro ticks
- **Dividers**: 1px `#2a3a4a`
- **Active indicators**: cyan-blue `#4dd0f4` glow

## Layout
Dense tactical console: central large multi-ring compass/radar disc, highlighted energy ring, circular gauges, bar/line charts, waveform bars, network node graph, heat-map window, status list, ON/OFF + RETURN/FUNCTION controls.

## Widgets
| Reference Widget | eDEX Slot | Match | Notes |
|-----------------|-----------|-------|-------|
| **MAIN DISC** | **globe** | **featured** | Central multi-ring compass/radar disc → replaces WORLD VIEW globe |
| ENERGY RING | cpu | high | Circular energy/scan ring |
| CHART PANEL | traffic | high | Bar/line chart panel |
| STATUS LIST | network-status | high | Horizontal progress-bar status list |
| NODE GRAPH | info | partial | Network node graph |

## Key Elements
- Central multi-ring compass/radar disc (ticks, arcs, crosshair, needle, glow)
- Circular energy/scan ring (bright cyan)
- Large circular ring gauge
- Bar/line/trend charts + waveform bars
- Network topology node graph
- ON/OFF switches + RETURN/FUNCTION controls
- Horizontal progress-bar status list