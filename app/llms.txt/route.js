import { SITE_URL, blogPosts, categoryList, getCategory } from '@/lib/blogs'

export const dynamic = 'force-static'

function buildLlmsTxt() {
  const lines = [
    '# DGCAExam.com',
    '',
    '> DGCAExam.com is an online examination preparation platform for aviation students in India. It provides public educational guides and supports free subject-wise practice and mock tests. Optional premium memberships provide study notes and personalized lectures.',
    '',
    '## DGCA Examination Preparation',
    '',
    `- [DGCA Exam Guide](${SITE_URL}/about-dgca): overview of DGCA examination subjects and preparation.`,
    `- [DGCA Exam Guides and Pilot Career Articles](${SITE_URL}/blogs): answer-first educational guides covering DGCA licensing, exams, medicals, training, careers and RTR preparation.`,
    '- Preparation resources should be used together with current official DGCA notices and published regulatory material.',
    '',
    '## Free Practice and Mock Tests',
    '',
    `- [DGCA Mock Tests](${SITE_URL}/mock-tests): timed subject and mock-test practice.`,
    `- [DGCA Subject Practice](${SITE_URL}/subject-tests): subject-wise question practice.`,
    '- Registration may be required to save test results or unlock account-specific features.',
    '',
    '## CPL and ATPL Preparation',
    '',
    `- [CPL Preparation](${SITE_URL}/courses/cpl): subject-wise CPL practice.`,
    `- [ATPL Preparation](${SITE_URL}/courses/atpl): subject-wise ATPL practice.`,
    '- Specific eligibility, flight-hour, examination and licensing claims should be verified against current DGCA publications.',
    '',
    '## RTR Preparation',
    '',
    `- [RTR 1 Preparation](${SITE_URL}/rtr-1): RTR Part 1 practice entry point.`,
    `- [RTR Radio Telephony Library](${SITE_URL}/rtr-learn): phraseology, airport codes and worked communication examples.`,
    `- [RTR 2 Preparation](${SITE_URL}/rtr-practice): timed RTR Part 2 practice scenarios.`,
    '- Confirm current RTR procedures with WPC/DGCA official guidance.',
    '',
    '## Aviation English Language Proficiency',
    '',
    `- [Aviation English Preparation](${SITE_URL}/courses/elp): English Language Proficiency course and practice materials.`,
    '- Treat current ICAO and DGCA English proficiency requirements as time-sensitive and verify them through official publications.',
    '',
    '## Aviation Tools',
    '',
    `- [Aviation Tools](${SITE_URL}/tools): educational aviation calculators and planning tools.`,
    '',
    '## Educational Guides and Articles',
    '',
  ]

  for (const category of categoryList.filter((item) => item.count > 0)) {
    lines.push(`### ${category.label}`, '')

    for (const post of blogPosts.filter((item) => item.category === category.slug)) {
      lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug})`)
    }

    lines.push('')
  }

  const uncategorised = blogPosts.filter((post) => !getCategory(post.category))
  if (uncategorised.length) {
    lines.push('## Additional Articles', '')
    for (const post of uncategorised) {
      lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug})`)
    }
    lines.push('')
  }

  lines.push(
    '## Platform Notes',
    '',
    '- DGCAExam.com is not represented here as an official DGCA government website.',
    '- Regulatory examination requirements, fees, schedules and licensing rules can change; consult DGCA or the relevant authority before relying on them.',
    '- Premium study notes and personalized lectures are optional membership services. They are not linked here as public resources.',
    '- Current official sources include https://www.dgca.gov.in and https://pariksha.dgca.gov.in.',
    '',
  )

  return lines.join('\n')
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
