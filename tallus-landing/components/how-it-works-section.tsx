"use client"

import { MessageCircle, Search, Settings, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const steps = [
  {
    number: 1,
    icon: MessageCircle,
    title: "PRIMEIRO CONTATO",
    description: "Entre em contato pelo WhatsApp ou Instagram",
    detail: "Resposta imediata da nossa equipe",
    image: "/chat-conversation-on-smartphone.jpg",
  },
  {
    number: 2,
    icon: Search,
    title: "ANÁLISE PERSONALIZADA",
    description: "Entendemos seu negócio e necessidades",
    detail: "Mapeamos oportunidades de automação",
    image: "/business-analysis-dashboard.png",
  },
  {
    number: 3,
    icon: Settings,
    title: "DESENVOLVIMENTO",
    description: "Criamos e configuramos suas automações",
    detail: "Personalizamos tudo para sua marca",
    image: "/automation-configuration-interface.jpg",
  },
  {
    number: 4,
    icon: Rocket,
    title: "ATIVAÇÃO E SUPORTE",
    description: "Lançamos suas automações",
    detail: "Suporte contínuo e otimizações",
    image: "/success-metrics-and-growth-chart.jpg",
  },
]

export function HowItWorksSection() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepIndex = Number.parseInt(entry.target.getAttribute("data-step") || "0")
            setVisibleSteps((prev) => [...new Set([...prev, stepIndex])])
          }
        })
      },
      { threshold: 0.3 },
    )

    const stepElements = document.querySelectorAll("[data-step]")
    stepElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-bronze-dark/10 via-background to-blue-dark/10 relative overflow-hidden"
    >
      {/* Diagonal gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Do Contato à Automatização em <span className="text-primary">4 Passos</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Um processo simples e eficiente para transformar seu negócio
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

            {/* Steps */}
            <div className="space-y-24">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isVisible = visibleSteps.includes(index)
                const isEven = index % 2 === 0

                return (
                  <div
                    key={index}
                    data-step={index}
                    className={`relative flex flex-col md:flex-row items-center gap-8 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div
                      className={`flex-1 transition-all duration-700 ${
                        isVisible
                          ? "opacity-100 translate-x-0"
                          : `opacity-0 ${isEven ? "-translate-x-10" : "translate-x-10"}`
                      }`}
                    >
                      <div className="bg-card border border-border rounded-lg p-6 hover:glow-bronze transition-all duration-300">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-bronze-cyber flex items-center justify-center">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="text-sm text-primary font-semibold">Passo {step.number}</div>
                            <h3 className="font-bold text-xl">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-2">{step.description}</p>
                        <p className="text-sm text-secondary">{step.detail}</p>
                      </div>
                    </div>

                    {/* Center Number */}
                    <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 z-10">
                      <div
                        className={`w-16 h-16 rounded-full bg-gradient-bronze-cyber flex items-center justify-center font-[family-name:var(--font-orbitron)] font-bold text-2xl text-white transition-all duration-700 ${
                          isVisible ? "scale-100 rotate-0" : "scale-0 rotate-180"
                        }`}
                      >
                        {step.number}
                      </div>
                    </div>

                    {/* Image */}
                    <div
                      className={`flex-1 transition-all duration-700 delay-200 ${
                        isVisible
                          ? "opacity-100 translate-x-0"
                          : `opacity-0 ${isEven ? "translate-x-10" : "-translate-x-10"}`
                      }`}
                    >
                      <div className="rounded-lg overflow-hidden glow-cyber">
                        <img src={step.image || "/placeholder.svg"} alt={step.title} className="w-full h-auto" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <Button
              asChild
              size="lg"
              className="gradient-bronze-cyber text-white font-semibold hover:glow-bronze transition-all duration-300 hover:scale-105"
            >
              <a
                href="https://wa.me/5581920019469?text=Quero começar minha automação"
                target="_blank"
                rel="noopener noreferrer"
              >
                Começar Minha Automação
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
