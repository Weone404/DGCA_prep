import AppShell from '@/components/AppShell'
import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'Aviation English Language Proficiency Preparation',
  description: 'Prepare for Aviation English Language Proficiency with lessons, practice materials and visual examples.',
  alternates: { canonical: 'https://www.dgcaexam.com/courses/elp' },
  openGraph: {
    title: 'Aviation English Language Proficiency Preparation',
    description: 'Prepare for Aviation English Language Proficiency with lessons, practice materials and visual examples.',
    url: 'https://www.dgcaexam.com/courses/elp',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aviation English Language Proficiency Preparation',
    description: 'Prepare for Aviation English Language Proficiency with lessons, practice materials and visual examples.',
    images: ['/og-image.jpg'],
  },
}

export default function ELPCourseLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/courses/elp',
    name: 'Aviation English Language Proficiency Preparation',
    description: 'Prepare for Aviation English Language Proficiency with lessons, practice materials and visual examples.',
    breadcrumbItems: [['Home', '/'], ['ELP Preparation', '/courses/elp']],
  })

  return (
    <AppShell title="ELP Course">
      <JsonLd id="elp-webpage-schema" schema={schema} />
      {children}
    </AppShell>
  )
}
