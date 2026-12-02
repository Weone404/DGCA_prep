import { createPost, CATEGORIES } from './_shared'

export default createPost({
  title: 'DGCA Examination Fees and Booking Guide',
  seoTitle: 'DGCA Exam Fees and Booking: Regular & On-Demand Guide',
  slug: 'dgca-exam-pattern-and-passing-marks',
  excerpt:
    'Understand the regularly stated DGCA examination fees, regular and on-demand booking categories, payment steps and how to verify the current examination pattern.',
  coverImage: '/blog/dgca-exam-pattern-and-passing-marks.webp',
  coverMotif: 'gauge',
  category: CATEGORIES.exams.slug,
  keywords: [
    'dgca exam fees',
    'dgca exam pattern',
    'DGCA passing marks',
    'DGCA regular examination fee',
    'DGCA on-demand examination fee',
  ],
  publishedDate: '2026-08-31',
  modifiedDate: '2026-12-01',
  content: {
    intro:
      'The DGCA Flight Crew FAQ states a regular examination fee of Rs. 2,500 per paper and an Online On Demand Examination fee of Rs. 5,000. Question count, duration, marking and category-specific passing marks should be checked against the applicable current CAR and examination instructions.',
    keyFacts: [
      ['Regular Flight Crew examination', 'Rs. 2,500 per paper'],
      ['Online On Demand Examination', 'Rs. 5,000'],
      ['Payment reference', 'BharatKosh'],
      ['Fee for different papers', 'Calculate by the actual number of papers booked'],
      ['On-demand status', 'On-demand category and applicability must be confirmed'],
      ['Exam pattern', 'Use current CAR Section 7 and DGCA examination notice'],
      ['Passing marks', 'Verify the applicable category before quoting a pass mark'],
    ],
    sections: [
      {
        heading: 'How much does a DGCA examination cost?',
        paragraphs: [
          'FAQ No. 56 on page 6 of the official DGCA Flight Crew FAQ states that a regular Flight Crew Licence online examination costs Rs. 2,500 per paper. The same FAQ states that an Online On Demand Examination costs Rs. 5,000.',
          'The fee is a per-paper or examination-service amount stated in the official FAQ. It does not include private coaching, mock tests, travel, medicals, flight training or any licence-issue cost. Always verify the current fee through DGCA Pariksha before booking.',
        ],
        table: {
          headers: ['Examination type', 'Official FAQ fee', 'How to calculate'],
          rows: [
            ['Regular examination', 'Rs. 2,500 per paper', 'Multiply Rs. 2,500 by the number of papers or applications you successfully book'],
            ['Online On Demand Examination', 'Rs. 5,000', 'Confirm the applicable on-demand category and number of services before payment'],
          ],
          caption: 'Page 6, FAQ 56 of the official Flight Crew FAQ, subject to current applicability and official fee instructions.',
        },
      },
      {
        heading: 'Regular examination versus Online On Demand Examination',
        paragraphs: [
          'A regular examination and an Online On Demand Examination have different fees in the official FAQ. The FAQ does not itself describe the complete eligibility or scheduling process for every on-demand category.',
          'Use the current DGCA Pariksha notice and Flight Crew User Manual to confirm whether the on-demand option is available for the candidate’s category and whether it applies to the same paper or a distinct examination service.',
        ],
        table: {
          headers: ['Comparison', 'Regular examination', 'Online On Demand Examination'],
          rows: [
            ['Official FAQ fee', 'Rs. 2,500 per paper', 'Rs. 5,000'],
            ['Category availability', 'Check the current notice for the applicable Flight Crew examination', 'Check current on-demand instructions and candidate eligibility'],
            ['Booking process', 'Through DGCA Pariksha', 'Through DGCA Pariksha under the applicable on-demand procedure'],
            ['Schedule', 'Check the current official examination notice', 'Check the current official on-demand instructions'],
          ],
        },
      },
      {
        heading: 'Worked examination-fee calculations',
        paragraphs: [
          'The examples below assume only the fee stated in FAQ 56. They do not imply that every CPL or other candidate must take a fixed number of papers.',
        ],
        table: {
          headers: ['Illustrative example', 'Calculation', 'Assumed DGCA fee'],
          rows: [
            ['One regular paper', '1 × Rs. 2,500', 'Rs. 2,500'],
            ['Three regular papers', '3 × Rs. 2,500', 'Rs. 7,500'],
            ['Five regular papers', '5 × Rs. 2,500', 'Rs. 12,500'],
            ['Two retakes, if payable as regular paper applications', '2 × Rs. 2,500', 'Rs. 5,000'],
            ['One on-demand service', '1 × Rs. 5,000', 'Rs. 5,000'],
          ],
          caption: 'Use these examples only after confirming the number of papers, the type of examination and the current official fee.',
        },
        example: {
          title: 'Calculate a mixed fee only after the application category is known',
          given: [
            'Three regular papers at Rs. 2,500 each',
            'One on-demand service at Rs. 5,000',
            'No private coaching or travel costs included',
          ],
          working: [
            ['Regular applications', '3 × Rs. 2,500 = Rs. 7,500'],
            ['On-demand service', '1 × Rs. 5,000 = Rs. 5,000'],
            ['Combined official examination fee', 'Rs. 7,500 + Rs. 5,000 = Rs. 12,500'],
          ],
          answer: 'The assumed total is Rs. 12,500. It is not a general CPL fee estimate because the paper count and on-demand applicability are category-specific.',
        },
      },
      {
        heading: 'What happens if BharatKosh deducts fees but the exam form is not received?',
        paragraphs: [
          'FAQ No. 57 on page 6 explains that successfully submitted examination applications are received by the CEO for scrutiny and that candidates then receive a Roll Number after scrutiny.',
          'For a successful transaction where the examination form was not submitted successfully, the FAQ directs the candidate to apply for a refund under the procedure in Flight Crew User Manual, Chapter 9 – Refund of application fee.',
          'A failed payment, an incomplete form and a successful form submission are different states. The candidate should retain transaction details and follow the latest refund procedure rather than assuming that every unsuccessful booking is automatically refunded.',
        ],
        steps: [
          ['Confirm the transaction state', 'Check the BharatKosh payment record and the DGCA Pariksha application status.'],
          ['Confirm whether the form was submitted', 'FAQ 57 distinguishes successful form submission from a successful payment alone.'],
          ['Retain evidence', 'Keep the transaction reference, screenshots, candidate ID and official form status.'],
          ['Follow the current refund chapter', 'Use Chapter 9 of the current Flight Crew User Manual for a successful-payment/unsuccessful-form situation.'],
          ['Do not duplicate payment unnecessarily', 'Contact the DGCA help desk or follow the current help procedure if the status is unclear.'],
        ],
        links: [
          {
            label: 'DGCA computer number guide',
            href: '/blog/dgca-computer-number',
            description: 'Review the existing computer-number and Pariksha process guide.',
          },
        ],
      },
      {
        heading: 'What is the DGCA examination pattern?',
        paragraphs: [
          'The exact examination pattern is category-specific. The official FAQ points candidates to CAR Section 7 and applicable CAR provisions, but it does not provide a complete question-count, duration or marking table in the same fee answers.',
          'The public notice announcing the latest Flight Crew User Manual does not itself provide the complete manual or establish pattern details. Until the applicable current CAR and examination instructions are retrieved, do not infer that every PPL, CPL or ATPL paper uses the same question count or time.',
        ],
        table: {
          headers: ['Pattern item', 'Status', 'Source required'],
          rows: [
            ['Question format', 'Category-specific; verify', 'Latest CAR Section 7 and current examination instructions'],
            ['Number of questions', 'Not established in the sources retrieved here', 'Applicable CAR Part I, G, M, L or category-specific provision'],
            ['Duration', 'Not established in the sources retrieved here', 'Current examination notice or User Manual'],
            ['Marks per question', 'Not established in the sources retrieved here', 'Current applicable official examination document'],
            ['Negative marking', 'Not established in the sources retrieved here', 'Current applicable official instructions'],
            ['Passing mark', 'Not established in the sources retrieved here', 'Applicable official CAR or result rule'],
            ['Paper validity', 'Not established in the sources retrieved here', 'Applicable current CAR and licence-application instructions'],
          ],
        },
      },
      {
        heading: 'Passing marks and retakes',
        paragraphs: [
          'No general passing percentage is stated in the official fee FAQ answers. A pass mark, negative-marking rule or retake rule must be verified separately for the examination category.',
          'Retake fees should not be assumed without confirming the category and booking type. A second regular paper application may require another Rs. 2,500 payment as shown in the official fee example, but this does not prove that every failure or examination category follows the same process.',
        ],
        list: [
          'Confirm the passing criterion from the applicable CAR or current official notice.',
          'Check whether marks, grades or sub-criteria differ by category.',
          'Check the official result-history and portal process for already-cleared papers.',
          'Verify whether a retake uses the regular fee or another category-specific fee.',
          'Keep receipts and result records until the licence application accepts them.',
        ],
      },
      {
        heading: 'Common fee and application mistakes',
        list: [
          'Assuming the regular fee applies to every on-demand or category-specific service.',
          'Calculating fees for a fixed number of papers without confirming your category.',
          'Submitting an exam application after checking the price but before confirming the current instructions.',
          'Paying twice when a transaction and application status are still unresolved.',
          'Treating a successful payment as evidence that the form was submitted.',
          'Expecting a refund when the FAQ says the form was successfully submitted and is under CEO scrutiny.',
          'Using an old refund or fee notice after a newer User Manual or notice has superseded it.',
        ],
      },
      {
        heading: 'Prepare for DGCA examinations without assuming the pattern',
        paragraphs: [
          'Use current official scope first. Then practise by topic and under only the confirmed category-specific time and format. This avoids planning a revision strategy around a question count or pass mark that may not apply.',
        ],
        steps: [
          ['Confirm the category', 'Check PPL, CPL, ATPL, conversion and any separate oral or practical examination.'],
          ['Confirm the fee type', 'Use regular or on-demand pricing only after checking the current Pariksha service.'],
          ['Confirm the applicable pattern', 'Use the latest CAR, official notice and Flight Crew User Manual.'],
          ['Use subject practice', 'Build concept understanding with current subject-wise practice.'],
          ['Use mock tests appropriately', 'Use mock tests to practise accuracy and timing once the actual format is confirmed.'],
          ['Keep application records', 'Store payment, form and result evidence.'],
        ],
        links: [
          {
            label: 'Free mock tests',
            href: '/mock-tests',
            description: 'Use existing free DGCA preparation practice.',
          },
          {
            label: 'Subject-wise practice',
            href: '/subject-tests',
            description: 'Use existing subject-wise practice resources.',
          },
          {
            label: 'CPL preparation',
            href: '/courses/cpl',
            description: 'Open the existing CPL resource page.',
          },
          {
            label: 'ATPL preparation',
            href: '/courses/atpl',
            description: 'Open the existing ATPL resource page.',
          },
          {
            label: 'DGCA eligibility guide',
            href: '/blog/dgca-cpl-eligibility',
            description: 'Review the existing DGCA eligibility and qualification article.',
          },
          {
            label: 'DGCA subjects and syllabus',
            href: '/blog/dgca-exam-subjects-and-syllabus',
            description: 'Review the source-supported subject and book guide.',
          },
          {
            label: 'DGCA exam question papers',
            href: '/blog/dgca-exam-question-papers',
            description: 'Review original educational practice questions; not official past papers.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the regular Flight Crew Licence online examination fee stated in FAQ No. 56?',
        options: ['Rs. 5,000 per paper', 'Rs. 1,000 per paper', 'Rs. 2,500 per paper', 'No fee is stated'],
        answer: 2,
        explanation: 'FAQ No. 56 on page 6 states Rs. 2,500 per paper for a regular Flight Crew Licence online examination.',
      },
      {
        question: 'What fee does FAQ No. 56 state for an Online On Demand Examination?',
        options: ['Rs. 7,500', 'Rs. 5,000', 'Rs. 2,500', 'The FAQ does not mention a fee'],
        answer: 1,
        explanation: 'The official FAQ states Rs. 5,000 for an Online On Demand Examination.',
      },
      {
        question: 'A candidate successfully pays for three regular papers. What assumed official fee is calculated?',
        options: ['Rs. 12,500', 'Rs. 5,000', 'Rs. 10,000', 'Rs. 7,500'],
        answer: 3,
        explanation: 'Three regular papers at Rs. 2,500 each give 3 × Rs. 2,500 = Rs. 7,500, assuming the three applications are applicable and successfully booked.',
      },
      {
        question: 'What should happen after a successful payment when the examination form was not submitted successfully?',
        options: [
          'Assume the Roll Number will still be issued.',
          'Book another paper immediately without checking.',
          'Apply for a refund under the procedure in the current Flight Crew User Manual, Chapter 9.',
          'The FAQ guarantees an automatic refund.',
        ],
        answer: 2,
        explanation: 'FAQ No. 57 directs candidates with a successful transaction but unsuccessful form submission to apply for a refund according to the procedure in FC User Manual Chapter 9.',
      },
    ],
    faqs: [
      [
        'How much does a DGCA examination cost?',
        'FAQ No. 56 states Rs. 2,500 per paper for a regular Flight Crew Licence online examination and Rs. 5,000 for an Online On Demand Examination. Check current applicability before payment.',
      ],
      [
        'What is the regular DGCA examination fee per paper?',
        'The official FAQ states Rs. 2,500 per paper.',
      ],
      [
        'What is an Online On Demand Examination?',
        'It is a separate on-demand examination category or service with a stated FAQ fee of Rs. 5,000. The current notice and User Manual determine applicability and procedure.',
      ],
      [
        'What is the DGCA examination pattern?',
        'The pattern must be verified by examination category through the applicable CAR and current DGCA notice or User Manual. The fee FAQ does not establish question counts or duration for every category.',
      ],
      [
        'What are the DGCA passing marks?',
        'No general pass mark is stated in the fee FAQ answers. Check the current applicable CAR or examination instruction for the specific category.',
      ],
      [
        'Is there negative marking?',
        'Negative marking is not established by FAQ 56 or FAQ 57. Check the current applicable official examination instructions before planning your attempt.',
      ],
      [
        'What happens if an examination payment fails or the form is not submitted?',
        'FAQ 57 distinguishes successful form submission from payment alone. If payment succeeds but the form is not submitted, apply for a refund according to the current Flight Crew User Manual Chapter 9.',
      ],
      [
        'Where can students practise for DGCA examinations?',
        'Use existing free subject-wise practice and mock tests on DGCAExam.com. Platform practice is educational and is not an official DGCA past-paper archive.',
      ],
    ],
  },
  sources: [
    ['DGCA Pariksha — Flight Crew FAQs', 'https://pariksha.dgca.gov.in/Form/PLT_FAQs'],
    ['Official Flight Crew FAQ PDF — Page 6, FAQ 56 and FAQ 57', 'https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=01BA8FB2105DBF5FA48E2F8D89E1E054'],
    ['DGCA Pariksha — Flight Crew portal', 'https://pariksha.dgca.gov.in/home'],
    ['DGCA — official website', 'https://www.dgca.gov.in/'],
  ],
  related: [
    'dgca-cpl-eligibility',
    'dgca-computer-number',
    'dgca-exam-subjects-and-syllabus',
  ],
})
