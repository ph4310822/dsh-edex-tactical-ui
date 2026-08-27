# TACTICAL — Review Process

The variant review follows build.md Step 4 (generic, theme-agnostic):

1. **Probe** (`scripts/probe-review.mjs`): 0 console errors; `--edex-green`
   = analysis `primaryAccent`; `bodyBackground` = analysis `background`;
   workspace present; center transparent; world-view globe gone.
2. **Vision comparison**: `vision_pixel_diff` reference vs render (11.43%
   overall, worst regions structural), `vision_glance` qualitative theme
   check, granularity zoom (per-card corner brackets), workspace + chrome
   check (TACTICAL WORKSPACE title bar).
3. **Animation probe** (`scripts/probe-animation.mjs`): needle rotation 6s,
   pivot/rate/extent OK, 0 errors.
4. **GIF**: 48 frames @ 12fps, 0 errors.

Verdict: **PASS** (see `review.md`).
