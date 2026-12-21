// Whole years since the first engineering job (Feb 2015), so the number never goes stale
const years = Math.floor(
  (Date.now() - Date.UTC(2015, 1)) / (365.25 * 24 * 60 * 60 * 1000),
)

export default {
  name: 'George Aidonidis',
  title: 'Senior Software Engineer',
  pitch: `Full-stack engineer with ${years}+ years of experience. I build web products with TypeScript, React, Node.js, GraphQL and PostgreSQL, with a focus on billing, payments and AI-native software development.`,
  location: 'Based in Greece · Working remotely since 2017',
  avatar: '/images/avatar.jpg',
  githubUsername: 'George-Aidonidis',
  about: [
    "Since 2019 I have worked on Toptal's billing and payments platform. I designed and built the billing system for a new Toptal product end to end, from the database schema and server-side APIs to payment webhooks, invoicing and refunds. I also own a shared billing library that Toptal's client-facing applications use for checkout, digital wallets and payouts, and I brought Apple Pay and Google Pay to Toptal's checkout.",
    'I build through agentic development. AI coding agents (Claude Code, Codex) write the code, while I own the approach and verify every change before it reaches other engineers. I keep pull requests small, because whatever gets merged becomes the pattern the next agent copies. I also build shareable Claude Code skills that other engineers use, and I verify each change with automated checks, plus manual testing for higher-risk work.',
    'I mentor interns, junior, mid-level and senior engineers.',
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
      area: 'Web applications & APIs',
      items: 'TypeScript, React, Next.js, Node.js, Express, GraphQL, REST APIs',
    },
    {
      area: 'Shared libraries',
      items:
        'SDKs and UI kits that other teams build on, with Storybook stories and tests',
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
