import { createPost, CATEGORIES } from './_shared'

export default createPost({
  title: 'DGCA Exam Subjects and Syllabus: CPL, ATPL and PPL Study Guide',
  seoTitle: 'DGCA Exam Syllabus, Subjects & Recommended Study Books',
  slug: 'dgca-exam-subjects-and-syllabus',
  excerpt:
    'Explore the DGCA exam syllabus, subject-wise preparation, official recommended study books and free practice tests for aspiring pilots in India.',
  coverImage: '/blog/dgca-exam-subjects-and-syllabus.webp',
  coverMotif: 'subjects',
  category: CATEGORIES.exams.slug,
  keywords: [
    'dgca exam syllabus',
    'dgca exam books',
    'dgca exam subjects',
    'dgca exam syllabus books',
    'books for dgca exam',
  ],
  publishedDate: '2026-08-31',
  modifiedDate: '2026-12-01',
  content: {
    intro:
      'The DGCA syllabus is category-specific. A current Flight Crew syllabus reference directs candidates to the latest CAR, Section 7, Series B. DGCA’s separate three-page study-material list identifies PPL, CPL and ATPL subject areas and reference books, while explaining that candidates must use the relevant CAR topics for their licence category.',
    keyFacts: [
      ['Current syllabus authority', 'Latest CAR, Section 7, Series B'],
      ['PPL, CPL and ATPL', 'Study-material categories are separate'],
      ['Official book list', 'Three-page DGCA Pariksha reference document'],
      ['CPL navigation', 'Trevor Thom, Oxford, Nordian and other listed references'],
      ['CPL/ATPL Technical General', 'Aircraft, aerodynamics, airframe and powerplant references'],
      ['ATPL navigation and weather', 'Separate groups for Navigation, Meteorology, Radio Aids and Instruments'],
    ],
    sections: [
      {
        heading: 'What is the DGCA exam syllabus?',
        paragraphs: [
          'The official Flight Crew syllabus reference directs candidates to the latest CAR, Section 7, Series B. That CAR syllabus is the controlling source for the Flight Crew category, while the DGCA study-material list gives reference books for PPL, CPL and ATPL examinations.',
          'The DGCA document does not establish the same subject scope for every licence category. PPL composite subjects, CPL subjects and ATPL subjects are listed in separate groups. Candidates should identify their licence category and then read the relevant CAR topics before choosing a book or practice method.',
        ],
        links: [
          {
            label: 'Official Flight Crew syllabus reference',
            href: 'https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=1A745E291DDC1E1BDC7FD70AEC52B711',
            description: 'DGCA Pariksha reference directing Flight Crew candidates to the latest CAR, Section 7, Series B.',
          },
          {
            label: 'DGCA list of study material',
            href: 'https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=C9FAE7D86796081D3AA68DC41AF53315',
            description: 'Official three-page list of study material for PPL, CPL and ATPL examinations.',
          },
          {
            label: 'DGCA Pariksha Flight Crew portal',
            href: 'https://pariksha.dgca.gov.in/home',
            description: 'Check current notices and the Flight Crew User Manual.',
          },
        ],
      },
      {
        heading: 'DGCA Flight Crew subject mapping',
        paragraphs: [
          'The following mapping is based on the complete three-page DGCA study-material document. It identifies subject groups and representative reference books, not a complete unqualified topic syllabus.',
        ],
        table: {
          headers: ['Category', 'Official subject/reference groups', 'Where the material appears'],
          rows: [
            ['PPL composite', 'Air Law, Air Navigation, Air Regulations, Aviation Meteorology, Communications, PPL Technical General and other listed references', 'Study list, page 1'],
            ['CPL Air Navigation', 'General Navigation, Radio Navigation, Flight Instruments, Flight Performance and Planning, and Mass & Balance', 'Study list, page 2'],
            ['CPL Meteorology', 'Aviation Meteorology and meteorology references', 'Study list, page 2'],
            ['CPL/ATPL Air Regulations', 'Air Law, Air Regulations, Civil Aviation Requirements, ICAO publications and human-performance references', 'Study list, page 2'],
            ['ATPL Navigation', 'General Navigation, Flight Performance and Planning, Navigation and Operational Procedures', 'Study list, page 3'],
            ['ATPL Meteorology', 'Aviation Meteorology and meteorology references', 'Study list, page 3'],
            ['ATPL Radio Aids and Instruments', 'Aircraft General Knowledge, flight instruments, radio aids and radio-navigation references', 'Study list, page 3'],
            ['CPL/ATPL Technical General', 'Aircraft General Knowledge, Principle of Flight, Airframe and Systems, Electrics and Powerplant', 'Study list, page 3'],
          ],
          caption: 'The DGCA study list notes that candidates should refer to relevant CAR topics for their particular licence category.',
        },
      },
      {
        heading: 'PPL study subjects and reference material',
        paragraphs: [
          'Page 1 of the DGCA list identifies PPL study groups under “PPLG (composite)” and “PPL T (Tech. Gen.).” These entries cover PPL preparation, but the page does not replace the latest CAR for exact topic coverage or category rules.',
        ],
        table: {
          headers: ['PPL subject group', 'Materials listed by DGCA'],
          rows: [
            ['Air Law / Communications', 'Air Law — Oxford; Air Law and ATC Procedures — Nordian; Communications — Nordian'],
            ['Air Navigation', 'Air Navigation — Trevor Thom; Ground Studies for Pilots – Navigation — Underdown & Palmer; Private Pilot Test Guide — Jeppesen'],
            ['Air Regulations — historical DGCA study-list entries', 'Air Regulations — RK Bali; Aircraft Act 1934 — India; Aircraft Rules 1920, 1937, 1954 & 2003 — India; DGCA Civil Aviation Requirements; ICAO Annexes and Docs; AIP — India'],
            ['Meteorology', 'Aviation Law and Meteorology — Trevor Thom; Aviation Meteorology — IC Joshi; Basic Aviation Meteorology — G Kodanda Ram'],
            ['Flight planning and performance', 'Mass & Balance Flight Performance and Planning — Nordian; Flight Planning — Nordian; Flight Performance & Planning — Nordian'],
            ['PPL Technical General', 'Aircraft General Knowledge / Nordian; JAR ATPL & CPL Principles of Flight — Keith Williams; Powerplant; Principle of Flight; Airframe and Systems; Electrics; Instruments; Radio Navigation and Radio Aids'],
          ],
        },
        note:
          'The Act and Rules shown here are historical entries reproduced from the DGCA study-material list. The Bharatiya Vayuyan Adhiniyam, 2024 came into force on 1 January 2025 and re-enacts the former aviation framework. The Bharatiya Vayuyan Niyam, 2026 is scheduled to come into force on 1 January 2027. These entries do not prove that any examination syllabus or question distribution has changed.',
      },
      {
        heading: 'CPL Air Navigation study resources',
        paragraphs: [
          'For CPL Air Navigation, page 2 of the DGCA list identifies general navigation, radio navigation, flight instruments and performance/planning references. The listed titles provide study support; the CAR syllabus determines relevant topics.',
        ],
        table: {
          headers: ['CPL Navigation reference', 'Publisher / author identified by DGCA'],
          rows: [
            ['Air Navigation', 'Trevor Thom'],
            ['Aircraft General Knowledge 4', 'Oxford'],
            ['Flight Instrument and Automatic Flight Control Systems', 'David Harries'],
            ['Flight Performance & Planning 1', 'Oxford'],
            ['Flight Performance & Planning 2 (FP & M)', 'Oxford'],
            ['General Navigation – Navigation', 'Nordian'],
            ['Ground Studies for Pilots – Flight Instruments and Automatic Flight Control Systems', 'David Harris'],
            ['Ground Studies for Pilots – Navigation', 'Underdown & Palmer'],
            ['Ground Studies for Pilots – Radio Aids', 'Underdown & Cockburn'],
            ['Instrumentation — Aircraft General Knowledge', 'Nordian'],
            ['JAR ATPL & CPL General Navigation', 'Keith Williams'],
            ['JAR ATPL(A) and CPL(A) Instruments', 'Keith Williams'],
            ['Mass & Balance Flight Performance and Planning', 'Nordian'],
            ['Navigation – 2 Radio Navigation', 'Oxford'],
            ['Navigation for Pilot', 'J.E. Hitchcock'],
            ['Operational Procedures', 'Nordian'],
            ['Radio Navigation and Instrument Flying', 'Trevor Thom'],
          ],
        },
        links: [
          {
            label: 'DGCA subject and practice overview',
            href: '/subject-tests',
            description: 'Use existing subject-wise practice resources for general CPL preparation.',
          },
          {
            label: 'DGCA exam question papers',
            href: '/blog/dgca-exam-question-papers',
            description: 'Use original educational practice questions, not unofficial past papers.',
          },
        ],
      },
      {
        heading: 'CPL Meteorology study resources',
        paragraphs: [
          'The official CPL section lists five meteorology-oriented references. Their exact current editions should be confirmed directly with each publisher before use.',
        ],
        table: {
          headers: ['CPL Meteorology reference', 'Author / publisher identified by DGCA'],
          rows: [
            ['Aviation Meteorology', 'I.C. Joshi'],
            ['Ground Studies for Pilots – Meteorology', 'Underdown & Standen'],
            ['Meteorology', 'Nordian'],
            ['Meteorology', 'Oxford'],
            ['Meteorology for Pilot', 'Mike Wickson'],
          ],
        },
        links: [
          {
            label: 'FAA Aeronautical Information Manual — Meteorology',
            href: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_1.html',
            description: 'Supplementary U.S. weather reference; not DGCA Indian regulatory authority.',
          },
        ],
      },
      {
        heading: 'CPL and ATPL Air Regulations resources',
        paragraphs: [
          'Page 2 lists this shared Air Regulations category for both CPL and ATPL. Use the latest Indian legislation, DGCA Civil Aviation Requirements, AIP and ICAO material rather than treating a commercial explanation as regulatory authority.',
        ],
        table: {
          headers: ['Air Regulations reference', 'Issuer or author identified by DGCA'],
          rows: [
            ['Air Law', 'Oxford'],
            ['Air Regulations', 'R.K. Bali'],
            ['Air Law and ATC Procedures', 'Nordian'],
            ['Air Regulations for Pilots', 'V. Krishnan & A.K. Chopra'],
            ['Aircraft Act 1934 — historical reference', 'India; replaced by the Bharatiya Vayuyan Adhiniyam, 2024, effective 1 January 2025'],
            ['Aircraft Rules 1920, 1937, 1954 & 2003 — historical references', 'India; the Bharatiya Vayuyan Niyam, 2026 is scheduled to replace the Aircraft Rules, 1937 from 1 January 2027'],
            ['DGCA Civil Aviation Requirements', 'DGCA'],
            ['Human Performance & Limitations', 'Nordian'],
            ['Human Performance & Limitations', 'Oxford'],
            ['ICAO Annexes', 'ICAO'],
            ['ICAO Documents', 'ICAO'],
            ['AIP', 'India'],
          ],
        },
        note:
          'Use current legislation and savings/transitional provisions before describing the legal status of these historical entries. A change in the governing legislation does not by itself confirm a change to an examination syllabus.',
        links: [
          {
            label: 'DGCA official website',
            href: 'https://www.dgca.gov.in/',
            description: 'Locate current DGCA regulations and official publications.',
          },
          {
            label: 'DGCA Pariksha Flight Crew FAQ',
            href: 'https://pariksha.dgca.gov.in/Form/PLT_FAQs',
            description: 'Portal guidance must be read with the latest official manual and notices.',
          },
        ],
      },
      {
        heading: 'ATPL Navigation, Meteorology and Radio Aids',
        paragraphs: [
          'Page 3 separates ATPL Navigation, ATPL Meteorology and “Radio Aids & Instruments.” These are study-resource groups, not a promise that every title is mandatory or that CPL and ATPL have identical coverage.',
        ],
        table: {
          headers: ['ATPL subject group', 'Materials listed by DGCA'],
          rows: [
            ['ATPL Air Navigation', 'Flight Performance & Planning 1 and 2; Ground Studies for Pilots – Navigation; JAR ATPL & CPL General Navigation; Mass & Balance; Navigation – 1 General Navigation; Navigation for Pilot; Operational Procedures; Oxford Operational Procedures'],
            ['ATPL Meteorology', 'Aviation Meteorology; Ground Studies for Pilots – Meteorology; Meteorology — Nordian; Meteorology — Oxford; Meteorology for Pilot'],
            ['ATPL Radio Aids & Instruments', 'Aircraft General Knowledge 4; Avionics and Flight Management for the Professional Pilot — David Robson; flight instrument and automatic flight control references; Ground Studies for Pilots – Radio Aids; JAR ATPL(A) and CPL(A) Instruments; radio navigation and instrument-flying references'],
          ],
        },
      },
      {
        heading: 'CPL and ATPL Technical General',
        paragraphs: [
          'Page 3 groups Technical General references for both ATPL/CPL. The listed resources cover aircraft systems, principles of flight, structures, electrics and powerplant concepts.',
        ],
        table: {
          headers: ['Technical General reference', 'Publisher or author identified by DGCA'],
          rows: [
            ['Aircraft General Knowledge 1, 2 and 3', 'Oxford'],
            ['Airframe and Systems', 'Nordian'],
            ['Airframes and Systems — Aircraft General Knowledge', 'Nordian'],
            ['Electrics — Aircraft General Knowledge', 'Nordian'],
            ['JAR ATPL & CPL Principles of Flight', 'Keith Williams'],
            ['Powerplant — Aircraft General Knowledge', 'Nordian'],
            ['Principle of Flight', 'Nordian'],
            ['Principle of Flight', 'Oxford'],
          ],
        },
        links: [
          {
            label: 'NASA — What Is Drag?',
            href: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-drag/',
            description: 'Supplementary general aerodynamic reference.',
          },
          {
            label: 'NASA — What Is Lift?',
            href: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/',
            description: 'Supplementary general aerodynamic reference.',
          },
        ],
      },
      {
        heading: 'How to prepare for Air Navigation',
        steps: [
          ['Confirm the licence category', 'CPL and ATPL use separate navigation reference groups in the DGCA list.'],
          ['Use the latest CAR syllabus', 'The Flight Crew reference points to the latest CAR, Section 7, Series B; exact CAR topics control.'],
          ['Choose the relevant listed books', 'For CPL, compare the page-2 Air Navigation titles; for ATPL, use the page-3 ATPL Navigation titles.'],
          ['Practise with clear units', 'Show intermediate steps for time, distance, direction and performance calculations.'],
          ['Recheck the current edition', 'Confirm publication, edition and currency with the publisher or official source.'],
        ],
        links: [
          {
            label: 'Free subject practice',
            href: '/subject-tests',
            description: 'Use available subject-wise educational practice.',
          },
          {
            label: 'CPL preparation',
            href: '/courses/cpl',
            description: 'Open the existing CPL resource page.',
          },
        ],
      },
      {
        heading: 'How to prepare for Aviation Meteorology',
        steps: [
          ['Separate observations and forecasts', 'Study METAR/SPECI, TAF and other weather products as distinct information types.'],
          ['Use the category-specific list', 'CPL Meteorology and ATPL Meteorology have separate entries on pages 2 and 3.'],
          ['Consult the official meteorology syllabus', 'Do not infer exact DGCA topic coverage from a commercial textbook.'],
          ['Check report issue and validity times', 'Many meteorology mistakes come from mixing observed and forecast periods.'],
          ['Review current publications', 'Confirm that a reference is a suitable edition for the applicable examination category.'],
        ],
      },
      {
        heading: 'How to select and use the listed DGCA study books',
        steps: [
          ['Start with the official syllabus', 'The latest CAR, Section 7, Series B governs relevant Flight Crew topics.'],
          ['Match the book to the category', 'Use CPL or ATPL lists deliberately; do not assume titles are interchangeable.'],
          ['Verify title and edition', 'Some names share generic titles and publishers may issue multiple editions.'],
          ['Prefer primary Indian references', 'Aircraft Rules, DGCA CAR, ICAO publications and India AIP should support regulatory study.'],
          ['Use supplementary technical references carefully', 'FAA and NASA material explains general concepts but does not establish Indian DGCA requirements.'],
          ['Do not rely on unofficial PDFs', 'Use legitimate publisher or authority copies and never reproduce protected textbook material.'],
        ],
        links: [
          {
            label: 'ATPL preparation',
            href: '/courses/atpl',
            description: 'Open the existing ATPL resource page.',
          },
          {
            label: 'DGCA exam overview',
            href: '/about-dgca',
            description: 'Read the existing DGCA platform overview.',
          },
        ],
      },
      {
        heading: 'Common syllabus and book-selection mistakes',
        list: [
          'Treating PPL, CPL and ATPL reference lists as if they contain identical requirements.',
          'Replacing the latest CAR syllabus with an older commercial chapter order.',
          'Calling every listed title mandatory; the DGCA document provides study material references.',
          'Inventing a passage or topic because a publisher describes a title under a related subject.',
          'Using a foreign authority’s regulation or syllabus as an Indian licensing requirement.',
          'Claiming an exact edition or author if it is not shown clearly in the official list.',
          'Downloading or reproducing copyrighted textbook chapters, diagrams or protected questions.',
        ],
        links: [
          {
            label: 'Free mock tests',
            href: '/mock-tests',
            description: 'Use existing free practice for preparation.',
          },
          {
            label: 'Subject-wise practice',
            href: '/subject-tests',
            description: 'Review existing subject-wise resources.',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Where does the official Flight Crew syllabus reference direct candidates?',
        options: [
          'A single commercial textbook.',
          'A previous-year question bank.',
          'A foreign CPL syllabus.',
          'The latest CAR, Section 7, Series B.',
        ],
        answer: 3,
        explanation:
          'The one-page Flight Crew syllabus reference directs candidates to the latest CAR, Section 7, Series B. It does not provide a different syllabus from a commercial academy.',
      },
      {
        question: 'What is the DGCA study-material document?',
        options: [
          'A reference list for PPL, CPL and ATPL examinations.',
          'A set of official previous papers.',
          'A membership or payment plan.',
          'A schedule of future examination dates.',
        ],
        answer: 0,
        explanation:
          'The three-page document is titled “List of Study Material for PPL, CPL & ATPL Exams conducted by the DGCA.” It provides subject-specific reference lists.',
      },
      {
        question: 'Which source should govern the relevant CPL or ATPL subject scope?',
        options: [
          'An undated academy summary.',
          'A commercial textbook chapter.',
          'The applicable current CAR and official Flight Crew instructions.',
          'A previous unrelated licence syllabus.',
        ],
        answer: 2,
        explanation:
          'The DGCA study-material list provides references, but the relevant current CAR topics and official category instructions determine the applicable subject scope.',
      },
      {
        question: 'How should the listed PPL, CPL and ATPL books be used?',
        options: [
          'As proof that all titles are compulsory.',
          'As supplementary references matched to relevant CAR topics.',
          'As an official list of past examination questions.',
          'As a replacement for current DGCA instructions.',
        ],
        answer: 1,
        explanation:
          'The study list identifies reference material for PPL, CPL and ATPL. It does not make every listed title mandatory or replace the prescribed CAR syllabus.',
      },
    ],
    faqs: [
      [
        'What is the DGCA exam syllabus?',
        'The official Flight Crew syllabus reference directs candidates to the latest CAR, Section 7, Series B. PPL, CPL and ATPL categories must be checked separately.',
      ],
      [
        'Which subjects are listed for CPL Air Navigation?',
        'Page 2 lists references covering general navigation, radio navigation, flight instruments, flight performance and planning, and mass and balance. Relevant topics must still be checked against the latest CAR syllabus.',
      ],
      [
        'What does the DGCA study-material list say for meteorology?',
        'It lists separate CPL and ATPL meteorology resources, including Aviation Meteorology, Ground Studies for Pilots – Meteorology, Meteorology, and Meteorology for Pilot.',
      ],
      [
        'Which books are useful for CPL and ATPL Air Regulations?',
        'The page-2 list includes Air Law, Air Regulations, Air Law and ATC Procedures, historical Aircraft Act and Aircraft Rules entries, DGCA CAR, ICAO Annexes/Docs, AIP, and Human Performance references. Check current legislation before relying on a historical entry.',
      ],
      [
        'Is every listed book mandatory?',
        'The document provides a list of study material. It instructs candidates to refer to relevant topics from the prescribed CAR syllabus covered in the listed books for the category they intend to take; it does not prove that every title is mandatory.',
      ],
      [
        'Where can I find DGCA practice questions?',
        'Use DGCAExam.com free subject-wise practice and mock tests. The platform examples are educational practice and are not official past DGCA papers.',
      ],
    ],
  },
  sources: [
    [
      'DGCA Pariksha — Flight Crew syllabus reference',
      'https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=1A745E291DDC1E1BDC7FD70AEC52B711',
    ],
    [
      'DGCA Pariksha — List of Study Material for PPL, CPL & ATPL Exams conducted by the DGCA',
      'https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=C9FAE7D86796081D3AA68DC41AF53315',
    ],
    ['DGCA — official website', 'https://www.dgca.gov.in/'],
    ['PIB — Bharatiya Vayuyan Adhiniyam, 2024', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2089984&lang=2&reg=3'],
    ['PIB — Bharatiya Vayuyan Niyam, 2026 factsheet', 'https://www.pib.gov.in/FactsheetDetails.aspx?Id=151161&lang=1&reg=3'],
    ['DGCA Pariksha — Flight Crew portal', 'https://pariksha.dgca.gov.in/home'],
    ['DGCA Pariksha — Flight Crew FAQs', 'https://pariksha.dgca.gov.in/Form/PLT_FAQs'],
    ['FAA Aeronautical Information Manual — Meteorology', 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_1.html'],
    ['NASA Glenn — What Is Drag?', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-drag/'],
    ['NASA Glenn — What Is Lift?', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/'],
  ],
  related: [
    'dgca-exam-pattern-and-passing-marks',
    'dgca-exam-dates-2026',
    'dgca-cpl-eligibility',
  ],
})
