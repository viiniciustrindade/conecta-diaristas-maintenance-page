import Image from 'next/image'
import { WhatsappButton } from '@/components/whatsapp-button'

export default function MaintenancePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white to-slate-50 px-6 py-16">
      {/* Subtle decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0,140,140,0.12) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand/5 blur-3xl"
      />

      {/* Content card */}
      <section className="animate-fade-in-up relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 rounded-3xl border border-slate-100 bg-white/70 px-8 py-14 text-center shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:px-14">
        <Image
          src="/images/logo.png"
          alt="Conecta Diaristas"
          width={400}
          height={130}
          priority
          className="h-auto w-[280px] sm:w-[360px]"
        />

        <div className="flex flex-col gap-4">
          <h1 className="text-balance font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Estamos em manutenção
          </h1>
          <p className="mx-auto max-w-md text-pretty leading-relaxed text-muted-foreground">
            Estamos preparando novidades para oferecer uma experiência ainda
            melhor. Caso precise falar conosco, nossa equipe está disponível
            pelo WhatsApp.
          </p>
        </div>

        <WhatsappButton />
      </section>

      <footer className="animate-fade-in-up relative z-10 mt-10 text-sm text-muted-foreground/70">
        © 2026 Conecta Diaristas
      </footer>
    </main>
  )
}
