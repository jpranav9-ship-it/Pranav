export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/dashboard', '/signin'],
    },
    sitemap: 'https://www.routeprospect.com/sitemap.xml',
  };
}
