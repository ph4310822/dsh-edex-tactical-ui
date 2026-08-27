# TACTICAL — Theme Notes

Reference: `sci-fi-interface-hud-download-videohive-15089902-free-hunterae-com-9.jpg` (tactical command console with central compass/radar disc)

## Analysis source
Vision toolkit (mandatory method); programmatic BMP pipeline used only for
pixel-exact measurements (see `analysis.json`).

## Palette
- Background `#0a0410` · Panel `#1d1c24` · Accent `#4dd0f4` (cyan-blue) · Dim `#144c5c`
- Semantic: warn `#f0b429`, error `#f43f5e`

## Border language
- Cards: **corner brackets / L-shape line frames**, 1px `#144c5c`, 0px radius, subtle cyan glow — thin line frames, not full thick rectangles
- Dividers: 1px `#2a3a4a` · Active indicators: cyan-blue `#4dd0f4` glow

## Widget mapping
| Reference widget | eDEX slot | Match |
|---|---|---|
| MAIN DISC | globe (featured) | multi-ring compass/radar |
| ENERGY RING | cpu | high (ring gauge) |
| CHART PANEL | traffic | high (bar/line chart) |
| STATUS LIST | network-status | high (progress-bar rows) |
| NODE GRAPH | info | partial (node graph) |

## Animation
- MAIN DISC needle: 6s linear rotation (CSS `@keyframes`, symmetric bounding-box pivot)
- `prefers-reduced-motion: reduce` guard pauses the needle