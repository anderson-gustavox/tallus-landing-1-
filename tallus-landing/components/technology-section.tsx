"use client"

import { MessageCircle, Instagram, Brain, BarChart, Zap, Database, CreditCard, Calendar } from "lucide-react"

const technologies = [
  { name: "WhatsApp Business", icon: MessageCircle },
  { name: "Instagram API", icon: Instagram },
  { name: "OpenAI / GPT", icon: Brain },
  { name: "Google Analytics", icon: BarChart },
  { name: "Zapier", icon: Zap },
  { name: "HubSpot", icon: Database },
  { name: "Stripe", icon: CreditCard },
  { name: "Calendly", icon: Calendar },
]

export function TechnologySection() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-dark/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Tecnologias e Integrações
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Conectamos com as melhores ferramentas do mercado
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {technologies.map((tech, index) => {
              const Icon = tech.icon
              return (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-lg p-6 flex flex-col items-center justify-center gap-3 hover:glow-bronze transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <Icon className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  <span className="text-sm text-center font-medium">{tech.name}</span>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground">
              E muito mais... Se precisar de uma integração específica,{" "}
              <a
                href="https://wa.me/5581920019469?text=Preciso de uma integração específica"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                podemos desenvolver
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
