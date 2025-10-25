"use client"

import { useState } from "react"
import { MessageCircle, Globe, Workflow, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "automation",
    title: "Automação Instagram/WhatsApp",
    icon: MessageCircle,
    description: "Nunca perca um lead no Instagram ou WhatsApp",
    features: [
      "Respostas automáticas personalizadas",
      "Chatbots inteligentes com IA",
      "Agendamento de mensagens",
      "Follow-up automatizado",
      "Integração com CRM",
      "Métricas de conversão",
    ],
    image: "/smartphone-with-chatbot-conversation-interface.jpg",
  },
  {
    id: "websites",
    title: "Sites Personalizados",
    icon: Globe,
    description: "Landing pages que convertem visitantes em clientes",
    features: [
      "Design 100% personalizado",
      "Responsivo (mobile-first)",
      "SEO otimizado",
      "Integração com automações",
      "Formulários inteligentes",
      "Analytics integrado",
    ],
    image: "/portfolio-website.png",
  },
  {
    id: "processes",
    title: "Automação de Processos",
    icon: Workflow,
    description: "Elimine tarefas repetitivas e foque no que importa",
    features: [
      "Envio de propostas",
      "Agendamentos",
      "Lembretes e follow-ups",
      "Relatórios automáticos",
      "Fluxos de nutrição de leads",
      "Integração entre plataformas",
    ],
    image: "/workflow-automation-diagram.png",
  },
]

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState("automation")
  const activeService = services.find((s) => s.id === activeTab) || services[0]
  const Icon = activeService.icon

  return (
    <section id="servicos" className="py-24 bg-gradient-to-b from-blue-dark/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Soluções Completas de Automação
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Escolha o serviço ideal para transformar seu negócio
          </p>

          {/* Tabs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12 justify-center">
            {services.map((service) => {
              const ServiceIcon = service.icon
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base ${
                    activeTab === service.id
                      ? "bg-gradient-bronze-cyber text-white glow-bronze"
                      : "bg-card border border-border hover:border-primary"
                  }`}
                >
                  <ServiceIcon size={20} className="flex-shrink-0" />
                  <span className="text-left">{service.title}</span>
                </button>
              )
            })}
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-bronze-cyber flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-2xl">{activeService.title}</h3>
              </div>
              <p className="text-lg text-muted-foreground">{activeService.description}</p>
              <div className="space-y-3">
                {activeService.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                asChild
                size="lg"
                className="gradient-bronze-cyber text-white font-semibold hover:glow-bronze transition-all duration-300"
              >
                <a
                  href="https://wa.me/5581920019469?text=Quero saber mais sobre automação"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contratar Agora
                </a>
              </Button>
            </div>

            {/* Right - Visual */}
            <div className="relative animate-fade-in delay-200">
              <div className="relative rounded-2xl overflow-hidden glow-cyber">
                <img
                  src={activeService.image || "/placeholder.svg"}
                  alt={activeService.title}
                  className="w-full h-auto"
                />
              </div>
            </div>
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
