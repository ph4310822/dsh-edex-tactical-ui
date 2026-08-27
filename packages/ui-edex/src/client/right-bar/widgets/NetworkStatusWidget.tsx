/**
 * Status List widget (TACTICAL STATUS LIST): the reference's horizontal
 * progress-bar status list (person/object status rows). Rendered from the
 * live network snapshot: LINK, IP, PING, UP, DOWN as horizontal progress-bar
 * rows with cyan fills.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './NetworkStatusWidget.module.css'

/** A status row: label + horizontal progress bar. */
function StatusRow({ keyText, ratio, tone = 'ok' }: { keyText: string; ratio: number; tone?: 'ok' | 'warn' }) {
  const pct = Math.max(0, Math.min(1, ratio)) * 100
  return (
    <div className={css.statusRow}>
      <span className={css.statusLabel}>{keyText}</span>
      <span className={css.statusBar}><span className={`${css.statusFill} ${tone === 'warn' ? css.fillWarn : css.fillOk}`} style={{ width: `${pct}%` }} /></span>
    </div>
  )
}

/** Status List widget: horizontal progress-bar status rows. */
export function NetworkStatusWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const { network: net } = network
  const upRatio = Math.min(1, network.upMbs / 50)
  const downRatio = Math.min(1, network.downMbs / 100)
  const pingRatio = net.pingMs === null ? 0 : Math.min(1, net.pingMs / 200)
  return (
    <>
      <div className={css.specLine}><span className={css.key}>LINK</span><span className={css.on}>{net.state === 'up' ? 'ONLINE' : 'SCANNING'}</span></div>
      <div className={css.specLine}><span className={css.key}>IP</span><span>{net.ip ?? '—'}</span></div>
      <StatusRow keyText="PING" ratio={pingRatio} tone={pingRatio > 0.7 ? 'warn' : 'ok'} />
      <StatusRow keyText="UP" ratio={upRatio} tone={upRatio > 0.7 ? 'warn' : 'ok'} />
      <StatusRow keyText="DOWN" ratio={downRatio} tone={downRatio > 0.7 ? 'warn' : 'ok'} />
    </>
  )
}