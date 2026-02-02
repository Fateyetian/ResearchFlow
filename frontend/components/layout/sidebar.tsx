'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Compass,
  FileText,
  Settings,
  Search,
  Sparkles,
  TrendingUp,
  BookOpen,
} from 'lucide-react'

const navItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Overview & Stats'
  },
  {
    href: '/navigator',
    label: 'Navigator',
    icon: Compass,
    description: 'Research Workflow'
  },
  {
    href: '/workspace',
    label: 'Workspace',
    icon: FileText,
    description: 'Notes & Papers'
  },
]

const bottomNavItems = [
  { href: '/admin', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-border/50 bg-card/50 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-border/50 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary shadow-lg">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div>
          <span className="text-xl font-bold tracking-tight">ResearchFlow</span>
          <p className="text-xs text-muted-foreground">AI Research Platform</p>
        </div>
      </div>

      {/* Search */}
      <div className="p-4">
        <button className="flex w-full items-center gap-3 rounded-xl border border-border/50 bg-secondary/30 px-4 py-3 text-sm text-muted-foreground transition-all hover:bg-secondary/50 hover:border-primary/30">
          <Search className="h-4 w-4" />
          <span>Quick Search...</span>
          <kbd className="ml-auto hidden rounded-md bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground md:inline-block">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="mx-4 mb-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 p-3 border border-blue-500/20">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            <span className="text-xs text-muted-foreground">Papers</span>
          </div>
          <p className="mt-1 text-lg font-semibold">128</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/5 p-3 border border-purple-500/20">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-purple-500" />
            <span className="text-xs text-muted-foreground">Notes</span>
          </div>
          <p className="mt-1 text-lg font-semibold">24</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Main Menu
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
              )}
            >
              <item.icon className={cn(
                'h-5 w-5 transition-transform group-hover:scale-110',
                isActive ? 'text-primary-foreground' : ''
              )} />
              <div className="flex flex-col">
                <span className="font-medium">{item.label}</span>
                <span className={cn(
                  'text-[10px]',
                  isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'
                )}>
                  {item.description}
                </span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-border/50 p-3">
        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all',
                isActive
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </div>

      {/* User / Pro Banner */}
      <div className="m-4 rounded-xl gradient-primary p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Upgrade to Pro</p>
            <p className="text-xs text-white/70">Unlock all features</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
