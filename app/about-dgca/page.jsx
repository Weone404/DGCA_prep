import Link from 'next/link'
import AppShell from '@/components/AppShell'
import JsonLd from '@/components/JsonLd'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'What Is DGCA Exam? Full Form, Subjects & Pilot Exam Guide',
  description: 'Learn the DGCA full form, purpose of pilot examinations, eligibility, subjects and how to prepare with free online practice tests.',
  alternates: { canonical: 'https://www.dgcaexam.com/about-dgca' },
  keywords: ['what is DGCA exam', 'DGCA full form', 'DGCA pilot exam', 'DGCA exam for pilot', 'DGCA CPL'],
  openGraph: {
    title: 'What Is DGCA Exam? Full Form, Subjects & Pilot Exam Guide',
    description: 'Learn the DGCA full form, purpose of pilot examinations, eligibility, subjects and how to prepare with free online practice tests.',
    url: 'https://www.dgcaexam.com/about-dgca',
    siteName: 'DGCA Exam Prep',
    images: ['/og-image.jpg'],
    locale: 'en_IN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is DGCA Exam? Full Form, Subjects & Pilot Exam Guide',
    description: 'Learn the DGCA full form, purpose of pilot examinations, eligibility, subjects and how to prepare with free online practice tests.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  ['What is the full form of DGCA?', 'DGCA stands for the Directorate General of Civil Aviation.'],
  ['What is a DGCA exam?', 'A DGCA exam is a category-specific Flight Crew licensing examination or assessment process in India. The exact subject and format depend on the licence category and current official instructions.'],
  ['What subjects can DGCA pilot examinations cover?', 'Preparation commonly includes Air Navigation, Aviation Meteorology, Air Regulations, Technical General and, where applicable, aircraft-specific Technical Specific material.'],
  ['What is the difference between PPL, CPL and ATPL?', 'PPL is a private-pilot licence, CPL is a commercial-pilot licence, and ATPL is an airline transport-pilot licence. They have separate eligibility, training and licence requirements.'],
  ['What is a DGCA computer number?', 'A DGCA computer number is a candidate identifier used for the DGCA Pariksha Flight Crew examination process. Only an officially approved number should be used for examination applications.'],
  ['Where can I practise DGCA subjects?', 'DGCAExam.com offers free subject-wise practice and mock tests. Optional premium study notes and personalised lectures are available separately.'],
]

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dgcaexam.com/about-dgca#webpage',
      url: 'https://www.dgcaexam.com/about-dgca',
      name: 'What Is the DGCA Exam? A Guide for Aspiring Pilots',
      description: 'DGCA full form, role, Flight Crew examinations, licence categories and preparation overview.',
      isPartOf: { '@id': 'https://www.dgcaexam.com/#website' },
      about: { '@id': 'https://www.dgcaexam.com/#organization' },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.dgcaexam.com/' },
        { '@type': 'ListItem', position: 2, name: 'About DGCA', item: 'https://www.dgcaexam.com/about-dgca' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.dgcaexam.com/about-dgca#faq',
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

export default function AboutDgcaPage() {
  return (
    <AppShell title="About DGCA">
      <JsonLd id="about-dgca-schema" schema={aboutPageSchema} />
      <article className="about-dgca-content mx-auto max-w-4xl py-4 text-slate-900 dark:text-slate-100">
        <header className="border-b border-line pb-8 dark:border-slate-700">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Pilot training in India</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            What Is the DGCA Exam? A Guide for Aspiring Pilots
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            DGCA is the Directorate General of Civil Aviation, India&apos;s civil aviation regulator. DGCA Flight Crew examinations assess category-specific aviation knowledge, rules and technical understanding in the pilot licensing process.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            DGCAExam.com is an independent educational preparation platform. It is not the DGCA government website and does not issue licences or examination results.
          </p>
        </header>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">What is the DGCA exam?</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            The DGCA examination process covers assessments associated with Indian Flight Crew licences and related aviation categories. The exact subject list, format and application process depend on PPL, CPL, ATPL or another applicable route.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            Preparation commonly involves applicable rules, navigation, meteorology, aircraft systems and operating concepts. It should be combined with the separate medical, training, flight experience and licence application requirements.
          </p>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">PPL, CPL and ATPL</h2>
          <div className="mt-5 space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Private Pilot Licence (PPL)</h3>
              <p className="mt-2 text-base leading-7 text-muted">A PPL covers private flying rather than commercial piloting. Its academic, medical and examination requirements are separate from those of a CPL.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Commercial Pilot Licence (CPL)</h3>
              <p className="mt-2 text-base leading-7 text-muted">A CPL is a commercial-pilot licence route that combines category-specific theory examinations, medical fitness, flight experience and licence documentation.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Airline Transport Pilot Licence (ATPL)</h3>
              <p className="mt-2 text-base leading-7 text-muted">An ATPL is the licence category for airline transport pilot responsibilities and is subject to category-specific experience, training and licence requirements.</p>
            </div>
          </div>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">Common DGCA examination subjects</h2>
          <div className="mt-5 space-y-6">
            <div><h3 className="text-lg font-semibold">Air Navigation</h3><p className="mt-2 text-base leading-7 text-muted">Charts, navigation systems, flight planning concepts and numerical calculations with consistent units.</p></div>
            <div><h3 className="text-lg font-semibold">Aviation Meteorology</h3><p className="mt-2 text-base leading-7 text-muted">Atmospheric conditions, weather observations and forecasts, report interpretation and flight-weather concepts.</p></div>
            <div><h3 className="text-lg font-semibold">Air Regulations</h3><p className="mt-2 text-base leading-7 text-muted">Applicable aviation rules, licensing, operating guidance and official Indian publications for the candidate&apos;s category.</p></div>
            <div><h3 className="text-lg font-semibold">Technical General</h3><p className="mt-2 text-base leading-7 text-muted">General aircraft principles, aerodynamics, systems, engines and instruments.</p></div>
            <div><h3 className="text-lg font-semibold">Technical Specific</h3><p className="mt-2 text-base leading-7 text-muted">Aircraft-type-specific material governed by the applicable category and aircraft documentation.</p></div>
          </div>
          <p className="mt-5 text-base leading-7 text-muted">
            The exact subject list must be confirmed in the applicable current CAR, DGCA notice or Flight Crew User Manual. These subject areas are preparation categories, not a claim that every subject applies to every licence.
          </p>
          <Link href="/blog/dgca-exam-subjects-and-syllabus" prefetch={false} className="mt-4 inline-block font-semibold text-brand hover:underline">
            Review DGCA subjects, syllabus and study resources
          </Link>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">Eligibility, registration and computer number</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Eligibility is stage-specific. Examination registration and computer-number approval are separate from flying training and final licence issuance. Academic qualifications, age, medical fitness and experience must be checked for the applicable licence category.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            A DGCA computer number is a candidate identifier in the DGCA Pariksha Flight Crew examination process. It does not by itself prove licence eligibility or replace a medical or flight-experience requirement.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/blog/dgca-cpl-eligibility" prefetch={false} className="font-semibold text-brand hover:underline">CPL eligibility and qualification guide</Link>
            <Link href="/blog/dgca-computer-number" prefetch={false} className="font-semibold text-brand hover:underline">Computer-number process guide</Link>
          </div>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">Examination fees and pattern</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Examination fees and format depend on the applicable service and category. Current official information should be checked before payment or planning. Exact questions, duration, marking and passing requirements must not be inferred from an academy summary.
          </p>
          <Link href="/blog/dgca-exam-pattern-and-passing-marks" prefetch={false} className="mt-4 inline-block font-semibold text-brand hover:underline">
            Review DGCA exam fees and pattern status
          </Link>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">How to prepare for DGCA exams</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Confirm the category and official scope before studying. Divide preparation by subject, learn concepts before memorising answers, show working for calculations and keep an error log for repeated mistakes.
          </p>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-7 text-muted">
            <li>Check the current DGCA or Pariksha source for the applicable category.</li>
            <li>Create separate navigation, meteorology, regulation and technical study blocks.</li>
            <li>Practise calculations with correct units and intermediate working.</li>
            <li>Use spaced revision and mixed practice to find weak areas.</li>
            <li>Take mock tests after concept study and review every mistake.</li>
          </ol>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/blog/how-to-prepare-for-dgca-exam" prefetch={false} className="font-semibold text-brand hover:underline">Read the DGCA preparation and study-plan guide</Link>
            <Link href="/blog/dgca-exam-question-papers" prefetch={false} className="font-semibold text-brand hover:underline">Try original DGCA practice questions</Link>
          </div>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">Free DGCA practice and optional premium resources</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            DGCAExam.com offers free examination practice through subject-wise tests and mock tests. Optional premium study notes and personalised lectures may be available separately. Existing registration requirements, prices and access conditions remain unchanged.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/mock-tests" prefetch={false} className="font-semibold text-brand hover:underline">Free DGCA mock tests</Link>
            <Link href="/subject-tests" prefetch={false} className="font-semibold text-brand hover:underline">Subject-wise practice</Link>
            <Link href="/courses/cpl" prefetch={false} className="font-semibold text-brand hover:underline">CPL preparation</Link>
            <Link href="/courses/atpl" prefetch={false} className="font-semibold text-brand hover:underline">ATPL preparation</Link>
          </div>
        </section>

        <section className="border-b border-line py-8 dark:border-slate-700">
          <h2 className="font-display text-2xl font-semibold">Official reference sources</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
            <li><a href="https://www.dgca.gov.in/" rel="noopener noreferrer" target="_blank" className="font-semibold text-brand hover:underline">DGCA official website</a></li>
            <li><a href="https://pariksha.dgca.gov.in/" rel="noopener noreferrer" target="_blank" className="font-semibold text-brand hover:underline">DGCA Pariksha Flight Crew examination portal</a></li>
            <li><a href="https://pariksha.dgca.gov.in/Form/PLT_FAQs" rel="noopener noreferrer" target="_blank" className="font-semibold text-brand hover:underline">DGCA Pariksha Flight Crew FAQs</a></li>
            <li><a href="https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=1A745E291DDC1E1BDC7FD70AEC52B711" rel="noopener noreferrer" target="_blank" className="font-semibold text-brand hover:underline">Flight Crew syllabus reference to CAR, Section 7, Series B</a></li>
          </ul>
        </section>

        <section className="py-8">
          <h2 className="font-display text-2xl font-semibold">Frequently asked questions</h2>
          <div className="mt-5 divide-y divide-line rounded-xl2 border border-line bg-white dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {question}
                    <span aria-hidden="true" className="mt-1 shrink-0 text-brand transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-base leading-7 text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </article>
    </AppShell>
  )
}
