import DashboardPage from './dashboard/page'
import JsonLd from '@/components/JsonLd'

export const metadata = {
  title: 'DGCA Exam Preparation – Free Practice & Mock Tests',
  description:
    'Prepare for DGCA exams online with free practice questions, subject-wise preparation and mock tests. Access premium study notes and personalized lectures.',
  alternates: {
    canonical: 'https://www.dgcaexam.com/',
  },
  openGraph: {
    title: 'DGCA Exam Preparation – Free Practice & Mock Tests',
    description:
      'Prepare for DGCA exams online with free practice questions, subject-wise preparation and mock tests. Access premium study notes and personalized lectures.',
    url: 'https://www.dgcaexam.com/',
    siteName: 'DGCAExam.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DGCAExam.com DGCA exam preparation',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGCA Exam Preparation – Free Practice & Mock Tests',
    description:
      'Prepare for DGCA exams online with free practice questions, subject-wise preparation and mock tests. Access premium study notes and personalized lectures.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  const homepageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.dgcaexam.com/#webpage',
    url: 'https://www.dgcaexam.com/',
    name: 'DGCA Exam Preparation – Free Practice & Mock Tests',
    description: 'Prepare for DGCA exams online with free practice questions, subject-wise preparation and mock tests.',
    isPartOf: { '@id': 'https://www.dgcaexam.com/#website' },
    about: { '@id': 'https://www.dgcaexam.com/#organization' },
    inLanguage: 'en-IN',
  }

  return (
    <>
      <JsonLd id="homepage-schema" schema={homepageSchema} />
      <DashboardPage />
    </>
  )
}
