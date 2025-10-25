"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState("")
  const fullText = "Transforme Conversas em Conversões"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-dark via-background to-background">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border-2 border-primary/30 rotate-45 animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 border-2 border-secondary/30 rounded-full animate-float-delayed" />
        <div className="absolute bottom-40 left-1/4 w-24 h-24 border-2 border-accent/30 rotate-12 animate-float" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Main Title with Typewriter Effect */}
          <h1 className="font-[family-name:var(--font-orbitron)] font-bold text-5xl md:text-7xl text-balance">
            {displayedText}
            <span className="animate-pulse">|</span>
          </h1>

          {/* Subtitle */}
          <div className="space-y-2 animate-fade-in-up delay-500">
            <p className="text-xl md:text-2xl text-muted-foreground">Automação Inteligente para Instagram e WhatsApp</p>
            <p className="text-lg md:text-xl text-primary font-semibold">Não Perca Mais Nenhum Lead. Nunca Mais.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 py-8 animate-fade-in-up delay-700">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 md:p-6 hover:glow-bronze transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-xs md:text-sm text-muted-foreground">Resposta Automática</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 md:p-6 hover:glow-cyber transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">24/7</div>
              <div className="text-xs md:text-sm text-muted-foreground">Atendimento Ativo</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 md:p-6 hover:glow-bronze transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-xs md:text-sm text-muted-foreground text-balance">Leads Capturados/mês</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-1000">
            <Button
              asChild
              size="lg"
              className="gradient-bronze-cyber text-white font-semibold text-lg px-8 py-6 hover:glow-bronze transition-all duration-300 hover:scale-105"
            >
              <a
                href="https://wa.me/5581920019469?text=Olá! Vim do site e quero automatizar meu negócio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle size={20} />
                Começar no WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 bg-transparent"
              onClick={() => document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Planos
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12 animate-bounce">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex items-start justify-center p-2">
                <div className="w-1 h-2 bg-muted-foreground rounded-full animate-scroll" />
              </div>
              <span className="text-sm">Role para descobrir</span>
            </div>
          </div>
        </div>

        {/* Mockup */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block animate-float">
          <div className="relative w-64 h-[500px]">
            <img
              src="/smartphone-mockup-showing-automated-chat-messages.jpg"
              alt="Automação em ação"
              className="rounded-3xl shadow-2xl glow-cyber"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(16px); }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
        }
        .delay-700 {
          animation-delay: 0.7s;
          opacity: 0;
        }
        .delay-1000 {
          animation-delay: 1s;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
