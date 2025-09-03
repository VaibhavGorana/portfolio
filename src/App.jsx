import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Mail, Link as LinkIcon, Code2, Briefcase, Award, BookOpen, ChevronLeft, ChevronRight, ExternalLink, Layers } from 'lucide-react'

// ---------- Data ----------
const DATA = {
  name: 'Vaibhav Gorana',
  tagline: 'Full‑Stack Developer • AI & Systems Enthusiast',
  about:
    'I build fast, reliable web apps end‑to‑end — from scalable backends to crisp, accessible UIs. Passionate about search quality, RAG pipelines, and developer experience.',
  location: 'India',
  email: 'vaibhavgorana80@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/your-username', icon: Github },
    { label: 'LeetCode', href: 'https://leetcode.com/your-username', icon: Code2 },
    { label: 'CodeChef', href: 'https://www.codechef.com/users/your-username', icon: Layers },
  ],
  skills: {
    languages: ['C++', 'Python', 'SQL', 'JavaScript (ES6+)', 'HTML', 'CSS'],
    frameworks: ['React.js', 'Node.js', 'Express.js', 'TailwindCSS', 'Socket.IO', 'JWT/OAuth'],
    tools: ['Git', 'GitHub', 'Docker', 'CI/CD', 'REST APIs', 'Jest', 'ElasticSearch', 'RAG pipeline'],
    databases: ['MySQL', 'MongoDB'],
    cloud: ['AWS', 'Google Cloud Platform'],
  },
  experience: [
    {
      company: 'Welocalize',
      role: 'Search Quality Rater (Remote)',
      period: 'Jul 2022 – Present',
      bullets: [
        'Improved AI response evaluation pipeline, reducing misclassification errors by 15%.',
        'Rated 1,000+ search queries, increasing tagging accuracy by 80%.',
      ],
    },
    {
      company: 'Freelance',
      role: 'Full‑Stack Developer (Remote)',
      period: '2021 – Present',
      bullets: [
        'Delivered full‑stack applications for clients with 100% satisfaction.',
        'Built systems supporting 500+ DAU with optimized caching & queries.',
      ],
    },
  ],
  projects: [
    {
      title: 'CampusMart — Full‑Stack E‑commerce Platform',
      description:
        'Role‑based auth, payment integration, real‑time order tracking. Backend optimized with Redis caching & load balancing to handle 1,000+ concurrent users.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB/MySQL', 'Redis', 'JWT'],
      images: ['/images/campusmart-1.png', '/images/campusmart-2.png', '/images/campusmart-3.png'],
      github: 'https://github.com/your-username/campusmart',
      demo: '',
    },
    {
      title: 'AURA — AI‑powered Browser Extension',
      description:
        'NLP‑driven summarization, product comparison, and intent detection. Contextual auto‑summarization for highlighted text reduced browsing time by ~30%.',
      tech: ['TypeScript', 'NLP', 'RAG', 'Chrome APIs'],
      images: ['/images/aura-1.png', '/images/aura-2.png'],
      github: 'https://github.com/your-username/aura',
      demo: '',
    },
    {
      title: 'NusratNama — Tribute Web Application',
      description:
        'A YouTube‑like experience dedicated to Ustad Nusrat Fateh Ali Khan with custom search and curated collections.',
      tech: ['React', 'Node', 'Express', 'ElasticSearch'],
      images: ['/images/nusratnama-1.png', '/images/nusratnama-2.png'],
      github: 'https://github.com/your-username/nusratnama',
      demo: '',
    },
  ],
  achievements: [
    'Solved 500+ DSA problems across platforms',
    'CodeChef rating: 1510 (Top 15%)',
    'Toastmasters member — public speaking',
    'Dramatics Club • Chess.com ~1500',
  ],
  education: [
    {
      school: 'Jaipur Engineering College & Research Centre',
      degree: 'B.Tech, Computer Science & Engineering',
      period: '2022 – 2026 | CGPA: 7.41/10',
    },
  ],
}

// ---------- Helpers ----------
const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className="scroll-mt-24">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      {title && (
        <div className="flex items-center gap-3 mb-6">
          {Icon && <Icon className="h-6 w-6" />}
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        </div>
      )}
      {children}
    </motion.div>
  </section>
)

const TagList = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => (
      <Badge key={t} variant="secondary" className="text-sm">
        {t}
      </Badge>
    ))}
  </div>
)

const Carousel = ({ images }) => {
  const scrollerRef = useRef(null)
  const scrollBy = (delta) => {
    scrollerRef.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }
  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory rounded-xl border border-zinc-200"
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`screenshot ${i + 1}`}
            className="h-52 sm:h-56 w-[85vw] sm:w-[22rem] object-cover rounded-xl snap-center"
            loading="lazy"
          />
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 flex items-center pl-1">
        <Button size="icon" variant="secondary" onClick={() => scrollBy(-320)} aria-label="Previous">
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center pr-1">
        <Button size="icon" variant="secondary" onClick={() => scrollBy(320)} aria-label="Next">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}

const ProjectCard = ({ p }) => (
  <Card className="overflow-hidden">
    <CardHeader>
      <CardTitle className="flex items-center justify-between gap-3">
        <span>{p.title}</span>
        <div className="flex gap-2">
          {p.demo && (
            <Button asChild size="sm" variant="outline">
              <a href={p.demo} target="_blank" rel="noreferrer">
                Live Demo <ExternalLink className="ml-1 h-4 w-4" />
              </a>
            </Button>
          )}
          {p.github && (
            <Button asChild size="sm" variant="secondary">
              <a href={p.github} target="_blank" rel="noreferrer">
                <Github className="mr-1 h-4 w-4" /> Code
              </a>
            </Button>
          )}
        </div>
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      {!!p.images?.length && <Carousel images={p.images} />}
      <p className="text-zinc-600 leading-relaxed">{p.description}</p>
      <div className="flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
)

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 text-foreground">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
        <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">
            {DATA.name}
          </a>
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#skills" className="hover:opacity-80">Skills</a>
            <a href="#projects" className="hover:opacity-80">Projects</a>
            <a href="#achievements" className="hover:opacity-80">Achievements</a>
            <a href="#experience" className="hover:opacity-80">Experience</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild size="sm">
              <a href="#contact">Hire me</a>
            </Button>
          </div>
        </nav>
      </header>

      <main className="space-y-20">
        <Section id="home">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center py-8 lg:py-16">
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              >
                {DATA.name}
              </motion.h1>
              <p className="text-lg text-zinc-600">{DATA.tagline}</p>
              <p className="leading-relaxed max-w-prose">{DATA.about}</p>
              <div className="flex flex-wrap gap-2">
                <Badge>Full‑Stack Developer</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">MongoDB</Badge>
                <Badge variant="secondary">RAG / ElasticSearch</Badge>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="outline">
                  <a href={`mailto:${DATA.email}`}><Mail className="mr-2 h-4 w-4"/> Email</a>
                </Button>
                {DATA.links.map((l) => (
                  <Button key={l.label} asChild variant="ghost">
                    <a href={l.href} target="_blank" rel="noreferrer">
                      <l.icon className="mr-2 h-4 w-4"/> {l.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
            <div className="lg:justify-self-end">
              <Card className="max-w-md shadow-xl">
                <CardHeader>
                  <CardTitle>At a glance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center gap-2"><Code2 className="h-4 w-4"/> C++, Python, JS, SQL</div>
                  <div className="flex items-center gap-2"><Code2 className="h-4 w-4"/> React, Node, Express, Tailwind</div>
                  <div className="flex items-center gap-2"><Code2 className="h-4 w-4"/> MySQL, MongoDB • AWS, GCP</div>
                  <div className="flex items-center gap-2"><Code2 className="h-4 w-4"/> Docker • CI/CD • REST • Jest</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Skills" icon={BookOpen}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader><CardTitle>Languages</CardTitle></CardHeader>
              <CardContent><TagList items={DATA.skills.languages} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Frameworks & Libraries</CardTitle></CardHeader>
              <CardContent><TagList items={DATA.skills.frameworks} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Tools</CardTitle></CardHeader>
              <CardContent><TagList items={DATA.skills.tools} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Databases</CardTitle></CardHeader>
              <CardContent><TagList items={DATA.skills.databases} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Cloud</CardTitle></CardHeader>
              <CardContent><TagList items={DATA.skills.cloud} /></CardContent>
            </Card>
          </div>
        </Section>

        <Section id="projects" title="Projects" icon={Code2}>
          <div className="grid md:grid-cols-2 gap-6">
            {DATA.projects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Achievements" icon={Award}>
          <ul className="grid md:grid-cols-2 gap-4 list-disc pl-5">
            {DATA.achievements.map((a) => (
              <li key={a} className="marker:text-zinc-500">{a}</li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience" icon={Briefcase}>
          <div className="space-y-4">
            {DATA.experience.map((e) => (
              <Card key={e.company}>
                <CardHeader>
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>{e.role} — {e.company}</span>
                    <span className="text-sm text-zinc-500">{e.period}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc pl-5">
                    {e.bullets.map((b, i) => (
                      <li key={i} className="marker:text-zinc-500">{b}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" icon={Mail}>
          <Card>
            <CardContent className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="font-semibold">Let's build something great.</div>
                <div className="text-zinc-600">Based in {DATA.location} • Open to freelance & internships</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="default">
                  <a href={`mailto:${DATA.email}`}><Mail className="mr-2 h-4 w-4"/> {DATA.email}</a>
                </Button>
                {DATA.links.map((l) => (
                  <Button key={l.label} asChild variant="ghost">
                    <a href={l.href} target="_blank" rel="noreferrer"><l.icon className="mr-2 h-4 w-4"/> {l.label}</a>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </Section>
      </main>

      <footer className="mt-16 border-t">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
          <div className="flex items-center gap-3">
            {DATA.links.map((l) => (
              <a key={l.label} className="inline-flex items-center gap-1 hover:opacity-80" href={l.href} target="_blank" rel="noreferrer">
                <l.icon className="h-4 w-4"/> {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* SEO: JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: DATA.name,
        email: DATA.email,
        jobTitle: "Full‑Stack Developer",
        knowsAbout: [...DATA.skills.languages, ...DATA.skills.frameworks, ...DATA.skills.tools, ...DATA.skills.databases, ...DATA.skills.cloud],
        url: typeof window !== 'undefined' ? window.location.href : undefined,
      }) }} />
    </div>
  )
}
