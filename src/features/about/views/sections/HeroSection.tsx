import { ArrowRight, Briefcase, Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/core/components/Reveal'
import { Section, SectionSkeleton } from '@/core/components/Section'
import { StatsRow } from '@/features/about/components/home/StatsRow'
import { useHomeViewModel } from '../../viewmodel/HomeViewModel'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'

export function HeroSection() {
  const home = useHomeViewModel()
  const about = useAboutViewModel()
  const info = home.personalInfo
  const currentJob = about.experiences.find((exp) => exp.current)

  return (
    <Section id="inicio" className="pt-10 sm:pt-16 lg:pt-20">
      {!info ? (
        <SectionSkeleton />
      ) : (
        <>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex size-2">
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-emerald-500" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
                {info.availability}
              </p>

              <p className="font-mono text-sm text-muted-foreground">Olá, eu sou</p>
              <h1 className="mt-2 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                {info.name}
              </h1>
              <p className="text-gradient mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{info.title}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{info.description}</p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group h-11 rounded-full px-6 shadow-lg shadow-primary/25">
                  <a href="#projetos">
                    Ver projetos
                    <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 rounded-full bg-card/50 px-6 backdrop-blur">
                  <a href="#contato">
                    <Mail className="mr-1 size-4" />
                    Entrar em contato
                  </a>
                </Button>
                <div className="flex items-center gap-1 sm:ml-2">
                  <Button asChild variant="ghost" size="icon" className="size-11 rounded-full">
                    <a href={info.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <Github className="size-5" />
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="icon" className="size-11 rounded-full">
                    <a href={info.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                      <Linkedin className="size-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>

            {about.personalInfo && (
              <Reveal delay={150} className="lg:col-span-5">
                <div className="relative mx-auto w-full max-w-[22rem]">
                  <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/35 via-highlight/20 to-transparent blur-3xl" />
                  <div className="relative rounded-[2rem] border bg-card/70 p-2 shadow-2xl backdrop-blur">
                    <img
                      src={about.personalInfo.profileImage}
                      alt={`Foto de ${about.personalInfo.name}`}
                      className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[center_30%]"
                    />
                  </div>
                  {currentJob && (
                    <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-xl border bg-card/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Briefcase className="size-4" />
                      </span>
                      <span>
                        <span className="block text-[11px] text-muted-foreground">Atualmente em</span>
                        <span className="block text-sm font-semibold">{currentJob.company}</span>
                      </span>
                    </div>
                  )}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={250} className="mt-20">
            <StatsRow stats={home.stats} />
          </Reveal>
        </>
      )}
    </Section>
  )
}
