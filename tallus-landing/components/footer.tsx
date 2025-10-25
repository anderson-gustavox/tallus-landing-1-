"use client"

import { MessageCircle, Instagram } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black/95 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Column 1 - Branding */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-bronze-cyber flex items-center justify-center">
                  <span className="text-xl font-bold text-white">T</span>
                </div>
                <span className="font-[family-name:var(--font-orbitron)] font-bold text-xl">TALLUS</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Automação Inteligente que Converte</p>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                Inspirado em Talos, o guardião de bronze, protegemos e potencializamos seu negócio com tecnologia de
                ponta.
              </p>
            </div>

            {/* Column 2 - Links Rápidos */}
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Início
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Serviços
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Planos
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("cases")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Cases
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3 - Serviços */}
            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Automação Instagram</li>
                <li>Automação WhatsApp</li>
                <li>Sites Personalizados</li>
                <li>Consultoria</li>
                <li>Integrações</li>
              </ul>
            </div>

            {/* Column 4 - Contato */}
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <div className="space-y-4">
                <a
                  href="https://wa.me/5581920019469"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-whatsapp/20 flex items-center justify-center group-hover:bg-whatsapp/30 transition-colors">
                    <MessageCircle className="w-5 h-5 text-whatsapp" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-xs text-muted-foreground">+55 (81) 92001-9469</div>
                    <div className="text-xs text-whatsapp">Atendimento imediato</div>
                  </div>
                </a>

                <a
                  href="https://instagram.com/tallus.ia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-instagram/20 flex items-center justify-center group-hover:bg-instagram/30 transition-colors">
                    <Instagram className="w-5 h-5 text-instagram" />
                  </div>
                  <div>
                    <div className="font-semibold">Instagram</div>
                    <div className="text-xs text-muted-foreground">@tallus.ia</div>
                    <div className="text-xs text-instagram">Nos siga!</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-muted-foreground">© {currentYear} Tallus - Todos os direitos reservados</div>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <Link href="#" className="hover:text-primary transition-colors">
                  Política de Privacidade
                </Link>
                <Link href="#" className="hover:text-primary transition-colors">
                  Termos de Uso
                </Link>
                <Link href="#" className="hover:text-primary transition-colors">
                  Cookies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
