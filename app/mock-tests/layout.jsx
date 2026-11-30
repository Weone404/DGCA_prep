import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'Free DGCA Mock Tests – Online Exam Practice',
  description: 'Take free DGCA mock tests and subject practice with timed questions and instant test feedback.',
  alternates: { canonical: 'https://www.dgcaexam.com/mock-tests' },
  openGraph: {
    title: 'Free DGCA Mock Tests – Online Exam Practice',
    description: 'Take free DGCA mock tests and subject practice with timed questions and instant test feedback.',
    url: 'https://www.dgcaexam.com/mock-tests',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free DGCA Mock Tests – Online Exam Practice',
    description: 'Take free DGCA mock tests and subject practice with timed questions and instant test feedback.',
    images: ['/og-image.jpg'],
  },
}

export default function MockTestsLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/mock-tests',
    name: 'Free DGCA Mock Tests – Online Exam Practice',
    description: 'Take free DGCA mock tests and subject practice with timed questions and instant test feedback.',
    breadcrumbItems: [['Home', '/'], ['DGCA Mock Tests', '/mock-tests']],
  })

  return (
    <>
      <JsonLd id="mock-tests-webpage-schema" schema={schema} />
      {children}
    </>
  )
}
