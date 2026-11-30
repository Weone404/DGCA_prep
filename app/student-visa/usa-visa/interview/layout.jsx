import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'USA Student Visa Interview Preparation',
  description: 'Review common USA student visa interview questions and preparation tips.',
  alternates: { canonical: 'https://www.dgcaexam.com/student-visa/usa-visa/interview' },
  robots: { index: true, follow: true },
}

export default function VisaInterviewLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/student-visa/usa-visa/interview',
    name: 'USA Student Visa Interview Preparation',
    description: 'Review common USA student visa interview questions and preparation tips.',
    breadcrumbItems: [['Home', '/'], ['Student Visa', '/student-visa'], ['USA Interview', '/student-visa/usa-visa/interview']],
  })

  return (
    <>
      <JsonLd id="visa-interview-webpage-schema" schema={schema} />
      {children}
    </>
  )
}
