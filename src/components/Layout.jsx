import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Hash, Home, Lightbulb, Menu, X } from 'lucide-react'
import { Button } from './ui/Button'
import { cn } from '../utils'

const navigationItems = [
  {
    title: 'Inicio',
    url: '/inicio',
    icon: Home,
  },
  {
    title: 'Generador',
    url: '/generador',
    icon: Hash,
  },
  {
    title: 'Consejos',
    url: '/consejos',
    icon: Lightbulb,
  },
]

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path || (path === '/inicio' && location.pathname === '/')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          {/* Logo */}
          <div className="mr-4 hidden md:flex">
            <Link to="/" className="mr-6 flex items-center space-x-2">
              <Hash className="h-6 w-6 text-primary" />
              <span className="hidden font-bold sm:inline-block">
                HashtagGen
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.url}
                  to={item.url}
                  className={cn(
                    'flex items-center space-x-2 transition-colors hover:text-foreground/80',
                    isActive(item.url)
                      ? 'text-foreground'
                      : 'text-foreground/60'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              )
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <Link to="/" className="flex items-center space-x-2 md:hidden">
                <Hash className="h-6 w-6 text-primary" />
                <span className="font-bold">HashtagGen</span>
              </Link>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t md:hidden">
            <nav className="flex flex-col space-y-3 p-4">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.url}
                    to={item.url}
                    className={cn(
                      'flex items-center space-x-2 text-sm font-medium transition-colors hover:text-foreground/80',
                      isActive(item.url)
                        ? 'text-foreground'
                        : 'text-foreground/60'
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Hash className="h-6 w-6 text-primary" />
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              Generador de hashtags para Instagram y TikTok. Aumenta tu alcance y engagement.
            </p>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © 2025 HashtagGen. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}