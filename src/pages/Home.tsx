import aircraft from '../assets/lbfk-simulatorn.jpg'
import { Icon } from '../Icon'
import { ProjectList } from '../ProjectList'
import { downloadManager, preview, projectCount, simulator, slopeTrace } from '../projects'

export function Home() {
  return (
    <>
      <div className="intro" lang="en">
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
          alt="SE-MCZ lyfter från vattnet i kvällsljus i trailern för LBFK-simulatorn."
        />
        <div className="feature-copy">
          <div className="kicker">Flyg &nbsp;/&nbsp; Webbläsare</div>
          <h2>{simulator.name}</h2>
          <p>Flyg över Norrbottens skärgård i en Cessna 172 eller en Husky på flottörer.</p>
          <a className="start" href={simulator.link.href} target="_blank" rel="noopener noreferrer">
            Starta simulatorn <Icon name="external" />
          </a>
        </div>
      </article>

      <div className="apps">
        <article className="feature slope">
          <img src="/vibe/slopetrace.svg" width="480" height="180" alt="" />
          <div>
            <div className="kicker">Android</div>
            <h2>{slopeTrace.name}</h2>
            <p>Se dina skidåk i 3D.</p>
          </div>
          <a
            href={slopeTrace.link.href}
            aria-label="Till appen SlopeTrace"
            target="_blank"
            rel="noopener noreferrer"
          >
            {slopeTrace.link.label} <Icon name="external" />
          </a>
        </article>
        <article className="feature downloads">
          <img src="/vibe/download-manager.svg" width="480" height="180" alt="" />
          <div>
            <div className="kicker">Android</div>
            <h2>{downloadManager.name}</h2>
          </div>
          <a
            href={downloadManager.link.href}
            aria-label="Till appen AMC Download Manager"
            target="_blank"
            rel="noopener noreferrer"
          >
            {downloadManager.link.label} <Icon name="external" />
          </a>
        </article>
      </div>

      <section>
        <div className="more-projects">
          <h2>Fler projekt</h2>
          <a href="/projekt/">
            Visa alla {projectCount} <Icon name="right" />
          </a>
        </div>
        <ProjectList projects={preview} />
      </section>
    </>
  )
}
