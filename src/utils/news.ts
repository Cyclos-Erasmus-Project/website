import { getCollection, type CollectionEntry } from 'astro:content'
import { languages, type Language } from '../i18n/translations'

export type NewsEntry = CollectionEntry<'news'>

export interface NewsItem {
  entry: NewsEntry
  /** Language-free slug: `en-project-launch.md` gives `project-launch` */
  slug: string
  /** An English post shown in a language that has no version of it */
  isFallback: boolean
}

const allLanguages = Object.keys(languages) as Language[]

export function getNewsSlug(entry: NewsEntry): string {
  return entry.slug.replace(new RegExp(`^${entry.data.lang}-`), '')
}

/** Newest first; same-day posts can be ordered by giving the date a time */
function byDateDesc(a: NewsItem, b: NewsItem): number {
  return b.entry.data.date.getTime() - a.entry.data.date.getTime() || a.slug.localeCompare(b.slug)
}

/** A language's posts plus every English post that has no version in it */
export async function getNewsForLang(lang: Language): Promise<NewsItem[]> {
  const all = await getCollection('news')
  const own = all.filter((entry) => entry.data.lang === lang)
  const ownSlugs = new Set(own.map(getNewsSlug))
  const fallback =
    lang === 'en'
      ? []
      : all.filter((entry) => entry.data.lang === 'en' && !ownSlugs.has(getNewsSlug(entry)))

  return [
    ...own.map((entry) => ({ entry, slug: getNewsSlug(entry), isFallback: false })),
    ...fallback.map((entry) => ({ entry, slug: getNewsSlug(entry), isFallback: true }))
  ].sort(byDateDesc)
}

// A type alias, not an interface: Astro's page Props need an index signature
export type NewsPage = {
  lang: Language
  item: NewsItem
  /** Every language where this post has a page, own translation or English fallback */
  pages: Partial<Record<Language, string>>
  /** Only the languages with a real translation, for hreflang */
  translations: Partial<Record<Language, string>>
}

/** One page per post per language where the post is listed */
export async function getNewsPages(base: string): Promise<NewsPage[]> {
  const byLang = await Promise.all(allLanguages.map(async (lang) => [lang, await getNewsForLang(lang)] as const))
  const path = (lang: Language, slug: string) => `${base}/${lang}/news/${slug}/`

  return byLang.flatMap(([lang, items]) =>
    items.map((item) => {
      const pages: Partial<Record<Language, string>> = {}
      const translations: Partial<Record<Language, string>> = {}
      for (const [otherLang, otherItems] of byLang) {
        const other = otherItems.find((i) => i.slug === item.slug)
        if (!other) continue
        pages[otherLang] = path(otherLang, item.slug)
        if (!other.isFallback) translations[otherLang] = path(otherLang, item.slug)
      }
      return { lang, item, pages, translations }
    })
  )
}

export function formatNewsDate(date: Date, lang: Language): string {
  // Frontmatter dates are UTC; format them in UTC so no build machine shifts the day
  return date.toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}
