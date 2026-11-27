import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, Network, ChartNoAxesCombined } from "lucide-react";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";
import "../fonts.css";
import "../options.css";

const selectedIds = ["hfedatm-cvpr-2026", "hero-fcl-benchmark-2026", "onboarding-without-forgetting-cvpr-2026", "molecular-graph-backdoors-2026"];
const work = selectedIds.map((id) => publications.find((item) => item.id === id)).filter((item) => item !== undefined);
const titles = ["HFedATM", "HERO", "Onboarding Without Forgetting", "Molecular Graph Backdoors"];
const routes = [{ label: "Research", href: "/research" }, { label: "Publications", href: "/publications" }, { label: "Projects", href: "/projects" }, { label: "News", href: "/news" }, { label: "Notes", href: "/notes" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }];

export function generateStaticParams() { return [{ option: "5" }]; }

function Nav({ option }: { option: string }) {
  return <header className="concept-nav"><Link className="concept-brand" href={option === "5" ? "/" : `/design-options/${option}`} aria-label="Thinh Nguyen home">{option === "3" ? "Field Notes" : <>THINH NGUYEN <span>(Lucaz)</span></>}</Link><nav className="concept-nav-links" aria-label="Primary navigation">{routes.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><details className="concept-mobile-nav"><summary aria-label="Open navigation"><Menu size={23} /></summary><nav aria-label="Mobile navigation">{routes.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav></details><span className="concept-university">{option === "3" ? "HANOI, VIETNAM" : "VINUNIVERSITY"}</span></header>;
}

function Achievements({ heading = false }: { heading?: boolean }) {
  return <div className="concept-achievements" aria-label="2026 achievements">{heading && <h2 className="archive-achievement-heading">Achievements</h2>}<span><strong>2</strong> CVPR 2026</span><span><strong>2</strong> NeurIPS 2026</span><span><strong>ICML</strong> Silver Reviewer</span></div>;
}

function PaperList({ style }: { style: string }) {
  return <section className="concept-work" id="selected-work"><div className="work-heading"><div><span className="concept-eyebrow">SELECTED RESEARCH / 2026</span><h2>{style === "notes" ? "Selected Papers" : style === "archive" ? "Research" : "Research Projects"}</h2>{style === "notes" && <span className="work-subtitle">— Table of Contents</span>}</div><Link href="/publications">All publications <ArrowUpRight size={18} /></Link></div><div className="paper-list">{work.map((paper, i) => <article className="paper-entry" key={paper.id}><div className="paper-number">{String(i + 1).padStart(2, "0")} <small>{paper.venue}</small></div><div className="paper-copy"><h3>{style === "archive" ? paper.title : titles[i]}</h3>{style === "archive" ? <p className="archive-authors">{paper.authors.join(", ")}</p> : <p>{paper.title}</p>}<span>{paper.summary}</span><div className="paper-tags">{paper.tags.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}</div><div className="paper-actions">{paper.links?.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={14} /></a>)}</div></div></article>)}</div></section>;
}

function Contact() { return <section className="concept-contact"><div><span className="concept-eyebrow">LET’S CONNECT</span><h2>Have a question or an idea?</h2><p>For research, collaboration, or a conversation about trustworthy AI.</p></div><a href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={19} /></a></section>; }

function Electric() {
  return <div className="design-preview electric"><Nav option="2"/><div className="electric-hero"><div className="electric-copy"><Network className="electric-network" aria-hidden="true"/><h1>Ideas<br/>that learn.</h1><p><strong>Trustworthy AI Ph.D. researcher at VinUniversity.</strong><br/>{profile.tagline}</p><a className="concept-button" href="#selected-work">View research <ArrowRight /></a></div><div className="electric-visual"><div className="electric-portrait"><Image src="/design-options/electric/portrait-sticker.png" alt={profile.portraitAlt} width={500} height={650} priority /></div><div className="electric-name"><strong>THINH<br/>NGUYEN</strong><em>(Lucaz)</em><span>Ph.D. Student<br/>Trustworthy AI<br/>VinUniversity</span></div><Achievements/><ChartNoAxesCombined className="electric-chart" aria-hidden="true"/></div></div><PaperList style="electric"/><Contact/><ConceptFooter/></div>;
}

function Notes() {
  return <div className="design-preview notes"><Nav option="3"/><div className="notes-wrap"><div className="notes-hero"><div className="notes-copy"><h1>A field guide to learning in a changing world.</h1><h2>Thinh Nguyen <em>(Lucaz)</em></h2><p className="notes-role">Ph.D. Student at VinUniversity</p><p>I research trustworthy AI — building learning systems that are reliable, adaptable, and useful across clients, domains, and time.</p><a className="concept-button" href="#selected-work">Explore papers <ArrowRight /></a></div><div className="notes-visual"><figure><Image className="notes-portrait" src={profile.portrait} alt={profile.portraitAlt} width={400} height={490} priority /><Image className="notes-frame" src="/design-options/field-notes/portrait-frame.png" alt="" width={1122} height={1402} /><figcaption>Lucaz</figcaption></figure><div className="notes-topics"><span className="handwritten">Research</span><p>Federated learning<br/>Continual learning<br/>Domain generalization<br/>Trustworthy AI</p></div></div></div><Achievements/><PaperList style="notes"/><Contact/></div><ConceptFooter/></div>;
}

function Archive() {
  return <div className="design-preview archive"><Nav option="5"/><div className="archive-wrap"><div className="archive-masthead" aria-hidden="true"><span className="archive-first">THINH</span><span className="archive-last">NGUYEN</span><p className="archive-masthead-note">RESEARCHER / PHD STUDENT<br/>VINUNIVERSITY<br/>TRUSTWORTHY AI</p></div><div className="archive-bio"><div className="archive-portrait"><Image className="archive-photo" src={profile.portrait} alt={profile.portraitAlt} width={350} height={430} priority /><Image className="archive-stamp" src="/design-options/archive/stamp.png" alt="" width={1280} height={1280} /></div><div className="archive-intro"><h1>Thinh Nguyen<br/><span>(Lucaz)</span></h1><p className="archive-role">Ph.D. Student, VinUniversity</p><p>{profile.tagline}</p><a className="concept-button" href="#selected-work">Browse research <ArrowUpRight size={20} /></a><div className="archive-social"><a href="https://scholar.google.com/citations?user=sb6Qr-kAAAAJ">Google Scholar</a><a href="https://github.com/lucaznguyen">GitHub</a><Link href="/contact">Contact</Link></div></div><Achievements heading/></div><PaperList style="archive"/><Contact/></div><ConceptFooter/></div>;
}

function ConceptFooter() { return <footer className="concept-footer"><span>© {new Date().getFullYear()} Thinh Nguyen (Lucaz)</span><div><Link href="/research">Research</Link><Link href="/publications">Publications</Link><Link href="/contact">Contact</Link></div><a href="#main">Back to top <ArrowDown size={15} className="back-arrow" /></a></footer>; }

export default async function DesignOptionPage({ params }: { params: Promise<{ option: string }> }) {
  const { option } = await params;
  if (option === "2") return <Electric/>;
  if (option === "3") return <Notes/>;
  if (option === "5") return <Archive/>;
  notFound();
}
