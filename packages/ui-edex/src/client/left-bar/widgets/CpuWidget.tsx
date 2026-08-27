/**
 * Cpu widget (TACTICAL ENERGY RING): the reference's circular energy/scan
 * ring with arc ticks and a glow. This widget renders a circular ring gauge
 * whose filled arc tracks the current CPU load, then the TEMP/MIN/MAX/TASKS
 * metric row and memory/swap block bars.
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './CpuWidget.module.css'

function BlockBar({ used, total }: { used: number; total: number }) {
  const blocks = 20
  const ratio = total > 0 ? Math.min(1, Math.max(0, used / total)) : 0
  const filled = Math.round(ratio * blocks)
  return (
    <div className={css.blockBar} aria-hidden="true">
      {Array.from({ length: blocks }, (_, i) => (
        <span key={i} className={i < filled ? css.blockOn : css.blockOff} />
      ))}
    </div>
  )
}

/** Energy Ring: a circular ring gauge with arc ticks + a filled arc. */
function EnergyRing({ ratio }: { ratio: number }) {
  const clamped = Math.max(0, Math.min(1, ratio))
  const R = 42
  const CX = 50
  const CY = 50
  const circumference = 2 * Math.PI * R
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
  return (
    <div className={css.gauge}>
      <svg viewBox="0 0 100 100" className={css.gaugeSvg} aria-hidden="true">
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        <circle cx={CX} cy={CY} r={R - 8} fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
        {ticks.map(angle => {
          const a = (angle * Math.PI) / 180
          const major = angle % 90 === 0
          return (
            <line
              key={angle}
              x1={CX + (R - 4) * Math.cos(a)}
              y1={CY + (R - 4) * Math.sin(a)}
              x2={CX + R * Math.cos(a)}
              y2={CY + R * Math.sin(a)}
              stroke="currentColor"
              strokeWidth={major ? 1.5 : 0.8}
              opacity={major ? 0.8 : 0.4}
            />
          )
        })}
        <circle
          cx={CX}
          cy={CY}
          r={R - 7}
          fill="none"
          stroke="var(--edex-green)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${clamped * circumference} ${circumference}`}
          transform={`rotate(-90 ${CX} ${CY})`}
          opacity="0.9"
          className={css.gaugeArc}
        />
      </svg>
      <div className={css.gaugeReadout}>
        <span className={css.gaugePct}>{Math.round(clamped * 100)}%</span>
      </div>
    </div>
  )
}

/** Cpu widget: Energy Ring + metric row + memory/swap bars. */
export function CpuWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const totalBusy = panel.cpuBusy.length > 0
    ? panel.cpuBusy.reduce((a, b) => a + b, 0) / panel.cpuBusy.length / 100
    : 0
  return (
    <>
      <EnergyRing ratio={totalBusy} />
      <div className={css.metricRow}>
        <div className={css.metric}><span className={css.metricKey}>TEMP</span><span>{panel.thermalLevel === null ? '--' : String(Math.round(panel.thermalLevel))}</span></div>
        <div className={css.metric}><span className={css.metricKey}>MIN</span><span>{String(Math.round(panel.cpuMin))}%</span></div>
        <div className={css.metric}><span className={css.metricKey}>MAX</span><span>{String(Math.round(panel.cpuMax))}%</span></div>
        <div className={css.metric}><span className={css.metricKey}>TASKS</span><span>{panel.tasks}</span></div>
      </div>
      <div className={css.memBlock}>
        <div className={css.memLabel}>
          <span>USING {panel.memoryUsedGiB.toFixed(1)} OF {panel.memoryTotalGiB.toFixed(1)} GiB</span>
          <span className={css.memPct}>{panel.memoryTotalGiB > 0 ? `${Math.round((panel.memoryUsedGiB / panel.memoryTotalGiB) * 100)}%` : ''}</span>
        </div>
        <BlockBar used={panel.memoryUsedGiB} total={panel.memoryTotalGiB} />
        <div className={css.memLabel}>
          <span>SWAP {panel.swapUsedGiB.toFixed(1)} / {panel.swapTotalGiB.toFixed(1)} GiB</span>
          <span className={css.memPct}>{panel.swapTotalGiB > 0 ? `${Math.round((panel.swapUsedGiB / panel.swapTotalGiB) * 100)}%` : ''}</span>
        </div>
        <BlockBar used={panel.swapUsedGiB} total={panel.swapTotalGiB} />
      </div>
    </>
  )
}