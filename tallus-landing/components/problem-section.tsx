"use client"

import { Clock, MessageSquare, DollarSign, Moon } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const problems = [
  {
    icon: Clock,
    title: "Demora nas Respostas",
    description: "Clientes desistem enquanto você está ocupado",
  },
  {
    icon: MessageSquare,
    title: "Sobrecarga Manual",
    description: "Responder DM por DM é impossível de escalar",
  },
  {
    icon: DollarSign,
    title: "Leads Perdidos",
    description: "Sem follow-up = dinheiro na mesa",
  },
  {
    icon: Moon,
    title: "Fora do Horário",
    description: "Você dorme, mas seus concorrentes não param",
  },
]

export function ProblemSection() {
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
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-background to-blue-dark/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2
            className={`font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-16 text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Você Está Perdendo Dinheiro <span className="text-destructive">Agora Mesmo</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <div
                  key={index}
                  className={`bg-card border border-border rounded-lg p-6 hover:glow-bronze transition-all duration-500 hover:-translate-y-2 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary animate-pulse" />
                    </div>
                  </div>
                  <h3 className="font-bold text-xl mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
