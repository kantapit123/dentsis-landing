import { renderToString } from 'react-dom/server'
import App from './App'

/** Used by scripts/prerender.mjs so search engines and link previews get the full Thai page. */
export const render = () => renderToString(<App />)
