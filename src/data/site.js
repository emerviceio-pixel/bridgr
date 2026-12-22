/**
 * bridgr — single source of truth for editable site content.
 *
 * Placeholder values are marked with PLACEHOLDER. Replace them with verified
 * company information before launch. See README.md for the full checklist.
 */

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
const localImage = (path) => `${import.meta.env.BASE_URL}${path}`

/* ------------------------------------------------------------------ */
/*  Company                                                            */
/* ------------------------------------------------------------------ */

export const siteConfig = {
  name: 'bridgr',
  tagline: 'Powering Tomorrow. Today.',
  description:
    'Smarter solar solutions engineered to power homes, businesses and industries with reliable, sustainable energy.',

  // Contact details supplied by bridgr.
  phones: [
    { label: '0508746823', href: 'tel:+233508746823' },
    { label: '0551859209', href: 'tel:+233551859209' },
  ],
  email: 'bridgr.solar@gmail.com',
  emailHref: 'mailto:bridgr.solar@gmail.com',
  address: {
    line1: 'Taifa, Accra',
    line2: 'Greater Accra, Ghana',
  },
  hours: 'Mon – Fri · 8:00 – 17:30 GMT',

  // PLACEHOLDER social profiles — update to bridgr's official accounts.
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bridgr', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/bridgr', icon: 'instagram' },
    { label: 'X (Twitter)', href: 'https://x.com/bridgr', icon: 'x' },
  ],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

/* ------------------------------------------------------------------ */
/*  Statistics — PLACEHOLDER illustrative figures only                 */
/*  Replace with verified company data before launch.                  */
/* ------------------------------------------------------------------ */

export const stats = [
  {
    value: 121,
    suffix: '+',
    label: 'Projects Completed',
    detail: 'Residential to utility scale',
  },
  {
    value: 180,
    suffix: '+',
    label: 'Customers Served',
    detail: 'Homes, businesses & industry',
  },
  {
    value: 5.7,
    suffix: ' MW',
    decimals: 1,
    label: 'Installed Capacity',
    detail: 'Cumulative generating capacity',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Years of Experience',
    detail: 'Engineering & delivery',
  },
]

/* ------------------------------------------------------------------ */
/*  Homepage — Hero                                                    */
/* ------------------------------------------------------------------ */

export const hero = {
  image: unsplash('1613665813446-82a78c468a1d', 2400),
  imageAlt: 'Solar panels on a rooftop glowing in the evening sun',
  eyebrow: 'Solar engineering & installation',
  titleTop: 'Powering',
  titleMid: 'Tomorrow.',
  titleAccent: 'Today.',
  description: siteConfig.description,
  primaryCta: { label: 'Explore Our Solutions', to: '/#services' },
  secondaryCta: { label: 'Request a Consultation', to: '/contact' },
  panel: {
    label: 'End-to-end solar partner',
    items: [
      'Certified system design',
      'Tier-1 equipment',
      'Long-term performance monitoring',
    ],
  },
  scrollLabel: 'Scroll to explore',
  sectors: 'Homes · Business · Industry',
}

/* ------------------------------------------------------------------ */
/*  Homepage — About preview                                           */
/* ------------------------------------------------------------------ */

export const aboutPreview = {
  eyebrow: 'About bridgr',
  titleLead: 'Bridging ambition with',
  titleAccent: 'clean energy.',
  paragraphs: [
    'bridgr exists to close the distance between the energy we use today and the cleaner, more resilient future we know is possible. We design, install and maintain solar systems that simply work — engineered for real conditions, real budgets and real lives.',
    'From a single rooftop to an industrial campus, our teams combine disciplined engineering with practical delivery. The result is dependable power, lower running costs and a smarter energy footprint.',
  ],
  mission: {
    label: 'Our mission',
    text: 'To make reliable, sustainable energy accessible to every home, business and industry we serve.',
  },
  approach: {
    label: 'Our approach',
    text: 'Listen first. Engineer precisely. Install carefully. Support for the long run.',
  },
  cta: { label: 'More About Us', to: '/about' },
  imageMain: unsplash('1581092160562-40aa08e78837', 1200),
  imageMainAlt: 'Engineer reviewing technical drawings at a desk',
  imageSmall: localImage('images/rooftop-technician-portrait.jpg'),
  imageSmallAlt: 'bridgr technician securing solar panels on a rooftop',
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export const services = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Solar Solutions',
    shortTitle: 'Residential Solar',
    tagline: 'Homes',
    icon: 'House',
    summary:
      'Rooftop systems shaped around your household — lower bills, dependable backup and room to grow.',
    description:
      'Rooftop and ground-mounted systems designed around how your household actually uses energy. Cut monthly bills, add backup power and future-proof your home with a system built to last decades.',
    features: [
      'Rooftop, carport & ground mounts',
      'Smart consumption monitoring',
      'Battery-ready system architecture',
      'Grid connection & net-metering support',
    ],
    image: localImage('images/rooftop-technician.jpg'),
    imageAlt: 'Two bridgr installers fitting solar panels on a rooftop',
  },

  {
    id: 'commercial',
    number: '02',
    title: 'Commercial Solar Installations',
    shortTitle: 'Commercial Solar',
    tagline: 'Business',
    icon: 'Building2',
    summary:
      'Turn roofs and carparks into predictable savings, without interrupting business as usual.',
    description:
      'Scalable arrays for offices, retail, hospitality and institutions that turn unused roof space into predictable operating savings and credible sustainability progress.',
    features: [
      'Roof & carport arrays',
      'Load & tariff optimisation',
      'ESG & carbon reporting data',
      'Phased rollout with zero downtime',
    ],
    image: localImage('images/rooftop-install-team.jpg'),
    imageAlt: 'bridgr technician working on a rooftop solar installation',
  },
  {
    id: 'industrial',
    number: '03',
    title: 'Industrial Solar Systems',
    shortTitle: 'Industrial Solar',
    tagline: 'Industry',
    icon: 'Factory',
    summary:
      'High-capacity arrays engineered for heavy daytime loads and continuous operations.',
    description:
      'Ground-mounted and rooftop systems for manufacturing, logistics and agro-processing — engineered for heavy three-phase loads, harsh environments and continuous operations.',
    features: [
      'High-capacity ground arrays',
      'Heavy-load & three-phase design',
      'Grid-tie & backup integration',
      'Regulatory & utility compliance',
    ],
    image: unsplash('1508514177221-188b1cf16e9d', 1400),
    imageAlt: 'Utility-scale solar array under a clear blue sky',
  },
  {
    id: 'storage',
    number: '04',
    title: 'Solar Battery Storage',
    shortTitle: 'Battery Storage',
    tagline: 'Storage',
    icon: 'BatteryCharging',
    summary:
      'Right-sized battery storage that keeps critical loads running through outages and peak tariffs.',
    description:
      'Store surplus solar and keep critical loads running through outages, evening demand and peak tariffs with right-sized lithium storage integrated into your system.',
    features: [
      'Right-sized lithium-ion storage',
      'Seamless outage backup',
      'Peak-shaving & tariff control',
      'Remote state-of-health monitoring',
    ],
    image: localImage('images/inverter-battery-wall.jpg'),
    imageAlt: 'Wall-mounted hybrid inverter with lithium battery storage',
  },
  {
    id: 'hybrid',
    number: '05',
    title: 'Hybrid Solar Systems',
    shortTitle: 'Hybrid Systems',
    tagline: 'Hybrid',
    icon: 'Zap',
    summary:
      'Solar, storage and backup working as one coordinated system — built for unpredictable grids.',
    description:
      'Solar, storage and grid or generator backup working as one coordinated system — the dependable choice where supply is unpredictable and continuity matters.',
    features: [
      'Solar + storage + backup',
      'Grid & generator synchronisation',
      'Automatic source switching',
      'Priority load management',
    ],
    image: localImage('images/solar-hybrid.jpeg'),
    imageAlt: 'Solar panels installed among trees in a green landscape',
  },
  {
    id: 'maintenance',
    number: '06',
    title: 'Solar Maintenance & Technical Support',
    shortTitle: 'Maintenance & Support',
    tagline: 'Support',
    icon: 'Wrench',
    summary:
      'Inspections, cleaning, diagnostics and responsive support that protect your investment.',
    description:
      'Preventive maintenance, performance diagnostics and rapid-response technical support that protect your investment long after handover.',
    features: [
      'Scheduled inspections & cleaning',
      'Performance diagnostics',
      'Inverter & battery servicing',
      'Priority response support plans',
    ],
    image: localImage('images/roof-install-rail.jpg'),
    imageAlt: 'Technician fixing mounting rails during a rooftop solar installation',
  },
]

/* ------------------------------------------------------------------ */
/*  Why choose bridgr                                                  */
/* ------------------------------------------------------------------ */

export const whyChooseUs = {
  image: localImage('images/rooftop-array-team.jpg'),
  imageAlt: 'bridgr installation team working on a rooftop solar array',
  imageCaption: 'Field engineering · Every installation',
  items: [
    {
      icon: 'DraftingCompass',
      title: 'Professional Engineering',
      description:
        'Qualified engineers size, simulate and document every system before installation begins — so performance is designed in, not hoped for.',
    },
    {
      icon: 'BadgeCheck',
      title: 'Quality Equipment',
      description:
        'Tier-1 modules, certified inverters and batteries selected for efficiency, durability and long-term warranty support.',
    },
    {
      icon: 'HardHat',
      title: 'Reliable Installation',
      description:
        'Certified crews and disciplined site management keep your project safe, clean and on schedule — with respect for your property.',
    },
    {
      icon: 'Gauge',
      title: 'Energy Efficiency',
      description:
        'Load profiling and smart design extract more useful energy from every square metre of roof or land, reducing waste and payback time.',
    },
    {
      icon: 'Headphones',
      title: 'Technical Support',
      description:
        'Responsive diagnostics, monitoring and maintenance keep your system performing years after handover.',
    },
    {
      icon: 'SlidersHorizontal',
      title: 'Tailored Energy Solutions',
      description:
        'No off-the-shelf packages. Every system is shaped around your consumption, budget and growth plans.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/*  PLACEHOLDER sample records — names, locations and outcomes are     */
/*  illustrative. Replace with verified bridgr project data.           */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    id: 'ridge-residence',
    title: 'The Ridge Residence',
    category: 'Residential',
    location: 'East Legon, Accra',
    year: '2025',
    description:
      'A 12 kW rooftop array with battery backup that covers the household’s daytime load and keeps essentials running after dark.',
    image: localImage('images/rooftop-modules.jpg'),
    alt: 'Rooftop solar modules mounted on a blue metal roof',
    featured: true,
  },
  {
    id: 'harbour-industrial',
    title: 'Food processing Plant',
    category: 'Industrial',
    location: 'Tema, Greater Accra',
    year: '2025',
    description:
      'A 120 kWp rooftop installation delivering predictable daytime power for a food processing hub.',
    image: localImage('images/industrial.jpeg'),
    alt: 'Aerial view of a large rooftop solar array on an industrial building',
    featured: true,
  },
  {
    id: 'meridian-tower',
    title: 'Parakuo Estate',
    category: 'Commercial',
    location: 'Dome, Accra',
    year: '2024',
    description:
      'A phased commercial retrofit that cut grid demand by 90% without interrupting a single day.',
    image: localImage('images/parakuo-estate.jpeg'),
    alt: 'High-rise office towers viewed from below',
    featured: false,
  },
  {
    id: 'aburi-hills',
    title: 'Aburi Hills Retreat',
    category: 'Residential',
    location: 'Aburi, Eastern Region',
    year: '2024',
    description:
      'A hybrid off-grid system combining rooftop solar, storage and generator backup for a hillside guest retreat.',
    image: localImage('images/rooftop-solar-array.jpg'),
    alt: 'Rooftop solar array surrounded by trees',
    featured: true,
  },
  {
    id: 'tema-industrial',
    title: 'Tema Industrial Array',
    category: 'Industrial',
    location: 'Tema, Greater Accra',
    year: '2024',
    description:
      'A high-capacity array engineered for heavy three-phase loads and continuous industrial operations.',
    image: unsplash('1509391366360-2e959784a276', 1400),
    alt: 'Rows of ground-mounted solar panels beneath a bright sky',
    featured: false,
  },
  {
    id: 'cantonments-centre',
    title: 'Cantonments Medical Centre',
    category: 'Commercial',
    location: 'Cantonments, Accra',
    year: '2023',
    description:
      'Solar and storage designed to protect critical care loads through grid interruptions and evening peaks.',
    image: localImage('images/inverter-battery-wall.jpg'),
    alt: 'Hybrid inverter and lithium battery storage installation',
    featured: false,
  },
  {
    id: 'kumasi-microgrid',
    title: 'Kumasi Hybrid Microgrid',
    category: 'Storage',
    location: 'Kumasi, Ashanti Region',
    year: '2024',
    description:
      'A solar-plus-storage microgrid that keeps a light-industrial cluster productive through evening peak tariffs.',
    image: localImage('images/inverter-install.jpg'),
    alt: 'Installers commissioning inverter and battery equipment',
    featured: false,
  },
  {
    id: 'ada-estate',
    title: 'Ada Solar Installation',
    category: 'Commercial',
    location: 'Ada Foah, Greater Accra',
    year: '2023',
    description:
      'A shared ground-mounted array delivering clean power across a residential estate and its community facilities.',
    image: localImage('images/ada.jpeg'),
    alt: 'Aerial view of solar panels on green grass',
    featured: true,
  },
]

export const projectsNote =
  'Sample project records shown for layout purposes. Verified project details will be added before launch.'

/* ------------------------------------------------------------------ */
/*  Process                                                            */
/* ------------------------------------------------------------------ */

export const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'We start with your goals, energy bills and site context to shape a clear brief and a realistic budget.',
  },
  {
    number: '02',
    title: 'Site Assessment',
    description:
      'Our engineers survey your roof or land, study shading, load patterns and grid connection options.',
  },
  {
    number: '03',
    title: 'System Design',
    description:
      'You receive a tailored design, yield estimate, equipment schedule and a transparent proposal.',
  },
  {
    number: '04',
    title: 'Installation',
    description:
      'Certified crews install with disciplined safety, neat workmanship and minimal disruption to you.',
  },
  {
    number: '05',
    title: 'Testing & Handover',
    description:
      'We commission, test and document the system, then walk you through monitoring and aftercare.',
  },
]

/* ------------------------------------------------------------------ */
/*  Final CTA                                                          */
/* ------------------------------------------------------------------ */

export const finalCta = {
  image: unsplash('1611365892117-00ac5ef43c90', 2400),
  imageAlt: 'Rooftop solar array glowing at sunset',
  eyebrow: 'Start your transition',
  titleLead: 'Your Energy Future',
  titleAccent: 'Starts Here.',
  description:
    "Let's build a smarter, more reliable energy solution for your home or business.",
  cta: { label: 'Talk to Our Solar Experts', to: '/contact' },
}

/* ------------------------------------------------------------------ */
/*  Inner pages                                                        */
/* ------------------------------------------------------------------ */

export const aboutPage = {
  hero: {
    eyebrow: 'About bridgr',
    title: 'We build the bridge to',
    titleAccent: 'clean power.',
    description:
      'bridgr is a solar engineering and installation company helping homes, businesses and industries move to reliable, sustainable energy — one thoughtfully designed system at a time.',
    image: unsplash('1581092160562-40aa08e78837', 2000),
    imageAlt: 'Engineer reviewing solar system drawings',
    breadcrumb: 'About Us',
  },
  story: {
    eyebrow: 'Our story',
    title: 'Founded on a simple belief:',
    titleAccent: 'good energy should be dependable.',
    paragraphs: [
      'The name bridgr reflects what we do. We connect the energy realities of today — rising tariffs, unreliable supply, growing demand — with the cleaner, more resilient systems that will carry our customers forward.',
      'Our team brings together electrical engineers, project managers and certified installers who care about the details others overlook: cable routes, roof integrity, commissioning records and the quiet performance of a system years after the final invoice.',
      'We work across residential, commercial and industrial scales. Whether the brief is a family home or a production facility, the standard is the same: honest advice, precise engineering and a system built to last.',
    ],
    image: localImage('images/rooftop-installers.jpg'),
    imageAlt: 'Two bridgr installers fitting solar modules on a rooftop',
    imageSmall: unsplash('1559302504-64aae6ca6b6d', 800),
    imageSmallAlt: 'Technician wiring a solar installation',
  },
  pillars: [
    {
      label: 'Our mission',
      title: 'Reliable, sustainable energy for every scale.',
      text: 'To design and deliver solar solutions that make clean energy practical, affordable and dependable for homes, businesses and industries.',
    },
    {
      label: 'Our vision',
      title: 'A grid of distributed, resilient power.',
      text: 'To become the partner of choice for organisations building a smarter energy future — one well-engineered system at a time.',
    },
  ],
  values: [
    {
      icon: 'ShieldCheck',
      title: 'Integrity',
      text: 'Straight answers, transparent pricing and honest recommendations — even when the answer is “not yet”.',
    },
    {
      icon: 'DraftingCompass',
      title: 'Precision',
      text: 'Every design is calculated, simulated and documented. We measure twice and install once.',
    },
    {
      icon: 'Handshake',
      title: 'Partnership',
      text: 'We stay with you after handover, with monitoring and support that grows with your needs.',
    },
    {
      icon: 'Leaf',
      title: 'Longevity',
      text: 'We build for decades of performance, choosing durable equipment and maintainable designs.',
    },
  ],
}

export const servicesPage = {
  hero: {
    eyebrow: 'Services & solutions',
    title: 'Solar solutions for',
    titleAccent: 'every scale.',
    description:
      'Whether you are powering a family home or a production line, bridgr designs, installs and supports systems built around your real energy needs.',
    image: unsplash('1497440001374-f26997328c1b', 2000),
    imageAlt: 'Aerial view of solar panels arranged on green grass',
    breadcrumb: 'Services',
  },
}

export const projectsPage = {
  hero: {
    eyebrow: 'Selected projects',
    title: 'Projects that',
    titleAccent: 'perform.',
    description:
      'From family rooftops to industrial arrays, explore how bridgr designs and delivers solar systems that perform in the real world.',
    image: unsplash('1509391366360-2e959784a276', 2000),
    imageAlt: 'Rows of ground-mounted solar panels beneath a bright sky',
    breadcrumb: 'Projects',
  },
}

export const contactPage = {
  hero: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    titleAccent: 'solar.',
    description:
      'Tell us about your site, your energy goals or simply ask a question — our team will help you take the next step with confidence.',
    image: unsplash('1621905251189-08b45d6a269e', 2000),
    imageAlt: 'Technician servicing electrical equipment on site',
    breadcrumb: 'Contact',
  },
  nextSteps: [
    {
      number: '01',
      title: 'We review your enquiry',
      description:
        'A solar specialist reads your details and confirms the right person to help.',
    },
    {
      number: '02',
      title: 'We schedule a conversation',
      description:
        'A short call or site visit to understand your site, loads and objectives.',
    },
    {
      number: '03',
      title: 'You receive a tailored proposal',
      description:
        'A clear design, yield estimate and transparent pricing — no obligation.',
    },
  ],
  serviceOptions: [
    ...services.map((service) => service.title),
    'Not sure yet — advise me',
  ],
}
