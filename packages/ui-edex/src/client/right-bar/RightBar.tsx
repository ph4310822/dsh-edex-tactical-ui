/**
 * Right bar: a vertical stack of swappable widgets — the status list, the
 * featured Main Disc, and the chart panel. The composition lives in the
 * RIGHT_WIDGETS registry below: add, remove, or reorder a widget by editing
 * one line.
 */
import type { RightWidgetHooks, RightWidgetSlot } from '../widgets/types.ts'
import { WidgetSection } from '../widgets/WidgetSection.tsx'
import { MainDiscWidget } from './widgets/MainDiscWidget.tsx'
import { NetworkStatusWidget } from './widgets/NetworkStatusWidget.tsx'
import { TrafficWidget } from './widgets/TrafficWidget.tsx'
import css from './RightBar.module.css'

/** The right panel's widget composition (top to bottom). */
const RIGHT_WIDGETS: RightWidgetSlot[] = [
  // STATUS LIST: horizontal progress-bar status list.
  { id: 'network-status', title: 'STATUS LIST', Component: NetworkStatusWidget },
  // The featured MAIN DISC replaces the WORLD VIEW globe slot.
  { id: 'globe', title: 'MAIN DISC', Component: MainDiscWidget },
  // CHART PANEL: bar/line chart panel.
  { id: 'traffic', title: 'CHART PANEL', fill: true, Component: TrafficWidget },
]

/** The right column content (rendered inside the eDEX shell's right bar). */
export function RightBar({ useNetwork, color }: RightWidgetHooks) {
  return (
    <div className={css.panel} data-testid="edex-right-bar">
      {RIGHT_WIDGETS.map(widget => (
        <WidgetSection key={widget.id} slot={widget}>
          <widget.Component useNetwork={useNetwork} color={color} />
        </WidgetSection>
      ))}
    </div>
  )
}