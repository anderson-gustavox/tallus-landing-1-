"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "backdrop-blur-glass border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-transform duration-300 hover:scale-105">
          <div className="w-10 h-10 rounded-lg bg-gradient-bronze-cyber flex items-center justify-center">
            <span className="text-xl font-bold text-white">T</span>
          </div>
          <span
            className={`font-[family-name:var(--font-orbitron)] font-bold text-xl transition-all duration-300 ${isScrolled ? "text-lg" : "text-xl"}`}
          >
            TALLUS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("inicio")} className="text-sm hover:text-primary transition-colors">
            Início
          </button>
          <button onClick={() => scrollToSection("servicos")} className="text-sm hover:text-primary transition-colors">
            Serviços
          </button>
          <button onClick={() => scrollToSection("planos")} className="text-sm hover:text-primary transition-colors">
            Planos
          </button>
          <button onClick={() => scrollToSection("cases")} className="text-sm hover:text-primary transition-colors">
            Cases
          </button>
          <button onClick={() => scrollToSection("contato")} className="text-sm hover:text-primary transition-colors">
            Contato
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button
            asChild
            className="gradient-bronze-cyber text-white font-semibold hover:glow-bronze transition-all duration-300"
          >
            <a
              href="https://wa.me/5581920019469?text=Olá! Vim do site e quero automatizar meu negócio"
              target="_blank"
              rel="noopener noreferrer"
            >
              Automatizar Agora
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden backdrop-blur-glass border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-left hover:text-primary transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-left hover:text-primary transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("planos")}
              className="text-left hover:text-primary transition-colors"
            >
              Planos
            </button>
            <button onClick={() => scrollToSection("cases")} className="text-left hover:text-primary transition-colors">
              Cases
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-left hover:text-primary transition-colors"
            >
              Contato
            </button>
            <Button asChild className="gradient-bronze-cyber text-white font-semibold w-full">
              <a
                href="https://wa.me/5581920019469?text=Olá! Vim do site e quero automatizar meu negócio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Automatizar Agora
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
