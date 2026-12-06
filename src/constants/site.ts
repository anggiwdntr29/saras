export const NAME = 'Putu Sri Puspadewi'
export const BRAND = 'SRI PUSPADEWI'
export const LOCATION = 'Bali, Indonesia'
export const SITE_TAGLINE = 'Administration · Procurement · Business Operations'

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

/** All image paths live here so real photos can replace placeholders in one place. */
const base = import.meta.env.BASE_URL
/** Put the PDF at public/resume/ with this name. */
export const RESUME = { href: `${base}resume/putu-sri-puspadewi-resume.pdf`, label: 'Download my resume' }

export const IMAGES = {
  portrait: {
    src: `${base}images/profile/putu-sri-puspadewi-portrait.webp`,
    alt: 'Portrait of Putu Sri Puspadewi smiling with arms crossed, wearing a black blazer and white shirt against a burgundy background',
    width: 1448,
    height: 1086,
  },
  // Set `src` once a real photograph exists in public/images/certificates/.
  certificates: {
    src: '' as string,
    alt: 'Photograph of course certificates',
    label: 'CERTIFICATE PHOTOGRAPH - IMAGE NEEDED',
  },
}

export const HERO = {
  headline: 'Bringing structure, clarity, and excellence to business operations.',
  intro:
    'I am Putu Sri Puspadewi, an administration and procurement professional with experience supporting business operations across hospitality, real estate, manufacturing, utilities, and construction.',
  facts: ['Based in Bali, Indonesia', 'Administration & Procurement', 'Business Operations'],
}

export const ABOUT = [
  'I work behind the scenes of day-to-day business: keeping documentation in order, coordinating with suppliers, monitoring inventory, and supporting management so that teams can focus on their work.',
  'My career began in construction administration and an electrical utility internship, and has since moved through food and beverage, manufacturing, hospitality, and real estate. Each setting taught me a different side of operations, from tender documents to stock reconciliation to guest coordination.',
  'My Electrical Engineering background shapes how I work: structured, analytical, and careful with detail. I value accuracy, accountability, and clear communication, and I aim to leave every process easier to follow than I found it.',
]

export const EXPERTISE = [
  ['Procurement Administration', 'Purchase orders, quotations, purchasing documentation, and follow-up on delivery.'],
  ['Supplier Sourcing and Coordination', 'Researching vendors, comparing specifications and pricing, and coordinating availability.'],
  ['Business Administration', 'Document control, filing, correspondence, and expense and cash-flow records.'],
  ['Operational Support', 'Daily coordination with warehouse, kitchen, housekeeping, and finance teams.'],
  ['Inventory Management', 'Stock records, reconciliation against physical counts, and daily inventory reports.'],
  ['Documentation and Reporting', 'Operational reports, dashboards for management, and organized transaction records.'],
  ['Executive Assistance', 'Scheduling, meeting arrangements, and partner and client communication for a director.'],
  ['Recruitment and Administrative Coordination', 'Candidate screening, interview scheduling, onboarding, and shift planning.'],
] as const

export const HIGHLIGHTS = [
  ['90+', 'clients and prospective partners', 'Coordinated communication, meetings, and follow-up with more than 90 clients and potential business partners at Etu Coffee Bali.'],
  ['Orlansoft', 'inventory and stock reconciliation', 'Reconciled physical stock against system records and prepared daily inventory and management dashboard reports at Bali Hai Brewery.'],
  ['Procurement', 'supplier sourcing', 'Researched vendors, requested quotations, and compared specifications and pricing to support purchasing for real estate projects at Nirvana Bali.'],
  ['People', 'recruitment coordination', 'Supported candidate screening, interview scheduling, employee shift scheduling, and onboarding at Etu Coffee Bali.'],
  ['G20 2022', 'Nusa Dua, Bali', 'Assisted with electrical infrastructure support for the 2022 G20 Presidency during an internship at PLN UP3 Bali Selatan.'],
] as const

// Verified contact details only. Empty values are not rendered.
export const CONTACT = {
  email: '',
  linkedin: '', // full URL, e.g. https://www.linkedin.com/in/…
}
