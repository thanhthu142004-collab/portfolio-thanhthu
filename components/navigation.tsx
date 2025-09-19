"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

interface NavigationProps {
  activeSection: string
}

export function Navigation({ activeSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 h-full w-20 bg-sidebar border-r border-sidebar-border z-40 hidden lg:flex flex-col items-center py-8">
        <div className="mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center animate-bounce-slow hover:animate-wiggle transition-all duration-300">
            <span className="text-primary-foreground font-bold text-lg">T</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 group relative hover:scale-110 ${
                activeSection === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground animate-pulse-slow"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-2 h-2 rounded-full bg-current ${activeSection === item.id ? "animate-marketing-bounce" : ""}`}
              ></div>
              <span className="absolute left-16 bg-sidebar-accent text-sidebar-accent-foreground px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap animate-slide-in-left">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-sidebar/95 backdrop-blur-sm border-b border-sidebar-border z-40 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-float hover:animate-creative-pulse transition-all duration-300">
            <span className="text-primary-foreground font-bold">T</span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="text-sidebar-foreground hover:scale-110 transition-transform duration-300"
          >
            {isOpen ? (
              <X size={20} className="animate-creative-spin" />
            ) : (
              <Menu size={20} className="animate-bounce-slow" />
            )}
          </Button>
        </div>

        {isOpen && (
          <div className="border-t border-sidebar-border bg-sidebar animate-slide-in-scale">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 transition-all duration-300 hover:scale-105 ${
                  activeSection === item.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground animate-shimmer"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
