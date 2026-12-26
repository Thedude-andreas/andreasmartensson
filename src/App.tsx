import './App.css'
import { Icon } from './Icon'
import { Home } from './pages/Home'
import { ProjectList } from './ProjectList'
import { categories, projectCount } from './projects'

function App() {
  const catalogue = ['/projects', '/projects/', '/projekt', '/projekt/'].includes(location.pathname)

  return (
    <div className="site" id="top">
      <header className="site-header">
        <a className="brand" href="/">
          <svg width="66" height="34" viewBox="0 0 66 34" aria-hidden="true">
            <use href="/vibe/am.svg#mark" />
          </svg>
          andreasmartensson.com
        </a>
        <nav aria-label="Main navigation">
          <a href="/" aria-current={!catalogue ? 'page' : undefined}>
            Featured
          </a>
          <a href="/projects/" aria-current={catalogue ? 'page' : undefined}>
            All projects <sup>{projectCount}</sup>
          </a>
        </nav>
      </header>

      <main>
        {catalogue ? (
          <>
            <h1 className="catalogue-title">All projects</h1>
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
        <a href="#top" aria-label="Back to top">
          <span>Back to top</span>
          <Icon name="up" />
        </a>
      </footer>
    </div>
  )
}

export default App
