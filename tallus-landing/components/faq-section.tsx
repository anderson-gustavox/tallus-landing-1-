"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "Como funciona a automação com IA?",
    answer:
      "Nossa IA utiliza processamento de linguagem natural (NLP) avançado para entender o contexto das conversas. Ela aprende com cada interação e pode responder perguntas, qualificar leads, agendar reuniões e muito mais, tudo de forma natural e personalizada para sua marca.",
  },
  {
    question: "Quanto tempo leva para implementar?",
    answer:
      "O processo de implementação leva de 24 a 48 horas para estar completamente funcional. Começamos com uma análise do seu negócio, configuramos os fluxos de automação, treinamos a IA com suas informações e fazemos testes antes do lançamento oficial.",
  },
  {
    question: "Preciso ter conhecimento técnico?",
    answer:
      "Não! Fazemos tudo por você. Nossa equipe cuida de toda a configuração técnica, integração com suas plataformas e treinamento da IA. Você só precisa nos fornecer informações sobre seu negócio e aprovar os fluxos de conversa.",
  },
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim, sem burocracia ou multa. Trabalhamos com contratos mensais flexíveis. Se decidir cancelar, basta nos avisar com 30 dias de antecedência e não haverá cobranças adicionais.",
  },
  {
    question: "A IA consegue entender contextos complexos?",
    answer:
      "Sim! Nossa IA é treinada especificamente para seu negócio e aprende continuamente. Ela consegue entender contextos, fazer perguntas de qualificação, lidar com objeções e até mesmo detectar quando é necessário transferir para um atendente humano.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "Oferecemos suporte via WhatsApp, email e chat. O plano Iniciante tem suporte por email em horário comercial. O Profissional inclui suporte prioritário via WhatsApp. O Enterprise conta com suporte 24/7 e gerente de conta dedicado.",
  },
  {
    question: "Posso testar antes de assinar?",
    answer:
      "Sim! Oferecemos uma demonstração personalizada onde mostramos como a automação funcionaria no seu negócio. Entre em contato pelo WhatsApp e agendaremos uma apresentação ao vivo com exemplos práticos.",
  },
  {
    question: "Quais plataformas vocês integram?",
    answer:
      "Integramos com WhatsApp Business API, Instagram Direct, Facebook Messenger, além de CRMs como HubSpot, RD Station, Pipedrive, e ferramentas como Google Sheets, Calendly, Stripe e muito mais. Se precisar de uma integração específica, podemos desenvolver.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-gradient-to-b from-background to-blue-dark/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-4 text-balance">
            Perguntas Frequentes
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Tudo o que você precisa saber sobre nossa automação
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors duration-200"
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-primary" />
                    ) : (
                      <Plus className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12 p-8 bg-gradient-bronze-cyber/10 border border-primary/20 rounded-lg">
            <p className="text-lg mb-4">Ainda com dúvidas?</p>
            <Button
              asChild
              size="lg"
              className="gradient-bronze-cyber text-white font-semibold hover:glow-bronze transition-all duration-300"
            >
              <a
                href="https://wa.me/5581920019469?text=Tenho algumas dúvidas sobre a automação"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale Conosco no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
