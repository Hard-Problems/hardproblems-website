// Every organisation and project named in answers to "Whose work in
// design or product do you admire?", from the 780-response survey.
// `mentions` is how many people named them; `reason` and `note` were
// written by hand when the answers were read, and every link was checked
// by hand at the time.
//
// `note` says what the thing is, for readers who do not recognise the
// name. `image` is set only where an icon has been placed in
// public/images/admired-projects/.
//
// Generated from the survey analysis — edit this file directly.

export type AdmiredProject = {
  name: string;
  mentions: number;
  note?: string;
  reason?: string;
  url?: string;
  image?: string;
};

export const ADMIRED_PROJECTS: AdmiredProject[] = [
  {
    name: 'GOV.UK and the Government Digital Service',
    mentions: 14,
    note: 'GDS organisation page on GOV.UK',
    reason:
      'For standards, a design system and an accessibility-first approach that made UK services more digital and inspired similar efforts worldwide.',
    url: 'https://www.gov.uk/government/organisations/government-digital-service',
    image:
      '/images/admired-projects/gov-uk-and-the-government-digital-service.png'
  },
  {
    name: 'Anthropic',
    mentions: 9,
    note: 'AI company behind Claude',
    reason:
      'For the speed of its innovation, Claude Code, a growing content design team, and building frontier models with a core focus on safety.',
    url: 'https://www.anthropic.com',
    image: '/images/admired-projects/anthropic.png'
  },
  {
    name: 'Apple',
    mentions: 9,
    note: 'Technology company',
    reason:
      'For pre-iPhone products like the MacBook and iPod, made to solve real problems rather than chase revenue.',
    url: 'https://www.apple.com',
    image: '/images/admired-projects/apple.png'
  },
  {
    name: 'Linear',
    mentions: 5,
    note: 'Product development tool',
    reason: 'For its UX.',
    url: 'https://linear.app/',
    image: '/images/admired-projects/linear.png'
  },
  {
    name: 'Dark Matter Labs',
    mentions: 4,
    note: 'Systems-change research and design lab',
    reason:
      'For thinking beyond human-centred design, so people, animals and the planet can flourish.',
    url: 'https://darkmatterlabs.org',
    image: '/images/admired-projects/dark-matter-labs.png'
  },
  {
    name: 'Ramp',
    mentions: 4,
    note: 'Finance automation company',
    reason:
      'For a design team that keeps a near-peerless quality bar while shipping at a relentless pace.',
    url: 'https://ramp.com/',
    image: '/images/admired-projects/ramp.png'
  },
  {
    name: 'A24',
    mentions: 3,
    note: 'Film studio',
    reason:
      'For knowing its audience, picking novel scripts and giving its creative people tremendous freedom.',
    url: 'https://a24films.com',
    image: '/images/admired-projects/a24.png'
  },
  {
    name: 'Google',
    mentions: 3,
    note: 'Technology company',
    reason:
      'For good accessibility standards and the resources it shares for designers to learn from.',
    url: 'https://accessibility.google/',
    image: '/images/admired-projects/google.png'
  },
  {
    name: 'IDEO',
    mentions: 3,
    note: 'Design firm',
    url: 'https://www.ideo.com',
    image: '/images/admired-projects/ideo.png'
  },
  {
    name: 'Razorpay',
    mentions: 3,
    note: 'Indian payments company',
    reason: 'For its design team.',
    url: 'https://razorpay.com',
    image: '/images/admired-projects/razorpay.png'
  },
  {
    name: 'Special Projects',
    mentions: 3,
    note: 'London product design and invention studio',
    reason:
      'For magical interaction design that reimagines everyday experiences.',
    url: 'https://specialprojects.studio',
    image: '/images/admired-projects/special-projects.png'
  },
  {
    name: 'Spotify',
    mentions: 3,
    note: 'Music streaming service',
    reason: 'For its thoughtful execution framework for product discovery.',
    url: 'https://www.spotify.com',
    image: '/images/admired-projects/spotify.png'
  },
  {
    name: 'Superflux',
    mentions: 3,
    note: 'Design and futures studio',
    reason: 'For going beyond short-term ideas.',
    url: 'https://superflux.in',
    image: '/images/admired-projects/superflux.png'
  },
  {
    name: 'Teenage Engineering',
    mentions: 3,
    note: 'Swedish electronics and design company',
    reason: 'For playful, pretty amazing ideas.',
    url: 'https://teenage.engineering/',
    image: '/images/admired-projects/teenage-engineering.png'
  },
  {
    name: 'Vercel',
    mentions: 3,
    note: 'Web development and hosting platform',
    reason: 'For making new technology valuable and accessible to all.',
    url: 'https://vercel.com',
    image: '/images/admired-projects/vercel.png'
  },
  {
    name: 'Center for Humane Technology',
    mentions: 2,
    note: 'Nonprofit on humane technology',
    url: 'https://www.humanetech.com',
    image: '/images/admired-projects/center-for-humane-technology.png'
  },
  {
    name: 'Chayn',
    mentions: 2,
    note: 'Nonprofit building tools for survivors of gender-based violence',
    url: 'https://www.chayn.co',
    image: '/images/admired-projects/chayn.svg'
  },
  {
    name: 'Coral Gardeners',
    mentions: 2,
    note: 'Coral reef restoration organisation',
    url: 'https://coralgardeners.org/',
    image: '/images/admired-projects/coral-gardeners.png'
  },
  {
    name: 'CRED',
    mentions: 2,
    note: 'Indian fintech app',
    url: 'https://cred.club/',
    image: '/images/admired-projects/cred.png'
  },
  {
    name: 'Figma',
    mentions: 2,
    note: 'Design tool',
    url: 'https://www.figma.com/',
    image: '/images/admired-projects/figma.png'
  },
  {
    name: 'Google Maps',
    mentions: 2,
    note: "Google's mapping product",
    url: 'https://maps.google.com',
    image: '/images/admired-projects/google-maps.png'
  },
  {
    name: 'IKEA',
    mentions: 2,
    note: 'Furniture retailer',
    reason:
      'For applying AI to customer service where it matters, keeping the best of automation and the human side.',
    url: 'https://www.ikea.com',
    image: '/images/admired-projects/ikea.png'
  },
  {
    name: 'Internet Archive',
    mentions: 2,
    note: 'Home of the Wayback Machine',
    reason:
      "For preserving digital culture before it disappears, a reminder that innovation isn't only disruption.",
    url: 'https://archive.org',
    image: '/images/admired-projects/internet-archive.png'
  },
  {
    name: 'Monzo',
    mentions: 2,
    note: 'UK digital bank',
    reason:
      'For challenging, with some cheek, the way banks work and pushing older institutions to rethink.',
    url: 'https://monzo.com/',
    image: '/images/admired-projects/monzo.svg'
  },
  {
    name: 'Mozilla',
    mentions: 2,
    note: 'Maker of Firefox',
    url: 'https://www.mozilla.org/',
    image: '/images/admired-projects/mozilla.png'
  },
  {
    name: 'NASA',
    mentions: 2,
    note: 'US space agency',
    reason: 'For work that still inspires awe.',
    url: 'https://www.nasa.gov',
    image: '/images/admired-projects/nasa.png'
  },
  {
    name: 'Noora Health',
    mentions: 2,
    note: 'Indian nonprofit training family caregivers',
    url: 'https://noorahealth.org/',
    image: '/images/admired-projects/noora-health.png'
  },
  {
    name: 'Patagonia',
    mentions: 2,
    note: 'Outdoor clothing company',
    url: 'https://www.patagonia.com',
    image: '/images/admired-projects/patagonia.png'
  },
  {
    name: 'Pentagram',
    mentions: 2,
    note: 'Independent design consultancy',
    reason:
      'For still pushing creative frontiers as one of few well-known names.',
    url: 'https://www.pentagram.com/',
    image: '/images/admired-projects/pentagram.png'
  },
  {
    name: 'Projects by IF',
    mentions: 2,
    note: 'London studio for trustworthy technology, privacy and responsible AI design',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://www.projectsbyif.com/',
    image: '/images/admired-projects/projects-by-if.png'
  },
  {
    name: 'Shopify',
    mentions: 2,
    note: 'Commerce platform',
    url: 'https://www.shopify.com/',
    image: '/images/admired-projects/shopify.png'
  },
  {
    name: 'Sierra',
    mentions: 2,
    note: 'Customer service AI company',
    reason: 'For its founders.',
    url: 'https://sierra.ai',
    image: '/images/admired-projects/sierra.png'
  },
  {
    name: 'The Browser Company',
    mentions: 2,
    note: 'Maker of Arc and Dia browsers',
    reason: 'For rethinking the web browser with care for small details.',
    url: 'https://www.thebrowser.company/',
    image: '/images/admired-projects/the-browser-company.png'
  },
  {
    name: 'Uber Design',
    mentions: 2,
    note: "Uber's design team site",
    reason: 'For good service and design in a tech company.',
    url: 'https://uber.design',
    image: '/images/admired-projects/uber-design.png'
  },
  {
    name: 'Wealthsimple',
    mentions: 2,
    note: 'Canadian fintech',
    url: 'https://www.wealthsimple.com',
    image: '/images/admired-projects/wealthsimple.png'
  },
  {
    name: 'Wise',
    mentions: 2,
    note: 'International money transfer and multi-currency accounts',
    reason:
      'For making complex financial experiences feel simple, human and distinctive, with brand and product design working together.',
    url: 'https://wise.com/',
    image: '/images/admired-projects/wise.png'
  },
  {
    name: 'Ableton',
    mentions: 1,
    note: 'Music software maker',
    url: 'https://www.ableton.com/',
    image: '/images/admired-projects/ableton.png'
  },
  {
    name: 'AI, the Humanities, and the Future of Work',
    mentions: 1,
    note: "Shae O.'s Substack on AI, the humanities and work",
    reason: 'For writing on AI, the humanities and the future of work.',
    url: 'https://shaeomonijo.substack.com',
    image:
      '/images/admired-projects/ai-the-humanities-and-the-future-of-work.png'
  },
  {
    name: 'Airbnb',
    mentions: 1,
    note: 'Travel accommodation marketplace',
    reason: 'For its UX.',
    url: 'https://www.airbnb.com',
    image: '/images/admired-projects/airbnb.png'
  },
  {
    name: 'Amazon Music',
    mentions: 1,
    note: 'Music streaming service',
    url: 'https://music.amazon.com/',
    image: '/images/admired-projects/amazon-music.png'
  },
  {
    name: 'animations.dev',
    mentions: 1,
    note: "Emil Kowalski's course on web animation and interaction design",
    reason: 'For being a very cool resource.',
    url: 'https://animations.dev/',
    image: '/images/admired-projects/animations-dev.png'
  },
  {
    name: 'Ather Energy',
    mentions: 1,
    note: 'Indian electric scooter maker',
    url: 'https://www.atherenergy.com'
  },
  {
    name: 'Atkinson Hyperlegible',
    mentions: 1,
    note: "Braille Institute's free typeface page",
    reason: 'For a typeface designed to be easier to read.',
    url: 'https://www.brailleinstitute.org/freefont/'
  },
  {
    name: 'Back Market',
    mentions: 1,
    note: 'Marketplace for refurbished electronics',
    url: 'https://www.backmarket.com/',
    image: '/images/admired-projects/back-market.png'
  },
  {
    name: 'Barbican Centre',
    mentions: 1,
    note: 'London arts centre',
    reason: 'For consistent, engaging branding over many years.',
    url: 'https://www.barbican.org.uk',
    image: '/images/admired-projects/barbican-centre.png'
  },
  {
    name: 'Bauhaus',
    mentions: 1,
    note: 'German design school',
    reason: 'For a "form follows function" philosophy that is still respected.',
    url: 'https://en.wikipedia.org/wiki/Bauhaus',
    image: '/images/admired-projects/bauhaus.png'
  },
  {
    name: 'Be My Eyes',
    mentions: 1,
    note: 'App connecting blind and low-vision people with sighted volunteers and AI for visual assistance',
    url: 'https://www.bemyeyes.com/'
  },
  {
    name: 'Beam',
    mentions: 1,
    note: 'AI platform for frontline social care',
    url: 'https://beam.org/',
    image: '/images/admired-projects/beam.png'
  },
  {
    name: 'Bee Network',
    mentions: 1,
    note: "Greater Manchester's joined-up transport",
    reason:
      "For unifying Manchester's buses, trams and trains into one calm, inclusive brand and wayfinding system.",
    url: 'https://beenetwork.com',
    image: '/images/admired-projects/bee-network.png'
  },
  {
    name: 'Beneficial Computing',
    mentions: 1,
    note: 'Nonprofit AI tools for benefits access',
    reason: 'For good work on SNAP and Medicaid benefit tools.',
    url: 'https://goodcompute.org',
    image: '/images/admired-projects/beneficial-computing.png'
  },
  {
    name: 'Bengawalk',
    mentions: 1,
    note: 'Bengaluru walking and public-infrastructure advocacy',
    reason:
      'For making activism about public infrastructure interesting and accessible.',
    url: 'https://bengawalk.com/',
    image: '/images/admired-projects/bengawalk.png'
  },
  {
    name: 'Bitcoin',
    mentions: 1,
    note: 'Open-source digital currency',
    url: 'https://bitcoin.org',
    image: '/images/admired-projects/bitcoin.png'
  },
  {
    name: 'Blender',
    mentions: 1,
    note: 'Open-source 3D software',
    url: 'https://www.blender.org'
  },
  {
    name: 'Bump',
    mentions: 1,
    note: 'Friends location and social map app from amo',
    url: 'https://get.amo.co/en/bump',
    image: '/images/admired-projects/bump.png'
  },
  {
    name: 'Bureau of Digital',
    mentions: 1,
    note: 'Community for digital agency leaders',
    reason: 'For bringing agencies together, run by smart and caring people.',
    url: 'https://thebureau.community',
    image: '/images/admired-projects/bureau-of-digital.png'
  },
  {
    name: 'Canva',
    mentions: 1,
    note: 'Design platform',
    url: 'https://www.canva.com/',
    image: '/images/admired-projects/canva.png'
  },
  {
    name: 'Care City',
    mentions: 1,
    note: 'Not-for-profit health and care innovation centre',
    reason:
      'For a small team doing impactful work to improve health and care services in north-east London.',
    url: 'https://www.carecity.org',
    image: '/images/admired-projects/care-city.png'
  },
  {
    name: 'Cash App',
    mentions: 1,
    note: 'Payments app',
    url: 'https://cash.app/',
    image: '/images/admired-projects/cash-app.png'
  },
  {
    name: 'Catholic Charities USA',
    mentions: 1,
    note: 'US charity network',
    url: 'https://www.catholiccharitiesusa.org/',
    image: '/images/admired-projects/catholic-charities-usa.png'
  },
  {
    name: 'Civilla',
    mentions: 1,
    note: 'Detroit-based design nonprofit',
    url: 'https://civilla.org',
    image: '/images/admired-projects/civilla.png'
  },
  {
    name: 'Clay',
    mentions: 1,
    note: 'UI/UX design and branding agency',
    url: 'https://clay.global',
    image: '/images/admired-projects/clay.png'
  },
  {
    name: 'Code for America',
    mentions: 1,
    note: 'Civic tech nonprofit',
    url: 'https://codeforamerica.org/'
  },
  {
    name: 'Condens',
    mentions: 1,
    note: 'User research repository',
    reason:
      "For genuinely helping researchers, and prioritising features, AI ones included, without taking away people's agency.",
    url: 'https://condens.io',
    image: '/images/admired-projects/condens.png'
  },
  {
    name: 'Content Design London',
    mentions: 1,
    note: 'Content design consultancy and training',
    url: 'https://contentdesign.london',
    image: '/images/admired-projects/content-design-london.png'
  },
  {
    name: 'Contra',
    mentions: 1,
    note: 'Commission-free freelance platform for independent creatives',
    reason: 'For an amazing design organisation.',
    url: 'https://contra.com/',
    image: '/images/admired-projects/contra.png'
  },
  {
    name: 'Corner',
    mentions: 1,
    note: 'App for saving and sharing places'
  },
  {
    name: 'Creative Mentor Network',
    mentions: 1,
    note: 'UK charity mentoring young people from under-represented backgrounds into the creative industries',
    url: 'https://www.creativementornetwork.org/',
    image: '/images/admired-projects/creative-mentor-network.png'
  },
  {
    name: 'Dear Danielle and Dave',
    mentions: 1,
    note: 'Substack newsletter of letters between two UX leaders on craft, AI and leading through change',
    reason:
      "For openly sharing what they're learning and asking uncomfortable questions about the profession.",
    url: 'https://www.deardanielleanddave.com/',
    image: '/images/admired-projects/dear-danielle-and-dave.png'
  },
  {
    name: 'DeepLearning.AI',
    mentions: 1,
    note: "Andrew Ng's AI education company",
    reason:
      'For making high-quality AI education accessible to millions of learners.',
    url: 'https://www.deeplearning.ai/',
    image: '/images/admired-projects/deeplearning-ai.png'
  },
  {
    name: 'Democratic Socialists of America',
    mentions: 1,
    note: 'US political organisation',
    url: 'https://www.dsausa.org'
  },
  {
    name: "Design Council's design economy reports",
    mentions: 1,
    note: "Design Council's Design Economy programme page",
    url: 'https://www.designcouncil.org.uk/our-work/design-economy/',
    image:
      '/images/admired-projects/design-council-s-design-economy-reports.png'
  },
  {
    name: 'Design Indaba',
    mentions: 1,
    note: 'South African design platform and festival',
    url: 'https://www.designindaba.com',
    image: '/images/admired-projects/design-indaba.png'
  },
  {
    name: 'DesignX',
    mentions: 1,
    reason:
      "For openly sharing what they're learning and asking uncomfortable questions about the profession."
  },
  {
    name: 'Dipartimento per la trasformazione digitale',
    mentions: 1,
    note: 'Italian government department leading the digital transformation of public services',
    url: 'https://innovazione.gov.it/',
    image:
      '/images/admired-projects/dipartimento-per-la-trasformazione-digitale.png'
  },
  {
    name: 'Disney',
    mentions: 1,
    reason: 'For service design.',
    url: 'https://www.disney.com',
    image: '/images/admired-projects/disney.png'
  },
  {
    name: 'Distributed AI Research Institute',
    mentions: 1,
    note: 'Independent AI research institute',
    url: 'https://dair-institute.org',
    image: '/images/admired-projects/distributed-ai-research-institute.png'
  },
  {
    name: 'District by Zomato',
    mentions: 1,
    note: "Zomato's District app",
    url: 'https://www.district.in/',
    image: '/images/admired-projects/district-by-zomato.png'
  },
  {
    name: 'Duolingo',
    mentions: 1,
    note: 'Language learning app',
    url: 'https://www.duolingo.com/'
  },
  {
    name: 'Electronic Frontier Foundation',
    mentions: 1,
    note: 'Digital civil liberties nonprofit',
    url: 'https://www.eff.org/',
    image: '/images/admired-projects/electronic-frontier-foundation.png'
  },
  {
    name: 'Elyx',
    mentions: 1,
    note: 'Singapore healthspan and longevity concierge service',
    url: 'https://elyx.life/',
    image: '/images/admired-projects/elyx.png'
  },
  {
    name: 'Ethical Consumer',
    mentions: 1,
    note: 'UK not-for-profit co-op rating companies and products on ethics and sustainability',
    url: 'https://www.ethicalconsumer.org/',
    image: '/images/admired-projects/ethical-consumer.png'
  },
  {
    name: 'Family',
    mentions: 1,
    note: 'Crypto wallet app',
    url: 'https://family.co/',
    image: '/images/admired-projects/family.png'
  },
  {
    name: 'Fathom Information Design',
    mentions: 1,
    note: 'Boston data visualisation and information design studio',
    url: 'https://fathom.info/',
    image: '/images/admired-projects/fathom-information-design.png'
  },
  {
    name: 'Feeld',
    mentions: 1,
    note: 'Dating app',
    url: 'https://feeld.co/',
    image: '/images/admired-projects/feeld.png'
  },
  {
    name: 'Gapingvoid',
    mentions: 1,
    note: 'Culture design group and art studio',
    url: 'https://www.gapingvoid.com',
    image: '/images/admired-projects/gapingvoid.png'
  },
  {
    name: 'garden3d',
    mentions: 1,
    note: 'Worker-owned creative collective in New York',
    reason:
      'For genuinely considering impact and ethics in the clients and projects they choose.',
    url: 'https://www.garden3d.net/',
    image: '/images/admired-projects/garden3d.png'
  },
  {
    name: 'Global Burden of Disease study',
    mentions: 1,
    note: "IHME's GBD research programme",
    reason:
      "For the enormous challenge and scope of measuring the world's health.",
    url: 'https://www.healthdata.org/research-analysis/gbd',
    image: '/images/admired-projects/global-burden-of-disease-study.png'
  },
  {
    name: 'Google DeepMind',
    mentions: 1,
    note: 'AI lab; link is the MedGemma page',
    reason:
      'For MedGemma, open-weight clinical AI models that make secure, offline healthcare innovation possible.',
    url: 'https://developers.google.com/health-ai-developer-foundations/medgemma',
    image: '/images/admired-projects/google-deepmind.png'
  },
  {
    name: 'GovTech Singapore',
    mentions: 1,
    note: 'Singapore government technology agency',
    reason: 'For incredible work by its design team.',
    url: 'https://www.tech.gov.sg',
    image: '/images/admired-projects/govtech-singapore.png'
  },
  {
    name: 'Granola',
    mentions: 1,
    note: 'AI meeting notepad',
    url: 'https://www.granola.ai/',
    image: '/images/admired-projects/granola.png'
  },
  {
    name: 'Greater Good Studio',
    mentions: 1,
    note: 'Chicago design firm for the social sector',
    url: 'https://greatergoodstudio.com/',
    image: '/images/admired-projects/greater-good-studio.png'
  },
  {
    name: 'Greenpeace International',
    mentions: 1,
    note: 'Environmental organisation',
    url: 'https://www.greenpeace.org/global/',
    image: '/images/admired-projects/greenpeace-international.png'
  },
  {
    name: 'Habitat for Humanity International',
    mentions: 1,
    note: 'Affordable housing nonprofit',
    reason:
      'For affordable housing built with interest-free loans and sweat equity, while teaching volunteers real building skills.',
    url: 'https://www.habitat.org',
    image: '/images/admired-projects/habitat-for-humanity-international.png'
  },
  {
    name: 'HateAid',
    mentions: 1,
    note: 'German nonprofit supporting victims of online hate',
    url: 'https://hateaid.org/',
    image: '/images/admired-projects/hateaid.png'
  },
  {
    name: 'Headspace',
    mentions: 1,
    note: 'Meditation and mental health app',
    url: 'https://www.headspace.com',
    image: '/images/admired-projects/headspace.png'
  },
  {
    name: 'Heidi Health',
    mentions: 1,
    note: 'AI medical scribe',
    url: 'https://www.heidihealth.com/',
    image: '/images/admired-projects/heidi-health.png'
  },
  {
    name: 'Helen Hamlyn Centre for Design',
    mentions: 1,
    note: 'Royal College of Art inclusive design centre',
    reason: 'For important work in inclusive design.',
    url: 'https://www.rca.ac.uk/research-innovation/helen-hamlyn-centre/',
    image: '/images/admired-projects/helen-hamlyn-centre-for-design.png'
  },
  {
    name: 'Hopelab',
    mentions: 1,
    note: 'Youth mental health nonprofit',
    reason:
      'For using tech and research to support the mental health of young people, often marginalised ones.',
    url: 'https://hopelab.org',
    image: '/images/admired-projects/hopelab.png'
  },
  {
    name: 'IBM Design',
    mentions: 1,
    note: "IBM's design programme",
    reason: 'For design at a corporate scale.',
    url: 'https://www.ibm.com/design',
    image: '/images/admired-projects/ibm-design.png'
  },
  {
    name: 'IFTTT',
    mentions: 1,
    note: 'Automation service',
    url: 'https://ifttt.com/',
    image: '/images/admired-projects/ifttt.png'
  },
  {
    name: 'Impeccable',
    mentions: 1,
    note: 'Design vocabulary and skills so AI agents build better interfaces',
    reason: 'For helping anyone create well-designed software.',
    url: 'https://impeccable.style',
    image: '/images/admired-projects/impeccable.png'
  },
  {
    name: 'Inanimate',
    mentions: 1
  },
  {
    name: 'Incubator for Artificial Intelligence (i.AI)',
    mentions: 1,
    note: 'UK government AI incubator',
    reason: 'For using AI critically.',
    url: 'https://ai.gov.uk',
    image:
      '/images/admired-projects/incubator-for-artificial-intelligence-i-ai.svg'
  },
  {
    name: 'InHouse Records',
    mentions: 1,
    note: 'Record label running music education programmes inside and outside UK prisons',
    url: 'https://www.inhouse-records.com/',
    image: '/images/admired-projects/inhouse-records.png'
  },
  {
    name: 'IREAD',
    mentions: 1,
    note: 'Charity building early childhood centres',
    url: 'https://www.iread.org/',
    image: '/images/admired-projects/iread.png'
  },
  {
    name: 'IRS Direct File',
    mentions: 1,
    note: "The US government's free tax filing service",
    reason:
      'For a product designed to actually help people file their taxes, now sadly retired.',
    url: 'https://web.archive.org/web/20250416020958/https://www.irs.gov/filing/irs-direct-file-for-free',
    image: '/images/admired-projects/irs-direct-file.png'
  },
  {
    name: 'Isometric',
    mentions: 1,
    note: 'Carbon removal verification and registry company',
    reason: 'For amazing work in climate tech.',
    url: 'https://isometric.com/',
    image: '/images/admired-projects/isometric.png'
  },
  {
    name: 'James M. Marlowe Elementary School',
    mentions: 1,
    note: 'STEAM magnet school, New Port Richey, Pasco County FL',
    reason:
      'For a tailored, hands-on programme for autistic students, protected through grants when budgets were cut.',
    url: 'https://jmmes.pasco.k12.fl.us',
    image: '/images/admired-projects/james-m-marlowe-elementary-school.png'
  },
  {
    name: 'Knepp Rewilding',
    mentions: 1,
    note: 'Rewilding estate in West Sussex',
    url: 'https://knepp.co.uk/'
  },
  {
    name: 'La Machine',
    mentions: 1,
    note: 'Open-source desk gadget by Elium Studio',
    url: 'https://la-machine.fr/en/product',
    image: '/images/admired-projects/la-machine.png'
  },
  {
    name: 'Labtek Indie',
    mentions: 1,
    note: 'Indonesian design and research consultancy'
  },
  {
    name: 'Lemonade',
    mentions: 1,
    note: 'Insurance company',
    reason: 'For user delight.',
    url: 'https://www.lemonade.com',
    image: '/images/admired-projects/lemonade.png'
  },
  {
    name: "Lenny's Newsletter",
    mentions: 1,
    note: "Lenny Rachitsky's newsletter and podcast on product, growth and careers",
    url: 'https://www.lennysnewsletter.com/',
    image: '/images/admired-projects/lenny-s-newsletter.png'
  },
  {
    name: 'Little Plains',
    mentions: 1,
    note: 'Design studio',
    url: 'https://littleplains.com',
    image: '/images/admired-projects/little-plains.png'
  },
  {
    name: 'Long-Term Stock Exchange (LTSE)',
    mentions: 1,
    note: 'US stock exchange built around long-term-oriented companies',
    url: 'https://ltse.com/',
    image: '/images/admired-projects/long-term-stock-exchange-ltse.png'
  },
  {
    name: 'Low-tech Magazine',
    mentions: 1,
    note: 'Solar-powered version of Low-tech Magazine',
    url: 'https://solar.lowtechmagazine.com/',
    image: '/images/admired-projects/low-tech-magazine.svg'
  },
  {
    name: 'Madeo',
    mentions: 1,
    note: 'Social-impact creative agency, Brooklyn',
    reason: 'For the kind of work the respondent would love to do.',
    url: 'https://www.madeostudio.com/',
    image: '/images/admired-projects/madeo.png'
  },
  {
    name: "Mamdani's NYC administration",
    mentions: 1,
    note: 'NYC Public Interest Technology Crew',
    reason: 'For exciting innovation work in New York City.',
    url: 'https://www.nyc.gov/mayors-office/news/2026/07/mayor-mamdani-launches--public-interest-technology--pit--crew--t',
    image: '/images/admired-projects/mamdani-s-nyc-administration.png'
  },
  {
    name: 'Mastodon',
    mentions: 1,
    note: 'Decentralised social network',
    url: 'https://joinmastodon.org/',
    image: '/images/admired-projects/mastodon.png'
  },
  {
    name: 'MeasuringU',
    mentions: 1,
    note: 'UX research and measurement firm',
    reason: 'For investing in high-quality public, published research.',
    url: 'https://measuringu.com/',
    image: '/images/admired-projects/measuringu.png'
  },
  {
    name: 'Memphis Group',
    mentions: 1,
    note: '1980s Italian design movement',
    reason:
      'For bringing a humanist philosophy back to visual and industrial design.',
    url: 'https://en.wikipedia.org/wiki/Memphis_Group',
    image: '/images/admired-projects/memphis-group.png'
  },
  {
    name: 'Mercury',
    mentions: 1,
    note: 'Banking for startups',
    reason: 'For its design team.',
    url: 'https://mercury.com',
    image: '/images/admired-projects/mercury.png'
  },
  {
    name: 'Metalab',
    mentions: 1,
    note: 'Interface design agency',
    url: 'https://www.metalab.com/',
    image: '/images/admired-projects/metalab.png'
  },
  {
    name: 'MIT AI nutrition labels',
    mentions: 1,
    note: 'MIT Media Lab project',
    reason: 'For trying to measure the impact AI has on the people who use it.',
    url: 'https://impactbench.media.mit.edu/nutrition',
    image: '/images/admired-projects/mit-ai-nutrition-labels.png'
  },
  {
    name: 'Mule Design',
    mentions: 1,
    note: 'Design studio founded by Erika Hall and Mike Monteiro',
    reason:
      'For commitment to design research and helping designers filter out noise and know their worth.',
    url: 'https://www.muledesign.com/',
    image: '/images/admired-projects/mule-design.png'
  },
  {
    name: 'mymind',
    mentions: 1,
    note: 'Private, AI-assisted bookmarking and memory app',
    reason: 'For being calm and warm, and feeling like someone actually cared.',
    url: 'https://mymind.com/',
    image: '/images/admired-projects/mymind.png'
  },
  {
    name: "NACO's HIV/AIDS campaign",
    mentions: 1,
    note: "India's National AIDS Control Organisation",
    reason:
      'For a public health campaign with a line so simple that children remembered it decades later.',
    url: 'https://naco.mohfw.gov.in/',
    image: '/images/admired-projects/naco-s-hiv-aids-campaign.png'
  },
  {
    name: 'Naipe Foundry',
    mentions: 1,
    note: 'Brazilian type foundry',
    reason: 'For translating Brazilian culture into typography.',
    url: 'https://naipefoundry.com/',
    image: '/images/admired-projects/naipe-foundry.png'
  },
  {
    name: 'National Design Studio',
    mentions: 1,
    note: 'US federal design studio',
    url: 'https://ndstudio.gov',
    image: '/images/admired-projects/national-design-studio.png'
  },
  {
    name: 'National Geographic',
    mentions: 1,
    note: 'Science, nature and exploration media',
    url: 'https://www.nationalgeographic.com/',
    image: '/images/admired-projects/national-geographic.png'
  },
  {
    name: 'National Payments Corporation of India',
    mentions: 1,
    note: "Operator of India's UPI and RuPay payment infrastructure",
    reason: 'For building public digital infrastructure for people in India.',
    url: 'https://www.npci.org.in'
  },
  {
    name: 'Nava',
    mentions: 1,
    note: 'Civic tech public benefit corporation',
    url: 'https://www.navapbc.com/',
    image: '/images/admired-projects/nava.png'
  },
  {
    name: 'Nesta',
    mentions: 1,
    note: 'UK innovation foundation',
    reason: 'For doing brilliant work.',
    url: 'https://www.nesta.org.uk/',
    image: '/images/admired-projects/nesta.png'
  },
  {
    name: 'Netflix',
    mentions: 1,
    note: 'Streaming company',
    url: 'https://www.netflix.com/',
    image: '/images/admired-projects/netflix.png'
  },
  {
    name: 'New Bands for Old Heads',
    mentions: 1,
    note: 'Music newsletter and community',
    reason: 'For a community that helps people keep discovering new music.',
    url: 'https://www.newbandsforoldheads.com',
    image: '/images/admired-projects/new-bands-for-old-heads.png'
  },
  {
    name: 'New Public',
    mentions: 1,
    note: 'Nonprofit building better digital public spaces',
    url: 'https://newpublic.org/',
    image: '/images/admired-projects/new-public.png'
  },
  {
    name: 'NHS App',
    mentions: 1,
    note: 'Official NHS England page for the NHS App',
    reason:
      'For the scale and complexity of bringing appointments, prescriptions and records into one service.',
    url: 'https://www.nhs.uk/nhs-app/',
    image: '/images/admired-projects/nhs-app.png'
  },
  {
    name: 'Nice and Serious',
    mentions: 1,
    note: 'London B Corp creative agency for purpose-driven brands and charities',
    reason: 'For excellent work for great causes.',
    url: 'https://niceandserious.com/',
    image: '/images/admired-projects/nice-and-serious.png'
  },
  {
    name: 'Nielsen Norman Group',
    mentions: 1,
    note: 'UX research, training and consulting firm',
    reason: 'For bringing structure to chaos.',
    url: 'https://www.nngroup.com/',
    image: '/images/admired-projects/nielsen-norman-group.png'
  },
  {
    name: 'Nintendo',
    mentions: 1,
    note: 'Video game company',
    reason:
      'For trying to solve real problems rather than create them to justify revenue growth.',
    url: 'https://www.nintendo.com',
    image: '/images/admired-projects/nintendo.png'
  },
  {
    name: 'Notion',
    mentions: 1,
    note: 'Workspace and productivity software',
    url: 'https://www.notion.com/',
    image: '/images/admired-projects/notion.png'
  },
  {
    name: 'OpenSAFELY',
    mentions: 1,
    note: 'Secure health data analytics platform',
    url: 'https://www.opensafely.org',
    image: '/images/admired-projects/opensafely.png'
  },
  {
    name: 'Our Future Health',
    mentions: 1,
    note: 'UK health research programme',
    url: 'https://ourfuturehealth.org.uk',
    image: '/images/admired-projects/our-future-health.png'
  },
  {
    name: 'Panic',
    mentions: 1,
    note: 'Software company',
    url: 'https://panic.com/',
    image: '/images/admired-projects/panic.png'
  },
  {
    name: 'Paper',
    mentions: 1,
    note: 'Sketching app'
  },
  {
    name: 'Penn CHIBE',
    mentions: 1,
    note: 'Center for Health Incentives and Behavioral Economics, UPenn',
    url: 'https://chibe.upenn.edu/',
    image: '/images/admired-projects/penn-chibe.png'
  },
  {
    name: 'PeopleForBikes',
    mentions: 1,
    note: 'Cycling advocacy organisation',
    url: 'https://www.peopleforbikes.org',
    image: '/images/admired-projects/peopleforbikes.svg'
  },
  {
    name: "Pinterest's social impact fund",
    mentions: 1,
    note: 'Pinterest Impact Fund',
    url: 'https://newsroom.pinterest.com/en-gb/impact',
    image: '/images/admired-projects/pinterest-s-social-impact-fund.png'
  },
  {
    name: 'Pixxel',
    mentions: 1,
    note: 'Indian hyperspectral satellite company',
    reason: 'For space technology coming out of India.',
    url: 'https://www.pixxel.space/',
    image: '/images/admired-projects/pixxel.png'
  },
  {
    name: 'Propel',
    mentions: 1,
    note: 'App for SNAP and EBT benefits',
    url: 'https://www.propel.app/',
    image: '/images/admired-projects/propel.png'
  },
  {
    name: 'Ragged Edge',
    mentions: 1,
    note: 'London brand agency',
    url: 'https://raggededge.com/',
    image: '/images/admired-projects/ragged-edge.png'
  },
  {
    name: 'Red Stone',
    mentions: 1,
    note: 'Purpose-led creative agency, London',
    reason: 'For excellent work for great causes.'
  },
  {
    name: 'Revisual Labs',
    mentions: 1,
    note: 'Data design studio, India',
    url: 'https://revisual.co/',
    image: '/images/admired-projects/revisual-labs.png'
  },
  {
    name: 'Rivian',
    mentions: 1,
    note: 'Electric vehicle maker',
    url: 'https://rivian.com/',
    image: '/images/admired-projects/rivian.png'
  },
  {
    name: 'Sarvam AI',
    mentions: 1,
    note: 'Indian AI company',
    reason: 'For a team culture said to be great.',
    url: 'https://www.sarvam.ai/',
    image: '/images/admired-projects/sarvam-ai.svg'
  },
  {
    name: 'Schools Beyond Screens',
    mentions: 1,
    note: 'Parent-led campaign for less screen time in schools'
  },
  {
    name: 'Scope',
    mentions: 1,
    note: 'UK disability equality charity',
    url: 'https://www.scope.org.uk/',
    image: '/images/admired-projects/scope.png'
  },
  {
    name: 'Serelora',
    mentions: 1,
    note: 'AI EHR and practice platform',
    url: 'https://serelora.com/',
    image: '/images/admired-projects/serelora.png'
  },
  {
    name: 'silverorange',
    mentions: 1,
    note: 'Charlottetown, PEI web and mobile design and development agency',
    url: 'https://www.silverorange.com/'
  },
  {
    name: 'Snook',
    mentions: 1,
    note: 'UK service design studio',
    reason: 'For its people and the kind of work it did.',
    url: 'https://wearesnook.com/'
  },
  {
    name: 'Solidarity Strategies',
    mentions: 1,
    note: 'Political consulting and design firm, Washington DC',
    url: 'https://www.solidaritystrategies.com/',
    image: '/images/admired-projects/solidarity-strategies.png'
  },
  {
    name: 'SpaceX',
    mentions: 1,
    note: 'Space company',
    reason: 'For its achievements in space.',
    url: 'https://www.spacex.com/',
    image: '/images/admired-projects/spacex.png'
  },
  {
    name: 'Stable Diffusion',
    mentions: 1,
    note: 'Open image-generation model',
    reason:
      'For research that made high-quality image generation fast enough for ordinary computers.',
    url: 'https://github.com/CompVis/stable-diffusion',
    image: '/images/admired-projects/stable-diffusion.png'
  },
  {
    name: 'Storybook',
    mentions: 1,
    note: 'UI component workshop tool',
    reason:
      "For bridging design and development by showing what's in the codebase.",
    url: 'https://storybook.js.org/',
    image: '/images/admired-projects/storybook.svg'
  },
  {
    name: 'Strong Towns',
    mentions: 1,
    note: 'US nonprofit for financially strong towns',
    url: 'https://www.strongtowns.org',
    image: '/images/admired-projects/strong-towns.png'
  },
  {
    name: 'Studio Duran',
    mentions: 1
  },
  {
    name: 'Studio Ghibli',
    mentions: 1,
    note: 'Japanese animation studio (Miyazaki, Takahata)',
    reason:
      'For stories with real meaning, and visuals made and detailed by humans, not AI.',
    url: 'https://www.ghibli.jp/',
    image: '/images/admired-projects/studio-ghibli.png'
  },
  {
    name: 'Studio Lutalica',
    mentions: 1,
    note: 'Queer and feminist design studio',
    url: 'https://lutalica.studio/',
    image: '/images/admired-projects/studio-lutalica.png'
  },
  {
    name: 'Studio PingPong',
    mentions: 1,
    note: 'Design studio, Bangalore and Kolkata',
    url: 'https://studiopingpong.com/',
    image: '/images/admired-projects/studio-pingpong.png'
  },
  {
    name: 'SUPERRR Lab',
    mentions: 1,
    note: 'Berlin feminist tech and future-focused lab',
    url: 'https://superrr.net/en',
    image: '/images/admired-projects/superrr-lab.png'
  },
  {
    name: 'Surge AI',
    mentions: 1,
    note: 'Human data company for AI training',
    reason:
      'For showing how a commitment to mission, quality and culture can become an advantage.',
    url: 'https://surgehq.ai/',
    image: '/images/admired-projects/surge-ai.png'
  },
  {
    name: 'TCS marathons',
    mentions: 1,
    note: 'TCS portal for its sponsored marathons',
    reason: 'For organising huge marathons that raise millions for charity.',
    url: 'https://www.tcsmarathons.com'
  },
  {
    name: 'Telepatia',
    mentions: 1,
    note: 'Latin American clinical AI startup',
    url: 'https://telepatia.ai/'
  },
  {
    name: 'Temple',
    mentions: 1,
    note: 'Wearable by Deepinder Goyal',
    reason: 'For a promising project.'
  },
  {
    name: 'Tempus AI',
    mentions: 1,
    note: 'Precision medicine and AI company',
    reason: 'For really strong design in a healthcare company.',
    url: 'https://www.tempus.com'
  },
  {
    name: 'Test, Learn and Grow',
    mentions: 1,
    note: 'Cabinet Office-led programme bringing test-and-learn methods to UK public service delivery',
    url: 'https://testlearnandgrow.blog.gov.uk/',
    image: '/images/admired-projects/test-learn-and-grow.png'
  },
  {
    name: 'The Onion',
    mentions: 1,
    note: 'Satirical news publication',
    reason:
      'For keeping its brand and voice through decades of media change, doing real good like buying Infowars, and using no AI slop.',
    url: 'https://theonion.com',
    image: '/images/admired-projects/the-onion.png'
  },
  {
    name: 'The Pudding',
    mentions: 1,
    note: 'Digital publication of visual essays and data journalism',
    reason:
      'For keeping long-form reading authentic in a world of AI summaries.',
    url: 'https://pudding.cool/',
    image: '/images/admired-projects/the-pudding.png'
  },
  {
    name: 'The School for Moral Ambition',
    mentions: 1,
    note: "Movement and fellowship programme helping talented people work on the world's most pressing problems",
    url: 'https://www.moralambition.org/',
    image: '/images/admired-projects/the-school-for-moral-ambition.png'
  },
  {
    name: 'The Turing Way',
    mentions: 1,
    note: 'Open community handbook for reproducible data science',
    url: 'https://book.the-turing-way.org/',
    image: '/images/admired-projects/the-turing-way.png'
  },
  {
    name: 'Tines',
    mentions: 1,
    note: 'Workflow and security automation platform',
    reason: 'For amazing work.',
    url: 'https://www.tines.com/',
    image: '/images/admired-projects/tines.png'
  },
  {
    name: 'TinT',
    mentions: 1,
    note: 'Newsletter and community on AI and technology for therapists',
    url: 'https://the-technology-informed-therapist.kit.com/',
    image: '/images/admired-projects/tint.png'
  },
  {
    name: 'Tiny Miracles',
    mentions: 1,
    note: 'Community development nonprofit',
    reason: 'For inspiring, on-the-ground work with communities.',
    url: 'https://tinymiracles.com',
    image: '/images/admired-projects/tiny-miracles.png'
  },
  {
    name: 'Titan Company',
    mentions: 1,
    note: 'Indian watch and jewellery company',
    url: 'https://www.titancompany.in',
    image: '/images/admired-projects/titan-company.png'
  },
  {
    name: 'Too Good To Go',
    mentions: 1,
    note: 'App that lets shops and restaurants sell surplus food cheaply to fight food waste',
    reason:
      'For tackling food waste with real value built into the business model.',
    url: 'https://www.toogoodtogo.com/'
  },
  {
    name: 'Treble Technologies',
    mentions: 1,
    note: 'Acoustics simulation software, Reykjavik',
    url: 'https://www.treble.tech/',
    image: '/images/admired-projects/treble-technologies.png'
  },
  {
    name: 'TrustedHousesitters',
    mentions: 1,
    note: 'Membership platform matching pet owners with trusted house and pet sitters',
    url: 'https://www.trustedhousesitters.com/',
    image: '/images/admired-projects/trustedhousesitters.png'
  },
  {
    name: 'untitled.stream',
    mentions: 1,
    note: 'App for privately sharing unreleased music'
  },
  {
    name: 'US Digital Service Playbook',
    mentions: 1,
    note: 'playbook.cio.gov redirects here',
    reason:
      'For common-sense principles that non-designers can understand and governments use to judge vendors.',
    url: 'https://playbook.usds.gov',
    image: '/images/admired-projects/us-digital-service-playbook.png'
  },
  {
    name: 'VA digital team',
    mentions: 1,
    note: 'US Department of Veterans Affairs digital service site',
    reason: "For the team's work at the US Department of Veterans Affairs.",
    url: 'https://digital.va.gov',
    image: '/images/admired-projects/va-digital-team.png'
  },
  {
    name: 'Veganuary',
    mentions: 1,
    note: 'UK-founded charity encouraging people to try vegan for January and beyond',
    url: 'https://veganuary.com/',
    image: '/images/admired-projects/veganuary.png'
  },
  {
    name: 'Video Game History Foundation',
    mentions: 1,
    note: 'Nonprofit preserving video game history',
    reason:
      'For preserving games, a young medium whose history decays fast and often dies with its creators.',
    url: 'https://gamehistory.org',
    image: '/images/admired-projects/video-game-history-foundation.png'
  },
  {
    name: 'Whoop',
    mentions: 1,
    note: 'Wearable health tracker',
    reason:
      'For biomarker blood tests that work as a system for spotting early signs of health problems.',
    url: 'https://www.whoop.com'
  },
  {
    name: 'Wikipedia',
    mentions: 1,
    note: 'Free online encyclopedia',
    url: 'https://www.wikipedia.org/',
    image: '/images/admired-projects/wikipedia.png'
  },
  {
    name: 'Yoto',
    mentions: 1,
    note: 'Screen-free audio player and card system for kids',
    url: 'https://yotoplay.com/',
    image: '/images/admired-projects/yoto.png'
  },
  {
    name: 'Zerodha',
    mentions: 1,
    note: 'Indian stockbroker',
    reason: 'For an app that is easy to use.',
    url: 'https://zerodha.com',
    image: '/images/admired-projects/zerodha.png'
  }
];
