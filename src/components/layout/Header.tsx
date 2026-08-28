'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Code2, ShoppingCart, Menu, X } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';

const NAV_ITEMS = [
  { label: 'Home', href: 'home' },
  { label: 'Services', href: 'services' },
  { label: 'Pricing', href: 'pricing' },
  { label: 'About', href: 'about' },
  { label: 'Contact', href: 'contact' },
];

export function Header({ 
  scrollTo, 
  activeSection, 
  cartCount,
  onOpenCart
}: { 
  scrollTo: (id: string) => void;
  activeSection: string;
  cartCount: number;
  onOpenCart?: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Code2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">{BUSINESS.shortName}</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === item.href ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA + Cart + Mobile Menu */}
          <div className="flex items-center gap-2">
            <Button
              onClick={() => scrollTo('pricing')}
              className="hidden sm:inline-flex"
              size="sm"
            >
              Get Started
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onOpenCart}
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`block w-full text-left px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  activeSection === item.href ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button className="w-full mt-2" size="sm" onClick={() => { scrollTo('pricing'); setMobileMenuOpen(false); }}>
              Get Started
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
