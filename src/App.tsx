// @ts-nocheck
import { useState } from 'react'
import { Shield, Eye, EyeOff, Loader2 } from 'lucide-react'
import { Layout } from './layout'
import { DashboardPage, NodesPage, NodeDetailPage, ThreatsPage, ThreatDetailPage, UsersPage, UserDetailPage } from './pages1'
import { DeploymentsPage, DeploymentDetailPage, CompliancePage, ComplianceDetailPage, EvidencePage } from './pages2'
import { OverviewPage, ArchitecturePage, UseCasesPage, ComparisonPage, TrustPage, ResourcesPage } from './pages3'

export default function App() {
  const [auth, setAuth] = useState(false)
  const [page, setPageState] = useState('dashboard')
  const [detailId, setDetailId] = useState<string | null>(null)

  const setPage = (p: string, id?: string) => { setPageState(p); setDetailId(id || null) }

  if (!auth) return <LoginPage onLogin={() => setAuth(true)} />

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <DashboardPage setPage={setPage} />
      case 'nodes': return <NodesPage setPage={setPage} />
      case 'node-detail': return <NodeDetailPage id={detailId} setPage={setPage} />
      case 'threats': return <ThreatsPage setPage={setPage} />
      case 'threat-detail': return <ThreatDetailPage id={detailId} setPage={setPage} />
      case 'users': return <UsersPage setPage={setPage} />
      case 'user-detail': return <UserDetailPage id={detailId} setPage={setPage} />
      case 'deployments': return <DeploymentsPage setPage={setPage} />
      case 'deployment-detail': return <DeploymentDetailPage id={detailId} setPage={setPage} />
      case 'compliance': return <CompliancePage setPage={setPage} />
      case 'compliance-detail': return <ComplianceDetailPage id={detailId} setPage={setPage} />
      case 'evidence': return <EvidencePage setPage={setPage} />
      case 'overview': return <OverviewPage />
      case 'architecture': return <ArchitecturePage />
      case 'usecases': return <UseCasesPage setPage={setPage} />
      case 'comparison': return <ComparisonPage />
      case 'trust': return <TrustPage />
      case 'resources': return <ResourcesPage />
      default: return <DashboardPage setPage={setPage} />
    }
  }

  return (
    <Layout page={page} setPage={setPage} onLogout={() => setAuth(false)}>
      {renderPage()}
    </Layout>
  )
}

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin()
      } else {
        setError('Invalid credentials. Use admin / admin')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: '#080E1A' }}>
      <div className="w-full max-w-md animate-fadeIn">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ background: '#10B981' }}>
            <Shield size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#F9FAFB' }}>SecureSat Guardian</h1>
          <p className="text-sm mt-1" style={{ color: '#6b7280' }}>Sovereign Satellite Security Platform</p>
        </div>

        {/* Card */}
        <form onSubmit={handleSubmit} className="rounded-2xl p-8" style={{
          background: 'rgba(17,26,46,0.8)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
        }}>
          <h2 className="text-lg font-semibold mb-6" style={{ color: '#F9FAFB' }}>Mission Control Access</h2>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: '#EF444420', color: '#EF4444', border: '1px solid #EF444440' }}>
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#9CA3AF' }}>Username</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username"
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-colors focus:ring-1"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)', '--tw-ring-color': '#10B981' } as any} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#9CA3AF' }}>Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password"
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none pr-10"
                  style={{ background: 'rgba(255,255,255,0.04)', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#6b7280' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full mt-6 py-2.5 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            style={{ background: '#10B981' }}>
            {loading ? <><Loader2 size={16} className="animate-spin" /> Authenticating...</> : 'Sign In'}
          </button>

          <div className="mt-4 text-center text-xs" style={{ color: '#6b7280' }}>
            Credentials: admin / admin
          </div>
        </form>

        <div className="text-center mt-6">
          <div className="flex flex-wrap justify-center gap-3">
            {['NATO / EU SECRET', 'ISO 27001', 'ESA Registered'].map((b, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981' }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
