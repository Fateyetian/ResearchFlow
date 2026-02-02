import { Sidebar } from '@/components/layout/sidebar'
import {
  TrendingUp,
  BookOpen,
  Sparkles,
  ArrowRight,
  Clock,
  Star,
  Zap,
  Globe
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Sidebar />
      <main className="ml-72 flex-1">
        {/* Header */}
        <div className="border-b border-border/50 bg-card/30 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Welcome back! 👋
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Here's what's happening with your research today
                </p>
              </div>
              <button className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5">
                <Sparkles className="h-4 w-4" />
                New Research
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl p-8">
          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Stat Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-blue-500/10 via-card to-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-blue-500/10 blur-2xl transition-all group-hover:scale-150" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                    <TrendingUp className="h-6 w-6 text-blue-500" />
                  </div>
                  <span className="text-xs font-medium text-green-500">+12%</span>
                </div>
                <h3 className="mt-4 text-sm font-medium text-muted-foreground">Total Papers</h3>
                <p className="mt-1 text-3xl font-bold">1,284</p>
                <p className="mt-2 text-xs text-muted-foreground">From 3 sources</p>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-purple-500/10 via-card to-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-purple-500/10 blur-2xl transition-all group-hover:scale-150" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
                    <BookOpen className="h-6 w-6 text-purple-500" />
                  </div>
                  <span className="text-xs font-medium text-green-500">+8%</span>
                </div>
                <h3 className="mt-4 text-sm font-medium text-muted-foreground">My Notes</h3>
                <p className="mt-1 text-3xl font-bold">156</p>
                <p className="mt-2 text-xs text-muted-foreground">24 this week</p>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-amber-500/10 via-card to-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-amber-500/10 blur-2xl transition-all group-hover:scale-150" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                    <Star className="h-6 w-6 text-amber-500" />
                  </div>
                  <span className="text-xs font-medium text-green-500">+15%</span>
                </div>
                <h3 className="mt-4 text-sm font-medium text-muted-foreground">Bookmarks</h3>
                <p className="mt-1 text-3xl font-bold">89</p>
                <p className="mt-2 text-xs text-muted-foreground">Saved for later</p>
              </div>
            </div>

            {/* Stat Card 4 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-green-500/10 via-card to-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-green-500/10 blur-2xl transition-all group-hover:scale-150" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                    <Zap className="h-6 w-6 text-green-500" />
                  </div>
                  <span className="text-xs font-medium text-green-500">Active</span>
                </div>
                <h3 className="mt-4 text-sm font-medium text-muted-foreground">AI Summaries</h3>
                <p className="mt-1 text-3xl font-bold">342</p>
                <p className="mt-2 text-xs text-muted-foreground">Generated today</p>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Latest Research - Takes 2 columns */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Latest Research</h2>
                <button className="flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Research Card */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="group rounded-2xl border border-border/50 bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:border-primary/30">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                        <Globe className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold leading-tight group-hover:text-primary transition-colors">
                              Attention Is All You Need: Transformer Architecture
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Vaswani et al. • arXiv • 2 hours ago
                            </p>
                          </div>
                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
                            AI/ML
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                          We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely...
                        </p>
                        <div className="mt-4 flex items-center gap-4">
                          <button className="text-xs text-muted-foreground hover:text-primary transition-colors">
                            Read more
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-primary transition-colors">
                            Save
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-primary transition-colors">
                            Share
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty State */}
                <div className="rounded-2xl border border-dashed border-border/50 bg-secondary/20 p-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold">No more papers to show</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    The crawler will fetch new data automatically every hour
                  </p>
                  <a
                    href="http://localhost:8000/docs"
                    target="_blank"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    View API Documentation
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar - Takes 1 column */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-sm">
                <h3 className="mb-4 font-semibold">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="flex w-full items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 text-sm transition-all hover:bg-secondary">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Generate Summary
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 text-sm transition-all hover:bg-secondary">
                    <BookOpen className="h-4 w-4 text-purple-500" />
                    Create Note
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3 text-sm transition-all hover:bg-secondary">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    View Trends
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-sm">
                <h3 className="mb-4 font-semibold">Recent Activity</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Saved paper to bookmarks</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
