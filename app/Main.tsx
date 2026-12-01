import type { Blog } from 'contentlayer/generated'
import type { CoreContent } from '@/lib/content/types'
import NewsletterForm from '@/components/newsletter/NewsletterForm'
import Link from '@/components/Link'
import { LabHero } from '@/components/home/LabHero'
import { PostFeed } from '@/components/home/PostFeed'
import siteMetadata from '@/data/siteMetadata'

const MAX_DISPLAY = 5

export default function Home({ posts }: { posts: CoreContent<Blog>[] }) {
  const displayPosts = posts.slice(0, MAX_DISPLAY)

  return (
    <>
      <LabHero />
      <PostFeed posts={displayPosts} />
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end pt-4 text-sm font-medium">
          <Link
            href="/blog"
            className="text-primary-700 dark:text-primary-400 underline underline-offset-4"
            aria-label="View all posts"
          >
            All posts
          </Link>
        </div>
      )}
      {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center pt-4">
          <NewsletterForm />
        </div>
      )}
    </>
  )
}
