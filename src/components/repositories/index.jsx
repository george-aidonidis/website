import React, {useState, useEffect} from 'react'
import styled from 'styled-components'
import siteConfig from '../../../data/siteConfig'

import Loader from '../loader'

const endpoint = `https://api.github.com/users/${siteConfig.githubUsername}/repos?type=owner&sort=updated&per_page=5&page=1`

const Repositories = ({className}) => {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        // GitHub returns an error object (not an array) when rate-limited
        if (Array.isArray(data) && data.length) {
          setRepos(data)
          setStatus('ready')
        } else {
          setStatus('error')
        }
      })
      .catch(() => {
        setStatus('error')
      })
  }, [])

  return (
    <div className={className}>
      {status === 'loading' && (
        <div className="repositories__loader">
          <Loader />
        </div>
      )}
      {status === 'error' && (
        <p>
          Couldn't load repositories right now.{' '}
          <a href={`https://github.com/${siteConfig.githubUsername}`}>
            See them on GitHub
          </a>
        </p>
      )}
      {status === 'ready' && repos && (
        <>
          <div className="repositories__content">
            {repos.map((repo) => (
              <React.Fragment key={repo.name}>
                <div className="repositories__repo">
                  <a className="repositories__repo-link" href={repo.html_url}>
                    <strong>{repo.name}</strong>
                  </a>
                  <div>{repo.description}</div>
                  <div className="repositories__repo-date">
                    Updated{' '}
                    {new Date(repo.updated_at).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <div className="repositories__repo-star">
                    ★ {repo.stargazers_count}
                  </div>
                </div>
                <hr />
              </React.Fragment>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default styled(Repositories)`
  position: relative;
  .repositories__content {
    margin-bottom: 40px;
  }

  .repositories__repo {
    position: relative;
  }

  .repositories__repo-link {
    text-decoration: none;
    color: var(--text);
  }

  .repositories__repo-date {
    color: var(--muted);
    font-size: 0.8rem;
  }

  .repositories__repo-star {
    position: absolute;
    top: 0;
    right: 0;
  }

  .repositories__loader {
    display: flex;
  }

  hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 16px 0;
  }
`
