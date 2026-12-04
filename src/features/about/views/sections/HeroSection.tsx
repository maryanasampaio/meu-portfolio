import { ArrowRight } from 'lucide-react'
import type { Project } from '../../models/ProjectsModels'
import { ProjectOrbit } from '../../components/projects/ProjectOrbit'
import { useHomeViewModel } from '../../viewmodel/HomeViewModel'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'

interface HeroSectionProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
}

export function HeroSection({ projects, onSelectProject }: HeroSectionProps) {
  const { personalInfo } = useHomeViewModel()
  const about = useAboutViewModel()

  return (
    <section id="inicio" className="overflow-hidden pt-14 pb-10 text-center sm:pt-20">
      <div className="px-6">
        <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-lime/25 py-1 pr-4 pl-1 text-xs text-lime">
          {about.personalInfo && (
            <img src={about.personalInfo.profileImage} alt="" className="size-7 rounded-full object-cover object-[center_18%]" />
          )}
          <span className="relative flex size-2">
            <span className="animate-ping-soft absolute inset-0 rounded-full bg-lime" />
            <span className="relative size-2 rounded-full bg-lime shadow-[0_0_10px] shadow-lime" />
          </span>
          {personalInfo?.availability ?? 'Aberta a novas oportunidades'}
        </p>

        <h1 className="text-[clamp(2.5rem,6.5vw,4.9rem)] leading-[1.05] font-light tracking-tight">
          Transformo ideias em
          <br />
          <span className="font-pixel font-black">software de verdade</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed font-extralight text-muted-foreground">
          {personalInfo?.description}
        </p>

        <a
          href="#projetos"
          className="relative mt-9 inline-flex items-center gap-2 rounded-full border border-input bg-card px-7 py-3.5 text-[15px] transition-colors hover:border-lime/60 before:absolute before:inset-x-1/4 before:-top-px before:h-px before:bg-gradient-to-r before:from-transparent before:via-lime before:to-transparent before:shadow-[0_0_14px] before:shadow-lime"
        >
          Ver projetos <ArrowRight className="size-4" />
        </a>
      </div>

      <div className="mt-10">
        <ProjectOrbit projects={projects} onSelect={onSelectProject} />
      </div>
    </section>
  )
}
