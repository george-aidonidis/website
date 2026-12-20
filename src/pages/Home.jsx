import React from 'react'
import styled from 'styled-components'
import {FaGithub, FaLinkedin, FaEnvelope} from 'react-icons/fa'
import site from '../../data/siteConfig'

import Repositories from '../components/repositories'

const Page = styled.main`
  max-width: 760px;
  margin: 0 auto;
  padding: 64px 24px 48px;

  @media (max-width: 600px) {
    padding-top: 40px;
  }
`

const Intro = styled.header`
  display: flex;
  gap: 28px;
  align-items: flex-start;
  margin-bottom: 56px;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 20px;
  }
`

const Avatar = styled.img`
  width: 112px;
  height: 112px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`

const Name = styled.h1`
  font-size: 2.4rem;
  letter-spacing: -0.02em;
`

const Title = styled.p`
  color: var(--accent);
  font-weight: 600;
  margin: 4px 0 12px;
`

const Muted = styled.p`
  color: var(--muted);
`

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
`

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  &.primary {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--bg);
  }

  &.primary:hover {
    opacity: 0.9;
    color: var(--bg);
  }
`

const Section = styled.section`
  margin-bottom: 56px;

  h2 {
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    margin-bottom: 20px;
  }
`

const Cards = styled.div`
  display: grid;
  gap: 16px;
`

const Card = styled.article`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 20px 22px;

  h3 {
    font-size: 1.1rem;
    margin-bottom: 8px;
  }

  p {
    margin: 0;
  }
`

const Job = styled.article`
  margin-bottom: 32px;

  h3 {
    font-size: 1.1rem;
  }

  ul {
    margin: 8px 0 0;
    padding-left: 20px;
  }

  li {
    margin-bottom: 6px;
  }
`

const JobMeta = styled.p`
  color: var(--muted);
  font-size: 0.95rem;
  margin: 2px 0 0;
`

const Skills = styled.dl`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 10px 24px;
  margin: 0;

  dt {
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: var(--muted);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 2px;

    dd {
      margin-bottom: 12px;
    }
  }
`

const Links = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`

const Footer = styled.footer`
  border-top: 1px solid var(--border);
  padding-top: 24px;
  color: var(--muted);
`

const Home = () => (
  <Page>
    <Intro>
      <Avatar src={site.avatar} alt={site.name} />
      <div>
        <Name>{site.name}</Name>
        <Title>{site.title}</Title>
        <p>{site.pitch}</p>
        <Muted>{site.location}</Muted>
        <Buttons>
          <Button className="primary" href={`mailto:${site.social.email}`}>
            <FaEnvelope aria-hidden /> Email
          </Button>
          <Button href={site.social.linkedin}>
            <FaLinkedin aria-hidden /> LinkedIn
          </Button>
          <Button href={site.social.github}>
            <FaGithub aria-hidden /> GitHub
          </Button>
        </Buttons>
      </div>
    </Intro>

    <Section>
      <h2>About</h2>
      {site.about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </Section>

    <Section>
      <h2>Selected work</h2>
      <Cards>
        {site.work.map((item) => (
          <Card key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Card>
        ))}
      </Cards>
    </Section>

    <Section>
      <h2>Experience</h2>
      {site.jobs.map((job) => (
        <Job key={job.company}>
          <h3>{job.company}</h3>
          <JobMeta>
            {job.role} · {job.dates}
          </JobMeta>
          <ul>
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </Job>
      ))}
    </Section>

    <Section>
      <h2>Skills</h2>
      <Skills>
        {site.skills.map((group) => (
          <React.Fragment key={group.area}>
            <dt>{group.area}</dt>
            <dd>{group.items}</dd>
          </React.Fragment>
        ))}
      </Skills>
    </Section>

    <Section>
      <h2>Open source</h2>
      <Repositories />
    </Section>

    <Section>
      <h2>Writing</h2>
      <Links>
        {site.writing.map((link) => (
          <a key={link.url} href={link.url}>
            {link.label}
          </a>
        ))}
      </Links>
    </Section>

    <Footer>
      <p>
        Want to talk? Email me at{' '}
        <a href={`mailto:${site.social.email}`}>{site.social.email}</a> or find
        me on <a href={site.social.linkedin}>LinkedIn</a>.
      </p>
      <Links>
        <a href={site.social.x}>X</a>
      </Links>
    </Footer>
  </Page>
)

export default Home
