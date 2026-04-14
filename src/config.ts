/** Site-wide configuration */
export const siteConfig = {
  name: 'Hey Jenny Peck',
  title: 'Jennifer Peck — Digital Strategist & Growth Partner',
  description:
    'Sales funnel optimization, ad campaign management, and digital strategy for small and medium businesses ready to scale.',
  url: 'https://heyjennypeck.com',
  author: 'Jennifer Peck',
  email: 'jen@heyjennypeck.com',

  /** Navigation links */
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Results', href: '/results' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  /** Primary CTA shown in the header */
  cta: { label: 'Book a Call', href: '/contact' },

  /** Social links */
  social: {
    facebook: 'https://www.facebook.com/heyjennypeck',
    instagram: 'https://www.instagram.com/heyjennypeck',
    linkedin: 'https://www.linkedin.com/in/jenniferpeck',
  },

  /**
   * MailerLite email signup integration.
   * Set enabled to true and provide your form action URL when ready.
   */
  mailerlite: {
    enabled: false,
    formActionUrl: '',
    leadMagnetTitle: 'Free Ads Readiness Minicourse',
    leadMagnetDescription:
      'Lessons around best practices for growing your list, nurturing leads, and getting positive ROI from your ad campaigns.',
  },
} as const;
