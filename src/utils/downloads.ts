import { statSync } from 'node:fs'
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
}

/** Size of a file served from `public/`, read at build time so it cannot go stale */
export function fileSize(publicPath: string, lang: Language): string {
  const bytes = statSync(join(process.cwd(), 'public', publicPath)).size
  const mb = (bytes / 1024 / 1024).toLocaleString(lang, { maximumFractionDigits: 1 })
  return `${mb} MB`
}

/** The Educational Guide: Greek then English on the Greek page, English elsewhere */
export function getGuideDownloads(lang: Language): Download[] {
  const t = useTranslations(lang)
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const fileLangs: Language[] = lang === 'el' ? ['el', 'en'] : ['en']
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
        size: fileSize(path, lang)
      }
    })
  )
}
