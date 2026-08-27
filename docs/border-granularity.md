# TACTICAL — Border Granularity Note

The reference's cards are thin corner-bracket / L-shape line frames (0px
radius, subtle cyan glow), so the per-card treatment is applied at the
**widget section** level (`WidgetSection.module.css`): L-brackets in the
`--edex-border` tone drawn with two pseudo-elements (four corner background
layers), plus a faint glow.

- The **panel cells** (`.leftBar` / `.rightBar` / `.bottomBar`) stay the
  canvas — no border, per the granularity rule.
- The **center workspace** carries the same widget chrome as the side cards:
  corner-bracket L-frames on the `.centerWidget` container + a cyan
  `TACTICAL WORKSPACE` title bar strip, while the inner `WidgetSection` stays
  transparent so the original DSH UI shows through.

If you change the reference granularity (e.g. full rectangles), update
`WidgetSection.module.css` and the `.centerWidget` frame together.
