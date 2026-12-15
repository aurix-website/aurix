export const revalidate = 3600

import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { DisciplinesSection } from '@/components/sections/DisciplinesSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ApproachSteps } from '@/components/sections/ApproachSteps'
import { VisionSection } from '@/components/sections/VisionSection'
import { PersonaGrid } from '@/components/sections/PersonaGrid'
import { ManifestoSection } from '@/components/sections/ManifestoSection'
import { LocationSection } from '@/components/sections/LocationSection'
import { JournalPreview } from '@/components/sections/JournalPreview'
import { FinalCTA } from '@/components/sections/FinalCTA'
import type { Locale } from '@/lib/i18n/types'

const TR_TITLE = 'AURIX Danışmanlık | Koçluk ve Kurumsal Gelişim Ekosistemi'
const TR_DESCRIPTION =
  'Bireysel koçluk, liderlik ve yönetici koçluğu, kariyer gelişimi ve kurumsal eğitimde uzman profesyonelleri buluşturan çok disiplinli gelişim ekosistemi.'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const alternates = {
    canonical: locale === 'en' ? '/en' : '/',
    languages: { tr: '/', en: '/en' },
  }

  if (locale === 'en') return { alternates }

  return {
    title: { absolute: TR_TITLE },
    description: TR_DESCRIPTION,
    alternates,
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'AURIX Danışmanlık',
      url: '/',
      title: TR_TITLE,
      description: TR_DESCRIPTION,
    },
    twitter: {
      card: 'summary_large_image',
      title: TR_TITLE,
      description: TR_DESCRIPTION,
    },
  }
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  return (
    <>
      <HeroSection locale={locale} />
      <LocationSection locale={locale} background="surface-soft" />
      <DisciplinesSection locale={locale} />
      <ServicesSection locale={locale} />
      <ApproachSteps locale={locale} />
      <VisionSection locale={locale} />
      <PersonaGrid locale={locale} />
      <ManifestoSection locale={locale} />
      <JournalPreview locale={locale} />
      <FinalCTA locale={locale} />
    </>
  )
}
