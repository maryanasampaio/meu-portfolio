import { Reveal } from '@/core/components/Reveal'
import { useContactViewModel } from '../../viewmodel/ContactViewModel'

export function ContactSection() {
  const vm = useContactViewModel()
  const email = vm.contacts.find((c) => c.icon === 'Mail')
  const others = vm.contacts.filter((c) => c.icon !== 'Mail')

  return (
    <section id="contato" className="relative overflow-hidden px-6 py-28 text-center sm:py-40">
      <div aria-hidden className="absolute bottom-0 left-1/2 h-72 w-[700px] max-w-full -translate-x-1/2 translate-y-1/2 rounded-full bg-lime/15 blur-[100px]" />
      <Reveal className="relative">
        <p className="mb-4 font-pixel text-sm font-black tracking-[0.15em] text-lime">04 / CONTATO</p>
        <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-light tracking-tight">
          Vamos construir
          <br />
          <span className="font-pixel font-black">algo juntos?</span>
        </h2>
        {vm.pageInfo && <p className="mx-auto mt-6 max-w-md font-light text-muted-foreground">{vm.pageInfo.description}</p>}
        {email && (
          <a
            href={email.href}
            className="mt-10 inline-block border-b border-lime/40 pb-1 font-pixel text-xl font-black break-all text-lime transition-colors hover:border-lime sm:text-3xl"
          >
            {email.value}
          </a>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          {others.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="hover:text-lime">
              {c.label} ↗
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
