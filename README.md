# eDEX-UI TACTICAL

> **Cyan-blue tactical command console** — a [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) eDEX-UI shell variant, themed from the `sci-fi-interface-hud-download-videohive-15089902-free-hunterae-com-9.jpg` reference.

![TACTICAL theme preview](preview.gif)

A cyan-blue (`#4dd0f4`) eDEX-UI shell on deep purple-navy (`#0a0410`) with corner-bracket line frames, cyan glow, and a signature **MAIN DISC** featured widget — a multi-ring compass/radar with rings, ticks, glow arcs, crosshair, and a rotating needle. The reference's tactical-console language — status lists, chart panels, energy rings, node graphs — is implemented in the live eDEX shell bars around the original DSH workspace.

## Theme

| Property | Value |
|----------|-------|
| Background | `#0a0410` |
| Panel tone | `#1d1c24` |
| Primary accent | `#4dd0f4` (cyan-blue) |
| Secondary accent | `#144c5c` (dark teal) |
| Text primary | `#e8f7ff` |
| Semantic | warn `#f0b429`, error `#f43f5e` |
| Card frames | corner brackets / L-shapes, 1px `#144c5c`, 0px radius, subtle cyan glow |
| Active indicators | cyan-blue `#4dd0f4` glow |

## Widgets

| Widget | Reference match | Description |
|--------|----------------|-------------|
| **NODE GRAPH** | info (partial) | Clock + network node graph / info |
| **ENERGY RING** | cpu (high) | Circular energy/scan ring gauge |
| **PROCESSES** | — | Top processes table + loadavg footer |
| **STATUS LIST** | network-status (high) | Horizontal progress-bar status rows |
| **MAIN DISC** | globe (featured) | Multi-ring compass/radar: rings, ticks, glow arcs, crosshair, rotating needle |
| **CHART PANEL** | traffic (high) | Bar/line chart panel |
| **FILES** | — | Filesystem browser |
| **PREVIEW** | — | File preview/editor |
| **TERMINAL** | — | Host terminal |

## Widget Reconciliation

Per the reference analysis (`analysis.json` `widgets.*`), the reference's
tactical elements replace matching eDEX slots: **STATUS LIST** →
`network-status`, **CHART PANEL** → `traffic`, **ENERGY RING** → `cpu`,
**NODE GRAPH** → `info`, and the signature **MAIN DISC** (no eDEX
counterpart) replaces the WORLD VIEW globe as the featured widget. See
`docs/widget-map.md`.

## Animations

- **MAIN DISC needle**: 6s linear rotation (CSS `@keyframes`, symmetric bounding-box pivot verified)

## Installation

```bash
pnpm dsh plugin add @danielng23/dsh-edex-tactical-ui
```

Restart the harness (`pnpm dsh --port 3084`), then open **Settings → General → Theme Color** and pick **Tactical Cyan** (or any preset).

## Development

```bash
git clone https://github.com/ph4310822/dsh-edex-tactical-ui
cd dsh-edex-tactical-ui
DSH_HARNESS=../deepseek-harness pnpm link
pnpm build
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `packages/bundle` | — | Installable bundle (`cordis.patch.yml`) |
| `packages/ui-edex` | client | The eDEX shell frame and all panels |
| `packages/ui-theme-terminal` | client | Appearance → Terminal theme row |
| `packages/host/system-metrics` | host | System telemetry RPC + file read/write + `runCommand` shell execution |

## License

MIT