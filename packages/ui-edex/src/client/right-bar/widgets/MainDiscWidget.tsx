/**
 * Main Disc widget: the TACTICAL reference's signature — a large central
 * multi-ring compass/radar disc with concentric rings, dense tick marks,
 * arc segments, a crosshair, and a rotating needle. The needle rotates
 * continuously (CSS animation with a symmetric bounding box so the pivot is
 * the disc centre). The widget replaces the WORLD VIEW globe (the featured
 * widget slot per analysis.json).
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './MainDiscWidget.module.css'

const CX = 110
const CY = 110
const R = 84

const RINGS = [18, 36, 54, 72, R]

function RadialTicks() {
  return (
    <g className={css.ticks}>
      {Array.from({ length: 36 }, (_, i) => {
        const angle = (i * 360) / 36
        const major = angle % 30 === 0
        const r0 = R - (major ? 9 : 4)
        const a = (angle * Math.PI) / 180
        return (
          <line
            key={angle}
            x1={CX + r0 * Math.cos(a)}
            y1={CY + r0 * Math.sin(a)}
            x2={CX + R * Math.cos(a)}
            y2={CY + R * Math.sin(a)}
            stroke="currentColor"
            strokeWidth={major ? 1.4 : 0.6}
            opacity={major ? 0.85 : 0.35}
          />
        )
      })}
    </g>
  )
}

/** Arc segments: cyan glow arcs at several radii (the reference's ring bands). */
function ArcSegments() {
  const arcs = [
    { r: 72, start: -25, sweep: 140, op: 0.9, w: 3 },
    { r: 54, start: 120, sweep: 100, op: 0.7, w: 2.5 },
    { r: 36, start: 235, sweep: 80, op: 0.6, w: 2 },
  ]
  return (
    <g>
      {arcs.map((a, i) => {
        const rad0 = (a.start * Math.PI) / 180
        const rad1 = ((a.start + a.sweep) * Math.PI) / 180
        const x0 = CX + a.r * Math.cos(rad0)
        const y0 = CY + a.r * Math.sin(rad0)
        const x1 = CX + a.r * Math.cos(rad1)
        const y1 = CY + a.r * Math.sin(rad1)
        return (
          <path
            key={i}
            d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${a.r} ${a.r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
            fill="none"
            stroke="#4dd0f4"
            strokeWidth={a.w}
            strokeLinecap="round"
            opacity={a.op}
            className={css.glowArc}
          />
        )
      })}
    </g>
  )
}

/** Main Disc widget: multi-ring compass/radar + ticks + arcs + crosshair + needle. */
export function MainDiscWidget(_props: RightWidgetHooks) {
  return (
    <div className={css.host}>
      <svg viewBox="0 0 220 220" className={css.svg} aria-hidden="true">
        {/* Concentric rings */}
        <g className={css.rings}>
          {RINGS.map((r, i) => (
            <circle key={i} cx={CX} cy={CY} r={r} fill="none" stroke="currentColor" strokeWidth={i === RINGS.length - 1 ? 1.2 : 0.5} opacity={i === RINGS.length - 1 ? 0.9 : 0.35} />
          ))}
        </g>
        <RadialTicks />
        <ArcSegments />
        {/* Crosshair */}
        <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        {/* Rotating needle: symmetric bounding box → pivot is the centre. */}
        <g className={css.needle}>
          <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} stroke="#4dd0f4" strokeWidth="0.5" opacity="0.12" />
          <line x1={CX} y1={CY} x2={CX} y2={CY - R + 8} stroke="#5ec8e8" strokeWidth="1.4" />
        </g>
        {/* Centre core */}
        <circle cx={CX} cy={CY} r="3" fill="#4dd0f4" className={css.core} />
        <circle cx={CX} cy={CY} r="6" fill="none" stroke="#4dd0f4" strokeWidth="0.8" opacity="0.6" />
      </svg>
      <div className={css.readout}>
        <span className={css.readoutLabel}>TAC</span>
        <span className={css.readoutValue}>SCAN</span>
      </div>
    </div>
  )
}