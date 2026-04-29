import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import App from './App'
import { mdxComponents } from './lib/mdxComponents'
import './styles/index.css'

// `import.meta.env.BASE_URL` reflects the Vite `base` option at build time.
// '/' locally, '/algo/' on GitHub Pages. React Router needs the trailing slash trimmed.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={basename || undefined}>
      <MDXProvider components={mdxComponents}>
        <App />
      </MDXProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
