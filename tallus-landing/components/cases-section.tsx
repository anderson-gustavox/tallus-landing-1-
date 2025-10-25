"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const cases = [
  {
    company: "XYZ Consultoria",
    segment: "Consultoria Empresarial",
    results: [
      { label: "Conversões", value: "+350%" },
      { label: "Leads/mês", value: "2.500" },
      { label: "ROI", value: "800%" },
    ],
    testimonial:
      "Desde que automatizamos com a Tallus, não perdemos mais nenhum lead. O atendimento 24/7 transformou nosso negócio.",
    author: "Maria Silva",
    role: "CEO",
    image: "/professional-business-woman.png",
  },
  {
    company: "Tech Solutions",
    segment: "Tecnologia",
    results: [
      { label: "Tempo economizado", value: "40h/sem" },
      { label: "Taxa de resposta", value: "98%" },
      { label: "Satisfação", value: "4.9/5" },
    ],
    testimonial:
      "A automação da Tallus nos permitiu escalar sem aumentar a equipe. Incrível como a IA entende o contexto das conversas.",
    author: "João Santos",
    role: "CTO",
    image: "/tech-professional-man.png",
  },
  {
    company: "Beauty Store",
    segment: "E-commerce",
    results: [
      { label: "Vendas", value: "+220%" },
      { label: "Ticket médio", value: "+45%" },
      { label: "Recompra", value: "65%" },
    ],
    testimonial:
      "Nossos clientes adoram o atendimento rápido. A automação cuida das perguntas frequentes e nossa equipe foca em vendas complexas.",
    author: "Ana Costa",
    role: "Fundadora",
    image: "/beauty-store-owner.jpg",
  },
]

export function CasesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cases.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % cases.length)
  }

  const currentCase = cases[currentIndex]

  return (
    <section id="cases" className="py-24 bg-gradient-to-b from-blue-dark/20 to-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Resultados Reais de Quem <span className="text-primary">Automatizou</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Veja como empresas como a sua estão crescendo com a Tallus
          </p>

          <div className="relative">
            {/* Case Content */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left - Metrics */}
              <div className="space-y-8 animate-fade-in" key={`metrics-${currentIndex}`}>
                <div>
                  <div className="text-sm text-primary font-semibold mb-1">{currentCase.segment}</div>
                  <h3 className="font-bold text-3xl mb-4">{currentCase.company}</h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {currentCase.results.map((result, index) => (
                    <div
                      key={index}
                      className="bg-card border border-border rounded-lg p-4 text-center hover:glow-bronze transition-all duration-300"
                    >
                      <div className="text-3xl font-bold text-primary mb-1">{result.value}</div>
                      <div className="text-xs text-muted-foreground">{result.label}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-bronze-cyber/10 border border-primary/20 rounded-lg p-6">
                  <TrendingUp className="w-8 h-8 text-primary mb-4" />
                  <p className="text-lg mb-4 italic text-pretty">"{currentCase.testimonial}"</p>
                  <div>
                    <div className="font-semibold">{currentCase.author}</div>
                    <div className="text-sm text-muted-foreground">{currentCase.role}</div>
                  </div>
                </div>
              </div>

              {/* Right - Image */}
              <div className="relative animate-fade-in delay-200" key={`image-${currentIndex}`}>
                <div className="rounded-2xl overflow-hidden glow-cyber">
                  <img
                    src={currentCase.image || "/placeholder.svg"}
                    alt={currentCase.company}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-12">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                className="rounded-full hover:glow-bronze transition-all duration-300 bg-transparent"
              >
                <ChevronLeft size={20} />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {cases.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentIndex(index)
                      setIsAutoPlaying(false)
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                    }`}
                    aria-label={`Go to case ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                className="rounded-full hover:glow-bronze transition-all duration-300 bg-transparent"
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="gradient-bronze-cyber text-white font-semibold hover:glow-bronze transition-all duration-300"
            >
              <a
                href="https://wa.me/5581920019469?text=Quero resultados como estes!"
                target="_blank"
                rel="noopener noreferrer"
              >
                Quero Estes Resultados
              </a>
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
