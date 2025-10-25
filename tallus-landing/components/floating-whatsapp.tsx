"use client"

import { MessageCircle } from "lucide-react"
import { useState, useEffect } from "react"

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <a
      href="https://wa.me/5581920019469?text=Olá! Vim do site e quero automatizar meu negócio"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white animate-pulse" />
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full animate-ping" />
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full" />
    </a>
  )
}
