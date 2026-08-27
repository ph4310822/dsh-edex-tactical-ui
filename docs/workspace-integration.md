# TACTICAL — Workspace Integration

Per build.md's Lessons Learned, the variant keeps the ORIGINAL DSH workspace
fully presented in the center region:

- **Center slot stays transparent**: `WidgetSection.module.css` resets
  `.section[data-widget='center']` (no background/border/margin/shadow)
- **Same widget chrome**: the `.centerWidget` container carries the corner
  bracket frame + a cyan **TACTICAL WORKSPACE** title bar strip (~18px)
- **Panel-background match**: `tokenOverridesFor()` sets the workspace
  background tokens to the shell panel color `#0a0410`