export default function ServiceStructuredData({ name, path }: { name: string; path: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    provider: { "@id": "https://complexmedia.ru/#organization" },
    areaServed: "RU",
    url: `https://complexmedia.ru${path}`,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
