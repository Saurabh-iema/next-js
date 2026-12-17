import { getStats } from './data'

export const dynamic = 'force-dynamic'

export default function Home() {
  const s = getStats()
  const rows = [['Uptime', `${s.uptimeSeconds} s`], ['Memory', `${s.memoryMB} MB`], ['Node', s.node], ['Rendered at', s.time]]
  return (
    <main>
      <h1>Server dashboard</h1>
      <table><tbody>{rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
    </main>
  )
}
