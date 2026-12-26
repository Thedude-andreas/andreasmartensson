import aircraft from '../assets/lbfk-simulatorn.jpg'
import { Icon } from '../Icon'
import { ProjectList } from '../ProjectList'
import { downloadManager, preview, projectCount, simulator, slopeTrace } from '../projects'

export function Home() {
  return (
    <>
      <div className="intro">
        <h1>
          Where obscure projects go to die <em>(or occasionally launch).</em>
        </h1>
        <p>A tidy landing page for experiments I build after work, nothing more and nothing less.</p>
      </div>

      <article className="feature simulator">
        <img
          src={aircraft}
          width="1920"
          height="804"
          fetchPriority="high"
          alt="Aviat Husky SE-MCZ lifting off the water at sunset in the LBFK Simulator trailer."
        />
        <div className="feature-copy">
          <div className="kicker">Aviation &nbsp;/&nbsp; Browser</div>
          <h2>{simulator.name}</h2>
          <p>Fly a Cessna 172 or a Husky on floats over the islands of northern Sweden.</p>
          <a className="start" href={simulator.link.href} target="_blank" rel="noopener noreferrer">
            Launch simulator <Icon name="external" />
          </a>
        </div>
      </article>

      <div className="apps">
        <article className="feature slope">
          <img src="/vibe/slopetrace.svg" width="480" height="180" alt="" />
          <div>
            <div className="kicker">Android · Inactive</div>
            <h2>{slopeTrace.name}</h2>
            <p>Ski tracking in 3D.</p>
          </div>
          <a
            href={slopeTrace.link.href}
            aria-label={`${slopeTrace.link.label} · ${slopeTrace.name}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {slopeTrace.link.label} <Icon name="external" />
          </a>
        </article>
        <article className="feature downloads">
          <img src="/vibe/download-manager.svg" width="480" height="180" alt="" />
          <div>
            <div className="kicker">Android · Beta</div>
            <h2>{downloadManager.name}</h2>
          </div>
          <a
            href={downloadManager.link.href}
            aria-label={`${downloadManager.link.label} · ${downloadManager.name}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {downloadManager.link.label} <Icon name="external" />
          </a>
        </article>
      </div>

      <section>
        <div className="more-projects">
          <h2>More projects</h2>
          <a href="/projects/">
            View all {projectCount} <Icon name="right" />
          </a>
        </div>
        <ProjectList projects={preview} />
      </section>
    </>
  )
}
