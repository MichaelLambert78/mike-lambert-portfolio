import { capabilities, projects } from "./projects";
import { ArrowIcon, Preview, SiteFooter, SiteNav } from "./site";

export default function Home() {
  return (
    <main>
      <SiteNav home />

      <header className="hero wrap" id="top">
        <p className="kicker">Product engineering · Automation · Self-hosted operations</p>
        <h1>Software that people actually use, every day.</h1>
        <p className="lede">
          I&apos;m Mike Lambert. I design, build, deploy and run software from the first sketch to production.
          Explore the products, then dig into how each one was built.
        </p>
        <div className="hero-actions">
          <a className="pill dark" href="#work">See the work</a>
          <a className="pill outline" href="#capabilities">What I can do</a>
        </div>
      </header>

      <section className="wrap" aria-label="Product screens, sample data">
        <div className="collage">
          <Preview kind="known-state-dashboard" />
          <Preview kind="home-ledger-desktop" />
          <Preview kind="job-watch-queue" />
        </div>
      </section>

      <section className="wrap section" id="capabilities">
        <div className="section-head">
          <h2>What I can do, with proof</h2>
          <p>Each capability points to the projects that show it.</p>
        </div>
        <div className="matrix-scroll">
          <table className="matrix">
            <thead>
              <tr>
                <th scope="col">Capability</th>
                {projects.map((project) => (
                  <th scope="col" key={project.slug}>
                    <a href={`/work/${project.slug}/`}>{project.name}</a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capabilities.map((capability) => (
                <tr key={capability.id}>
                  <th scope="row">
                    <span>{capability.name}</span>
                    <small>{capability.summary}</small>
                  </th>
                  {projects.map((project) => {
                    const shown = project.capabilities.includes(capability.id);
                    return (
                      <td key={project.slug} className={shown ? "yes" : "no"}>
                        {shown ? <span aria-label="Yes">●</span> : <span aria-label="No">–</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap section" id="work">
        <div className="section-head">
          <h2>Selected work</h2>
          <p>Every screen shown uses sample data. Real records stay private.</p>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <a className="work-card" key={project.slug} href={`/work/${project.slug}/`}>
              <div className={`work-visual tint-${project.tint}`}>
                <Preview kind={project.hero} />
              </div>
              <div className="work-meta">
                <h3>{project.name}</h3>
                <span>{project.category} · {project.status}</span>
              </div>
              <p>{project.summary}</p>
              <span className="read-more">Read the case study <ArrowIcon /></span>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
