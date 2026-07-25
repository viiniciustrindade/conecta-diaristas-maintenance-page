import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/554792864676'

export function WhatsappButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 py-4 text-base font-semibold text-white shadow-lg shadow-whatsapp/25 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-xl hover:shadow-whatsapp/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 active:translate-y-0"
    >
      <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
      Falar pelo WhatsApp
    </a>
  )
}
