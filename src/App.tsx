import './App.css'
import { Icon } from './Icon'
import { Home } from './pages/Home'
import { ProjectList } from './ProjectList'
import { categories, projectCount } from './projects'

function App() {
  const catalogue = location.pathname === '/projekt/' || location.pathname === '/projekt'

  return (
    <div className="site" id="top">
      <header className="site-header">
        <a className="brand" href="/">
          <svg width="66" height="34" viewBox="0 0 66 34" aria-hidden="true">
            <use href="/vibe/am.svg#mark" />
          </svg>
          andreasmartensson.com
        </a>
        <nav aria-label="Huvudmeny">
          <a href="/" aria-current={!catalogue ? 'page' : undefined}>
            Utvalt
          </a>
          <a href="/projekt/" aria-current={catalogue ? 'page' : undefined}>
            Projektkatalog <sup>{projectCount}</sup>
          </a>
        </nav>
      </header>

      <main>
        {catalogue ? (
          <>
            <h1 className="catalogue-title">Projektkatalog</h1>
            {categories.map(({ title, projects }) => (
              <section className="category" key={title}>
                <h2>{title}</h2>
                <ProjectList projects={projects} />
              </section>
            ))}
          </>
        ) : (
          <Home />
        )}
      </main>

      <footer>
        <a href="mailto:andreas@andreasmartensson.com">
          <Icon name="mail" />
          andreas@andreasmartensson.com
        </a>
        <a href="#top" aria-label="Till toppen">
          <span>Till toppen</span>
          <Icon name="up" />
        </a>
      </footer>
    </div>
  )
}

export default App
