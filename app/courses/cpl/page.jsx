import { SubjectTestsPage } from '@/app/subject-tests/page'
import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'DGCA CPL Exam Preparation – Free Online Practice',
  description: 'Practise DGCA CPL subjects, including Air Regulations, Meteorology, Navigation and Technical subjects.',
  alternates: { canonical: 'https://www.dgcaexam.com/courses/cpl' },
  openGraph: {
    title: 'DGCA CPL Exam Preparation – Free Online Practice',
    description: 'Practise DGCA CPL subjects, including Air Regulations, Meteorology, Navigation and Technical subjects.',
    url: 'https://www.dgcaexam.com/courses/cpl',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGCA CPL Exam Preparation – Free Online Practice',
    description: 'Practise DGCA CPL subjects, including Air Regulations, Meteorology, Navigation and Technical subjects.',
    images: ['/og-image.jpg'],
  },
}

const CPL_SUBJECTS = [
  { name: 'Air Regulations' },
  { name: 'Meteorology' },
  { name: 'Navigation' },
  { name: 'Technical General' },
  { name: 'Radio Telephony' },
]

export default function CplPage() {
  const schema = getWebPageSchema({
    path: '/courses/cpl',
    name: 'DGCA CPL Exam Preparation – Free Online Practice',
    description: 'Practise DGCA CPL subjects, including Air Regulations, Meteorology, Navigation and Technical subjects.',
    breadcrumbItems: [['Home', '/'], ['CPL Exam Preparation', '/courses/cpl']],
  })

  return (
    <>
      <JsonLd id="cpl-webpage-schema" schema={schema} />
      <SubjectTestsPage courseSubjectDefinitions={CPL_SUBJECTS} pageTitle="CPL" />
    </>
  )
}
