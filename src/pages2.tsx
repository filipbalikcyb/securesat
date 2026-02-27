// @ts-nocheck
import { useState } from 'react'
import * as Icons from 'lucide-react'
import { deployments, complianceItems, evidenceItems } from './data'
import { statusColor, formatDate } from './helpers'
import { Card, Badge, StatusBadge, ScoreBar, ScoreRing, BackButton, TableRow, FilterButton, SectionTitle } from './ui'

/* ───── Deployments List ───── */
export const DeploymentsPage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const statuses = ['All', 'Active', 'In Progress', 'Scheduled', 'Completed']
  const filtered = filter === 'All' ? deployments : deployments.filter(d => d.status === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {statuses.map(s => <FilterButton key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(d => (
          <Card key={d.id} hover onClick={() => setPage('deployment-detail', d.id)}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs" style={{ color: '#10B981' }}>{d.id}</span>
              <StatusBadge status={d.status} />
            </div>
            <div className="text-base font-semibold mb-1" style={{ color: '#F9FAFB' }}>{d.name}</div>
            <div className="text-xs mb-3" style={{ color: '#6b7280' }}>{d.type} — {d.region}</div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs" style={{ color: '#9CA3AF' }}>Completion</span>
              <span className="font-mono text-xs" style={{ color: '#F9FAFB' }}>{d.completion}%</span>
            </div>
            <ScoreBar score={d.completion} color={d.completion === 100 ? '#10B981' : d.completion > 50 ? '#3B82F6' : '#f59e0b'} />
            <div className="flex items-center justify-between mt-3 text-xs" style={{ color: '#6b7280' }}>
              <span>{d.nodes} nodes</span>
              <span>{formatDate(d.startDate)}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ───── Deployment Detail ───── */
export const DeploymentDetailPage = ({ id, setPage }) => {
  const dep = deployments.find(d => d.id === id)
  if (!dep) return <div style={{ color: '#9CA3AF' }}>Deployment not found</div>
  return (
    <div className="space-y-6">
      <BackButton onClick={() => setPage('deployments')} />
      <Card>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <ScoreRing score={dep.completion} size={100} strokeWidth={7} color={dep.completion === 100 ? '#10B981' : dep.completion > 50 ? '#3B82F6' : '#f59e0b'} />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-sm" style={{ color: '#10B981' }}>{dep.id}</span>
              <StatusBadge status={dep.status} />
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#F9FAFB' }}>{dep.name}</h2>
            <p className="text-sm" style={{ color: '#9CA3AF' }}>{dep.type} — {dep.environment} — {dep.region}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Nodes', value: dep.nodes, icon: 'Satellite', color: '#10B981' },
          { label: 'Start Date', value: formatDate(dep.startDate), icon: 'Calendar', color: '#3B82F6' },
          { label: 'Environment', value: dep.environment, icon: 'Server', color: '#f59e0b' },
          { label: 'Region', value: dep.region, icon: 'MapPin', color: '#a855f7' },
        ].map((m, i) => (
          <Card key={i}>
            <div className="flex items-center gap-2 mb-1">
              <span style={{ color: m.color }}>{(() => { const I = (Icons as any)[m.icon]; return I ? <I size={16} /> : null })()}</span>
              <span className="text-xs" style={{ color: '#6b7280' }}>{m.label}</span>
            </div>
            <div className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{m.value}</div>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle>Deployment Progress</SectionTitle>
        <div className="flex items-center gap-4 mb-2">
          <div className="flex-1"><ScoreBar score={dep.completion} height={10} color={dep.completion === 100 ? '#10B981' : '#3B82F6'} /></div>
          <span className="font-mono text-lg font-bold" style={{ color: '#F9FAFB' }}>{dep.completion}%</span>
        </div>
      </Card>
    </div>
  )
}

/* ───── Compliance List ───── */
export const CompliancePage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const statuses = ['All', 'Compliant', 'In Progress', 'Pending Review']
  const filtered = filter === 'All' ? complianceItems : complianceItems.filter(c => c.status === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {statuses.map(s => <FilterButton key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <Card key={c.id} hover onClick={() => setPage('compliance-detail', c.id)}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs" style={{ color: '#10B981' }}>{c.id}</span>
              <StatusBadge status={c.status} />
            </div>
            <div className="text-base font-semibold mb-1" style={{ color: '#F9FAFB' }}>{c.framework}</div>
            <div className="text-xs mb-3" style={{ color: '#6b7280' }}>Auditor: {c.auditor}</div>
            <div className="flex items-center gap-3">
              <ScoreRing score={c.score} size={48} strokeWidth={4} color={c.score > 90 ? '#10B981' : c.score > 80 ? '#3B82F6' : '#f59e0b'} />
              <div>
                <div className="text-xs" style={{ color: '#9CA3AF' }}>{c.findings} findings ({c.critical} critical)</div>
                <div className="text-xs" style={{ color: '#6b7280' }}>{c.evidence} evidence items</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ───── Compliance Detail ───── */
export const ComplianceDetailPage = ({ id, setPage }) => {
  const comp = complianceItems.find(c => c.id === id)
  if (!comp) return <div style={{ color: '#9CA3AF' }}>Compliance item not found</div>
  const relatedEvidence = evidenceItems.filter(e => e.framework === comp.framework)
  return (
    <div className="space-y-6">
      <BackButton onClick={() => setPage('compliance')} />
      <Card>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <ScoreRing score={comp.score} size={100} strokeWidth={7} color={comp.score > 90 ? '#10B981' : comp.score > 80 ? '#3B82F6' : '#f59e0b'} />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-sm" style={{ color: '#10B981' }}>{comp.id}</span>
              <StatusBadge status={comp.status} />
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#F9FAFB' }}>{comp.framework}</h2>
            <p className="text-sm" style={{ color: '#9CA3AF' }}>Auditor: {comp.auditor}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Findings', value: comp.findings, color: comp.findings > 5 ? '#f59e0b' : '#10B981' },
          { label: 'Critical', value: comp.critical, color: comp.critical > 0 ? '#EF4444' : '#10B981' },
          { label: 'Last Audit', value: formatDate(comp.lastAudit), color: '#3B82F6' },
          { label: 'Next Audit', value: formatDate(comp.nextAudit), color: '#a855f7' },
        ].map((m, i) => (
          <Card key={i}>
            <div className="text-xs mb-1" style={{ color: '#6b7280' }}>{m.label}</div>
            <div className="text-lg font-bold font-mono" style={{ color: m.color }}>{m.value}</div>
          </Card>
        ))}
      </div>

      {relatedEvidence.length > 0 && (
        <Card>
          <SectionTitle>Evidence Items</SectionTitle>
          <div className="table-scroll">
            <table className="w-full text-sm">
              <thead><tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Title</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Type</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Date</th>
                <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
              </tr></thead>
              <tbody>
                {relatedEvidence.map(e => (
                  <TableRow key={e.id}>
                    <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{e.id}</td>
                    <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{e.title}</td>
                    <td className="py-2.5 px-3"><Badge color="#3B82F6">{e.type}</Badge></td>
                    <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{formatDate(e.date)}</td>
                    <td className="py-2.5 px-3"><StatusBadge status={e.status} /></td>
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

/* ───── Evidence Page ───── */
export const EvidencePage = ({ setPage }) => {
  const [filter, setFilter] = useState('All')
  const types = ['All', ...new Set(evidenceItems.map(e => e.type))]
  const filtered = filter === 'All' ? evidenceItems : evidenceItems.filter(e => e.type === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {types.map(t => <FilterButton key={t} label={t} active={filter === t} onClick={() => setFilter(t)} />)}
      </div>
      <Card>
        <div className="table-scroll">
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>ID</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Title</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Framework</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Type</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Date</th>
              <th className="text-left py-2 px-3 font-medium" style={{ color: '#6b7280' }}>Status</th>
            </tr></thead>
            <tbody>
              {filtered.map(e => (
                <TableRow key={e.id}>
                  <td className="py-2.5 px-3 font-mono text-xs" style={{ color: '#10B981' }}>{e.id}</td>
                  <td className="py-2.5 px-3" style={{ color: '#F9FAFB' }}>{e.title}</td>
                  <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{e.framework}</td>
                  <td className="py-2.5 px-3"><Badge color="#3B82F6">{e.type}</Badge></td>
                  <td className="py-2.5 px-3 text-xs" style={{ color: '#9CA3AF' }}>{formatDate(e.date)}</td>
                  <td className="py-2.5 px-3"><StatusBadge status={e.status} /></td>
                </TableRow>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
