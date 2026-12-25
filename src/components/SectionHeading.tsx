import { Reveal } from './Reveal'

export function SectionHeading({ title, text, center }: { title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={center ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-14 max-w-2xl'}>
      <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </Reveal>
  )
}
