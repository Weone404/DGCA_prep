import { blogPosts, SITE_URL } from '@/lib/blogs'

const BASE_URL = SITE_URL

function toAbsoluteUrl(path) {
  return `${BASE_URL}${path === '/' ? '' : path}`
}

export default function sitemap() {
  const staticPublicUrls = [
    '/about-dgca',
    '/blogs',
    '/mock-tests',
    '/subject-tests',
    '/courses/cpl',
    '/courses/atpl',
    '/courses/elp',
    '/rtr-1',
    '/rtr-learn',
    '/rtr-practice',
    '/tools',
    '/student-visa',
    '/student-visa/usa-visa',
    '/student-visa/usa-visa/admission-letter',
    '/student-visa/usa-visa/interview',
    '/student-visa/usa-visa/interview/interview-questions',
  ]

  const entries = staticPublicUrls.map((path) => ({
    url: toAbsoluteUrl(path),
  }))

  for (const post of blogPosts) {
    if (!post?.slug) continue

    const entry = { url: `${BASE_URL}/blog/${post.slug}` }
    const modifiedDate = post.modifiedDate
      ? new Date(`${post.modifiedDate}T00:00:00Z`)
      : null
    const publishedDate = post.publishedDate
      ? new Date(`${post.publishedDate}T00:00:00Z`)
      : null
    const reliableDate = modifiedDate?.getTime() && !Number.isNaN(modifiedDate.getTime())
      ? modifiedDate
      : publishedDate?.getTime() && !Number.isNaN(publishedDate.getTime())
        ? publishedDate
        : null

    if (reliableDate) entry.lastModified = reliableDate
    entries.push(entry)
  }

  const uniqueUrls = new Map()
  for (const entry of entries) {
    if (!entry.url || entry.url.includes('#') || entry.url.includes('?')) continue
    uniqueUrls.set(entry.url, entry)
  }

  return Array.from(uniqueUrls.values())
}
