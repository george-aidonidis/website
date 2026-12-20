export default {
  name: 'George Aidonidis',
  title: 'Senior Software Engineer',
  pitch:
    'I build web products with TypeScript, React, Node.js, GraphQL and PostgreSQL, with a focus on billing, payments and AI-native software development.',
  location: 'Based in Greece · Working remotely since 2017',
  avatar: '/images/avatar.jpg',
  githubUsername: 'George-Aidonidis',
  about: [
    "Since 2019 I have worked on Toptal's billing and payments platform. I designed and built the billing system for a new Toptal product end to end, from the database schema and server-side APIs to payment webhooks, invoicing and refunds. I also own a shared billing library that Toptal's client-facing applications use for checkout, digital wallets and payouts, and I brought Apple Pay and Google Pay to Toptal's checkout.",
    'I build through agentic development. AI coding agents (Claude Code, Codex) write the code, while I own the approach and verify every change before it reaches other engineers. I keep pull requests small, because whatever gets merged becomes the pattern the next agent copies. I also build shareable Claude Code skills that other engineers use, and I verify each change with automated checks, plus manual testing for higher-risk work.',
    'I mentor interns, junior, mid-level and senior engineers.',
  ],
  work: [
    {
      title: 'ExpertCrowd billing',
      text: "Toptal's new product, ExpertCrowd, needed billing from scratch. I designed and built it end to end with Next.js, React and Supabase: the PostgreSQL schema, server-side APIs, Stripe and HyperWallet webhooks, OFAC screening, credit purchases, invoicing and refunds. It went to production in four months.",
    },
    {
      title: 'Billing SDK',
      text: "Billing code lived inside a single app. I wrote the RFC that added domain packages to Toptal's shared UI kit, then took ownership of the Billing SDK: React packages for checkout, digital wallets and payouts that Toptal's client-facing apps use.",
    },
    {
      title: 'Apple Pay and Google Pay',
      text: "I led the project that brought both to Toptal's client portal. I built the proof of concept across client and server, then shipped it as a reusable wallet button in the Billing SDK, used by the client and staff portals.",
    },
  ],
  jobs: [
    {
      company: 'Toptal',
      role: 'Senior Software Engineer',
      dates: 'Dec 2019 – present',
      bullets: [
        "Designed and built ExpertCrowd's billing system end to end. It reached production in four months.",
        'Own the shared Billing SDK for checkout, digital wallets and payouts.',
        "Made the client portal's visual tests about 40% faster by fixing a Tailwind config that compiled about 8,000 unneeded files into every build.",
        'Mentor interns, junior and mid-level engineers. Four interns I coached received full-time offers.',
      ],
    },
    {
      company: 'Omilia',
      role: 'Senior Software Engineer',
      dates: 'Mar 2019 – Dec 2019',
      bullets: [
        'Built the web app for the flagship product, a flowchart editor for automated phone support.',
        'Ran TDD workshops for the whole company. Test coverage on the flagship product went from 30% to 70%.',
        'Replaced a Django REST endpoint with a Node.js GraphQL API.',
      ],
    },
    {
      company: 'The Chat Shop',
      role: 'Full Stack Engineer',
      dates: 'Apr 2017 – Mar 2019',
      bullets: [
        'Built an operations dashboard for team leaders and managers to monitor live conversations and review chat quality.',
        'Re-architected a hapi.js monolith into Node.js microservices with RabbitMQ.',
        'Shipped a self-service chat installation app with a plugin system.',
      ],
    },
    {
      company: 'ORTEC',
      role: 'Software Engineer',
      dates: 'Feb 2015 – Apr 2017',
      bullets: [
        'Built web and iOS/Android apps that companies across Europe used to share internal news with employees.',
        'Introduced automated testing. Coverage went from 0% to 50% in one month.',
      ],
    },
  ],
  skills: [
    {
      area: 'Agentic development',
      items:
        'Claude Code (agents, custom skills), Codex, reviewing and verifying agent-written code',
    },
    {
      area: 'Billing & payments',
      items:
        'Stripe, Apple Pay, Google Pay, invoicing, refunds, payouts, webhooks',
    },
    {
      area: 'Web apps & APIs',
      items: 'TypeScript, React, Next.js, Node.js, Express, GraphQL, REST APIs',
    },
    {
      area: 'Shared libraries',
      items: 'SDKs and UI kits that other teams build on, Storybook',
    },
    {
      area: 'Data & infrastructure',
      items:
        'PostgreSQL, Supabase, MongoDB, RabbitMQ, Docker, Kubernetes, Google Cloud',
    },
    {
      area: 'Quality',
      items: 'TDD, Jest, React Testing Library, Cypress, Mocha, Chai',
    },
  ],
  writing: [
    {label: 'Medium', url: 'https://medium.com/@george-aidonidis'},
    {label: 'dunno-blog', url: 'https://dunno-blog.now.sh'},
  ],
  social: {
    email: 'george.aidonidis@gmail.com',
    linkedin: 'https://www.linkedin.com/in/georgeaidonidis',
    github: 'https://github.com/George-Aidonidis',
    x: 'https://x.com/geoaido',
  },
}
