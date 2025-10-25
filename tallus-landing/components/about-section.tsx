"use client"

import { Shield, Zap, Target, Handshake } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Proteção",
    description: "Seus leads nunca serão perdidos",
  },
  {
    icon: Zap,
    title: "Velocidade",
    description: "Automação que não espera",
  },
  {
    icon: Target,
    title: "Precisão",
    description: "IA treinada para converter",
  },
  {
    icon: Handshake,
    title: "Parceria",
    description: "Seu sucesso é nosso sucesso",
  },
]

export function AboutSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with parallax effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-bronze-dark/20 via-transparent to-secondary/20" />
        <img src="/ancient-bronze-texture-with-modern-circuit-overlay.jpg" alt="" className="w-full h-full object-cover opacity-10" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[family-name:var(--font-orbitron)] font-bold text-4xl md:text-5xl text-center mb-16 text-balance">
            A História de <span className="text-primary">Talos</span>: Do Mito à Tecnologia
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Mythology */}
            <div className="space-y-6">
              <div className="relative w-full h-64 rounded-lg overflow-hidden glow-bronze">
                <img
                  src="/bronze-warrior-guardian-statue-greek-mythology.jpg"
                  alt="Talos - Guardião de Bronze"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
                <h3 className="font-bold text-xl mb-3 text-primary">O Guardião Mitológico</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Na mitologia grega, Talos era o gigante de bronze que protegia a ilha de Creta, patrulhando
                  incansavelmente suas costas. Criado por Hefesto, o deus da forja, Talos nunca dormia, nunca parava,
                  sempre vigilante.
                </p>
              </div>
            </div>

            {/* Right - Modern Mission */}
            <div className="space-y-6">
              <div className="relative w-full h-64 rounded-lg overflow-hidden glow-cyber">
                <img src="/ai-technology-neural-network-circuits-modern.jpg" alt="Tecnologia Moderna" className="w-full h-full object-cover" />
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
                <h3 className="font-bold text-xl mb-3 text-secondary">Nossa Missão Moderna</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Assim como o guardião mitológico, a Tallus protege e impulsiona seu negócio 24/7, sem nunca parar, sem
                  nunca falhar. Nossa missão é democratizar a automação inteligente, permitindo que qualquer negócio
                  tenha acesso a tecnologia de ponta para crescer sem limites.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 text-center hover:glow-bronze transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-bronze-cyber flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
