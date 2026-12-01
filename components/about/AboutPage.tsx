import Image from 'next/image'
import { ExternalLink, Mail, MapPin } from 'lucide-react'
import Comments from '@/components/Comments'
import ScrollReveal from '@/components/ScrollReveal'
import { Separator } from '@/components/ui/separator'
import { profile } from '@/data/profile'

const skillGroups = [
  { title: 'Languages', items: profile.skills.languages },
  { title: 'Frontend', items: profile.skills.frontend },
  { title: 'Content', items: profile.skills.content },
  { title: 'Deployment', items: profile.skills.deployment },
]

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-gray-950 dark:text-gray-50">
      {title}
    </h2>
  )
}

function ProfileHero() {
  return (
    <section className="grid gap-8 pt-10 pb-12 md:grid-cols-[1fr_280px] md:items-end">
      <div className="max-w-3xl">
        <h1 className="text-4xl leading-tight font-semibold tracking-[-0.02em] text-gray-950 sm:text-5xl dark:text-gray-50">
          {profile.name}
        </h1>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          {profile.interests.join(' / ')}
        </p>
        <p className="mt-3 text-base text-gray-600 dark:text-gray-300">{profile.title}</p>
        <p className="mt-6 max-w-[65ch] text-base leading-8 text-gray-700 dark:text-gray-300">
          {profile.intro}
        </p>
        <blockquote className="mt-8 border-l border-gray-300 pl-4 text-base leading-7 text-gray-500 dark:border-gray-700 dark:text-gray-400">
          {profile.quote}
        </blockquote>
        <div className="mt-8 flex flex-wrap gap-3">
          {profile.socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-primary-700 dark:text-primary-400 inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              {link.label}
            </a>
          ))}
          {profile.email ? (
            <a
              href={`mailto:${profile.email}`}
              className="text-primary-700 dark:text-primary-400 inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
          ) : null}
        </div>
      </div>
      <div className="justify-self-start md:justify-self-end">
        <div className="relative size-36 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900">
          <Image src={profile.avatar} alt="" fill className="object-cover" />
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location}
        </p>
      </div>
    </section>
  )
}

function SkillMatrix() {
  return (
    <section className="py-10">
      <SectionTitle title="Template stack" />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="border-t border-gray-200 pt-5 dark:border-gray-800">
            <h3 className="mb-4 text-sm font-semibold text-gray-950 dark:text-gray-50">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="text-base text-gray-700 dark:text-gray-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function SiteHistory() {
  return (
    <section className="py-10">
      <SectionTitle title="How to adapt this template" />
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ol className="space-y-4 border-l border-gray-200 pl-5 dark:border-gray-800">
          {profile.siteHistory.map((item) => (
            <li
              key={item}
              className="relative text-base leading-7 text-gray-700 dark:text-gray-300"
            >
              <span className="absolute top-2 -left-[25px] size-2 rounded-full bg-gray-950 dark:bg-gray-50" />
              {item}
            </li>
          ))}
        </ol>
        <div className="space-y-3">
          {profile.siteStackNotes.map((note) => (
            <div key={note.title} className="border-t border-gray-200 pt-4 dark:border-gray-800">
              <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                {note.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-400">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <ScrollReveal>
        <ProfileHero />
      </ScrollReveal>
      <Separator />
      <ScrollReveal delay={0.1}>
        <SkillMatrix />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <SiteHistory />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <section id="comment" className="py-10 text-center">
          <Comments slug="about" title="About" />
        </section>
      </ScrollReveal>
    </div>
  )
}
