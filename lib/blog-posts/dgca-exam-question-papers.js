import { createPost, CATEGORIES } from './_shared'

export default createPost({
  title: 'DGCA Exam Question Papers: Sample Questions and Free Practice',
  seoTitle: 'DGCA Exam Papers: Sample Questions & Free Mock Tests',
  slug: 'dgca-exam-question-papers',
  excerpt:
    'Prepare for DGCA exams with original sample questions, detailed answers, subject-wise practice and free online mock tests.',
  coverImage: '/blog/dgca-exam-subjects-and-syllabus.webp',
  coverMotif: 'subjects',
  category: CATEGORIES.exams.slug,
  keywords: [
    'DGCA exam paper',
    'DGCA exam question papers',
    'DGCA exam practice',
  ],
  publishedDate: '2026-12-02',
  modifiedDate: '2026-12-01',
  sourceCheckLabel: 'References checked',
  content: {
    intro:
      'This guide provides original practice questions with explained answers, subject-wise study guidance, and links to free mock tests. Use current DGCA Pariksha notices for official examination instructions and applicable requirements.',
    keyFacts: [
      ['Practice examples', 'Original educational questions'],
      ['Official past papers', 'Not reproduced or claimed here'],
      ['Current examination information', 'Check official DGCA and Pariksha notices'],
    ],
    sections: [
      {
        heading: 'What is a DGCA exam paper?',
        paragraphs: [
          'A search for a “DGCA exam paper” may mean an official candidate notice, a past examination paper, or a practice test. Those are not interchangeable. The questions below are original educational examples, not official or previous-year papers.',
          'Before choosing materials, identify the examination category and consult the latest official DGCA Pariksha instructions and applicable DGCA publications. This guide does not state a current question count, duration, passing mark, fee, eligibility rule, schedule, or required syllabus.',
        ],
        links: [
          {
            label: 'DGCA Pariksha — official examination portal',
            href: 'https://pariksha.dgca.gov.in/',
            description: 'Use current notices and candidate instructions for examination-specific information.',
          },
          {
            label: 'DGCA official website',
            href: 'https://www.dgca.gov.in/',
            description: 'Find current DGCA publications and regulatory material.',
          },
        ],
      },
      {
        heading: 'How to use practice papers',
        paragraphs: [
          'Treat practice questions as a way to check understanding, not as evidence of what will appear in an examination. Match each practice session to the current official material for the examination you intend to take.',
        ],
        steps: [
          ['Confirm the source', 'Check the title, issuing authority, issue date, and any amendment or effective date in the relevant official publication.'],
          ['Study the concept', 'Work through the underlying principle before memorising an answer or formula.'],
          ['Show your working', 'For calculations, write down units and intermediate steps so that an error can be found.'],
          ['Review mistakes', 'Record why an answer was wrong, then return to the relevant source or topic before trying a new question.'],
          ['Check current instructions', 'Use the latest official notice or candidate manual for time-sensitive examination details.'],
        ],
      },
      {
        heading: 'Subject-wise preparation guidance',
        paragraphs: [
          'The categories below are useful study approaches, not a complete statement of any individual DGCA syllabus. Use the latest syllabus or examination instructions for the subjects applicable to your examination category.',
        ],
        table: {
          headers: ['Topic area', 'Useful practice approach'],
          rows: [
            ['Air Navigation', 'Practise distance, speed, and time calculations; review navigation-aid principles in the applicable reference.'],
            ['Aviation Meteorology', 'Distinguish observations from forecasts, check issue and valid times, and consult official decoding references.'],
            ['Air Regulations', 'Use the current applicable DGCA publication or notice; verify its version rather than relying on an old summary.'],
            ['Technical General', 'Explain the physical principle behind a force or system, then check whether the question’s assumptions are held constant.'],
          ],
        },
        note:
          'The technical examples use FAA and NASA references for general concepts; FAA guidance is U.S.-specific, not Indian regulatory advice. The two DGCA-related quiz items test examination administration and official-source awareness, not substantive Air Regulations.',
      },
      {
        heading: 'Worked navigation calculation: distance, speed and time',
        paragraphs: [
          'Use consistent units: distance equals speed multiplied by time. Convert minutes to hours before multiplying knots (nautical miles per hour) by elapsed time. The arithmetic example is for study only, not flight-planning advice.',
        ],
        example: {
          title: 'Calculate distance from groundspeed and elapsed time',
          given: ['Groundspeed: 96 knots', 'Elapsed time: 45 minutes'],
          working: [
            ['Convert time', '45 minutes ÷ 60 = 0.75 hours.'],
            ['Apply the distance formula', '96 nautical miles per hour × 0.75 hours = 72 nautical miles.'],
            ['Check units', 'Knots are nautical miles per hour, so multiplying by hours gives nautical miles.'],
          ],
          answer: 'The calculated distance is 72 nautical miles over the stated time.',
        },
      },
      {
        heading: 'Common preparation mistakes',
        list: [
          'Treating an online practice set as an official paper or as a prediction of future questions.',
          'Using a remembered fee, date, pass mark, or syllabus claim without checking the current official publication.',
          'Skipping units or rounding steps in navigation calculations.',
          'Confusing an observed weather report with a forecast or ignoring its issue and valid times.',
          'Memorising a regulatory answer without checking the applicable version of the source.',
          'Changing a calculation assumption midway through a question without noting it.',
        ],
      },
      {
        heading: 'A practical study strategy',
        steps: [
          ['Start with official scope', 'Record the examination category and current official syllabus or instructions that apply to you.'],
          ['Divide revision by topic', 'Use short study blocks for concepts, calculations, weather interpretation, and regulatory source review.'],
          ['Attempt original questions', 'Answer without notes first, then compare your reasoning with the explanation and cited reference.'],
          ['Keep an error log', 'Group errors by concept, unit, source date, or calculation step; revisit the cause, not just the answer.'],
          ['Use timed practice thoughtfully', 'Only use examination timing and format when they have been confirmed from current official instructions.'],
        ],
        links: [
          {
            label: 'Free mock tests',
            href: '/mock-tests',
            description: 'Timed practice on DGCAExam.com; sign-in may be needed for account-linked features.',
          },
          {
            label: 'Subject-wise practice',
            href: '/subject-tests',
            description: 'Choose practice by topic and review your preparation.',
          },
        ],
      },
      {
        heading: 'Free practice and optional study resources',
        paragraphs: [
          'DGCAExam.com offers free examination practice. Optional premium study notes and personalised lectures are available separately, with no prices or access conditions changed by this guide.',
          'Choose the resource that matches your study goal, and check the current platform terms before using any optional paid resource.',
        ],
        links: [
          {
            label: 'CPL practice',
            href: '/courses/cpl',
            description: 'Open the existing CPL subject-practice page.',
          },
          {
            label: 'ATPL practice',
            href: '/courses/atpl',
            description: 'Open the existing ATPL subject-practice page.',
          },
          {
            label: 'DGCA exam overview',
            href: '/about-dgca',
            description: 'Read the existing introductory guide.',
          },
          {
            label: 'Subjects and syllabus guide',
            href: '/blog/dgca-exam-subjects-and-syllabus',
          },
          {
            label: 'Exam pattern guide',
            href: '/blog/dgca-exam-pattern-and-passing-marks',
          },
          {
            label: 'CPL eligibility guide',
            href: '/blog/dgca-cpl-eligibility',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Air Navigation: At a groundspeed of 96 knots, how far does an aircraft travel in 45 minutes?',
        options: ['60 nautical miles', '72 nautical miles', '90 nautical miles', '108 nautical miles'],
        answer: 1,
        explanation:
          'Convert 45 minutes to 0.75 hours, then calculate distance = groundspeed × time: 96 nautical miles per hour × 0.75 hours = 72 nautical miles. Keep the time conversion explicit; multiplying by 45 without converting minutes would give the wrong units.',
      },
      {
        question: 'Air Navigation: How long does it take to travel 150 nautical miles at 120 knots groundspeed?',
        options: ['60 minutes', '90 minutes', '120 minutes', '75 minutes'],
        answer: 3,
        explanation:
          'Time = distance ÷ groundspeed = 150 ÷ 120 = 1.25 hours. Convert 1.25 hours to 75 minutes. Do not treat 1.25 hours as 1 hour 25 minutes.',
      },
      {
        question: 'Air Navigation: According to the cited FAA Aeronautical Information Manual, what does an NDB transmit that can help an equipped aircraft determine bearings and home on the station?',
        options: [
          'A VOR-style directional reference signal.',
          'A coded distance reply from a DME transponder.',
          'Nondirectional radio signals.',
          'A localizer course signal aligned with a runway.',
        ],
        answer: 2,
        explanation:
          'An NDB transmits nondirectional signals; suitable airborne equipment can use them to determine bearings and home on the station. The other choices describe different navigation systems. Reference: FAA AIM §1-1-2, “Nondirectional Radio Beacon (NDB).”',
      },
      {
        question: 'Air Navigation: According to the cited FAA Aeronautical Information Manual, which is a positive method of identifying a VOR?',
        options: [
          'Its Morse code or recorded automatic voice identification.',
          'The published frequency by itself.',
          'A centered course-deviation indicator.',
          'A nearby airport name or an unrelated controller transmission.',
        ],
        answer: 0,
        explanation:
          'The FAA AIM identifies the station’s Morse code or recorded automatic voice identification as the positive method. A tuned frequency or centered indicator alone does not confirm the station identity. Reference: FAA AIM §1-1-3, “VHF Omni-directional Range (VOR).”',
      },
      {
        question: 'Air Navigation: Why can VOR reception range vary with the altitude of the receiving equipment?',
        options: [
          'The VOR identifier changes with receiving altitude.',
          'Magnetic variation determines the signal’s radio horizon.',
          'The signal’s line-of-sight horizon changes with receiving altitude.',
          'The station frequency alone determines its line-of-sight coverage.',
        ],
        answer: 2,
        explanation:
          'VORs are subject to line-of-sight restrictions, and the FAA AIM says range varies with the altitude of the receiving equipment. This explains the general relationship, not a specific coverage calculation. Reference: FAA AIM §1-1-3.',
      },
      {
        question: 'Aviation Meteorology: Which statement best distinguishes a METAR from a TAF?',
        options: [
          'Both are forecasts.',
          'A METAR is an observation; a TAF is a forecast.',
          'A METAR is a forecast; a TAF is an observation.',
          'Both are observations.',
        ],
        answer: 1,
        explanation:
          'A METAR reports observed airport weather; a TAF is a terminal aerodrome forecast. Check a product’s issue and validity times rather than treating an observation as a forecast. Reference: FAA AIM §7-1-1, “Aviation Products.”',
      },
      {
        question: 'Aviation Meteorology: According to the cited FAA AIM, what should a user check when assessing an unfamiliar third-party aviation weather product?',
        options: [
          'Product type, currency including issue and valid times, and relevance.',
          'Only the provider’s name.',
          'Only the issue time, without checking the valid period.',
          'Only the valid period, regardless of product type or relevance.',
        ],
        answer: 0,
        explanation:
          'The FAA AIM advises checking what type of product it is, its currency (including issue and valid times), and its relevance. A provider name or issue time alone is not enough to establish those points. Reference: FAA AIM §7-1-3, “Use of Aviation Weather Products.”',
      },
      {
        question: 'Aviation Meteorology: Which three broad types of weather information does the cited FAA AIM identify?',
        options: [
          'Observations, warnings, and forecasts.',
          'Observations, forecasts, and climatology.',
          'Observations, analysis, and forecasts.',
          'Surface, upper-air, and satellite products.',
        ],
        answer: 2,
        explanation:
          'The FAA AIM distinguishes observations, analysis, and forecasts. For example, an observation reports collected weather data, while a forecast predicts future conditions. Reference: FAA AIM §7-1-3, paragraph 10.',
      },
      {
        question: 'Technical General: In the NASA explanation of aerodynamic forces, which direction does drag act relative to motion through the air?',
        options: [
          'Along the direction of motion.',
          'Perpendicular to the direction of motion.',
          'Vertically downward relative to the Earth.',
          'Opposite the motion through the air.',
        ],
        answer: 3,
        explanation:
          'Drag opposes motion through the air; lift acts perpendicular to the flow. A common mix-up is to assign lift’s perpendicular direction to drag. Reference: NASA Glenn, “What Is Drag?”',
      },
      {
        question: 'Technical General: Why is induced drag also called “drag due to lift”?',
        options: [
          'It is associated with lift on a finite wing and its induced flow.',
          'It is skin-friction drag from the aircraft surface.',
          'It is wave drag caused by shock waves.',
          'It is ram drag from bringing air into an engine.',
        ],
        answer: 0,
        explanation:
          'Induced drag is associated with lift on a finite wing and the flow induced by its wingtip vortices. Skin-friction, wave, and ram drag are different components. Reference: NASA Glenn, “What Is Drag?” and “Induced Drag Coefficient.”',
      },
      {
        question: 'Technical General: NASA’s drag equation uses a reference area. If the same physical drag is described using a different reference area, which statement is correct?',
        options: [
          'The drag force changes just because the reference area changes.',
          'The numerical drag coefficient can change; use its matching reference area to calculate the same physical drag.',
          'The drag coefficient becomes zero whenever the area changes.',
          'Only frontal area is valid as a reference area.',
        ],
        answer: 1,
        explanation:
          'The coefficient is defined using a reference area. Choosing another area changes the numerical coefficient, but using that coefficient with its matching area gives the same physical drag under the same conditions. Reference: NASA Glenn, “Drag Equation.”',
      },
      {
        question: 'Technical General: In Cdi = Cl² ÷ (π × AR × e), what happens to Cdi if Cl doubles while AR and e stay constant?',
        options: ['It doubles', 'It stays the same', 'It becomes four times as large', 'It is cut in half'],
        answer: 2,
        explanation:
          'Cl is squared in the equation. Replacing Cl with 2Cl multiplies the numerator by 2² = 4, so Cdi is four times as large when AR and e stay fixed. Reference: NASA Glenn, “Induced Drag Coefficient.”',
      },
      {
        question: 'Technical General: According to NASA, what is the direction of lift relative to the airflow?',
        options: [
          'Perpendicular to the flow direction.',
          'Parallel to and in the same direction as the flow.',
          'Opposite the flow direction.',
          'Always vertically upward relative to the Earth.',
        ],
        answer: 0,
        explanation:
          'NASA describes lift as perpendicular to the flow direction. “Vertically upward” is not a reliable definition because the aircraft’s orientation and airflow direction can vary. Reference: NASA Glenn, “What Is Lift?”',
      },
      {
        question: 'Exam administration/source awareness: According to the DGCA Pariksha Flight Crew FAQ, what governs if its general guidance differs from the latest official user manual or notice?',
        options: [
          'The most popular third-party summary.',
          'An older saved copy of the FAQ.',
          'A practice question or answer-key discussion.',
          'The latest official manual, notice, instruction, or guideline issued by DGCA/CEO.',
        ],
        answer: 3,
        explanation:
          'The FAQ says it is general guidance and must be read with the latest User Manual and DGCA/CEO notices, instructions, or guidelines; the latest official material is final where interpretations differ. Reference: DGCA Pariksha Flight Crew FAQs, introductory note.',
      },
      {
        question: 'Exam administration/source awareness: Where should a candidate check current Flight Crew examination notices and instructions?',
        options: [
          'An archived notice from a previous session.',
          'The official DGCA Pariksha portal and its current notices or manuals.',
          'A third-party preparation page alone.',
          'A mock-test result screen.',
        ],
        answer: 1,
        explanation:
          'The Pariksha portal provides Flight Crew registration and current notices; its FAQ directs candidates to the current manual and official instructions. An archived notice may be out of date. Reference: DGCA Pariksha portal and Flight Crew FAQs. This is source-awareness guidance, not a substantive licensing rule.',
      },
    ],
    faqs: [
      [
        'Are these official DGCA past papers?',
        'No. The interactive examples on this page are original educational practice questions, not official questions or genuine previous examination papers.',
      ],
      [
        'Does this guide state the current DGCA syllabus?',
        'No. The topic areas here are practice themes only. Check the latest official DGCA material for the syllabus and examination category that apply to you.',
      ],
      [
        'Does this page state exam fees, passing marks, dates, or eligibility?',
        'No. Those details can change and are intentionally not stated here. Verify them in the current DGCA publication and Pariksha notice.',
      ],
      [
        'Where can I practise by subject?',
        'Use the subject-wise practice, CPL and ATPL resources linked in this guide, after checking which topics apply to your examination.',
      ],
      [
        'Does DGCAExam.com offer free practice?',
        'The platform offers free examination practice. Optional premium study notes and personalised lectures are available separately; check current platform terms for access conditions.',
      ],
      [
        'Do these sample questions predict the actual examination?',
        'No. They are for learning and checking basic understanding; they do not predict examination questions or coverage.',
      ],
    ],
  },
  sources: [
    ['DGCA Pariksha — Flight Crew examination portal', 'https://pariksha.dgca.gov.in/'],
    ['DGCA Pariksha — Flight Crew FAQs', 'https://pariksha.dgca.gov.in/Form/PLT_FAQs'],
    ['DGCA Pariksha — current notices and candidate resources', 'https://pariksha.dgca.gov.in/home'],
    ['DGCA — official website', 'https://www.dgca.gov.in/'],
    ['FAA Aeronautical Information Manual — Air Navigation and Navigation Aids', 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html'],
    ['FAA Aeronautical Information Manual — Meteorology', 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_1.html'],
    ['NASA Glenn Research Center — What Is Drag?', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-drag/'],
    ['NASA Glenn Research Center — Induced Drag Coefficient', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/induced-drag-coefficient/'],
    ['NASA Glenn Research Center — Drag Equation', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/'],
    ['NASA Glenn Research Center — What Is Lift?', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/'],
  ],
  related: [
    'dgca-exam-subjects-and-syllabus',
    'dgca-exam-pattern-and-passing-marks',
    'dgca-cpl-eligibility',
  ],
})
