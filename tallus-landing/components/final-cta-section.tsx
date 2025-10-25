"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram } from "lucide-react"
import { useEffect, useState } from "react"

export function FinalCTASection() {
  const [viewerCount, setViewerCount] = useState(12)

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount((prev) => Math.max(8, Math.min(25, prev + (Math.random() > 0.5 ? 1 : -1))))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="contato" className="py-32 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bronze-cyber gradient-animated opacity-90" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Viewer count */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white">{viewerCount} pessoas visualizando esta página agora</span>
          </div>

          {/* Main title */}
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-5xl md:text-6xl text-white text-balance">
            Pare de Perder Leads <span className="block mt-2">Agora Mesmo</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 text-pretty">
            Sua concorrência já está automatizando. <span className="font-bold">E você?</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              asChild
              size="lg"
              className="bg-white text-background hover:bg-white/90 font-semibold text-lg px-8 py-6 hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              <a
                href="https://wa.me/5581920019469?text=Quero automatizar meu negócio agora!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle size={20} />
                Automatizar Via WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-background font-semibold text-lg px-8 py-6 hover:scale-105 transition-all duration-300 bg-transparent"
            >
              <a
                href="https://instagram.com/tallus.ia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram size={20} />
                Seguir no Instagram
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm pt-4">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Resposta em minutos</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Sem compromisso</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Consultoria gratuita</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}
