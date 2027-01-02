import rss from '@astrojs/rss'
import {getCollection} from 'astro:content'

export async function GET({site}) {
  const posts = await getCollection('blog')
  return rss({
    title: 'George Aidonidis',
    description: 'Posts by George Aidonidis about software engineering.',
    site,
    items: posts
      .sort((a, b) => b.data.date - a.data.date)
      .map(({id, data}) => ({
        title: data.title,
        description: data.description,
        pubDate: data.date,
        link: `/blog/${id}/`,
      })),
  })
}
