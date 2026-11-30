import { SITE_URL } from './blogs'

export { SITE_URL }
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export function getBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    })),
  }
}

export function getWebPageSchema({
  path,
  name,
  description,
  breadcrumbItems,
}) {
  const url = `${SITE_URL}${path}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    inLanguage: 'en-IN',
  }

  if (breadcrumbItems?.length) {
    schema.breadcrumb = getBreadcrumbSchema(breadcrumbItems)
  }

  return schema
}
