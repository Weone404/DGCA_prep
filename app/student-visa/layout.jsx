import JsonLd from '@/components/JsonLd'
import { getWebPageSchema } from '@/lib/public-schema'

export const metadata = {
  title: 'Student Visa Planning Guide',
  description: 'Explore USA student visa preparation, application documents, admission letters and interview guidance.',
  alternates: { canonical: 'https://www.dgcaexam.com/student-visa' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Student Visa Planning Guide',
    description: 'Explore USA student visa preparation, application documents, admission letters and interview guidance.',
    url: 'https://www.dgcaexam.com/student-visa',
    siteName: 'DGCAExam.com',
    locale: 'en_IN',
    type: 'website',
    images: ['/og-image.jpg'],
  },
}
export default function StudentVisaLayout({ children }) {
  const schema = getWebPageSchema({
    path: '/student-visa',
    name: 'Student Visa Planning Guide',
    description: 'Explore USA student visa preparation, application documents, admission letters and interview guidance.',
    breadcrumbItems: [['Home', '/'], ['Student Visa', '/student-visa']],
  })

  return (
    <>
      <JsonLd id="student-visa-webpage-schema" schema={schema} />
      {children}
    </>
  )
}
