import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capabilities, getProject, projects } from "../../projects";
import { ArrowIcon, Preview, SiteFooter, SiteNav } from "../../site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} — Mike Lambert`,
    description: project.tagline,
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const tags = capabilities.filter((c) => project.capabilities.includes(c.id));

  return (
    <main>
      <SiteNav />

      <div className="wrap crumbs">
        <Link href="/#work">← All work</Link>
        <div className="tags">
          {tags.map((tag) => <span key={tag.id}>{tag.name}</span>)}
        </div>
      </div>

      <header className="wrap case-hero">
        <p className="kicker">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="lede">{project.tagline}</p>
        <dl className="facts">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
          <div><dt>Platform</dt><dd>{project.platform}</dd></div>
          <div><dt>Stack</dt><dd>{project.stack.join(" · ")}</dd></div>
          {project.demoUrl && (
            <div className="fact-action">
              <a className="pill dark" href={project.demoUrl} target="_blank" rel="noreferrer">
                {project.linkLabel ?? "Open"} <ArrowIcon />
              </a>
            </div>
          )}
        </dl>
      </header>

      <section className="wrap">
        <div className={`hero-stage tint-${project.tint}`}>
          <Preview kind={project.hero} large />
        </div>
      </section>

      <section className="wrap section two-col">
        <div>
          <h2>The challenge</h2>
          {project.challenge.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div>
          <h2>The approach</h2>
          {project.approach.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="tour" aria-labelledby="tour-heading">
        <div className="wrap">
          <h2 id="tour-heading">Feature tour</h2>
          {project.features.map((feature, i) => (
            <div className={`tour-row${i % 2 ? " flip" : ""}`} key={feature.title}>
              <div className="tour-visual"><Preview kind={feature.preview} /></div>
              <div className="tour-copy">
                <p className="kicker">0{i + 1} · {feature.label}</p>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {project.decisions && (
        <section className="wrap section">
          <h2>Decisions that shaped it</h2>
          <div className="decisions">
            {project.decisions.map((decision) => (
              <div key={decision.title}>
                <h3>{decision.title}</h3>
                <p>{decision.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="wrap section">
        <h2>Before and after</h2>
        <div className="before-after">
          <div>
            <p className="kicker muted">Before</p>
            <ul>{project.before.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="after">
            <p className="kicker">After</p>
            <ul>{project.after.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <div className="results">
          {project.results.map((result) => (
            <div key={result.label}>
              <strong>{result.value}</strong>
              <span>{result.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap next-wrap">
        <a className="next-card" href={`/work/${next.slug}/`}>
          <span>
            <small>Next project</small>
            <strong>{next.name}</strong>
          </span>
          <span className="pill dark">View <ArrowIcon /></span>
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
