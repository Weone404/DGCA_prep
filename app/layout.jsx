import './globals.css'
import { Inter, Poppins } from 'next/font/google'
import { AuthProvider } from '@/lib/auth-context'
import { ThemeProvider } from '@/components/ThemeProvider'
import ChunkErrorReload from '@/components/ChunkErrorReload'
import DeferredTools from '@/components/DeferredTools'
import JsonLd from '@/components/JsonLd'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata = {
  metadataBase: new URL('https://www.dgcaexam.com'),
  title: 'DGCAExam.com | DGCA Exam Preparation',
  description: 'Prepare for DGCA examinations with free practice questions, subject-wise preparation and mock tests, plus premium study notes and personalized lectures.',
  openGraph: {
    title: 'DGCAExam.com | DGCA Exam Preparation',
    description: 'Prepare for DGCA examinations with free practice questions, subject-wise preparation and mock tests, plus premium study notes and personalized lectures.',
    url: 'https://www.dgcaexam.com',
    siteName: 'DGCAExam.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DGCA Exam Prep for CPL and ATPL ground classes',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DGCAExam.com | DGCA Exam Preparation',
    description: 'Prepare for DGCA examinations with free practice questions, subject-wise preparation and mock tests, plus premium study notes and personalized lectures.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://www.dgcaexam.com/#organization',
      name: 'DGCAExam.com',
      alternateName: 'DGCA Exam Prep',
      url: 'https://www.dgcaexam.com/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.dgcaexam.com/Logo.webp',
      },
      description: 'DGCAExam.com is an online examination preparation platform for aviation students in India, providing free examination practice and optional premium study notes and personalized lectures.',
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.dgcaexam.com/#website',
      url: 'https://www.dgcaexam.com/',
      name: 'DGCAExam.com',
      description: 'Free DGCA examination practice and aviation education resources.',
      inLanguage: 'en-IN',
      publisher: { '@id': 'https://www.dgcaexam.com/#organization' },
    },
  ],
}

export default function RootLayout({ children }) {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'We One aviation'
  const appTagline = process.env.NEXT_PUBLIC_APP_TAGLINE || 'Learn From Home'
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@example.com'

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="msvalidate.01" content="1F7C41B04CBE48AC2023CD67D73ABC2F" />
        <JsonLd id="organization-website-schema" schema={organizationJsonLd} />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PWTTZQ65"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `,
        }} />
      </head>
      <body className={`${inter.variable} ${poppins.variable} bg-canvas text-ink transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100`}>
        <ChunkErrorReload />
        <div className="border-b border-line bg-canvas px-4 py-2 text-center text-xs text-muted transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          {appName} • {appTagline} • {supportEmail}
        </div>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <DeferredTools />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
