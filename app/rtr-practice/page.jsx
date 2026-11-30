import AppShell from '@/components/AppShell'
import PracticeLanding from '@/components/PracticeLanding'
import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'RTR Part 2 Exam Preparation & Practice',
  description: 'Practise DGCA RTR Part 2 radio transmissions, phraseology and timed communication scenarios.',
  alternates: { canonical: 'https://www.dgcaexam.com/rtr-practice' },
  openGraph: {
    title: 'RTR Part 2 Exam Preparation & Practice',
    description: 'Practise DGCA RTR Part 2 radio transmissions, phraseology and timed communication scenarios.',
    url: 'https://www.dgcaexam.com/rtr-practice',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RTR Part 2 Exam Preparation & Practice',
    description: 'Practise DGCA RTR Part 2 radio transmissions, phraseology and timed communication scenarios.',
    images: ['/og-image.jpg'],
  },
}

export default function RTRPracticePage() {
  const schema = getWebPageSchema({
    path: '/rtr-practice',
    name: 'RTR Part 2 Exam Preparation & Practice',
    description: 'Practise DGCA RTR Part 2 radio transmissions, phraseology and timed communication scenarios.',
    breadcrumbItems: [['Home', '/'], ['RTR Part 2', '/rtr-practice']],
  })

  return (
    <AppShell title="RTR Practice">
      <JsonLd id="rtr-practice-webpage-schema" schema={schema} />
      <PracticeLanding />
    </AppShell>
  )
}
