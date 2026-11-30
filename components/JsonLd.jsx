function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

export default function JsonLd({ id, schema }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  )
}
