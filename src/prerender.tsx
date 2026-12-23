import { renderToStaticMarkup } from 'react-dom/server'
import { Hero } from '@/sections/Hero'

export const render = () =>
  renderToStaticMarkup(
    <main id="main-content">
      <Hero />
    </main>,
  )
