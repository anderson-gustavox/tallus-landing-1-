"use client"

import { Check, Sparkles, Crown, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const plans = [
  {
    name: "INICIANTE",
    price: "R$ 497",
    period: "/mês",
    badge: "Mais popular",
    badgeColor: "bg-primary/20 text-primary",
    description: "Ideal para começar",
    features: [
      "1 canal automatizado",
      "Até 500 mensagens/mês",
      "Chatbot básico",
      "Suporte por email",
      "Dashboard de métricas",
      "Integração WhatsApp ou Instagram",
    ],
    cta: "Contratar Agora",
    highlight: false,
    backContent: "Perfeito para pequenos negócios que querem começar a automatizar sem grandes investimentos.",
  },
  {
    name: "PROFISSIONAL",
    price: "R$ 997",
    period: "/mês",
    badge: "Recomendado",
    badgeColor: "bg-secondary/20 text-secondary",
    description: "Para negócios em crescimento",
    features: [
      "2 canais automatizados",
      "Mensagens ilimitadas",
      "IA avançada",
      "Landing page inclusa",
      "Suporte prioritário",
      "Dashboard analytics completo",
      "Integração com CRM",
      "Follow-up automatizado",
    ],
    cta: "Quero Este!",
    highlight: true,
    backContent: "ROI médio de 300% nos primeiros 3 meses. Ideal para empresas que querem escalar rapidamente.",
  },
  {
    name: "ENTERPRISE",
    price: "Sob consulta",
    period: "",
    badge: "Personalizado",
    badgeColor: "bg-accent/20 text-accent",
    description: "Solução completa",
    features: [
      "Canais ilimitados",
      "IA customizada",
      "Múltiplos sites",
      "Integrações avançadas",
      "Suporte 24/7",
      "Gerente de conta dedicado",
      "Treinamento da equipe",
      "SLA garantido",
    ],
    cta: "Falar com Especialista",
    highlight: false,
    backContent: "Criamos a solução ideal para sua empresa. Automação completa e personalizada para grandes volumes.",
  },
]

export function PlansSection() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null)

  return (
    <section id="planos" className="py-24 bg-gradient-to-b from-background to-blue-dark/20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23CD7F32' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Escolha Seu Plano de <span className="text-primary">Transformação</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Não se preocupe, você pode ajustar a qualquer momento
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="h-full min-h-[600px] md:min-h-[650px]"
                style={{ perspective: "1000px" }}
                onMouseEnter={() => setFlippedCard(index)}
                onMouseLeave={() => setFlippedCard(null)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 ${
                    flippedCard === index ? "[transform:rotateY(180deg)]" : ""
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front */}
                  <div
                    className={`absolute inset-0 w-full h-full bg-card border-2 rounded-2xl p-8 ${
                      plan.highlight ? "border-secondary glow-cyber md:-translate-y-4 md:scale-105" : "border-border"
                    } transition-all duration-300 hover:-translate-y-2`}
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    {/* Badge */}
                    <div className="flex justify-between items-start mb-6">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${plan.badgeColor}`}>
                        {plan.badge}
                      </span>
                      {plan.highlight && <Sparkles className="w-6 h-6 text-secondary animate-pulse" />}
                      {index === 2 && <Crown className="w-6 h-6 text-accent" />}
                    </div>

                    {/* Plan Name */}
                    <h3 className="font-[family-name:var(--font-orbitron)] font-bold text-2xl mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-6">{plan.description}</p>

                    {/* Price */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        <span className="text-muted-foreground">{plan.period}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 w-full h-full gradient-bronze-cyber rounded-2xl p-8 flex flex-col items-center justify-center text-center"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <h4 className="font-[family-name:var(--font-orbitron)] font-bold text-2xl md:text-3xl mb-6 text-white">
                      {plan.name}
                    </h4>
                    <p className="text-white/90 text-base md:text-lg mb-8 leading-relaxed">{plan.backContent}</p>
                    <Button
                      asChild
                      variant="secondary"
                      size="lg"
                      className="bg-white text-background hover:bg-white/90 font-semibold"
                    >
                      <a
                        href={`https://wa.me/5581920019469?text=Quero saber mais sobre o plano ${plan.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Falar no WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Help Text */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Dúvidas sobre qual plano escolher?</p>
            <Button asChild variant="link" className="text-primary hover:text-primary/80">
              <a
                href="https://wa.me/5581920019469?text=Preciso de ajuda para escolher um plano"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle size={18} />
                Fale conosco no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  )
}
