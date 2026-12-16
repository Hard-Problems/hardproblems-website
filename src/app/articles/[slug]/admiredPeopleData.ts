// Everyone named in answers to "Whose work in design or product do you
// admire?", from the 780-response survey. `mentions` is how many people
// named them; `role` and `reason` were written by hand when the answers
// were read, and every link was checked by hand at the time.
//
// Someone with no `url` was named but could not be confirmed as a public
// figure, so they appear without a link. `image` is set only where a photo
// has been placed in public/images/admired/.
//
// Generated once from the survey analysis — edit this file directly.

export type AdmiredPerson = {
  name: string;
  mentions: number;
  role?: string;
  reason?: string;
  url?: string;
  image?: string;
};

export const ADMIRED_PEOPLE: AdmiredPerson[] = [
  {
    name: 'Erika Hall',
    mentions: 10,
    role: 'Co-founder of Mule Design, author of Just Enough Research',
    reason:
      'For original thinking, useful frameworks and an honest, easy-to-follow critique of the design field that stays clear of fads.',
    url: 'https://muledesign.com/mule-design-founder-bios',
    image: '/images/admired/erika-hall.jpg'
  },
  {
    name: 'Mike Monteiro',
    mentions: 8,
    role: 'Co-founder Mule Design, author of Ruined by Design',
    reason:
      'For speaking hard truths about design ethics, critical thinking, and being a voice of reason against hype.',
    url: 'https://www.mikemonteiro.com/',
    image: '/images/admired/mike-monteiro.jpg'
  },
  {
    name: 'Michael Riddering',
    mentions: 4,
    role: 'Host of the Dive Club podcast',
    reason:
      'For the Dive Club podcast, which features designers navigating the shifts in the craft.',
    url: 'https://www.dive.club',
    image: '/images/admired/michael-riddering.jpg'
  },
  {
    name: 'Lou Downe',
    mentions: 4,
    role: 'School of Good Services, author of Good Services',
    reason:
      'For establishing good practice, a pragmatic and systematic approach to improving service design, and advocating for the discipline.',
    url: 'https://loudowne.com/',
    image: '/images/admired/lou-downe.jpg'
  },
  {
    name: 'Dieter Rams',
    mentions: 3,
    role: 'Industrial designer',
    reason:
      'For great products made without ego or chasing trends, and for quietly sticking to the work.',
    url: 'https://en.wikipedia.org/wiki/Dieter_Rams',
    image: '/images/admired/dieter-rams.jpg'
  },
  {
    name: 'Tom Harman',
    mentions: 3,
    url: 'https://www.harmantom.com/',
    reason:
      'For trusting, encouraging leadership with a gentle approach in a hard-nosed industry.',
    image: '/images/admired/tom-harman.jpg'
  },
  {
    name: 'Josh Puckett',
    mentions: 3,
    role: 'Designer who makes free design tools',
    reason:
      'For generously making high-quality design tools that others can use for free.',
    url: 'https://joshpuckett.me/',
    image: '/images/admired/josh-puckett.jpg'
  },
  {
    name: 'Vitaly Friedman',
    mentions: 3,
    role: 'Co-founder of Smashing Magazine',
    reason:
      'For being thought leaders in UX who build inclusive communities through training, mentorship and teaching.',
    url: 'https://www.smashingmagazine.com/author/vitaly-friedman/',
    image: '/images/admired/vitaly-friedman.jpg'
  },
  {
    name: 'Emil Kowalski',
    mentions: 3,
    role: 'Design engineer',
    url: 'https://emilkowal.ski/',
    image: '/images/admired/emil-kowalski.jpg'
  },
  {
    name: 'Indi Young',
    mentions: 3,
    role: 'Researcher, author of Mental Models and Practical Empathy',
    reason:
      'For empathy, ignoring fads and understanding how tech can harm people.',
    url: 'https://indiyoung.com/',
    image: '/images/admired/indi-young.jpg'
  },
  {
    name: 'Pavel Samsonov',
    mentions: 3,
    role: 'Designer and writer, The Product Picnic newsletter',
    reason:
      'For thoughtful writing that draws on great work inside and outside design.',
    url: 'https://pavelsamsonov.com/',
    image: '/images/admired/pavel-samsonov.jpg'
  },
  {
    name: 'John Cutler',
    mentions: 3,
    role: 'Product writer, The Beautiful Mess',
    url: 'https://cutlefish.substack.com',
    image: '/images/admired/john-cutler.jpg'
  },
  {
    name: 'Dana Chisnell',
    mentions: 2,
    role: 'Civic design pioneer',
    reason:
      'For years of civic tech work, from voting to USDS and DHS, that left a path for others to follow.',
    url: 'https://danachisnell.com/about/',
    image: '/images/admired/dana-chisnell.jpg'
  },
  {
    name: 'Vuokko Aro',
    mentions: 2,
    role: 'Chief Design Officer at Monzo',
    reason:
      'For leading with trust, empathy and heart, and for looking after the people in design.',
    url: 'https://www.sxswlondon.com/speakers/2025/vuokko-aro-718ce207',
    image: '/images/admired/vuokko-aro.jpg'
  },
  {
    name: 'Abby Covert',
    mentions: 2,
    role: 'Information architect, author of How to Make Sense of Any Mess',
    reason:
      'For information architecture work that inspires others and focuses on the timeless parts of the job.',
    url: 'https://productsofdesign.sva.edu/faculty/abby-covert-2',
    image: '/images/admired/abby-covert.jpg'
  },
  {
    name: 'Karri Saarinen',
    mentions: 2,
    role: 'Co-founder and CEO of Linear',
    reason:
      'For showing, as a design founder, that sweating the details is a good business strategy.',
    url: 'https://karrisaarinen.com/',
    image: '/images/admired/karri-saarinen.jpg'
  },
  {
    name: 'Jony Ive',
    mentions: 2,
    role: 'Designer, ex-Apple CDO, founder of LoveFrom',
    reason:
      'For impeccable work across products that have shaped millions of lives.',
    url: 'https://en.wikipedia.org/wiki/Jony_Ive',
    image: '/images/admired/jony-ive.jpg'
  },
  {
    name: 'Luke Wroblewski',
    mentions: 2,
    role: 'Product designer',
    reason: 'For an active blog that shares his ideas and explorations.',
    url: 'https://www.lukew.com/about/',
    image: '/images/admired/luke-wroblewski.jpg'
  },
  {
    name: 'Sara Wachter-Boettcher',
    mentions: 2,
    role: 'Author of Technically Wrong',
    reason:
      "For speaking up against tech's dysfunctions while still doing the work, and fighting for better tech.",
    url: 'https://www.sarawb.com/',
    image: '/images/admired/sara-wachter-boettcher.jpg'
  },
  {
    name: 'Elon Musk',
    mentions: 2,
    role: 'CEO of Tesla and SpaceX',
    reason:
      "For relentless focus and public build-measure-learn on rockets, an impact even critics can't deny.",
    url: 'https://en.wikipedia.org/wiki/Elon_Musk',
    image: '/images/admired/elon-musk.jpg'
  },
  {
    name: 'Paula Scher',
    mentions: 2,
    role: 'Partner at Pentagram New York',
    reason: "For Pentagram's continuing interesting work.",
    url: 'https://www.pentagram.com/about/paula-scher',
    image: '/images/admired/paula-scher.jpg'
  },
  {
    name: 'Nick Pattison',
    mentions: 2,
    reason:
      'For outstanding, down-to-earth brand design, run in fast sprints with barely any AI.'
  },
  {
    name: 'Scott Berkun',
    mentions: 2,
    role: 'Writer and speaker on creativity, design and leadership',
    reason:
      'For a philosophical approach to work, self-awareness, integrity and the ability to change.',
    url: 'https://scottberkun.com/',
    image: '/images/admired/scott-berkun.jpg'
  },
  {
    name: 'Sarah Gold',
    mentions: 2,
    role: 'Founder of Projects by IF',
    reason: 'For building a career and business around privacy and trust.',
    url: 'https://sarah.gold'
  },
  {
    name: 'Simon Wardley',
    mentions: 2,
    role: 'Creator of Wardley maps',
    reason: 'For his strategy maps.',
    url: 'https://blog.gardeviance.org/',
    image: '/images/admired/simon-wardley.jpg'
  },
  {
    name: 'Teresa Torres',
    mentions: 2,
    role: 'Product discovery coach, author of Continuous Discovery Habits',
    reason:
      'For a structured, value-driven approach to testing problems just in time.',
    url: 'https://www.producttalk.org/',
    image: '/images/admired/teresa-torres.jpg'
  },
  {
    name: 'Paul Macgregor',
    mentions: 2,
    role: 'Designer at Linear',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://works.pm/'
  },
  {
    name: 'Jared Spool',
    mentions: 2,
    role: 'Founder of UIE and co-founder of Center Centre; long-time UX researcher and speaker. (jaredspool.com is now a parked domain.)',
    reason: 'For bridging UX and business, and bringing structure to chaos.',
    url: 'https://centercentre.com/jared-spool/'
  },
  {
    name: 'Claire Vo',
    mentions: 2,
    role: 'Product leader and founder of ChatPRD; host of the How I AI podcast.',
    url: 'https://clairevo.com/',
    image: '/images/admired/claire-vo.jpg'
  },
  {
    name: 'Atul Khola',
    mentions: 2,
    role: 'Bangalore product design leader; ex-CRED Lead Product Designer (NeoPOP design system), cult.fit, Toppr.',
    reason: 'For craft and finish.',
    url: 'https://www.atulkhola.com/'
  },
  {
    name: 'Peter Merholz',
    mentions: 2,
    role: 'Co-founder Adaptive Path',
    reason: 'For bringing clarity to the things designers struggle with.',
    url: 'https://www.peterme.com/'
  },
  {
    name: 'Jesse James Garrett',
    mentions: 2,
    role: 'UX pioneer, Adaptive Path co-founder, Elements of User Experience',
    reason: 'For bringing clarity to the things designers struggle with.',
    url: 'https://en.wikipedia.org/wiki/Jesse_James_Garrett',
    image: '/images/admired/jesse-james-garrett.jpg'
  },
  {
    name: 'Jon Kolko',
    mentions: 2,
    role: 'Designer, writer, educator',
    reason: 'For his teaching.',
    url: 'https://www.jonkolko.com/'
  },
  {
    name: 'Nikki Anderson',
    mentions: 2,
    role: 'User research coach and writer',
    reason:
      'For being thought leaders in UX who build inclusive communities through training, mentorship and teaching.',
    url: 'https://uxrstrategist.com/',
    image: '/images/admired/nikki-anderson.jpg'
  },
  {
    name: 'Jeff Gothelf',
    mentions: 2,
    role: 'Co-author of Lean UX and Sense & Respond; product and org-agility coach.',
    reason: 'For bridging UX and the real business world.',
    url: 'https://jeffgothelf.com/',
    image: '/images/admired/jeff-gothelf.jpg'
  },
  {
    name: 'David Attenborough',
    mentions: 1,
    role: 'Broadcaster and naturalist',
    url: 'https://en.wikipedia.org/wiki/David_Attenborough',
    image: '/images/admired/david-attenborough.jpg'
  },
  {
    name: 'George Aye',
    mentions: 1,
    role: 'Co-founder, Greater Good Studio',
    reason:
      'For inclusive design for everyone that avoids doing harm to society.',
    url: 'https://design.northwestern.edu/people/profiles/aye-george.html',
    image: '/images/admired/george-aye.jpg'
  },
  {
    name: 'Ioana Teleanu',
    mentions: 1,
    role: 'AI product design leader',
    reason: 'For her authenticity in UX and AI experience design.',
    url: 'https://ro.linkedin.com/in/ioanateleanu',
    image: '/images/admired/ioana-teleanu.jpg'
  },
  {
    name: 'David Hoang',
    mentions: 1,
    role: 'VP Head of Design, Rovo & AI at Atlassian',
    reason: 'For clear thinking about how design fits into organisations.',
    url: 'https://www.davidhoang.com/'
  },
  {
    name: 'Don Norman',
    mentions: 1,
    role: 'Author of The Design of Everyday Things',
    reason:
      'For consistently championing human-centred design that makes everyday life easier.',
    url: 'https://jnd.org/about-don-norman/about-don-norman/',
    image: '/images/admired/don-norman.jpg'
  },
  {
    name: 'Daniel Eberhard',
    mentions: 1,
    role: 'Founder and CEO of KOHO'
  },
  {
    name: 'Jessica Walsh',
    mentions: 1,
    role: 'Founder of &Walsh',
    reason: 'For always doing amazing things.',
    url: 'https://andwalsh.com/',
    image: '/images/admired/jessica-walsh.jpg'
  },
  {
    name: 'Julian House',
    mentions: 1,
    role: 'Graphic designer, formerly at Intro',
    reason: 'For sheer innovation and creativity.',
    url: 'https://en.wikipedia.org/wiki/Julian_House'
  },
  {
    name: 'Mark Farrow',
    mentions: 1,
    role: 'Founder of Farrow Design, London',
    reason: 'For showing what great design looks like.',
    url: 'https://www.farrowdesign.com/'
  },
  {
    name: 'Melanie Perkins',
    mentions: 1,
    role: 'Co-founder and CEO of Canva',
    reason: 'For being a great and ethical leader.',
    url: 'https://en.wikipedia.org/wiki/Melanie_Perkins',
    image: '/images/admired/melanie-perkins.jpg'
  },
  {
    name: 'Annalee Newitz',
    mentions: 1,
    role: 'Science journalist and author',
    reason: 'For challenging the role of technology and imagining new futures.',
    url: 'https://www.techsploitation.com/',
    image: '/images/admired/annalee-newitz.jpg'
  },
  {
    name: 'Ed Zitron',
    mentions: 1,
    role: 'Tech critic',
    reason: 'For critical journalism that holds big tech to account.',
    url: 'https://www.wheresyoured.at/about/',
    image: '/images/admired/ed-zitron.jpg'
  },
  {
    name: 'Cyd Harrell',
    mentions: 1,
    role: 'Chief Digital Services Officer, City & County of San Francisco',
    reason:
      'For being a woman leader in tech who does real work that helps people.',
    url: 'https://cydharrell.com/'
  },
  {
    name: 'Jon Hicks',
    mentions: 1,
    role: 'Designer of the Firefox logo',
    reason:
      'For decades of consistent, modest, great work and a high-quality newsletter.',
    url: 'https://hicks.design/',
    image: '/images/admired/jon-hicks.jpg'
  },
  {
    name: 'Marty Cagan',
    mentions: 1,
    role: 'Founder of SVPG, author of Inspired',
    reason: 'For great product principles.',
    url: 'https://www.svpg.com/team/marty-cagan/',
    image: '/images/admired/marty-cagan.jpg'
  },
  {
    name: 'Lenny Rachitsky',
    mentions: 1,
    role: "Author of Lenny's Newsletter and Podcast",
    reason: 'For bringing awareness and education to product work.',
    url: 'https://www.lennysnewsletter.com/about'
  },
  {
    name: 'Doreen Lorenzo',
    mentions: 1,
    role: 'Former frog president',
    reason:
      'For even-keeled, smart leadership that builds the value of design, from frog to the University of Texas.',
    url: 'https://en.wikipedia.org/wiki/Doreen_Lorenzo',
    image: '/images/admired/doreen-lorenzo.jpg'
  },
  {
    name: 'Brian Lovin',
    mentions: 1,
    role: 'Product designer/engineer',
    reason:
      'For whole product and business thinking, and generously sharing what he learns.',
    url: 'https://brianlovin.com/about'
  },
  {
    name: 'Cap Watkins',
    mentions: 1,
    role: 'Design leader',
    reason:
      'For writing about managing design teams and the structures that support designers.',
    url: 'https://capwatkins.com/',
    image: '/images/admired/cap-watkins.jpg'
  },
  {
    name: 'Dan Klyn',
    mentions: 1,
    role: 'Information architect, co-founder of The Understanding Group',
    reason:
      'For focusing on the timeless parts of the work that outlast tools.',
    url: 'https://understandinggroup.com/dan-klyn'
  },
  {
    name: 'Jennifer Pahlka',
    mentions: 1,
    role: 'Founder of Code for America',
    reason: 'For leadership that drew people into civic tech.',
    url: 'https://en.wikipedia.org/wiki/Jennifer_Pahlka',
    image: '/images/admired/jennifer-pahlka.jpg'
  },
  {
    name: 'Tina J. Walha',
    mentions: 1,
    role: 'CEO of U.S. Digital Response',
    reason: 'For leadership that drew people into civic tech.',
    url: 'https://www.usdigitalresponse.org/resources/introducing-usdrs-new-ceo'
  },
  {
    name: 'Michelle Morrison',
    mentions: 1,
    role: 'DesignOps and creative leader',
    reason: 'For being an outstanding mentor and creative leader in DesignOps.',
    url: 'https://substack.com/@michellemorrison'
  },
  {
    name: 'Yuhki Yamashita',
    mentions: 1,
    role: 'Chief Product Officer at Figma',
    url: 'https://productschool.com/product-leaders/yuhki-yamashita'
  },
  {
    name: 'Massimo Vignelli',
    mentions: 1,
    role: 'Graphic and industrial designer',
    reason: 'For being unapologetic about creating great products.',
    url: 'https://en.wikipedia.org/wiki/Massimo_Vignelli',
    image: '/images/admired/massimo-vignelli.jpg'
  },
  {
    name: 'Debbie Millman',
    mentions: 1,
    role: 'Host of Design Matters',
    reason: 'For being unapologetic about creating great products.',
    url: 'https://debbiemillman.com/',
    image: '/images/admired/debbie-millman.jpg'
  },
  {
    name: 'Adham Dannaway',
    mentions: 1,
    role: 'Product designer, author of Practical UI',
    reason:
      'For a career path from graphic to product design that made him a pillar of the design community.',
    url: 'https://www.adhamdannaway.com/about',
    image: '/images/admired/adham-dannaway.jpg'
  },
  {
    name: 'Aleks Melnikova',
    mentions: 1,
    role: 'Design leader and coach, founder of DRASA Studio',
    reason:
      'For coaching designers, inspiring new ways of working and looking after people.',
    url: 'https://interaction23.ixda.org/speakers/aleks-melnikova.html',
    image: '/images/admired/aleks-melnikova.jpg'
  },
  {
    name: 'Johanna Kollmann',
    mentions: 1,
    role: 'UX and product strategist',
    reason: 'For inspiring new ways of working as a design lead.',
    url: 'https://interaction16.ixda.org/speakers/johanna-kollmann/index.html',
    image: '/images/admired/johanna-kollmann.jpg'
  },
  {
    name: 'Nick Foster',
    mentions: 1,
    role: 'Designer and futurist',
    reason: 'For inspiring work and bringing clarity to hard questions.',
    url: 'https://idsa.org/?p=26066',
    image: '/images/admired/nick-foster.jpg'
  },
  {
    name: 'Simone Rebaudengo',
    mentions: 1,
    role: 'Interaction designer, co-founder of OIO',
    reason: 'For inspiring new ways of working.',
    url: 'https://interaction16.ixda.org/speakers/simone-rebaudengo/index.html',
    image: '/images/admired/simone-rebaudengo.jpg'
  },
  {
    name: 'Warren Hutchinson',
    mentions: 1,
    role: 'Founder of ELSE, chair of the Design Business Association',
    reason: 'For inspiring new ways of working as a design lead.',
    url: 'https://www.dba.org.uk/meet-the-dbas-new-chair/',
    image: '/images/admired/warren-hutchinson.jpg'
  },
  {
    name: 'Andrea Mignolo',
    mentions: 1,
    role: 'Design leader turned executive coach',
    reason: 'For bringing clarity and coaching designers.',
    url: 'https://www.ciid.dk/community/andrea-mignolo',
    image: '/images/admired/andrea-mignolo.jpg'
  },
  {
    name: 'Whitney Hess',
    mentions: 1,
    role: 'Executive coach, former UX designer',
    reason: 'For helping people as a designer turned coach.',
    url: 'https://whitneyhess.com/about/',
    image: '/images/admired/whitney-hess.jpg'
  },
  {
    name: 'Ben Bashford',
    mentions: 1,
    role: 'Product designer',
    reason: 'For inspiring new ways of working.',
    url: 'https://benbashford.com/'
  },
  {
    name: 'Jason Mesut',
    mentions: 1,
    role: 'Design coach/strategist, Resonant Futures',
    reason:
      'For hosting events that give quieter voices a chance, and bringing clarity to the field.',
    url: 'https://www.resonantfutures.com/',
    image: '/images/admired/jason-mesut.jpg'
  },
  {
    name: 'Adrian Westaway',
    mentions: 1,
    role: 'Co-founder, Special Projects',
    reason: 'For inspiring design work.',
    url: 'https://specialprojects.studio/about'
  },
  {
    name: 'Clara Gaggero Westaway',
    mentions: 1,
    role: 'Co-founder and creative director, Special Projects',
    reason: 'For inspiring design work.',
    url: 'https://specialprojects.studio/about'
  },
  {
    name: 'Louis Rosenfeld',
    mentions: 1,
    role: 'Founder of Rosenfeld Media',
    reason:
      'For sharing generously for free and genuinely caring where the field is going.',
    url: 'https://en.wikipedia.org/wiki/Louis_Rosenfeld'
  },
  {
    name: 'Steve Portigal',
    mentions: 1,
    role: 'Principal, Portigal Consulting',
    reason: 'For his humility.',
    url: 'https://portigal.com/about/',
    image: '/images/admired/steve-portigal.jpg'
  },
  {
    name: 'Cat Drew',
    mentions: 1,
    role: 'Chief Design Officer, Design Council',
    reason: 'For establishing good practice and making service design count.',
    url: 'https://www.designcouncil.org.uk/who-we-are/our-people/person/cat-drew/',
    image: '/images/admired/cat-drew.jpg'
  },
  {
    name: 'Martin Jordan',
    mentions: 1,
    role: 'Former head of service design, GDS',
    reason: 'For establishing good practice and making service design count.',
    url: 'https://gds.blog.gov.uk/author/martinjordan'
  },
  {
    name: 'John V Willshire',
    mentions: 1,
    role: 'Founder of Smithery strategic design practice',
    reason: 'For a brilliant mind and generous sharing.',
    url: 'https://smithery.com/about',
    image: '/images/admired/john-v-willshire.jpg'
  },
  {
    name: 'Katie Dill',
    mentions: 1,
    role: 'Head of Design at Stripe',
    reason: 'For being one of the few design leaders speaking up.',
    url: 'https://www.linkedin.com/in/katie-dill-79168b3/',
    image: '/images/admired/katie-dill.jpg'
  },
  {
    name: 'Laura Kalbag',
    mentions: 1,
    role: 'Designer, Small Technology Foundation',
    reason: 'For fighting for better tech.',
    url: 'https://laurakalbag.com/bio/',
    image: '/images/admired/laura-kalbag.jpg'
  },
  {
    name: 'Máirín Duffy',
    mentions: 1,
    role: 'Senior interaction designer, Red Hat',
    reason: 'For fighting for better tech.',
    url: 'https://mairin.wordpress.com/about/'
  },
  {
    name: 'Sasha Costanza-Chock',
    mentions: 1,
    role: 'Author of Design Justice',
    reason: 'For fighting for better tech.',
    url: 'https://en.wikipedia.org/wiki/Sasha_Costanza-Chock',
    image: '/images/admired/sasha-costanza-chock.jpg'
  },
  {
    name: 'Meredith Whittaker',
    mentions: 1,
    role: 'President of Signal',
    reason: 'For fighting for better tech.',
    url: 'https://en.wikipedia.org/wiki/Meredith_Whittaker',
    image: '/images/admired/meredith-whittaker.jpg'
  },
  {
    name: 'Timnit Gebru',
    mentions: 1,
    role: 'Founder, DAIR',
    reason: 'For fighting for better tech.',
    url: 'https://dair-institute.org/team/timnit-gebru/',
    image: '/images/admired/timnit-gebru.jpg'
  },
  {
    name: 'Eva Galperin',
    mentions: 1,
    role: 'Director of Cybersecurity, EFF',
    reason: 'For fighting for better tech.',
    url: 'https://www.eff.org/about/staff/eva-galperin',
    image: '/images/admired/eva-galperin.jpg'
  },
  {
    name: 'Hera Hussain',
    mentions: 1,
    role: 'Founder of Chayn',
    reason: 'For fighting for better tech.',
    url: 'https://ashoka.org/en/fellow/hera-hussain'
  },
  {
    name: 'Eric Ries',
    mentions: 1,
    role: 'Author of The Lean Startup',
    reason: 'For The Lean Startup.',
    url: 'https://en.wikipedia.org/wiki/Eric_Ries',
    image: '/images/admired/eric-ries.jpg'
  },
  {
    name: 'Vivianne Castillo',
    mentions: 1,
    role: 'UX researcher/educator, founder of HmntyCntrd',
    reason:
      'For teaching researchers and designers to hone their craft and forge their own paths.',
    url: 'https://womentalkdesign.com/speakers/vivianne-castillo/',
    image: '/images/admired/vivianne-castillo.jpg'
  },
  {
    name: 'Julia Petretta',
    mentions: 1,
    role: 'Product and design leader, founder of Lumio',
    reason: 'For pairing product-led design with sharp business understanding.',
    url: 'https://2026.uxlondon.com/speakers/julia-petretta/'
  },
  {
    name: 'Aaron Gustafson',
    mentions: 1,
    role: 'Web standards and accessibility',
    reason:
      'For mentoring others and building tools and education for everyone, with humility and humour.',
    url: 'https://www.aaron-gustafson.com/about/',
    image: '/images/admired/aaron-gustafson.jpg'
  },
  {
    name: 'Gil Durán',
    mentions: 1,
    role: 'Journalist',
    reason: 'For pushing back against big tech.',
    url: 'https://www.thenerdreich.com/'
  },
  {
    name: 'Karen Hao',
    mentions: 1,
    role: 'AI journalist, author of Empire of AI',
    reason: 'For pushing back against big tech.',
    url: 'https://karendhao.com/'
  },
  {
    name: 'Sarah Wynn-Williams',
    mentions: 1,
    role: 'Author of Careless People, former Facebook policy director',
    reason: 'For pushing back against big tech.',
    url: 'https://en.wikipedia.org/wiki/Sarah_Wynn-Williams',
    image: '/images/admired/sarah-wynn-williams.jpg'
  },
  {
    name: 'Adam StJohn Lawrence',
    mentions: 1,
    role: 'Co-author of This is Service Design Doing',
    reason:
      'For co-creating the Global Service Jam and giving the service design community hope, generously.',
    url: 'https://www.thisisservicedesigndoing.com/executive-school-faculty'
  },
  {
    name: 'Itziar Pobes',
    mentions: 1,
    role: 'Service designer, co-founder of Service Design Disrupted',
    reason:
      "For brilliant analysis of the field and building Barcelona's service design scene.",
    url: 'https://www.thisishcd.com/directory/itziar-pobes',
    image: '/images/admired/itziar-pobes.jpg'
  },
  {
    name: 'Jeff Sauro',
    mentions: 1,
    role: 'Founder of MeasuringU, quantitative UX research',
    reason: 'For methodological integrity in research.',
    url: 'https://measuringu.com/about/'
  },
  {
    name: 'Nancy Conrad',
    mentions: 1,
    role: 'Founder and chairman of the Conrad Foundation',
    reason: 'For still running a nonprofit in her mid-eighties.',
    url: 'https://en.wikipedia.org/wiki/Nancy_Conrad'
  },
  {
    name: 'Scott Belsky',
    mentions: 1,
    role: 'Behance founder, partner at A24',
    reason: 'For an interesting career and writing.',
    url: 'https://www.scottbelsky.com/bio-2'
  },
  {
    name: 'Giorgia Lupi',
    mentions: 1,
    role: 'Information designer, partner at Pentagram New York',
    reason: "For Pentagram's continuing interesting work.",
    url: 'https://www.pentagram.com/about/giorgia-lupi',
    image: '/images/admired/giorgia-lupi.jpg'
  },
  {
    name: 'Femke van Schoonhoven',
    mentions: 1,
    role: 'Product designer and educator',
    reason: 'For openly sharing her process of becoming a designer who builds.',
    url: 'https://femke.design/'
  },
  {
    name: 'Niccolò Miranda',
    mentions: 1,
    role: 'Digital designer and creative developer',
    reason: 'For good work.',
    url: 'https://www.niccolomiranda.com/'
  },
  {
    name: 'Hilary Gridley',
    mentions: 1,
    role: 'Head of Core Product at Whoop',
    reason: 'For honest, practical advice on using AI and growing.',
    url: 'https://hils.substack.com'
  },
  {
    name: 'Elena Verna',
    mentions: 1,
    role: 'Growth leader and advisor',
    reason:
      'For being honest, capable and funny, and talking about women in tech.',
    url: 'https://www.elenaverna.com/about'
  },
  {
    name: 'Seiichi Miyake',
    mentions: 1,
    role: 'Inventor of tactile paving (1926–1982)',
    reason:
      'For humbly inventing tactile paving, a solution that still helps blind people today.',
    url: 'https://en.wikipedia.org/wiki/Seiichi_Miyake',
    image: '/images/admired/seiichi-miyake.jpg'
  },
  {
    name: 'Sophie Pender',
    mentions: 1,
    role: 'Founder of The 93% Club',
    reason: 'For founding The 93% Club to support state-educated students.',
    url: 'https://en.wikipedia.org/wiki/Sophie_Pender'
  },
  {
    name: 'Michelle Lee',
    mentions: 1,
    role: 'Partner and Managing Director, IDEO Play Lab',
    reason:
      "For using play and design to tackle complex challenges at IDEO's Play Lab.",
    url: 'https://www.ideo.com/leaders/michelle-lee',
    image: '/images/admired/michelle-lee.jpg'
  },
  {
    name: 'Kevin Bethune',
    mentions: 1,
    role: 'Founder of dreams • design + life',
    reason: 'For working across engineering, business and design.',
    url: 'https://artcenter.edu/about/get-to-know-artcenter/people/kevin-bethune.html'
  },
  {
    name: 'Jason Fried',
    mentions: 1,
    role: 'Co-founder and CEO of 37signals',
    reason: 'For building products in a way that leaves room for creativity.',
    url: 'https://en.wikipedia.org/wiki/Jason_Fried'
  },
  {
    name: 'Caitlin Sullivan',
    mentions: 1,
    role: 'Teaches AI customer research',
    reason: 'For thoughtful use of AI in research.',
    url: 'https://maven.com/caitlin/'
  },
  {
    name: 'Martin Keary',
    mentions: 1,
    role: 'Designer and YouTuber Tantacrul, MuseScore lead',
    reason:
      'For helping make open-source tools like MuseScore rival industry standards.',
    url: 'https://www.youtube.com/@Tantacrul',
    image: '/images/admired/martin-keary.jpg'
  },
  {
    name: 'Francesco Siddi',
    mentions: 1,
    role: 'CEO of Blender',
    reason: 'For helping make Blender rival industry-standard software.',
    url: 'https://nl.linkedin.com/in/fsiddi',
    image: '/images/admired/francesco-siddi.jpg'
  },
  {
    name: 'Ken Garland',
    mentions: 1,
    role: 'British graphic designer, First Things First manifesto',
    reason: 'For beautiful modernist design.',
    url: 'https://en.wikipedia.org/wiki/Ken_Garland'
  },
  {
    name: 'Wim Crouwel',
    mentions: 1,
    role: 'Dutch graphic designer, Total Design',
    reason: 'For beautiful modernist design.',
    url: 'https://en.wikipedia.org/wiki/Wim_Crouwel',
    image: '/images/admired/wim-crouwel.jpg'
  },
  {
    name: 'Eduardo García Benito',
    mentions: 1,
    role: 'Spanish illustrator, Vogue covers 1920s-30s',
    reason: 'For beautiful design work.',
    url: 'https://en.wikipedia.org/wiki/Eduardo_Garc%C3%ADa_Benito'
  },
  {
    name: 'Linus Boman',
    mentions: 1,
    role: 'YouTuber on the history of type and logos',
    reason: 'For fun, informative educational content about design.',
    url: 'https://www.youtube.com/@LinusBoman',
    image: '/images/admired/linus-boman.jpg'
  },
  {
    name: 'Dani Lopez',
    mentions: 1,
    reason: 'For being a rising star in civic tech.'
  },
  {
    name: 'Nicholas Agnihotri Burka',
    mentions: 1,
    reason: 'For being a rising star in civic tech.'
  },
  {
    name: 'Nakul Narayan',
    mentions: 1,
    reason: 'For being an inspiring speaker.'
  },
  {
    name: 'Kevin Ngo',
    mentions: 1,
    reason:
      'For playful work that blends design, storytelling and creative coding.'
  },
  {
    name: 'Vasudha Chandrashekharan',
    mentions: 1,
    reason:
      'For applying academic frameworks like grounded theory while still delivering impact.'
  },
  {
    name: 'Devesh Desai',
    mentions: 1,
    reason: 'For his focus on critical thinking.'
  },
  {
    name: 'Anil Reddy',
    mentions: 1,
    reason: 'For authentic, honest opinions.'
  },
  {
    name: 'Claire Taylor',
    mentions: 1,
    reason:
      'For bridging design and engineering and sharing her journey openly.'
  },
  {
    name: 'Carmen Vicente',
    mentions: 1,
    reason: 'For openly talking about design and building.'
  },
  {
    name: 'Sophia V. Prater',
    mentions: 1,
    role: 'Originator of Object-Oriented UX (OOUX)',
    reason:
      'For teaching object-oriented UX, a foundation that lifts designers’ ability to design experiences.',
    url: 'https://ooux.com/what-is-ooux'
  },
  {
    name: 'Cabel Sasser',
    mentions: 1,
    role: 'Co-founder of Panic',
    url: 'https://cabel.com'
  },
  {
    name: 'Melanie Flory',
    mentions: 1,
    role: 'Associate Director of Research, Helen Hamlyn Centre for Design, RCA',
    reason:
      'For research where design, systems thinking and neuroscience meet, and for encouraging young designers.',
    url: 'https://www.rca.ac.uk/more/staff/melanie-flory/',
    image: '/images/admired/melanie-flory.jpg'
  },
  {
    name: 'Bruce Mau',
    mentions: 1,
    role: 'Designer, author of Massive Change',
    reason: 'For his vision.',
    url: 'https://en.wikipedia.org/wiki/Bruce_Mau',
    image: '/images/admired/bruce-mau.jpg'
  },
  {
    name: 'Arturo Escobar',
    mentions: 1,
    role: 'Anthropologist, author of Designs for the Pluriverse',
    reason: 'For his vision.',
    url: 'https://en.wikipedia.org/wiki/Arturo_Escobar_(anthropologist)'
  },
  {
    name: 'Dan Viens',
    mentions: 1,
    reason: 'For his vision.'
  },
  {
    name: 'Paul Bishop',
    mentions: 1,
    reason:
      'For sharing knowledge and wise thinking with humility, after founding and selling an agency.'
  },
  {
    name: 'Marc Hassenzahl',
    mentions: 1,
    role: 'Experience design researcher, University of Siegen',
    reason: 'For his research.',
    url: 'https://de.wikipedia.org/wiki/Marc_Hassenzahl'
  },
  {
    name: 'Sagi Haviv',
    mentions: 1,
    role: 'Partner at Chermayeff & Geismar & Haviv',
    reason: 'For his logo designs.',
    url: 'https://en.wikipedia.org/wiki/Sagi_Haviv',
    image: '/images/admired/sagi-haviv.jpg'
  },
  {
    name: 'Jack Strachan',
    mentions: 1,
    reason: 'For his writing and thinking.'
  },
  {
    name: 'Judah Armani',
    mentions: 1,
    role: 'Social impact design, Royal College of Art',
    reason:
      'For social innovation that rethinks access to education across social backgrounds.',
    url: 'https://www.rca.ac.uk/more/staff/judah-armani/'
  },
  {
    name: 'Tommy Geoco',
    mentions: 1,
    role: 'Design writer and YouTuber',
    url: 'https://substack.com/@designertom'
  },
  {
    name: 'Flora Guo',
    mentions: 1,
    role: 'Designer',
    url: 'https://www.floguo.com/'
  },
  {
    name: 'Rooz Mahdavian',
    mentions: 1,
    reason:
      'For the craft and thinking behind his work on brain–computer interfaces.'
  },
  {
    name: 'Trevor Vaugh',
    mentions: 1,
    role: 'Assistant Professor of Strategic Design, Maynooth University',
    reason: 'For his work on public service design in Ireland.',
    url: 'https://ie.linkedin.com/in/trevorvaugh'
  },
  {
    name: 'Sarah Winters',
    mentions: 1,
    role: 'Founder of Content Design London',
    reason: 'For her tenacity.',
    url: 'https://contentdesign.london/about'
  },
  {
    name: 'Pontus Wärnestål',
    mentions: 1,
    role: 'Associate Professor, Halmstad University',
    reason:
      'For clear systems thinking, strong advocacy for users, and teaching the ethics of design.',
    url: 'https://www.warnestal.com/'
  },
  {
    name: 'Fatema Essajee',
    mentions: 1,
    reason:
      'For integrity to the brief, excellent execution, and soulful, well-researched projects.'
  },
  {
    name: 'KA McKercher',
    mentions: 1,
    role: 'Co-design practitioner, author of Beyond Sticky Notes',
    reason: 'For an inclusive approach to co-design, and the books about it.',
    url: 'https://www.beyondstickynotes.com'
  },
  {
    name: 'Evil Rabbit',
    mentions: 1,
    role: 'Founding designer at Vercel',
    url: 'https://evilrabb.it'
  },
  {
    name: 'shadcn',
    mentions: 1,
    role: 'Creator of shadcn/ui, at Vercel',
    url: 'https://shadcn.com'
  },
  {
    name: 'Nivedha Nirmal',
    mentions: 1
  },
  {
    name: 'Ryo Lu',
    mentions: 1,
    role: 'Head of Design at Cursor, ex-Notion',
    reason:
      'For talks that encouraged a struggling designer to try something new.',
    url: 'https://ryo.lu'
  },
  {
    name: 'Maya Joseph-Goteiner',
    mentions: 1,
    role: 'Founder of Velocity Ave, a UX research and strategy agency',
    reason: 'For systems thinking and strategy that push the field forward.',
    url: 'https://www.velocityave.com/',
    image: '/images/admired/maya-joseph-goteiner.jpg'
  },
  {
    name: 'Ken Anderson',
    mentions: 1,
    reason: 'For systems thinking and strategy that push the field forward.'
  },
  {
    name: 'Enrique Martinez-Gonzalez',
    mentions: 1,
    reason: 'For systems thinking and strategy that push the field forward.'
  },
  {
    name: 'Kingshuk Das',
    mentions: 1,
    reason: 'For systems thinking and strategy that push the field forward.'
  },
  {
    name: 'Shannah Segal',
    mentions: 1,
    role: 'Experience design leader at the Ontario Digital Service',
    url: 'https://sboots.ca/2023/02/15/public-service-heroes-shannah-segal-sheena-samuel/'
  },
  {
    name: 'Katherine Benjamin',
    mentions: 1,
    role: 'Digital service design leader; built the Ontario Digital Service’s research and prototyping labs',
    url: 'https://fwd50.com/speaker/259/katherine-benjamin',
    image: '/images/admired/katherine-benjamin.jpg'
  },
  {
    name: 'Mike Matas',
    mentions: 1,
    role: 'Interface designer (Apple, Nest, Facebook Paper)',
    reason: 'For consistent, deep thinking and focus.',
    url: 'https://mikematas.com/'
  },
  {
    name: 'Frank Chimero',
    mentions: 1,
    role: 'Designer and writer, author of The Shape of Design',
    reason: 'For a thoughtful, philosophical approach to design.',
    url: 'https://frankchimero.com/'
  },
  {
    name: 'Mick Champayne',
    mentions: 1,
    role: 'Designer and illustrator',
    reason:
      'For work that is unique, a little weird, very cool, and makes people happy.',
    url: 'https://mickchampayne.com/',
    image: '/images/admired/mick-champayne.jpg'
  },
  {
    name: 'Anton Sokolov',
    mentions: 1,
    role: 'Design and strategy lead at JetBrains',
    reason:
      'For a creative, distinctive visual identity and for documenting life and work in the open.',
    url: 'https://halfof8.com/',
    image: '/images/admired/anton-sokolov.jpg'
  },
  {
    name: 'David Goligorsky',
    mentions: 1,
    role: 'Senior staff product designer at Shopify',
    url: 'https://www.davidgoligorsky.com/'
  },
  {
    name: 'Jess Holbrook',
    mentions: 1,
    role: 'Head of UX research, Microsoft AI',
    reason:
      'For being smart, excellent at the craft, and clearly caring about people and community.',
    url: 'https://substack.com/@jessholbrook'
  },
  {
    name: 'Fiona Fung',
    mentions: 1,
    role: 'Leads the Claude Code and Cowork teams at Anthropic',
    reason:
      'For being smart, excellent at the craft, and clearly caring about people and community.',
    url: 'https://www.lennysnewsletter.com/p/building-the-most-ai-pilled-engineering',
    image: '/images/admired/fiona-fung.jpg'
  },
  {
    name: 'Eve Bouffard',
    mentions: 1,
    role: 'Designer and software engineer',
    url: 'https://www.evebouffard.com/'
  },
  {
    name: 'Jakub Krehel',
    mentions: 1,
    role: 'Design engineer',
    url: 'https://jakub.kr/'
  },
  {
    name: 'Marc Rettig',
    mentions: 1,
    role: 'Design educator, co-founder of Fit Associates',
    reason: 'For self-awareness, integrity and the ability to change.',
    url: 'https://www.fitassociates.com/our-story/',
    image: '/images/admired/marc-rettig.jpg'
  },
  {
    name: 'Jennifer Romano Bergstrom',
    mentions: 1,
    role: 'UX researcher, co-editor of Eye Tracking in User Experience Design',
    reason:
      'For being thought leaders in UX who build inclusive communities through training, mentorship and teaching.',
    url: 'https://www.linkedin.com/in/jenniferromano',
    image: '/images/admired/jennifer-romano-bergstrom.jpg'
  },
  {
    name: 'Marc Fonteijn',
    mentions: 1,
    role: 'Founder of the Service Design Show',
    reason:
      'For being thought leaders in UX who build inclusive communities through training, mentorship and teaching.',
    url: 'https://www.servicedesignshow.com/about/',
    image: '/images/admired/marc-fonteijn.jpg'
  },
  {
    name: 'Tanner Christensen',
    mentions: 1,
    role: 'Designer, writer and design leader',
    reason: 'For being a prolific maker and a design leader.',
    url: 'https://www.tannerchristensen.com/',
    image: '/images/admired/tanner-christensen.jpg'
  },
  {
    name: 'Paz Perez',
    mentions: 1,
    role: 'Designer, speaker and founder; writes about designing context for AI models.',
    reason: 'For pioneering work on model context design.',
    url: 'https://www.pazperez.com/'
  },
  {
    name: 'Josh Seiden',
    mentions: 1,
    role: 'Co-author of Lean UX and author of Outcomes Over Output; design and product consultant. (https on this domain fails; http returns 200.)',
    reason: 'For bridging UX and the real business world.',
    url: 'http://joshseiden.com/'
  },
  {
    name: 'Saeideh Bakhshi',
    mentions: 1,
    role: 'HCI and social-media researcher (Georgia Tech PhD; Yahoo Labs, Facebook/Instagram research). No personal site or official bio page found, so no URL.',
    reason: 'For forward thinking, a high craft bar and sharing her knowledge.'
  },
  {
    name: 'Julie Zhuo',
    mentions: 1,
    role: 'Former VP Product Design at Facebook, author of The Making of a Manager, co-founder of Sundial.',
    reason: 'For exceptional skills, observations and outcomes.',
    url: 'https://www.juliezhuo.com/'
  },
  {
    name: 'Hang Xu',
    mentions: 1,
    reason: 'For exceptional skills, observations and outcomes.'
  },
  {
    name: 'Meghan Choi',
    mentions: 1,
    reason: 'For exceptional skills, observations and outcomes.'
  },
  {
    name: 'Shreyas Doshi',
    mentions: 1,
    role: 'Former product leader at Stripe, Twitter, Google and Yahoo; widely followed writer on product management.',
    url: 'https://shreyasdoshi.com/',
    image: '/images/admired/shreyas-doshi.jpg'
  },
  {
    name: 'Navya Rehani Gupta',
    mentions: 1,
    role: 'Product executive; formerly Chief Product Officer at Peek, earlier at Uber, StyleSeat and Disney. LinkedIn headline now shows Talent.com.',
    url: 'https://www.linkedin.com/in/navyarehani/',
    image: '/images/admired/navya-rehani-gupta.jpg'
  },
  {
    name: 'Deb Liu',
    mentions: 1,
    role: 'Former CEO of Ancestry and Facebook product executive (Marketplace, Payments); author of Take Back Your Power.',
    url: 'https://debliu.com/',
    image: '/images/admired/deb-liu.jpg'
  },
  {
    name: 'Diana Kimball Berlin',
    mentions: 1,
    role: 'Product leader (Quip, SoundCloud, Kickstarter) and investor; now goes by Diana Kimball Berlin. dianakimball.com redirects here.',
    url: 'https://dianaberlin.com/'
  },
  {
    name: 'Andrej Karpathy',
    mentions: 1,
    role: 'AI researcher; OpenAI founding member, former Director of AI at Tesla, founder of Eureka Labs.',
    reason:
      'For making complex AI concepts accessible, with deep technical expertise, curiosity and a builder’s mindset.',
    url: 'https://karpathy.ai/',
    image: '/images/admired/andrej-karpathy.jpg'
  },
  {
    name: 'Benji Taylor',
    mentions: 1,
    role: 'Product designer known for crypto and consumer app design (Family, Aave, Base).',
    url: 'https://benji.org/'
  },
  {
    name: 'Rasmus Andersson',
    mentions: 1,
    role: "Designer and engineer ('rsms'), creator of the Inter typeface; early Spotify and Figma.",
    url: 'https://rsms.me/',
    image: '/images/admired/rasmus-andersson.jpg'
  },
  {
    name: 'Amelia Wattenberger',
    mentions: 1,
    role: 'Designer and developer known for data visualisation and explorations of AI interfaces.',
    url: 'https://wattenberger.com/'
  },
  {
    name: 'Dave Snowden',
    mentions: 1,
    role: 'Creator of the Cynefin framework; founder and Chief Scientific Officer of The Cynefin Company.',
    url: 'https://thecynefin.co/team/dave-snowden/',
    image: '/images/admired/dave-snowden.jpg'
  },
  {
    name: 'Melissa Perri',
    mentions: 1,
    role: 'Product management author (Escaping the Build Trap), founder of Produx Labs and Product Institute.',
    url: 'https://melissaperri.com/',
    image: '/images/admired/melissa-perri.jpg'
  },
  {
    name: 'Chris Downs',
    mentions: 1,
    role: 'Service design pioneer; co-founder of live|work and of the design studio Normally.',
    url: 'https://normally.com/people/chris-downs'
  },
  {
    name: 'Justin Stach',
    mentions: 1
  },
  {
    name: 'Nate Parrott',
    mentions: 1,
    role: 'Designer and engineer known for playful interface experiments (The Browser Company, Snapchat).',
    url: 'https://nateparrott.com/'
  },
  {
    name: 'Saielle Da Silva',
    mentions: 1,
    reason: 'For being real, and an astute business and design thinker.'
  },
  {
    name: 'Anushka Tendulkar',
    mentions: 1,
    reason: 'For visuals with real uniqueness and character.'
  },
  {
    name: 'Tobias van Schneider',
    mentions: 1,
    role: 'Designer and founder of mymind and Semplice; former Spotify design lead.',
    reason:
      'For writing like he’s talking to you, and work that always has a person behind it.',
    url: 'https://vanschneider.com/'
  },
  {
    name: 'Sean Cornell',
    mentions: 1,
    reason: 'For excellent work for great causes.'
  },
  {
    name: 'Dan Dufour',
    mentions: 1,
    reason: 'For excellent work for great causes.'
  },
  {
    name: 'Mat Hunter',
    mentions: 1,
    role: 'Chief Executive of the Design Council; former IDEO partner.',
    url: 'https://www.designcouncil.org.uk/who-we-are/our-people/person/mat-hunter/',
    image: '/images/admired/mat-hunter.jpg'
  },
  {
    name: 'Matt Webb',
    mentions: 1,
    role: 'Designer and technologist; co-founder of BERG; writes the long-running Interconnected blog.',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://interconnected.org/'
  },
  {
    name: 'Matt Jones',
    mentions: 1,
    role: 'Designer; BERG principal, Dopplr co-founder, later Google Creative Lab and Google AI. His long-time blog magicalnihilism.com now redirects here.',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://petafloptimism.com/'
  },
  {
    name: 'Alexandra Deschamps-Sonsino',
    mentions: 1,
    role: 'Designer and IoT pioneer (Good Night Lamp); runs the designswarm consultancy, London. The site does not print her name; identified through Good Night Lamp.',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://www.designswarm.com/'
  },
  {
    name: 'Guy Moorhouse',
    mentions: 1,
    role: 'Independent designer (a studio of one) designing and building products and brands for tech companies (UK).',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://guymoorhouse.com/'
  },
  {
    name: 'Indy Johar',
    mentions: 1,
    role: 'Architect; co-founder of Dark Matter Labs and Architecture00 (WikiHouse, Impact Hub Birmingham).',
    reason:
      'For original thinking and making things with purpose, rather than following trends.',
    url: 'https://indyjohar.substack.com/',
    image: '/images/admired/indy-johar.jpg'
  },
  {
    name: 'Yosuke (Google DeepMind)',
    mentions: 1,
    reason:
      'For original thinking and making things with purpose, rather than following trends.'
  },
  {
    name: 'Robert Dye',
    mentions: 1
  },
  {
    name: 'John Maeda',
    mentions: 1,
    role: 'Designer, technologist and author (The Laws of Simplicity); known for the annual Design in Tech Report.',
    reason:
      'For a thoughtful, considerate approach to the industry and all its changes.',
    url: 'https://maedastudio.com/'
  },
  {
    name: 'Kristina Halvorson',
    mentions: 1,
    role: 'Founder of content strategy consultancy Brain Traffic and the Confab conference; author of Content Strategy for the Web.',
    reason: 'For always showing the way forward.',
    url: 'https://www.braintraffic.com/'
  },
  {
    name: 'Ezio Manzini',
    mentions: 1,
    role: 'Design researcher and pioneer of design for social innovation and sustainability; founder of the DESIS Network, Politecnico di Milano.',
    reason:
      'For his approach to designing for social innovation, and to moving from lone creator to collaborative facilitator.',
    url: 'https://www.polidesign.net/en/about-us/people/ezio-manzini',
    image: '/images/admired/ezio-manzini.jpg'
  },
  {
    name: 'Anab Jain',
    mentions: 1,
    role: 'Co-founder and Creative Director of Superflux, the speculative design and futures studio; Royal Designer for Industry.',
    reason: 'For speculative design work that pushes boundaries.',
    url: 'https://superflux.in/team/anab/',
    image: '/images/admired/anab-jain.jpg'
  },
  {
    name: 'Jon Ardern',
    mentions: 1,
    role: 'Co-founder and Artistic Director of Superflux, the speculative design and futures studio; Royal Designer for Industry.',
    reason: 'For speculative design work that pushes boundaries.',
    url: 'https://superflux.in/team/jon-ardern/',
    image: '/images/admired/jon-ardern.jpg'
  },
  {
    name: 'Emily Campbell',
    mentions: 1,
    role: 'Product design leader who created The Shape of AI (shapeof.ai), a pattern library for AI UX; VP of Design at HackerRank.',
    url: 'https://emilycampbell.co/',
    image: '/images/admired/emily-campbell.jpg'
  },
  {
    name: 'Kate Small',
    mentions: 1
  }
];
