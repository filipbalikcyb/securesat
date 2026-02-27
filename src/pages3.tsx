// @ts-nocheck
import { useState } from 'react'
import * as Icons from 'lucide-react'
import { hero, ttcFoundation, capabilities, useCases, architectureOverview, securityModules, dataFlows, threatLandscape, operationalConstraints, sovereignTrust, assurancePoints, resources, faq, aboutInfo, comparisonData, whitepaper } from './website-data'
import { domainColor, priorityColor, statusColor } from './helpers'
import { Card, Badge, StatusBadge, ScoreBar, BackButton, FilterButton, SectionTitle, Button } from './ui'

/* ───── Platform Overview ───── */
export const OverviewPage = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero */}
      <Card style={{ background: 'linear-gradient(135deg, #111A2E 0%, #0a1628 100%)', border: '1px solid rgba(16,185,129,0.15)' }}>
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4" style={{ background: '#10B98115', color: '#10B981', border: '1px solid #10B98130' }}>
            <Icons.Shield size={12} /> Sovereign-Grade Security
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-3" style={{ color: '#F9FAFB' }}>{hero.headline}</h1>
          <h2 className="text-xl mb-4" style={{ color: '#6EE7B7' }}>{hero.subheadline}</h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: '#E5E7EB' }}>{hero.description}</p>
          <div className="flex flex-wrap gap-3 mb-6">
            {hero.ctas.map((c, i) => <Button key={i} variant={i === 0 ? 'primary' : 'secondary'}>{c}</Button>)}
          </div>
          <div className="flex flex-wrap gap-2">
            {hero.badges.map((b, i) => <Badge key={i} color="#10B981">{b}</Badge>)}
          </div>
        </div>
      </Card>

      {/* TT&C Foundation */}
      <div>
        <Badge color="#3B82F6">{ttcFoundation.label}</Badge>
        <h2 className="text-2xl font-bold mt-2 mb-2" style={{ color: '#F9FAFB' }}>{ttcFoundation.title}</h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#E5E7EB' }}>{ttcFoundation.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ttcFoundation.pillars.map((p, i) => (
            <Card key={i}>
              <h3 className="text-base font-semibold mb-2" style={{ color: '#10B981' }}>{p.name}</h3>
              <p className="text-sm" style={{ color: '#9CA3AF' }}>{p.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>Defence-Grade Satellite Security</h2>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>A comprehensive platform addressing the full spectrum of satellite cybersecurity requirements.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((c, i) => (
            <Card key={i}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: '#10B98115' }}>
                <Icons.Shield size={16} style={{ color: '#10B981' }} />
              </div>
              <h3 className="text-sm font-semibold mb-1" style={{ color: '#F9FAFB' }}>{c.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF' }}>{c.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Whitepaper CTA */}
      <Card style={{ background: 'linear-gradient(135deg, #111A2E 0%, #0f1d35 100%)', border: '1px solid rgba(59,130,246,0.2)' }}>
        <Badge color="#3B82F6">{whitepaper.label}</Badge>
        <h3 className="text-lg font-bold mt-2 mb-2" style={{ color: '#F9FAFB' }}>{whitepaper.title}</h3>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>{whitepaper.description}</p>
        <Button variant="secondary"><Icons.FileText size={16} /> View Whitepaper</Button>
      </Card>

      {/* Assurance */}
      <div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>Engineered for Classified Missions</h2>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>SecureSat Guardian is designed to meet the security assurance expectations of defence and intelligence-grade satellite programmes.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {assurancePoints.map((a, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <Icons.CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: '#10B981' }} />
              <span className="text-sm" style={{ color: '#E5E7EB' }}>{a}</span>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>{aboutInfo.title}</h2>
        <p className="text-sm mb-4" style={{ color: '#E5E7EB' }}>{aboutInfo.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {aboutInfo.pillars.map((p, i) => (
            <Card key={i}>
              <h4 className="text-sm font-semibold mb-1" style={{ color: '#10B981' }}>{p.title}</h4>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>{p.description}</p>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#F9FAFB' }}>{aboutInfo.purpose.title}</h3>
          {aboutInfo.purpose.paragraphs.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed mb-3" style={{ color: '#E5E7EB' }}>{p}</p>
          ))}
        </Card>
      </div>

      {/* Developer */}
      <Card>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#F9FAFB' }}>Developed By: {aboutInfo.developer.name}</h3>
        <p className="text-sm mb-2" style={{ color: '#E5E7EB' }}>{aboutInfo.developer.description}</p>
        <p className="text-sm mb-2" style={{ color: '#E5E7EB' }}>{aboutInfo.developer.detail}</p>
        <p className="text-sm mb-4" style={{ color: '#E5E7EB' }}>{aboutInfo.developer.esaDetail}</p>
        <div className="flex flex-wrap gap-3">
          {aboutInfo.developer.certifications.map((c, i) => (
            <div key={i} className="px-3 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-xs font-semibold" style={{ color: '#10B981' }}>{c.label}</div>
              <div className="text-xs" style={{ color: '#6b7280' }}>{c.type}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* FAQ */}
      <div>
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#F9FAFB' }}>Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faq.map((f, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.06)' }}>
              <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                <span className="text-sm font-medium pr-4" style={{ color: '#F9FAFB' }}>{f.question}</span>
                <Icons.ChevronDown size={16} className={`shrink-0 transition-transform duration-200 ${expandedFaq === i ? 'rotate-180' : ''}`} style={{ color: '#6b7280' }} />
              </button>
              {expandedFaq === i && (
                <div className="px-5 pb-4 animate-fadeIn">
                  <p className="text-sm leading-relaxed" style={{ color: '#9CA3AF' }}>{f.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <Card style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#F9FAFB' }}>Ready to Secure Your Mission?</h3>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Request a confidential technical briefing tailored to your satellite programme requirements.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Request Technical Briefing</Button>
          <Button variant="secondary">Download Capability Statement</Button>
        </div>
        <div className="mt-4 text-xs" style={{ color: '#6b7280' }}>
          {aboutInfo.contact.email} — {aboutInfo.contact.website}
        </div>
      </Card>
    </div>
  )
}

/* ───── Architecture ───── */
export const ArchitecturePage = () => {
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null)
  const [expandedModule, setExpandedModule] = useState<number | null>(null)
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>System Architecture</h1>
        <p className="text-sm" style={{ color: '#9CA3AF' }}>{architectureOverview.description}</p>
      </div>

      {/* Layered Stack */}
      <div>
        <h2 className="text-lg font-semibold mb-3" style={{ color: '#F9FAFB' }}>Layered Security Stack</h2>
        <div className="space-y-2">
          {architectureOverview.layers.map((l, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.06)' }}>
              <button onClick={() => setExpandedLayer(expandedLayer === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: ['#10B981', '#3B82F6', '#f59e0b', '#a855f7'][i] }} />
                  <span className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{l.name}</span>
                  <span className="text-xs" style={{ color: '#6b7280' }}>{l.modules.length} modules</span>
                </div>
                <Icons.ChevronDown size={16} className={`shrink-0 transition-transform duration-200 ${expandedLayer === i ? 'rotate-180' : ''}`} style={{ color: '#6b7280' }} />
              </button>
              {expandedLayer === i && (
                <div className="px-5 pb-4 animate-fadeIn">
                  <div className="flex flex-wrap gap-2">
                    {l.modules.map((m, j) => <Badge key={j} color={['#10B981', '#3B82F6', '#f59e0b', '#a855f7'][i]}>{m}</Badge>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Security Modules */}
      <div>
        <h2 className="text-lg font-semibold mb-3" style={{ color: '#F9FAFB' }}>Security Module Inventory</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityModules.map((m, i) => (
            <Card key={i}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: '#10B98115' }}>
                  <Icons.Box size={14} style={{ color: '#10B981' }} />
                </div>
                <h3 className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{m.name}</h3>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF' }}>{m.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Data Flows */}
      <div>
        <h2 className="text-lg font-semibold mb-2" style={{ color: '#F9FAFB' }}>Secure Communication Flows</h2>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Every data path — uplink command, downlink telemetry, and inter-satellite link — is individually authenticated and encrypted with mission-specific keying material.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataFlows.map((f, i) => (
            <Card key={i}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#10B981' }}>{f.name}</h3>
              <div className="space-y-2">
                {f.steps.map((s, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold" style={{ background: '#10B98120', color: '#10B981' }}>{j + 1}</div>
                    <span className="text-xs" style={{ color: '#E5E7EB' }}>{s}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ───── Use Cases ───── */
export const UseCasesPage = ({ setPage }) => {
  const [domainFilter, setDomainFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [expandedUc, setExpandedUc] = useState<string | null>(null)
  const domains = ['All', 'Space Segment', 'Ground Segment', 'Lifecycle', 'Compliance']
  const priorities = ['All', 'Mission Critical', 'High', 'Foundational']
  const filtered = useCases.filter(uc => {
    if (domainFilter !== 'All' && uc.domain !== domainFilter) return false
    if (priorityFilter !== 'All' && uc.priority !== priorityFilter) return false
    if (search && !uc.title.toLowerCase().includes(search.toLowerCase()) && !uc.scenario.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="space-y-4 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>Operational Use Cases</h1>
        <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Satellite command and communications security scenarios mapped to mission risk. Each use case defines a threat scenario, its operational impact, and SecureSat Guardian's technical response.</p>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search use cases..."
          className="px-3 py-1.5 rounded-lg text-xs outline-none" style={{ background: 'rgba(255,255,255,0.04)', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)', width: 200 }} />
        <div className="flex flex-wrap gap-1">
          {domains.map(d => <FilterButton key={d} label={d} active={domainFilter === d} onClick={() => setDomainFilter(d)} />)}
        </div>
        <div className="flex flex-wrap gap-1">
          {priorities.map(p => <FilterButton key={p} label={p} active={priorityFilter === p} onClick={() => setPriorityFilter(p)} />)}
        </div>
      </div>

      <div className="text-xs" style={{ color: '#6b7280' }}>How to Read: Each use case describes a specific threat scenario. Operational Impact outlines consequences. SecureSat Guardian Response describes the defensive approach. Key Mechanisms lists technical controls. Modules Involved maps to platform components.</div>

      <div className="space-y-3">
        {filtered.map(uc => (
          <div key={uc.id} className="rounded-xl overflow-hidden" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.06)' }}>
            <button onClick={() => setExpandedUc(expandedUc === uc.id ? null : uc.id)} className="w-full flex items-center justify-between px-5 py-4 text-left">
              <div className="flex items-center gap-3 flex-1">
                <span className="font-mono text-xs shrink-0" style={{ color: '#10B981' }}>{uc.id}</span>
                <span className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{uc.title}</span>
                <Badge color={domainColor(uc.domain)}>{uc.domain}</Badge>
                <Badge color={priorityColor(uc.priority)}>{uc.priority}</Badge>
              </div>
              <Icons.ChevronDown size={16} className={`shrink-0 ml-2 transition-transform duration-200 ${expandedUc === uc.id ? 'rotate-180' : ''}`} style={{ color: '#6b7280' }} />
            </button>
            {expandedUc === uc.id && (
              <div className="px-5 pb-5 space-y-4 animate-fadeIn">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Scenario</h4>
                  <p className="text-sm leading-relaxed" style={{ color: '#E5E7EB' }}>{uc.scenario}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Operational Impact</h4>
                  <ul className="space-y-1">{uc.impact.map((item, i) => <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#E5E7EB' }}><Icons.AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: '#f59e0b' }} />{item}</li>)}</ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>SecureSat Guardian Response</h4>
                  <ul className="space-y-1">{uc.response.map((item, i) => <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#E5E7EB' }}><Icons.CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: '#10B981' }} />{item}</li>)}</ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Key Mechanisms</h4>
                  <div className="space-y-1">{uc.mechanisms.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold" style={{ background: '#10B98120', color: '#10B981' }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ color: '#E5E7EB' }}>{item}</span>
                    </div>
                  ))}</div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Modules Involved</h4>
                  <div className="flex flex-wrap gap-2">{uc.modules.map((m, i) => <Badge key={i} color="#10B981">{m}</Badge>)}</div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Deployment Fit</h4>
                  <p className="text-sm" style={{ color: '#9CA3AF' }}>{uc.deploymentFit}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Evidence & Assurance Approach</h4>
                  <ul className="space-y-1">{uc.evidence.map((item, i) => <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#9CA3AF' }}><Icons.FileCheck size={14} className="mt-0.5 shrink-0" style={{ color: '#3B82F6' }} />{item}</li>)}</ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Related Reading</h4>
                  <div className="flex flex-wrap gap-2">{uc.relatedReading.map((r, i) => <Badge key={i} color="#6b7280">{r}</Badge>)}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───── Comparison ───── */
export const ComparisonPage = () => (
  <div className="space-y-6 animate-fadeIn">
    <div>
      <h1 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>{comparisonData.title}</h1>
      <p className="text-sm" style={{ color: '#9CA3AF' }}>{comparisonData.subtitle}</p>
    </div>
    <Card>
      <div className="table-scroll">
        <table className="w-full text-sm">
          <thead><tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <th className="text-left py-3 px-4 font-medium" style={{ color: '#6b7280' }}>Feature</th>
            <th className="text-center py-3 px-4 font-medium" style={{ color: '#10B981' }}>SecureSat Guardian</th>
            <th className="text-center py-3 px-4 font-medium" style={{ color: '#6b7280' }}>Generic Cyber Platform</th>
            <th className="text-left py-3 px-4 font-medium" style={{ color: '#6b7280' }}>Notes</th>
          </tr></thead>
          <tbody>
            {comparisonData.features.map((f, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td className="py-3 px-4 font-medium" style={{ color: '#F9FAFB' }}>{f.feature}</td>
                <td className="py-3 px-4 text-center">{f.securesat ? <Icons.CheckCircle2 size={18} style={{ color: '#10B981', margin: '0 auto' }} /> : <Icons.XCircle size={18} style={{ color: '#EF4444', margin: '0 auto' }} />}</td>
                <td className="py-3 px-4 text-center">{f.generic === true ? <Icons.CheckCircle2 size={18} style={{ color: '#10B981', margin: '0 auto' }} /> : f.generic === 'partial' ? <Icons.MinusCircle size={18} style={{ color: '#f59e0b', margin: '0 auto' }} /> : <Icons.XCircle size={18} style={{ color: '#EF4444', margin: '0 auto' }} />}</td>
                <td className="py-3 px-4 text-xs" style={{ color: '#9CA3AF' }}>{f.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
)

/* ───── Trust & Sovereignty ───── */
export const TrustPage = () => (
  <div className="space-y-8 animate-fadeIn">
    <div>
      <h1 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>{sovereignTrust.title}</h1>
      <p className="text-sm" style={{ color: '#E5E7EB' }}>{sovereignTrust.description}</p>
    </div>

    {/* Key Custody */}
    <div>
      <h2 className="text-xl font-bold mb-2" style={{ color: '#F9FAFB' }}>{sovereignTrust.keyCustody.title}</h2>
      <p className="text-sm mb-2" style={{ color: '#E5E7EB' }}>{sovereignTrust.keyCustody.description}</p>
      <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>{sovereignTrust.keyCustody.detail}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        {sovereignTrust.keyCustody.features.map((f, i) => (
          <div key={i} className="flex items-start gap-3 px-4 py-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <Icons.CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: '#10B981' }} />
            <span className="text-sm" style={{ color: '#E5E7EB' }}>{f}</span>
          </div>
        ))}
      </div>

      <h3 className="text-base font-semibold mb-3" style={{ color: '#F9FAFB' }}>Key Lifecycle</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sovereignTrust.keyCustody.lifecycle.map((l, i) => (
          <Card key={i}>
            <h4 className="text-sm font-semibold mb-1" style={{ color: '#10B981' }}>{l.phase}</h4>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>{l.description}</p>
          </Card>
        ))}
      </div>
    </div>

    {/* Deployment Models */}
    <div>
      <h2 className="text-xl font-bold mb-3" style={{ color: '#F9FAFB' }}>Flexible Sovereign Deployment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sovereignTrust.deploymentModels.map((d, i) => (
          <Card key={i}>
            <h4 className="text-sm font-semibold mb-2" style={{ color: '#F9FAFB' }}>{d.name}</h4>
            <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF' }}>{d.description}</p>
          </Card>
        ))}
      </div>
    </div>

    {/* Threat Landscape */}
    <div>
      <h2 className="text-xl font-bold mb-2" style={{ color: '#F9FAFB' }}>The Satellite Threat Landscape</h2>
      <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Satellite systems face a unique and intensifying threat environment. State-level adversaries, criminal organisations, and non-state actors actively target space assets.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {threatLandscape.map((t, i) => (
          <Card key={i}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold" style={{ color: '#F9FAFB' }}>{t.type}</h4>
              <Badge color={statusColor(t.severity)}>{t.severity}</Badge>
            </div>
            <p className="text-xs mb-3" style={{ color: '#9CA3AF' }}>{t.description}</p>
            <div className="pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-xs font-medium mb-1" style={{ color: '#10B981' }}>SecureSat Guardian Mitigation</div>
              <p className="text-xs" style={{ color: '#E5E7EB' }}>{t.mitigation}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>

    {/* Operational Constraints */}
    <div>
      <h2 className="text-xl font-bold mb-3" style={{ color: '#F9FAFB' }}>Operational Constraints</h2>
      <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Satellite cybersecurity operates under unique physical and operational constraints that differentiate it fundamentally from terrestrial network security.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {operationalConstraints.map((c, i) => (
          <Card key={i}>
            <h4 className="text-sm font-semibold mb-1" style={{ color: '#10B981' }}>{c.name}</h4>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>{c.description}</p>
          </Card>
        ))}
      </div>
    </div>
  </div>
)

/* ───── Resources ───── */
export const ResourcesPage = () => {
  const [typeFilter, setTypeFilter] = useState('All')
  const [audienceFilter, setAudienceFilter] = useState('All')
  const types = ['All', 'Briefs', 'Whitepapers', 'Datasheets']
  const audiences = ['All', 'defence', 'operator', 'integrator']
  const filtered = resources.filter(r => {
    if (typeFilter !== 'All' && r.type !== typeFilter) return false
    if (audienceFilter !== 'All' && !r.audience.includes(audienceFilter)) return false
    return true
  })
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: '#F9FAFB' }}>Documentation & Briefs</h1>
        <p className="text-sm" style={{ color: '#9CA3AF' }}>Download unclassified product documentation suitable for procurement evaluation, technical assessment, and threat landscape review.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="flex flex-wrap gap-1">
          {types.map(t => <FilterButton key={t} label={t} active={typeFilter === t} onClick={() => setTypeFilter(t)} />)}
        </div>
        <div className="flex flex-wrap gap-1">
          {audiences.map(a => <FilterButton key={a} label={a.charAt(0).toUpperCase() + a.slice(1)} active={audienceFilter === a} onClick={() => setAudienceFilter(a)} />)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((r, i) => (
          <Card key={i} hover>
            <div className="flex items-center justify-between mb-2">
              <Badge color="#3B82F6">{r.type}</Badge>
              <span className="text-xs" style={{ color: '#6b7280' }}>{r.pages}</span>
            </div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: '#F9FAFB' }}>{r.title}</h3>
            <p className="text-xs leading-relaxed mb-3" style={{ color: '#9CA3AF' }}>{r.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">{r.audience.map((a, j) => <Badge key={j} color="#6b7280">{a}</Badge>)}</div>
              <span className="text-xs" style={{ color: '#6b7280' }}>{r.classification}</span>
            </div>
          </Card>
        ))}
      </div>

      <Card style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
        <h3 className="text-base font-semibold mb-2" style={{ color: '#F9FAFB' }}>Need Classified Documentation?</h3>
        <p className="text-sm mb-3" style={{ color: '#9CA3AF' }}>Contact us to request documentation under NDA for classified programme evaluation.</p>
        <Button variant="secondary"><Icons.Lock size={16} /> Request Under NDA</Button>
      </Card>
    </div>
  )
}
