// Writes the rendered page into dist/index.html so the content is in the HTML
// itself, not only in the JavaScript. Runs after the client and SSR builds.
import {readFileSync, writeFileSync} from 'node:fs'
import {render} from '../dist-server/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const template = readFileSync(file, 'utf8')
const {html, styleTags} = render()

const root = '<div id="root"></div>'
if (!template.includes(root) || !template.includes('</head>')) {
  throw new Error('prerender: dist/index.html has no empty #root or </head>')
}
if (!html.includes('George Aidonidis')) {
  throw new Error('prerender: rendered page is missing expected content')
}

writeFileSync(
  file,
  template
    .replace('</head>', `${styleTags}</head>`)
    .replace(root, `<div id="root">${html}</div>`),
)
console.log('prerender: wrote content into dist/index.html')
