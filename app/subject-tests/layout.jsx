import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'DGCA Question Bank – Subject-Wise Practice',
  description: 'Explore DGCA subject-wise practice for Air Regulations, Meteorology, Navigation and Technical subjects.',
  alternates: { canonical: 'https://www.dgcaexam.com/subject-tests' },
  openGraph: {
    title: 'DGCA Question Bank – Subject-Wise Practice',
    description: 'Explore DGCA subject-wise practice for Air Regulations, Meteorology, Navigation and Technical subjects.',
    url: 'https://www.dgcaexam.com/subject-tests',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGCA Question Bank – Subject-Wise Practice',
    description: 'Explore DGCA subject-wise practice for Air Regulations, Meteorology, Navigation and Technical subjects.',
    images: ['/og-image.jpg'],
  },
}

export default function SubjectTestsLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/subject-tests',
    name: 'DGCA Question Bank – Subject-Wise Practice',
    description: 'Explore DGCA subject-wise practice for Air Regulations, Meteorology, Navigation and Technical subjects.',
    breadcrumbItems: [['Home', '/'], ['DGCA Subject Practice', '/subject-tests']],
  })

  return (
    <>
      <JsonLd id="subject-tests-webpage-schema" schema={schema} />
      {children}
    </>
  )
}
