import type { Blog } from 'contentlayer/generated'
import { formatDate } from '@/lib/content/format-date.mjs'
import type { CoreContent } from '@/lib/content/types'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'

type PostFeedProps = {
  posts: CoreContent<Blog>[]
}

function PostFeedItem({ index, post }: { index: number; post: CoreContent<Blog> }) {
  const { slug, date, title, summary, tags } = post
  const lead = index === 0

  return (
    <li className={lead ? 'animate-item-reveal py-8 sm:py-10' : 'animate-item-reveal py-7'}>
      <article
        className={
          lead ? 'min-w-0' : 'grid min-w-0 gap-3 md:grid-cols-[132px_minmax(0,1fr)] md:gap-6'
        }
      >
        <time
          dateTime={date}
          className="block text-sm leading-6 text-gray-600 tabular-nums dark:text-gray-400"
          suppressHydrationWarning
        >
          {formatDate(date, siteMetadata.locale)}
        </time>
        <div className="min-w-0">
          <h2
            className={`text-2xl leading-snug font-semibold tracking-[-0.02em] break-words ${lead ? 'mt-3 max-w-[32ch]' : ''}`}
          >
            <Link
              href={`/blog/${slug}`}
              className="hover:text-primary-700 dark:hover:text-primary-400 text-gray-950 dark:text-gray-50"
            >
              {title}
            </Link>
          </h2>
          {summary && (
            <p className="mt-3 max-w-[65ch] text-base leading-7 text-gray-600 dark:text-gray-300">
              {summary}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-y-2">
            {tags?.map((tag) => (
              <Tag key={tag} text={tag} />
            ))}
          </div>
        </div>
      </article>
    </li>
  )
}

export function PostFeed({ posts }: PostFeedProps) {
  if (!posts.length) {
    return <p className="py-10 text-base text-gray-600 dark:text-gray-400">No posts yet.</p>
  }

  return (
    <ul className="divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
      {posts.map((post, index) => (
        <PostFeedItem key={post.slug} index={index} post={post} />
      ))}
    </ul>
  )
}
