'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, truncate } from '@/lib/utils'

interface Feed {
  id: string
  title: string
  summary: string
  ai_summary?: string
  source: string
  url: string
  tags?: string[]
  published_at: string
}

interface FeedCardProps {
  feed: Feed
  index?: number
}

const sourceColors: Record<string, 'success' | 'warning' | 'secondary'> = {
  arxiv: 'success',
  github: 'warning',
  huggingface: 'secondary',
}

export function FeedCard({ feed, index = 0 }: FeedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.2 }}
    >
      <Card className="group cursor-pointer transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base font-medium leading-tight line-clamp-2">
              {feed.title}
            </CardTitle>
            <a
              href={feed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-0 transition-opacity group-hover:opacity-100"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
            </a>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Badge variant={sourceColors[feed.source] || 'secondary'}>
              {feed.source}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {formatDate(feed.published_at)}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {feed.ai_summary || truncate(feed.summary, 200)}
          </p>
          {feed.tags && feed.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {feed.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function FeedCardSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="flex items-center gap-2 pt-2">
          <div className="h-5 w-16 animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-20 animate-pulse rounded bg-muted" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-muted" />
        </div>
      </CardContent>
    </Card>
  )
}
