// @ts-nocheck
import { useState, useRef, useEffect } from 'react'
import * as Icons from 'lucide-react'
import { navItems, activityFeed, nodes, threats, deployments, users, complianceItems } from './data'
import { timeAgo } from './helpers'

const iconMap = (name: string, size = 18) => {
  const I = (Icons as any)[name]
  return I ? <I size={size} /> : null
}

export const Layout = ({ page, setPage, onLogout, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const searchResults = searchQuery.length > 1 ? [
    ...nodes.filter(n => n.name.toLowerCase().includes(searchQuery.toLowerCase()) || n.id.toLowerCase().includes(searchQuery.toLowerCase())).map(n => ({ type: 'Node', label: `${n.id} — ${n.name}`, page: 'node-detail', id: n.id })),
    ...threats.filter(t => t.type.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase())).map(t => ({ type: 'Threat', label: `${t.id} — ${t.type}`, page: 'threat-detail', id: t.id })),
    ...deployments.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.id.toLowerCase().includes(searchQuery.toLowerCase())).map(d => ({ type: 'Deployment', label: `${d.id} — ${d.name}`, page: 'deployment-detail', id: d.id })),
    ...users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase())).map(u => ({ type: 'User', label: `${u.id} — ${u.name}`, page: 'user-detail', id: u.id })),
    ...complianceItems.filter(c => c.framework.toLowerCase().includes(searchQuery.toLowerCase())).map(c => ({ type: 'Compliance', label: `${c.id} — ${c.framework}`, page: 'compliance-detail', id: c.id })),
  ].slice(0, 8) : []

  const pageTitle = navItems.find(n => n.id === page)?.label || page.includes('detail') ? page.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Dashboard'
  const currentNav = navItems.find(n => n.id === page)

  const sections = [...new Set(navItems.map(n => n.section))]

  const handleNav = (id: string) => { setPage(id); setSidebarOpen(false) }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#080E1A' }}>
      {/* Mobile backdrop */}
      {sidebarOpen && <div className="fixed inset-0 z-40 lg:hidden" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-[260px] flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: '#060B14', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#10B981' }}>
            <Icons.Shield size={18} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: '#F9FAFB' }}>SecureSat</div>
            <div className="text-xs" style={{ color: '#6b7280' }}>Guardian</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {sections.map(section => (
            <div key={section} className="mb-4">
              <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6b7280' }}>{section}</div>
              {navItems.filter(n => n.section === section).map(item => {
                const active = page === item.id
                return (
                  <button key={item.id} onClick={() => handleNav(item.id)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 mb-0.5"
                    style={{ color: active ? '#10B981' : '#9CA3AF', background: active ? '#10B98110' : 'transparent', borderLeft: active ? '3px solid #10B981' : '3px solid transparent' }}>
                    <span style={{ color: active ? '#10B981' : '#6b7280' }}>{iconMap(item.icon)}</span>
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-4 shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#10B98130', color: '#10B981' }}>AD</div>
            <div>
              <div className="text-sm font-medium" style={{ color: '#F9FAFB' }}>Admin</div>
              <div className="text-xs" style={{ color: '#6b7280' }}>Mission Control</div>
            </div>
          </div>
          <button onClick={onLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors duration-150" style={{ color: '#9CA3AF' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')} onMouseLeave={e => (e.currentTarget.style.color = '#9CA3AF')}>
            <Icons.LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TopBar */}
        <header className="h-16 shrink-0 flex items-center justify-between px-4 lg:px-6" style={{ background: '#080E1A', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg" style={{ color: '#9CA3AF' }}>
              <Icons.Menu size={20} />
            </button>
            <h1 className="text-base font-semibold" style={{ color: '#F9FAFB' }}>{currentNav?.label || 'Dashboard'}</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded-lg transition-colors" style={{ color: '#9CA3AF' }}>
                <Icons.Search size={18} />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 rounded-xl p-3 z-50 animate-fadeIn" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                  <input autoFocus value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search nodes, threats, deployments..."
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={{ background: 'rgba(255,255,255,0.04)', color: '#F9FAFB', border: '1px solid rgba(255,255,255,0.1)' }} />
                  {searchResults.length > 0 && (
                    <div className="mt-2 max-h-60 overflow-y-auto">
                      {searchResults.map((r, i) => (
                        <button key={i} onClick={() => { setPage(r.page, r.id); setSearchOpen(false); setSearchQuery('') }}
                          className="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
                          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                          <span className="text-xs font-medium px-1.5 py-0.5 rounded" style={{ background: '#10B98120', color: '#10B981' }}>{r.type}</span>
                          <span style={{ color: '#E5E7EB' }}>{r.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchQuery.length > 1 && searchResults.length === 0 && <div className="mt-2 text-sm text-center py-3" style={{ color: '#6b7280' }}>No results found</div>}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="p-2 rounded-lg transition-colors relative" style={{ color: '#9CA3AF' }}>
                <Icons.Bell size={18} />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#EF4444' }} />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 rounded-xl z-50 animate-fadeIn" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                  <div className="px-4 py-3 text-sm font-semibold" style={{ color: '#F9FAFB', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>Activity Feed</div>
                  <div className="max-h-80 overflow-y-auto">
                    {activityFeed.slice(0, 6).map(a => (
                      <div key={a.id} className="px-4 py-3 transition-colors" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium" style={{ color: '#F9FAFB' }}>{a.action}</span>
                          <span className="text-xs" style={{ color: '#6b7280' }}>{timeAgo(a.time)}</span>
                        </div>
                        <div className="text-xs" style={{ color: '#9CA3AF' }}>{a.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#10B98130', color: '#10B981' }}>AD</div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="animate-fadeIn">{children}</div>
        </main>
      </div>
    </div>
  )
}
