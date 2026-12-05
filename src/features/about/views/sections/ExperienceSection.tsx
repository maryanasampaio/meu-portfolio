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

      {about.certifications.length > 0 && (
        <>
          <h3 className="mt-16 mb-2 font-pixel text-sm font-black tracking-[0.15em] text-lime">CERTIFICAÇÕES</h3>
          {about.certifications.map((cert, i) => (
            <Reveal key={cert.credentialId ?? cert.title} delay={Math.min(i, 5) * 60}>
              <div className="grid gap-3 border-b py-6 md:grid-cols-[220px_1fr_auto] md:gap-8">
                <span className="font-semibold">{cert.issuer}</span>
                <span>
                  {cert.credentialUrl ? (
                    <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="hover:text-lime">
                      {cert.title} <span className="text-lime">↗</span>
                    </a>
                  ) : (
                    cert.title
                  )}
                  {cert.credentialId && (
                    <span className="block text-xs font-light break-all text-muted-foreground">Credencial {cert.credentialId}</span>
                  )}
                </span>
                {cert.issuedAt && <span className="font-pixel font-bold text-lime">{cert.issuedAt}</span>}
              </div>
            </Reveal>
          ))}
        </>
      )}

      {about.studying.length > 0 && (
        <>
          <h3 className="mt-16 mb-6 font-pixel text-sm font-black tracking-[0.15em] text-lime">ESTUDANDO AGORA</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.studying.map((topic, i) => (
              <Reveal key={topic.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-input bg-card p-5 transition-colors hover:border-lime/50">
                  <p className="flex items-center gap-3 font-semibold">
                    <span aria-hidden className="relative flex size-2 shrink-0">
                      <span className="animate-ping-soft absolute inset-0 rounded-full bg-lime" />
                      <span className="relative size-2 rounded-full bg-lime shadow-[0_0_10px] shadow-lime" />
                    </span>
                    {topic.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-light text-muted-foreground">{topic.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
