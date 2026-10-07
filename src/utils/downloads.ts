import { existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { languages, useTranslations, type Language } from '../i18n/translations'

export interface Download {
  label: string
  /** The language the file is in */
  lang: Language
  langName: string
  href: string
  type: string
  size: string
  /** GoatCounter click event: names the file, so it is the same on every page that links it */
  event: string
  /** Title of the event's dashboard row, in English whatever the page's language */
  eventTitle: string
}

/** Size of a file served from `public/`, read at build time so it cannot go stale */
export function fileSize(publicPath: string, lang: Language): string {
  const bytes = statSync(join(process.cwd(), 'public', publicPath)).size
  const mb = (bytes / 1024 / 1024).toLocaleString(lang, { maximumFractionDigits: 1 })
  return `${mb} MB`
}

const warned = new Set<string>()

/** Whether a file is served from `public/`; a missing one is reported once in the build log */
export function publicFileExists(publicPath: string): boolean {
  const exists = existsSync(join(process.cwd(), 'public', publicPath))
  if (!exists && !warned.has(publicPath)) {
    warned.add(publicPath)
    console.warn(`[resources] public${publicPath} is missing: its card is hidden until the file is added`)
  }
  return exists
}

interface ResourceItem {
  file: string | null
}

/** Cards whose file is missing are hidden, and so is a category left with no card */
export function withAvailableFiles<T extends { items: ResourceItem[] }>(categories: T[]): T[] {
  return categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => !item.file || publicFileExists(item.file))
    }))
    .filter((category) => category.items.length > 0)
}

/** Languages the guide has been translated into, besides English */
const guideTranslations: Language[] = ['el', 'fr', 'ro']

const englishLanguageNames = new Intl.DisplayNames('en', { type: 'language' })

/** The Educational Guide: the page's language then English where a translation exists, English elsewhere */
export function getGuideDownloads(lang: Language): Download[] {
  const t = useTranslations(lang)
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const fileLangs: Language[] = guideTranslations.includes(lang) ? [lang, 'en'] : ['en']
  const forms = [
    { form: 'slides', label: t('resources.guideSlides') },
    { form: 'document', label: t('resources.guideDocument') }
  ]

  return fileLangs.flatMap((fileLang) =>
    forms.map(({ form, label }) => {
      const path = `/documents/cyclos-educational-guide-${form}-${fileLang}.pdf`
      return {
        label,
        lang: fileLang,
        langName: languages[fileLang],
        href: `${base}${path}`,
        type: 'PDF',
        size: fileSize(path, lang),
        event: `download-educational-guide-${form}-${fileLang}`,
        eventTitle: `Educational Guide, ${form}, ${englishLanguageNames.of(fileLang)} (PDF download)`
      }
    })
  )
}
