"use client"

import { Bot, Target, BarChart3, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const solutions = [
  {
    icon: Bot,
    title: "Automação Total",
    description: "IA responde instantaneamente no Instagram e WhatsApp",
    badge: "Resposta em 2 segundos",
  },
  {
    icon: Target,
    title: "Qualificação de Leads",
    description: "Identifica leads quentes automaticamente",
    badge: "95% de precisão",
  },
  {
    icon: BarChart3,
    title: "Analytics em Tempo Real",
    description: "Saiba exatamente o que funciona",
    badge: "Dashboard completo",
  },
  {
    icon: RefreshCw,
    title: "Integração Perfeita",
    description: "Conecta com suas ferramentas favoritas",
    badge: "Setup em 24h",
  },
]

export function SolutionSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-10">
        <img src="/abstract-technology-circuit-pattern.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className={`font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl mb-4 text-balance transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Conheça <span className="text-primary">Talos</span>: Seu Guardião Digital
            </h2>
            <p
              className={`text-lg text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Inspirado no gigante de bronze da mitologia grega, nossa IA protege e potencializa seu negócio 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <div
                  key={index}
                  className={`group bg-card border border-border rounded-lg p-6 md:p-8 hover:glow-cyber transition-all duration-500 hover:-translate-y-2 hover:rotate-1 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 150 + 400}ms` }}
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-gradient-bronze-cyber flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                        <h3 className="font-bold text-xl">{solution.title}</h3>
                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full whitespace-nowrap self-start">
                          {solution.badge}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-background font-semibold bg-transparent"
              onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Como Funciona
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
