import AppShell from '@/components/AppShell'
import LearnLibrary from '@/components/LearnLibrary'
import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'Aviation Radio Telephony & Phraseology Practice',
  description: 'Learn aviation radio phraseology, RT procedures and worked communication examples for RTR preparation.',
  alternates: { canonical: 'https://www.dgcaexam.com/rtr-learn' },
  openGraph: {
    title: 'Aviation Radio Telephony & Phraseology Practice',
    description: 'Learn aviation radio phraseology, RT procedures and worked communication examples for RTR preparation.',
    url: 'https://www.dgcaexam.com/rtr-learn',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aviation Radio Telephony & Phraseology Practice',
    description: 'Learn aviation radio phraseology, RT procedures and worked communication examples for RTR preparation.',
    images: ['/og-image.jpg'],
  },
}

export default function RTRLearnPage() {
  const schema = getWebPageSchema({
    path: '/rtr-learn',
    name: 'Aviation Radio Telephony & Phraseology Practice',
    description: 'Learn aviation radio phraseology, RT procedures and worked communication examples for RTR preparation.',
    breadcrumbItems: [['Home', '/'], ['RTR Phraseology', '/rtr-learn']],
  })

  return (
    <AppShell title="RTR Learn">
      <JsonLd id="rtr-learn-webpage-schema" schema={schema} />
      <LearnLibrary />
    </AppShell>
  )
}
