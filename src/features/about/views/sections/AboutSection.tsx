import { Reveal } from '@/core/components/Reveal'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'
import { useHomeViewModel } from '../../viewmodel/HomeViewModel'

export function AboutSection() {
  const about = useAboutViewModel()
  const home = useHomeViewModel()
  const currentJob = about.experiences.find((exp) => exp.current)

  return (
    <section id="sobre" className="mx-auto max-w-6xl overflow-x-clip px-6 py-24 sm:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        {about.personalInfo && (
          <Reveal>
            <figure className="group relative mx-auto w-full max-w-sm">
              <div aria-hidden className="absolute -inset-8 rounded-full bg-lime/15 blur-[70px]" />
              <img
                src={about.personalInfo.profileImage}
                alt={`Foto de ${about.personalInfo.name}`}
                className="glow-lime relative aspect-[4/5] w-full rounded-3xl object-cover bg-gradient-to-b from-lime/25 to-card object-top grayscale-[60%] transition duration-700 group-hover:grayscale-0"
              />
              {currentJob && (
                <figcaption className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-input bg-background/90 px-5 py-2.5 text-sm whitespace-nowrap backdrop-blur">
                  <span className="text-muted-foreground">Atualmente em </span>
                  <span className="text-lime">{currentJob.company}</span>
                </figcaption>
              )}
            </figure>
          </Reveal>
        )}

        <Reveal delay={120}>
          <p className="mb-4 font-pixel text-sm font-black tracking-[0.15em] text-lime">01 / SOBRE</p>
          <h2 className="text-4xl leading-tight font-light tracking-tight sm:text-5xl">
            Olá, eu sou a <span className="font-pixel font-black text-lime">Maryana</span>
          </h2>
          <div className="mt-8 space-y-4 leading-relaxed font-light text-muted-foreground">
            {about.paragraphs.map((p) => (
              <p key={p.content}>{p.content}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {about.sections.map((s) => (
              <div key={s.title} className="border-l border-lime/40 pl-4">
                <dt className="text-sm font-semibold">{s.title}</dt>
                <dd className="mt-1 text-sm font-light text-muted-foreground">{s.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <dl className="mt-24 grid grid-cols-2 border-t sm:grid-cols-4">
        {home.stats.map((stat) => (
          <div key={stat.label} className="py-8">
            <dd className="font-pixel text-5xl font-black">{stat.value}</dd>
            <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
