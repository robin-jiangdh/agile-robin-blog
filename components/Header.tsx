import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  let headerClass =
    'flex w-full items-center justify-between gap-3 border-b border-gray-200 bg-white py-5 dark:border-gray-800 dark:bg-gray-950'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={headerClass}>
      <Link
        href="/"
        aria-label={siteMetadata.headerTitle}
        className="flex shrink-0 items-center gap-3"
      >
        <div className="h-9 w-9 shrink-0 text-gray-900 dark:text-gray-100 [&_svg]:h-full [&_svg]:w-full">
          <Logo />
        </div>
        <span className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 dark:text-gray-50">
          {typeof siteMetadata.headerTitle === 'string'
            ? siteMetadata.title
            : siteMetadata.headerTitle}
        </span>
      </Link>
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm sm:flex">
          {headerNavLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="hover:text-primary-700 dark:hover:text-primary-400 font-medium whitespace-nowrap text-gray-600 dark:text-gray-300"
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
