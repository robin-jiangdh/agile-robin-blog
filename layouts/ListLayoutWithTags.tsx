'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from '@/lib/content/format-date.mjs'
import type { CoreContent } from '@/lib/content/types'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="space-y-2 pt-6 pb-8 md:space-y-5">
      <nav className="flex justify-between">
        {!prevPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
          >
            Previous
          </Link>
        )}
        <span>
          {currentPage} / {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next">
            Next
          </Link>
        )}
      </nav>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <>
      <div>
        <div className="pt-6 pb-6">
          <h1 className="text-3xl leading-9 font-semibold tracking-[-0.02em] text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14 dark:text-gray-100">
            {title}
          </h1>
        </div>
        <div className="grid min-w-0 gap-8 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12">
          <div className="hidden min-w-0 text-sm lg:block">
            <div className="border-b border-gray-200 pb-6 lg:border-0 dark:border-gray-800">
              {pathname.startsWith('/blog') ? (
                <Link
                  href="/blog"
                  aria-current="page"
                  className="text-primary-700 dark:text-primary-400 font-semibold"
                >
                  All posts
                </Link>
              ) : (
                <Link
                  href={`/blog`}
                  className="hover:text-primary-700 dark:hover:text-primary-400 font-semibold text-gray-700 dark:text-gray-300"
                >
                  All posts
                </Link>
              )}
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-3 lg:block">
                {sortedTags.map((t) => {
                  return (
                    <li key={t} className="lg:my-3">
                      {decodeURI(pathname.split('/tags/')[1] || '').split('/page/')[0] ===
                      slug(t) ? (
                        <Link
                          href={`/tags/${slug(t)}`}
                          aria-current="page"
                          className="text-primary-700 dark:text-primary-400 inline text-sm font-semibold"
                        >
                          {`${t} (${tagCounts[t]})`}
                        </Link>
                      ) : (
                        <Link
                          href={`/tags/${slug(t)}`}
                          className="hover:text-primary-700 dark:hover:text-primary-400 text-sm font-medium text-gray-600 dark:text-gray-300"
                          aria-label={`View posts tagged ${t}`}
                        >
                          {`${t} (${tagCounts[t]})`}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <div className="min-w-0">
            <ul className="divide-y divide-gray-200 dark:divide-gray-800">
              {displayPosts.map((post) => {
                const { path, date, title, summary, tags } = post
                return (
                  <li key={path} className="animate-item-reveal py-5">
                    <article className="flex flex-col space-y-2 xl:space-y-0">
                      <dl>
                        <dt className="sr-only">Published</dt>
                        <dd className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                          <time dateTime={date} suppressHydrationWarning>
                            {formatDate(date, siteMetadata.locale)}
                          </time>
                        </dd>
                      </dl>
                      <div className="min-w-0 space-y-3">
                        <div>
                          <h2 className="text-2xl leading-8 font-semibold tracking-[-0.02em] break-words">
                            <Link href={`/${path}`} className="text-gray-900 dark:text-gray-100">
                              {title}
                            </Link>
                          </h2>
                          <div className="mt-3 flex flex-wrap gap-y-2">
                            {tags?.map((tag) => (
                              <Tag key={tag} text={tag} />
                            ))}
                          </div>
                        </div>
                        {summary && (
                          <p className="max-w-[65ch] text-base leading-7 text-gray-600 dark:text-gray-300">
                            {summary}
                          </p>
                        )}
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
            {pagination && pagination.totalPages > 1 && (
              <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
