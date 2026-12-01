import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Tags',
  description: 'Browse posts by topic.',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="py-8 sm:py-10">
      <h1 className="text-4xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-5xl dark:text-gray-50">
        Tags
      </h1>
      <p className="mt-4 max-w-[65ch] text-base leading-7 text-gray-600 dark:text-gray-300">
        按主题浏览文章。
      </p>
      <ul className="mt-8 divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {sortedTags.map((tag) => (
          <li key={tag} className="flex min-w-0 items-baseline justify-between gap-6 py-4">
            <Link
              href={`/tags/${slug(tag)}`}
              className="text-primary-700 dark:text-primary-400 min-w-0 text-base break-words hover:underline"
              aria-label={`View posts tagged ${tag}`}
            >
              {tag}
            </Link>
            <span className="text-sm text-gray-600 tabular-nums dark:text-gray-400">
              {tagCounts[tag]}
            </span>
          </li>
        ))}
      </ul>
      {sortedTags.length === 0 && (
        <p className="py-8 text-base text-gray-600 dark:text-gray-400">No tags yet.</p>
      )}
    </div>
  )
}
