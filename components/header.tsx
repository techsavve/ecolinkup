"use client";

import { Wallet, Recycle, Menu, X, Search, MapPin, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "SHOP", href: "/shop" },
  { label: "PICKUP", href: "/pickup" },
  { label: "EDUCATE", href: "/educate" },
  { label: "IMPACT", href: "/#impact" },
  { label: "JOIN WAITLIST", href: "/#waitlist" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar - Scrapshala style */}
      <div className="bg-primary text-primary-foreground py-2 text-center text-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span className="hidden sm:inline flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Track your pickup
          </span>
          <span className="font-medium">
            Locally recycled → Globally impactful
          </span>
          <span className="hidden sm:inline font-semibold text-[#FCBF49]">
            Part of Ecolinkup Ecosystem
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo - Scrapshala style */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Recycle className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold text-primary tracking-tight">
                  ECO<span className="text-secondary">SHOP</span>
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  by Ecolinkup
                </span>
              </div>
            </Link>

            {/* Search Bar - Pill shaped like Scrapshala */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Input
                  placeholder="what are you looking for?"
                  className="w-full pl-4 pr-12 py-2.5 rounded-full border-2 border-border focus:border-primary bg-muted/30 text-sm"
                />
                <Button
                  size="sm"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full w-9 h-9 p-0 bg-secondary hover:bg-secondary/90"
                >
                  <Search className="w-4 h-4 text-white" />
                </Button>
              </div>
            </div>

            {/* Right Actions - Scrapshala style icons */}
            <div className="flex items-center gap-3">
              {/* Location */}
              <button className="hidden lg:flex items-center gap-1 text-primary hover:text-secondary transition-colors">
                <MapPin className="w-5 h-5" />
              </button>

              {/* Wallet Balance - like cart icon position */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full hover:bg-muted/80 transition-colors cursor-pointer">
                <Wallet className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">₦0.00</span>
              </div>

              {/* Sell Button - Primary CTA */}
              <Button className="bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all">
                <ShoppingBag className="w-4 h-4 mr-1.5" />
                <span className="hidden sm:inline">Sell Waste</span>
                <span className="sm:hidden">Sell</span>
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Desktop Navigation - Scrapshala style uppercase */}
          <nav className="hidden md:flex items-center justify-center gap-8 py-3 border-t border-border/50">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-semibold text-foreground hover:text-secondary tracking-wide transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 px-4 border-t border-border bg-white">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <Input
                placeholder="what are you looking for?"
                className="w-full pl-4 pr-12 py-3 rounded-full border-2 border-border"
              />
              <Button
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full w-10 h-10 p-0 bg-secondary"
              >
                <Search className="w-4 h-4 text-white" />
              </Button>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 text-sm font-semibold text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Wallet */}
            <div className="flex items-center gap-2 mt-4 px-4 py-3 bg-muted rounded-lg">
              <Wallet className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">Wallet: ₦0.00</span>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
