// @ts-nocheck
import { ArrowLeft, X } from 'lucide-react'

export const Card = ({ children, className = '', hover = false, onClick = undefined, style = {} }) => (
  <div onClick={onClick} className={`rounded-xl p-5 ${hover ? 'cursor-pointer transition-colors duration-200' : ''} ${className}`}
    style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.06)', ...style }}
    onMouseEnter={e => { if (hover) e.currentTarget.style.background = 'rgba(17,26,46,0.8)' }}
    onMouseLeave={e => { if (hover) e.currentTarget.style.background = '#111A2E' }}>
    {children}
  </div>
)

export const Badge = ({ children, color = '#9CA3AF' }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" style={{ background: `${color}20`, color }}>{children}</span>
)

export const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = { active: '#10B981', operational: '#10B981', compliant: '#10B981', passed: '#10B981', approved: '#10B981', completed: '#10B981', resolved: '#10B981', online: '#10B981', critical: '#EF4444', failed: '#EF4444', rejected: '#EF4444', offline: '#EF4444', high: '#f59e0b', warning: '#f59e0b', degraded: '#f59e0b', 'pending review': '#f59e0b', 'in progress': '#3B82F6', investigating: '#3B82F6', scheduled: '#3B82F6', info: '#3B82F6', monitoring: '#3B82F6', emerging: '#6b7280' }
  const c = colors[status.toLowerCase()] || '#9CA3AF'
  return <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium" style={{ background: `${c}20`, color: c }}>
    <span className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />{status}
  </span>
}

export const ScoreBar = ({ score, max = 100, color = '#10B981', height = 6 }) => (
  <div className="w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)', height }}>
    <div className="rounded-full animate-fillBar" style={{ width: `${(score / max) * 100}%`, height: '100%', background: color }} />
  </div>
)

export const ScoreRing = ({ score, size = 80, strokeWidth = 6, color = '#10B981' }) => {
  const r = (size - strokeWidth) / 2, c = 2 * Math.PI * r, offset = c - (score / 100) * c
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} className="animate-ringFill" style={{ '--ring-offset': offset } as any} />
      </svg>
      <span className="absolute font-mono text-sm font-semibold" style={{ color }}>{score}</span>
    </div>
  )
}

export const Button = ({ children, variant = 'primary', onClick = undefined, className = '', disabled = false }) => {
  const base = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50'
  const variants: Record<string, string> = {
    primary: 'text-white',
    secondary: 'text-gray-300',
    ghost: 'text-gray-400 hover:text-white',
  }
  const styles: Record<string, any> = {
    primary: { background: '#10B981' },
    secondary: { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' },
    ghost: {},
  }
  return <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`} style={styles[variant]}>{children}</button>
}

export const BackButton = ({ onClick }) => (
  <button onClick={onClick} className="inline-flex items-center gap-2 text-sm font-medium mb-4 transition-colors duration-200" style={{ color: '#9CA3AF' }}
    onMouseEnter={e => (e.currentTarget.style.color = '#F9FAFB')} onMouseLeave={e => (e.currentTarget.style.color = '#9CA3AF')}>
    <ArrowLeft size={16} /> Back
  </button>
)

export const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} />
      <div className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-xl p-6" style={{ background: '#111A2E', border: '1px solid rgba(255,255,255,0.1)' }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold" style={{ color: '#F9FAFB' }}>{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg transition-colors" style={{ color: '#9CA3AF' }}><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const TableRow = ({ children, onClick = undefined, className = '' }) => (
  <tr onClick={onClick} className={`transition-colors duration-150 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
    {children}
  </tr>
)

export const FilterButton = ({ label, active, onClick }) => (
  <button onClick={onClick} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200"
    style={{ background: active ? '#10B98120' : 'rgba(255,255,255,0.04)', color: active ? '#10B981' : '#9CA3AF', border: active ? '1px solid #10B98140' : '1px solid transparent' }}>
    {label}
  </button>
)

export const SectionTitle = ({ children, className = '' }) => (
  <h2 className={`text-lg font-semibold mb-4 ${className}`} style={{ color: '#F9FAFB' }}>{children}</h2>
)
