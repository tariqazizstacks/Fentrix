import { Seo } from '@/components/Seo'
import { Button } from '@/components/Button'

export default function NotFoundPage() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <Seo title="Page not found | Fentrix Technologies" description="The page you are looking for does not exist." path="/404" noindex />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(40% 40% at 50% 45%, rgba(0,240,120,.14), transparent 70%), radial-gradient(25% 25% at 62% 62%, rgba(255,107,53,.12), transparent 70%)' }} />
      <div className="relative">
        <p className="bg-gradient-to-r from-neon via-neon-bright to-ember bg-clip-text font-display text-8xl font-bold text-transparent md:text-[10rem]">404</p>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">This page doesn’t exist</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The link may be broken or the page may have moved. Head back to the homepage to keep exploring.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/">Back to home</Button>
          <Button to="/#contact" variant="ghost">Contact us</Button>
        </div>
      </div>
    </section>
  )
}
