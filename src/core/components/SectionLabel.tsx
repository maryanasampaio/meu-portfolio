import { Reveal } from './Reveal'

interface SectionLabelProps {
  index: string
  label: string
  title: React.ReactNode
  description?: string
  center?: boolean
}

/** Cabeçalho de seção: "01 / SOBRE" em fonte pixelada + título fino */
export function SectionLabel({ index, label, title, description, center }: SectionLabelProps) {
  return (
    <Reveal className={center ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-14 max-w-2xl'}>
      <p className="mb-4 font-pixel text-sm font-black tracking-[0.15em] text-lime uppercase">
        {index} / {label}
      </p>
      <h2 className="text-4xl leading-tight font-light tracking-tight text-balance sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 font-light text-muted-foreground">{description}</p>}
    </Reveal>
  )
}
