// @ts-nocheck
export const statusColor = (status: string) => {
  const s = status.toLowerCase()
  if (s === 'critical' || s === 'red' || s === 'offline' || s === 'failed' || s === 'rejected') return '#EF4444'
  if (s === 'high' || s === 'amber' || s === 'warning' || s === 'degraded' || s === 'pending review') return '#f59e0b'
  if (s === 'active' || s === 'green' || s === 'online' || s === 'operational' || s === 'passed' || s === 'compliant' || s === 'resolved' || s === 'mission critical') return '#10B981'
  if (s === 'emerging' || s === 'blue' || s === 'info' || s === 'scheduled' || s === 'in progress' || s === 'foundational') return '#3B82F6'
  return '#9CA3AF'
}

export const priorityColor = (p: string) => {
  const s = p.toLowerCase()
  if (s === 'mission critical') return '#EF4444'
  if (s === 'high') return '#f59e0b'
  if (s === 'foundational') return '#3B82F6'
  return '#9CA3AF'
}

export const domainColor = (d: string) => {
  const s = d.toLowerCase()
  if (s === 'space segment') return '#10B981'
  if (s === 'ground segment') return '#3B82F6'
  if (s === 'lifecycle') return '#f59e0b'
  if (s === 'compliance') return '#a855f7'
  return '#9CA3AF'
}

export const truncate = (s: string, n: number) => s.length > n ? s.slice(0, n) + '...' : s

export const formatDate = (d: string) => {
  const date = new Date(d)
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const timeAgo = (d: string) => {
  const diff = Date.now() - new Date(d).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}
