import siteMetadata from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 py-8 text-sm leading-6 text-gray-600 dark:border-gray-800 dark:text-gray-400">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
        <p>{`© ${new Date().getFullYear()} ${siteMetadata.author}`}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          <a
            className="text-primary-700 dark:text-primary-400 hover:underline"
            href={siteMetadata.github}
          >
            GitHub
          </a>
          <a
            className="text-primary-700 dark:text-primary-400 hover:underline"
            href={`${siteMetadata.siteUrl}/rss.xml`}
          >
            RSS
          </a>
        </nav>
      </div>
      <p className="mt-4">Built with nextjs-blog-skyplume-template.</p>
    </footer>
  )
}
