import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/core/components/Reveal'
import { Section, SectionSkeleton } from '@/core/components/Section'
import { ContactList } from '@/features/about/components/contact/ContactList'
import { useContactViewModel } from '../../viewmodel/ContactViewModel'

export function ContactSection() {
  const vm = useContactViewModel()
  const email = vm.contacts.find((c) => c.icon === 'Mail')

  return (
    <Section id="contato" className="pb-28">
      {!vm.pageInfo ? (
        <SectionSkeleton />
      ) : (
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border bg-card/70 p-8 backdrop-blur sm:p-12">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -left-24 size-72 rounded-full bg-highlight/15 blur-3xl" />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-primary uppercase">
                  <span>04</span>
                  <span className="h-px w-8 bg-primary/40" />
                  <span>Contato</span>
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{vm.pageInfo.title}</h2>
                <p className="mt-4 max-w-md text-base text-pretty text-muted-foreground sm:text-lg">{vm.pageInfo.description}</p>
                {email && (
                  <Button asChild size="lg" className="mt-8 h-11 rounded-full px-6 shadow-lg shadow-primary/25">
                    <a href={email.href}>
                      <Mail className="mr-1 size-4" />
                      Enviar um email
                    </a>
                  </Button>
                )}
              </div>
              <ContactList contacts={vm.contacts} />
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
