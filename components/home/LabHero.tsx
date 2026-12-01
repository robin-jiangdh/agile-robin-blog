import { profile } from '@/data/profile'
import siteMetadata from '@/data/siteMetadata'

export function LabHero() {
  return (
    <section className="pt-6 pb-8 sm:pt-10 sm:pb-10">
      <h1 className="animate-hero-reveal text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-gray-950 dark:text-gray-50">
        {siteMetadata.title}
      </h1>
      <p className="mt-4 max-w-[65ch] text-base leading-7 text-gray-600 dark:text-gray-300">
        {profile.title}
      </p>
    </section>
  )
}
