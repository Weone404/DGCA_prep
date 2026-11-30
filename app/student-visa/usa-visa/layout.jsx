import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'USA Student Visa Guide',
  description: 'Learn about USA student visa application documents, supporting letters and interview preparation.',
  alternates: { canonical: 'https://www.dgcaexam.com/student-visa/usa-visa' },
  robots: { index: true, follow: true },
}

export default function UsaVisaLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/student-visa/usa-visa',
    name: 'USA Student Visa Guide',
    description: 'Learn about USA student visa application documents, supporting letters and interview preparation.',
    breadcrumbItems: [['Home', '/'], ['Student Visa', '/student-visa'], ['USA Student Visa', '/student-visa/usa-visa']],
  })

  return (
    <>
      <JsonLd id="usa-visa-webpage-schema" schema={schema} />
      {children}
    </>
  )
}
