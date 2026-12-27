import React from 'react'
import {renderToString} from 'react-dom/server'
import {ServerStyleSheet} from 'styled-components'
import App from './App'

export function render() {
  const sheet = new ServerStyleSheet()
  try {
    const html = renderToString(sheet.collectStyles(<App />))
    return {html, styleTags: sheet.getStyleTags()}
  } finally {
    sheet.seal()
  }
}
