import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";
import { Arrow } from "@/components/site-chrome";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.description, `/work/${slug}/`);
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main id="main" className="detail-page"><div className="shell"><Link href="/#work" className="back-link">← All work</Link><header className="detail-heading"><p className="eyebrow">{project.organization.toUpperCase()} / {project.name.toUpperCase()}</p><h1>{project.title}</h1><p>{project.description}</p><div className="tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div></header><div className="detail-grid"><aside className="project-facts"><div><span>PROJECT</span><p>{project.name}</p></div><div><span>ORGANISATION</span><p>{project.organization}</p></div><div><span>ARRANGEMENT</span><p>{project.arrangement}</p></div><div><span>PROJECT MATERIALS</span><p>Confidential client or internal work. Written overview only.</p></div></aside><article className="prose"><section><p className="eyebrow">01 / THE CONTEXT</p><h2>The work behind the workflow.</h2><p>{project.context}</p></section><section><p className="eyebrow">02 / MY ROLE</p><h2>Where I contributed.</h2><p>{project.role}</p></section><section><p className="eyebrow">03 / THE ENGINEERING</p><h2>What I built.</h2>{project.contributions.map(c => <div className="contribution" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}</section><section className="outcomes"><p className="eyebrow">04 / THE RESULT</p><h2>What changed.</h2><ul>{project.outcomes.map(o => <li key={o}>{o}</li>)}</ul></section></article></div><div className="next-project"><span className="eyebrow">KEEP EXPLORING</span><Link href={`/work/${next.slug}/`}>{next.name} <Arrow /></Link></div></div></main>;
}
