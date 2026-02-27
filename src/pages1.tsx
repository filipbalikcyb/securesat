// @ts-nocheck
import { useState } from 'react'
import * as Icons from 'lucide-react'
import { statsCards, nodes, threats, activityFeed, users } from './data'
import { statusColor, timeAgo, formatDate } from './helpers'
import { Card, Badge, StatusBadge, ScoreBar, ScoreRing, BackButton, TableRow, FilterButton, SectionTitle } from './ui'

const iconMap = (name: string, size = 20) => { const I = (Icons as any)[name]; return I ? <I size={size} /> : null }

/* ───── Dashboard ───── */
export const DashboardPage = ({ setPage }) => {
  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((s, i) => (
          <Card key={i}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium" style={{ color: '#9CA3AF' }}>{s.label}</span>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15` }}>
                <span style={{ color: s.color }}>{iconMap(s.icon)}</span>
              </div>
            </div>
            <div className="text-3xl font-bold font-mono" style={{ color: '#F9FAFB' }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: '#6b7280' }}>{s.change}</div>
          </Card>
        ))}
      </div>

      {/* Middle section: Nodes table + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <SectionTitle>Satellite Nodes</SectionTitle>
          <div className="table-scroll">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
                  <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Name</th>
                  <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Orbit</th>
                  <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
                  <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Security</th>
                </tr>
              </thead>
              <tbody>
                {nodes.slice(0, 5).map(n => (
                  <TableRow key={n.id} onClick={() => setPage('node-detail', n.id)}>
                    <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{n.id}</td>
                    <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{n.name}</td>
                    <td className="py-2.5 px-3"><Badge color="#3B82F6">{n.orbit}</Badge></td>
                    <td className="py-2.5 px-3"><StatusBadge status={n.status} /></td>
                    <td className="py-2.5 px-3 w-32">
                      <div className="flex items-center gap-2">
                        <ScoreBar score={n.security} color={n.security > 90 ? '#10B981' : n.security > 70 ? '#f59e0b' : '#EF4444'} />
                        <span className="font-mono text-xs" style={{ color: '#9CA3AF' }}>{n.security}</span>
                      </div>
                    </td>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => setPage('nodes')} className="mt-3 text-xs font-medium" style={{ color: '#10B981' }}>View all nodes &rarr;</button>
        </Card>

        {/* Activity Feed */}
        <Card>
          <SectionTitle>Recent Activity</SectionTitle>
          <div className="space-y-1">
            {activityFeed.slice(0, 6).map(a => (
              <div key={a.id} className="px-2 py-2.5 rounded-lg transition-colors" onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-medium" style={{ color: '#F9FAFB' }}>{a.action}</span>
                  <span className="text-xs" style={{ color: '#6b7280' }}>{timeAgo(a.time)}</span>
                </div>
                <div className="text-xs" style={{ color: '#9CA3AF' }}>{a.detail}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Threats table */}
      <Card>
        <SectionTitle>Active Threats</SectionTitle>
        <div className="table-scroll">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Type</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Severity</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Target</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Detected</th>
              </tr>
            </thead>
            <tbody>
              {threats.map(t => (
                <TableRow key={t.id} onClick={() => setPage('threat-detail', t.id)}>
                  <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{t.id}</td>
                  <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{t.type}</td>
                  <td className="py-2.5 px-3"><Badge color={statusColor(t.severity)}>{t.severity}</Badge></td>
                  <td className="py-2.5 px-3"><StatusBadge status={t.status} /></td>
                  <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#E5E7EB' }}>{t.target}</td>
                  <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{timeAgo(t.detected)}</td>
                </TableRow>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

/* ───── Nodes List ───── */
export const NodesPage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const orbits = ['All', 'GEO', 'MEO', 'LEO']
  const filtered = filter === 'All' ? nodes : nodes.filter(n => n.orbit === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {orbits.map(o => <FilterButton key={o} label={o} active={filter === o} onClick={() => setFilter(o)} />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(n => (
          <Card key={n.id} hover onClick={() => setPage('node-detail', n.id)}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs" style={{ color: '#10B981' }}>{n.id}</span>
              <StatusBadge status={n.status} />
            </div>
            <div className="text-base font-semibold mb-1" style={{ color: '#F9FAFB' }}>{n.name}</div>
            <div className="text-xs mb-3" style={{ color: '#6b7280' }}>{n.orbit} — {n.mission}</div>
            <div className="flex items-center gap-3">
              <ScoreRing score={n.security} size={48} strokeWidth={4} color={n.security > 90 ? '#10B981' : n.security > 70 ? '#f59e0b' : '#EF4444'} />
              <div>
                <div className="text-xs" style={{ color: '#9CA3AF' }}>Encryption</div>
                <div className="text-xs font-mono" style={{ color: '#E5E7EB' }}>{n.encryption}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ───── Node Detail ───── */
export const NodeDetailPage = ({ id, setPage }) => {
  const node = nodes.find(n => n.id === id)
  if (!node) return <div style={{ color: '#9CA3AF' }}>Node not found</div>
  const relatedThreats = threats.filter(t => t.target === node.id)
  return (
    <div className="space-y-6">
      <BackButton onClick={() => setPage('nodes')} />
      <Card>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <ScoreRing score={node.security} size={100} strokeWidth={7} color={node.security > 90 ? '#10B981' : node.security > 70 ? '#f59e0b' : '#EF4444'} />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-sm" style={{ color: '#10B981' }}>{node.id}</span>
              <StatusBadge status={node.status} />
              <Badge color="#3B82F6">{node.orbit}</Badge>
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#F9FAFB' }}>{node.name}</h2>
            <p className="text-sm" style={{ color: '#9CA3AF' }}>{node.mission} — {node.location}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Uptime', value: node.uptime, icon: 'Activity', color: '#10B981' },
          { label: 'Firmware', value: node.firmware, icon: 'Cpu', color: '#3B82F6' },
          { label: 'Encryption', value: node.encryption, icon: 'Lock', color: '#f59e0b' },
          { label: 'Last Key Rotation', value: formatDate(node.keyRotation), icon: 'RefreshCw', color: '#a855f7' },
        ].map((m, i) => (
          <Card key={i}>
            <div className="flex items-center gap-2 mb-1">
              <span style={{ color: m.color }}>{iconMap(m.icon, 16)}</span>
              <span className="text-xs" style={{ color: '#6b7280' }}>{m.label}</span>
            </div>
            <div className="text-sm font-mono font-semibold" style={{ color: '#F9FAFB' }}>{m.value}</div>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle>Security Modules</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {node.modules.map((m, i) => <Badge key={i} color="#10B981">{m}</Badge>)}
        </div>
      </Card>

      {relatedThreats.length > 0 && (
        <Card>
          <SectionTitle>Active Threats</SectionTitle>
          <div className="table-scroll">
            <table className="w-full text-sm">
              <thead><tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Type</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Severity</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
              </tr></thead>
              <tbody>
                {relatedThreats.map(t => (
                  <TableRow key={t.id} onClick={() => setPage('threat-detail', t.id)}>
                    <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{t.id}</td>
                    <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{t.type}</td>
                    <td className="py-2.5 px-3"><Badge color={statusColor(t.severity)}>{t.severity}</Badge></td>
                    <td className="py-2.5 px-3"><StatusBadge status={t.status} /></td>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}

/* ───── Threats List ───── */
export const ThreatsPage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const severities = ['All', 'Critical', 'High', 'Emerging']
  const filtered = filter === 'All' ? threats : threats.filter(t => t.severity === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {severities.map(s => <FilterButton key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />)}
      </div>
      <Card>
        <div className="table-scroll">
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Type</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Severity</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Target</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Module</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Detected</th>
            </tr></thead>
            <tbody>
              {filtered.map(t => (
                <TableRow key={t.id} onClick={() => setPage('threat-detail', t.id)}>
                  <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{t.id}</td>
                  <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{t.type}</td>
                  <td className="py-2.5 px-3"><Badge color={statusColor(t.severity)}>{t.severity}</Badge></td>
                  <td className="py-2.5 px-3"><StatusBadge status={t.status} /></td>
                  <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#E5E7EB' }}>{t.target}</td>
                  <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{t.module}</td>
                  <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{timeAgo(t.detected)}</td>
                </TableRow>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

/* ───── Threat Detail ───── */
export const ThreatDetailPage = ({ id, setPage }) => {
  const threat = threats.find(t => t.id === id)
  if (!threat) return <div style={{ color: '#9CA3AF' }}>Threat not found</div>
  return (
    <div className="space-y-6">
      <BackButton onClick={() => setPage('threats')} />
      <Card>
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${statusColor(threat.severity)}15` }}>
            <Icons.ShieldAlert size={24} style={{ color: statusColor(threat.severity) }} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-sm" style={{ color: '#10B981' }}>{threat.id}</span>
              <Badge color={statusColor(threat.severity)}>{threat.severity}</Badge>
              <StatusBadge status={threat.status} />
            </div>
            <h2 className="text-xl font-bold mb-1" style={{ color: '#F9FAFB' }}>{threat.type}</h2>
            <div className="text-sm" style={{ color: '#9CA3AF' }}>Target: <span className="font-mono" style={{ color: '#E5E7EB' }}>{threat.target}</span> — Detected: {formatDate(threat.detected)}</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <SectionTitle>Description</SectionTitle>
          <p className="text-sm leading-relaxed" style={{ color: '#E5E7EB' }}>{threat.description}</p>
        </Card>
        <Card>
          <SectionTitle>Mitigation</SectionTitle>
          <p className="text-sm leading-relaxed" style={{ color: '#E5E7EB' }}>{threat.mitigation}</p>
        </Card>
      </div>

      <Card>
        <SectionTitle>Responding Module</SectionTitle>
        <Badge color="#10B981">{threat.module}</Badge>
      </Card>
    </div>
  )
}

/* ───── Users List ───── */
export const UsersPage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const statuses = ['All', 'Active', 'Inactive']
  const filtered = filter === 'All' ? users : users.filter(u => u.status === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {statuses.map(s => <FilterButton key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(u => (
          <Card key={u.id} hover onClick={() => setPage('user-detail', u.id)}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: '#10B98130', color: '#10B981' }}>
                {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{u.name}</div>
                <div className="text-xs" style={{ color: '#6b7280' }}>{u.role}</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <StatusBadge status={u.status} />
              <Badge color="#f59e0b">{u.clearance}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ───── User Detail ───── */
export const UserDetailPage = ({ id, setPage }) => {
  const user = users.find(u => u.id === id)
  if (!user) return <div style={{ color: '#9CA3AF' }}>User not found</div>
  return (
    <div className="space-y-6">
      <BackButton onClick={() => setPage('users')} />
      <Card>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold" style={{ background: '#10B98130', color: '#10B981' }}>
            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs" style={{ color: '#10B981' }}>{user.id}</span>
              <StatusBadge status={user.status} />
            </div>
            <h2 className="text-xl font-bold" style={{ color: '#F9FAFB' }}>{user.name}</h2>
            <div className="text-sm" style={{ color: '#9CA3AF' }}>{user.role}</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="text-xs mb-1" style={{ color: '#6b7280' }}>Clearance Level</div>
          <Badge color="#f59e0b">{user.clearance}</Badge>
        </Card>
        <Card>
          <div className="text-xs mb-1" style={{ color: '#6b7280' }}>Last Login</div>
          <div className="text-sm font-mono" style={{ color: '#F9FAFB' }}>{formatDate(user.lastLogin)}</div>
        </Card>
        <Card>
          <div className="text-xs mb-1" style={{ color: '#6b7280' }}>Status</div>
          <StatusBadge status={user.status} />
        </Card>
      </div>

      <Card>
        <SectionTitle>Permissions</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((p, i) => <Badge key={i} color="#10B981">{p}</Badge>)}
        </div>
      </Card>
    </div>
  )
}
