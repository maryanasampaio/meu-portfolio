import { ChevronDown } from 'lucide-react'
import { Reveal } from '@/core/components/Reveal'
import { SectionLabel } from '@/core/components/SectionLabel'
import { useAboutViewModel } from '../../viewmodel/AboutViewModel'

export function ExperienceSection() {
  const about = useAboutViewModel()

  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionLabel index="02" label="Experiência" title="Trajetória" />

      <div className="border-t">
        {about.experiences.map((exp, i) => (
          <Reveal key={`${exp.company}-${exp.period}`} delay={i * 80}>
            <details className="group border-b py-7">
              <summary className="grid cursor-pointer list-none items-center gap-3 md:grid-cols-[220px_1fr_auto_auto] md:gap-8 [&::-webkit-details-marker]:hidden">
                <span className="font-semibold">{exp.company}</span>
                <span>
                  {exp.role}
                  <span className="block text-sm font-light text-muted-foreground">
                    {exp.location} · {exp.technologies.join(' · ')}
                  </span>
                </span>
                <span className="font-pixel font-bold text-lime">{exp.period.replace(/\s*\(.*\)/, '')}</span>
                <ChevronDown className="hidden size-4 text-muted-foreground transition-transform group-open:rotate-180 md:block" />
              </summary>
              <ul className="mt-5 grid gap-2 text-sm font-light text-muted-foreground md:ml-[252px]">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 mb-2 font-pixel text-sm font-black tracking-[0.15em] text-lime">FORMAÇÃO</h3>
      {about.education.map((edu) => (
        <div key={edu.degree} className="grid gap-3 border-b py-7 md:grid-cols-[220px_1fr_auto] md:gap-8">
          <span className="font-semibold">{edu.institution}</span>
          <span>
            {edu.degree}
            {edu.status && <span className="block text-sm font-light text-muted-foreground">{edu.status}</span>}
          </span>
          <span className="font-pixel font-bold text-lime">{edu.period}</span>
        </div>
      ))}
    </section>
  )
}
