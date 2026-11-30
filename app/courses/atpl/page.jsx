import { SubjectTestsPage } from '@/app/subject-tests/page'
import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'DGCA ATPL Exam Preparation – Subject-Wise Practice',
  description: 'Practise DGCA ATPL subjects with Meteorology, Radio and Navigation question sets.',
  alternates: { canonical: 'https://www.dgcaexam.com/courses/atpl' },
  openGraph: {
    title: 'DGCA ATPL Exam Preparation – Subject-Wise Practice',
    description: 'Practise DGCA ATPL subjects with Meteorology, Radio and Navigation question sets.',
    url: 'https://www.dgcaexam.com/courses/atpl',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGCA ATPL Exam Preparation – Subject-Wise Practice',
    description: 'Practise DGCA ATPL subjects with Meteorology, Radio and Navigation question sets.',
    images: ['/og-image.jpg'],
  },
}

const ATPL_SUBJECTS = [
  { name: 'Meteorology' },
  { name: 'Radio', sourceNames: ['Radio Telephony'], testNames: ['Radio Telephony'] },
  { name: 'Instrument', sourceNames: ['Instrument Navigation'], testNames: ['Instrument Navigation'] },
]

export default function AtplPage() {
  const schema = getWebPageSchema({
    path: '/courses/atpl',
    name: 'DGCA ATPL Exam Preparation – Subject-Wise Practice',
    description: 'Practise DGCA ATPL subjects with Meteorology, Radio and Navigation question sets.',
    breadcrumbItems: [['Home', '/'], ['ATPL Exam Preparation', '/courses/atpl']],
  })

  return (
    <>
      <JsonLd id="atpl-webpage-schema" schema={schema} />
      <SubjectTestsPage courseSubjectDefinitions={ATPL_SUBJECTS} pageTitle="ATPL" />
    </>
  )
}
