'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import {
  Wifi,
  Shield,
  Building2,
  Truck,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Monitor,
  Globe,
  Users,
  Target,
  Eye,
  Cpu,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Star,
  Award,
  TrendingUp,
  Sparkles,
  MoveRight,
  ShieldCheck,
  HeadphonesIcon,
  Clock3,
  ThumbsUp,
  BadgeCheck,
  Rocket,
  Lightbulb,
  HeartHandshake,
  MessageCircle,
  Handshake,
  Percent,
  Leaf,
  Settings,
  Wrench,
  Hammer,
  ClipboardCheck,
  Gift,
  Lock,
  Wallet,
  Timer,
  CalendarCheck,
  PartyPopper,
  Quote,
  Play,
  AlertCircle,
  DollarSign,
  Package,
  ChevronUp,
  HelpCircle,
  Flame,
  Crown,
  BadgeDollarSign,
  RefreshCw,
  BarChart3,
  PieChart,
  TrendingDown,
  XCircle,
  Plus,
  Bell,
  Zap as ZapIcon,
  Code
} from 'lucide-react'

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#team', label: 'Team' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#contact', label: 'Contact' }
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-black/95 backdrop-blur-xl shadow-2xl shadow-black/50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/30 group-hover:shadow-[#D4AF37]/50 transition-all duration-300">
              <span className="text-black font-bold text-lg">DB</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Direla Bakgatla
              </div>
              <div className="text-xs tracking-widest text-[#D4AF37] uppercase">Trading Projects</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-[#D4AF37] rounded-lg transition-colors">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="ml-4">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-semibold px-6 py-5 shadow-lg shadow-[#D4AF37]/30">
                Get Free Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-[#D4AF37]/20 py-4 space-y-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}
                className="block px-6 py-3 text-white/80 hover:text-[#D4AF37] hover:bg-white/5">
                {link.label}
              </a>
            ))}
            <div className="px-4 pt-2">
              <Button className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-black font-semibold py-5">
                Get Free Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/images/company/IMG-20260313-WA0046.jpg" alt="DB Work" className="w-full h-full object-cover opacity-40" />
      </div>
      
      {/* Gold Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#D4AF37]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.3) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full border border-[#D4AF37]/40 mb-8">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[#D4AF37] text-sm font-medium">Trusted Since 2023 • 100+ Projects Delivered</span>
        </div>

        {/* Company Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-4 tracking-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif', textShadow: '0 0 60px rgba(212, 175, 55, 0.3)' }}>
          <span className="text-gold">DIRELA BAKGATLA</span>
        </h1>
        <div className="text-xl sm:text-2xl tracking-widest text-[#D4AF37] uppercase mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Trading Projects (PTY) LTD
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Your One-Stop <span className="font-display italic text-[#D4AF37]">Tech Partner</span>
        </h2>

        {/* Value Proposition */}
        <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-3xl mx-auto">
          From <span className="text-[#D4AF37] font-medium">CCTV Security</span> to <span className="text-[#D4AF37] font-medium">Fibre Networks</span> — 
          We deliver professional IT solutions that protect your business and keep you connected. 
          <span className="text-white font-medium"> Fast. Reliable. Affordable.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#contact">
            <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-10 py-7 text-lg shadow-2xl shadow-[#D4AF37]/30 rounded-xl">
              <PhoneCall className="w-5 h-5 mr-2" />
              Call Now: (066) 252 5105
            </Button>
          </a>
          <a href="#portfolio">
            <Button variant="outline" className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 px-10 py-7 text-lg rounded-xl">
              <Eye className="w-5 h-5 mr-2" />
              See Our Work
            </Button>
          </a>
        </div>

        {/* Trust Signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {[
            { icon: Shield, text: 'CIDB Registered' },
            { icon: Clock, text: '24/7 Support' },
            { icon: Award, text: 'Quality Guaranteed' },
            { icon: ThumbsUp, text: '100% Satisfaction' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-white/60">
              <item.icon className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#D4AF37]" />
        </div>
      </div>
    </section>
  )
}

// Live Ticker Component
function LiveTicker() {
  const tickerItems = [
    { icon: Flame, text: '🔥 LIMITED OFFER: 20% OFF all CCTV installations this month!', type: 'urgent' },
    { icon: CheckCircle2, text: '✅ Just completed: 8-camera system in Mabopane Industrial Park', type: 'success' },
    { icon: Phone, text: '📞 Free consultation available - Call (066) 252 5105 now', type: 'info' },
    { icon: Star, text: '⭐ 5-star rated by 50+ happy clients across Gauteng', type: 'success' },
    { icon: Shield, text: '🛡️ CIDB Registered & Certified for all construction projects', type: 'info' },
    { icon: Gift, text: '🎁 FREE remote monitoring setup worth R1,500 with every CCTV package', type: 'urgent' },
    { icon: Clock, text: '⚡ Same-day installation available for urgent security needs', type: 'info' },
    { icon: ThumbsUp, text: '💼 Trusted by businesses in Pretoria, Johannesburg & Mabopane', type: 'success' }
  ]

  return (
    <section className="relative py-3 bg-gradient-to-r from-[#D4AF37] via-[#C5A028] to-[#D4AF37] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%', animation: 'shimmer 3s linear infinite' }} />
      </div>

      <div className="relative overflow-hidden">
        {/* First ticker row - left to right */}
        <div className="flex animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-2 px-6 whitespace-nowrap text-black font-medium text-sm"
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.text}</span>
              <span className="mx-4 text-black/30">|</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Floating Quick Contact Icons
function FloatingContactIcons() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 transition-all duration-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/27662525105?text=Hi!%20I'm%20interested%20in%20your%20services.%20Please%20send%20me%20more%20information."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
      >
        <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/40 group-hover:scale-110 group-hover:shadow-green-500/60 transition-all duration-300 animate-pulse">
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Chat on WhatsApp
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-black" />
        </div>
      </a>

      {/* Email Button */}
      <a 
        href="mailto:info@direlabakgatla.co.za?subject=Inquiry%20from%20Website"
        className="group relative"
      >
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C5A028] flex items-center justify-center shadow-lg shadow-[#D4AF37]/40 group-hover:scale-110 group-hover:shadow-[#D4AF37]/60 transition-all duration-300">
          <Mail className="w-6 h-6 text-black" />
        </div>
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Send us an Email
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-black" />
        </div>
      </a>

      {/* Call Button */}
      <a 
        href="tel:0662525105"
        className="group relative"
      >
        <div className="w-14 h-14 rounded-full bg-black border-2 border-[#D4AF37] flex items-center justify-center shadow-lg shadow-black/40 group-hover:scale-110 group-hover:border-[#D4AF37] transition-all duration-300">
          <Phone className="w-6 h-6 text-[#D4AF37]" />
        </div>
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-black text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Call: (066) 252 5105
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-black" />
        </div>
      </a>
    </div>
  )
}

// Warm Welcome Section
function WelcomeSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#D4AF37]/3 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
              <PartyPopper className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Welcome to Our Family</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              We&apos;re <span className="text-gold">Excited</span> to Meet You!
            </h2>

            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Hello and welcome! At <span className="text-[#D4AF37] font-medium">Direla Bakgatla Trading Projects</span>, we believe every business deserves access to premium technology solutions without the premium price tag. 
              Whether you&apos;re securing your property, connecting your team, or building your digital presence — we&apos;re here to make it happen.
            </p>

            {/* Quick Value Props */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Gift, text: 'Free Consultation', subtext: 'No obligation quote' },
                { icon: Timer, text: 'Quick Response', subtext: 'Within 2 hours' },
                { icon: Lock, text: 'Secure Solutions', subtext: 'Quality guaranteed' },
                { icon: Wallet, text: 'Fair Pricing', subtext: 'No hidden costs' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{item.text}</div>
                    <div className="text-white/50 text-xs">{item.subtext}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a href="#contact">
                <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-8 py-6 text-lg shadow-xl shadow-[#D4AF37]/30 rounded-xl">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Say Hello to Us
                </Button>
              </a>
              <a href="tel:0662525105">
                <Button variant="outline" className="border-2 border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 px-8 py-6 text-lg rounded-xl">
                  <Phone className="w-5 h-5 mr-2" />
                  (066) 252 5105
                </Button>
              </a>
            </div>
          </div>

          {/* Image & Trust Cards */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
              <img 
                src="/images/company/IMG-20260313-WA0042.jpg" 
                alt="DB Team at Work" 
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Handshake className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">Let&apos;s Work Together</div>
                    <div className="text-white/70 text-sm">Your success is our mission</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-[#D4AF37] to-[#C5A028] rounded-2xl p-4 shadow-xl animate-float hidden sm:block">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-black" />
                <div>
                  <div className="text-black font-bold">100+</div>
                  <div className="text-black/70 text-xs">Happy Clients</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-black border border-[#D4AF37]/30 rounded-2xl p-4 shadow-xl hidden sm:block" style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                <span className="text-white text-sm ml-2">5.0 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Stats Section
function StatsSection() {
  const stats = [
    { value: '100+', label: 'Projects Completed', icon: CheckCircle2 },
    { value: '50+', label: 'Happy Clients', icon: ThumbsUp },
    { value: '3', label: 'Core Industries', icon: Building2 },
    { value: '24/7', label: 'Support Available', icon: HeadphonesIcon }
  ]

  return (
    <section className="relative py-16 bg-gradient-to-r from-black via-[#1a1a1a] to-black border-y border-[#D4AF37]/20">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.2) 0%, transparent 70%)'
      }} />
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
              <div className="text-4xl sm:text-5xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {stat.value}
              </div>
              <div className="text-white/60 text-sm tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Why Choose Us Section - Enhanced
function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Fully Certified & Trusted',
      description: 'CIDB registered company with all required certifications. We meet South African industry standards.',
      highlight: '100% Compliant',
      stat: '100%',
      statLabel: 'Compliance Rate'
    },
    {
      icon: Zap,
      title: 'Fast Turnaround Time',
      description: 'Most projects completed within 24-72 hours. We understand time is money for your business.',
      highlight: 'Same-Day Service',
      stat: '24-72h',
      statLabel: 'Avg. Completion'
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: 'Premium products and professional installation. We stand behind every project we deliver.',
      highlight: 'Warranty Included',
      stat: '100%',
      statLabel: 'Satisfaction Rate'
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Customer Support',
      description: 'Round-the-clock technical support. We are always available when you need us most.',
      highlight: 'Always Available',
      stat: '24/7',
      statLabel: 'Support Hours'
    },
    {
      icon: ThumbsUp,
      title: 'Affordable Pricing',
      description: 'Competitive rates without compromising quality. Get the best value for your investment.',
      highlight: 'Best Value',
      stat: '30%',
      statLabel: 'Avg. Savings'
    },
    {
      icon: HeartHandshake,
      title: 'Personalized Service',
      description: 'We treat every client like family. Your success is our priority, not just a transaction.',
      highlight: 'Client Focused',
      stat: '98%',
      statLabel: 'Return Clients'
    }
  ]

  return (
    <section id="why-us" className="py-24 sm:py-32 bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#D4AF37]/3 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.5) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Why Businesses <span className="text-gold">Trust Us</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            We don&apos;t just deliver services — we build <span className="text-[#D4AF37]">lasting partnerships</span>. 
            Here&apos;s what sets us apart from the competition and why clients keep coming back.
          </p>
        </div>

        {/* Reason Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <div 
              key={i} 
              className="group relative bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#D4AF37]/10"
            >
              {/* Gradient Top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37] opacity-80" />
              
              {/* Corner Stat */}
              <div className="absolute top-4 right-4 text-right">
                <div className="text-2xl font-black text-[#D4AF37]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {reason.stat}
                </div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider">{reason.statLabel}</div>
              </div>

              <div className="p-6">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border border-[#D4AF37]/20">
                  <reason.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {reason.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{reason.description}</p>
                
                {/* Highlight Badge */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[#D4AF37] text-sm font-semibold">{reason.highlight}</span>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                boxShadow: 'inset 0 0 30px rgba(212, 175, 55, 0.05)'
              }} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-3xl border border-[#D4AF37]/20">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gradient-to-br from-[#D4AF37] to-[#C5A028] flex items-center justify-center text-black font-bold text-xs">
                    {['R', 'K', 'T', '+'][i]}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-white font-bold">Join 50+ Happy Clients</div>
                <div className="text-white/60 text-sm">Businesses trust us every month</div>
              </div>
            </div>
            <a href="#contact">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-8 py-6 rounded-xl shadow-lg shadow-[#D4AF37]/30">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Services Section - Advanced Interactive
function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedService, setExpandedService] = useState<string | null>(null)
  const [hoveredService, setHoveredService] = useState<string | null>(null)

  const categories = [
    { id: 'all', label: 'All Services', icon: Sparkles },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'connectivity', label: 'Connectivity', icon: Wifi },
    { id: 'it', label: 'IT Solutions', icon: Monitor },
    { id: 'construction', label: 'Construction', icon: Building2 }
  ]

  const services = [
    {
      id: 'cctv',
      icon: Shield,
      title: 'CCTV Security Systems',
      subtitle: 'Complete Surveillance Solutions',
      desc: 'Professional installation of high-definition security cameras with remote monitoring, night vision, and mobile access. Protect your property 24/7.',
      price: 'R3,999',
      priceNote: 'Starting from',
      category: 'security',
      gradient: 'from-red-500 via-rose-500 to-orange-500',
      features: ['HD/4K Camera Options', 'Night Vision', 'Mobile App Access', '24/7 Recording', 'Motion Detection', 'Remote Monitoring'],
      benefits: ['Deter criminal activity', 'Monitor your property remotely', 'Evidence for incidents', 'Lower insurance premiums'],
      popular: true,
      deliveryTime: 'Same-day installation available'
    },
    {
      id: 'fibre',
      icon: Wifi,
      title: 'Fibre & Air Fibre',
      subtitle: 'Lightning-Fast Internet',
      desc: 'High-speed fibre optic and wireless connectivity solutions for homes and businesses. Experience blazing-fast internet with 99.9% uptime.',
      price: 'R799',
      priceNote: 'Monthly from',
      category: 'connectivity',
      gradient: 'from-[#D4AF37] via-amber-500 to-yellow-500',
      features: ['Up to 1Gbps Speed', 'Uncapped Data', 'Free Installation', 'Router Included', '24/7 Support', 'SLA Guarantee'],
      benefits: ['Stream without buffering', 'Fast file uploads/downloads', 'Reliable business connectivity', 'No data limits'],
      popular: false,
      deliveryTime: '3-5 business days'
    },
    {
      id: 'it-support',
      icon: Monitor,
      title: 'IT Support & Repair',
      subtitle: 'Technical Excellence',
      desc: 'Comprehensive computer repair, network setup, and IT support services. We fix hardware issues, remove viruses, and optimize your systems.',
      price: 'R500',
      priceNote: 'Call-out from',
      category: 'it',
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      features: ['Hardware Repair', 'Virus Removal', 'Network Setup', 'Data Recovery', 'Software Installation', 'System Optimization'],
      benefits: ['Minimize downtime', 'Protect your data', 'Extend equipment life', 'Improve performance'],
      popular: false,
      deliveryTime: '24-48 hour turnaround'
    },
    {
      id: 'web-hosting',
      icon: Globe,
      title: 'Web Design & Hosting',
      subtitle: 'Digital Presence',
      desc: 'Professional website design with reliable hosting. Get a stunning website that converts visitors into customers with SSL security included.',
      price: 'R2,499',
      priceNote: 'Design from',
      category: 'it',
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      features: ['Custom Design', 'Mobile Responsive', 'SEO Optimized', 'Free Domain', 'SSL Certificate', 'Email Accounts'],
      benefits: ['Professional image', 'Reach more customers', 'Increase credibility', '24/7 online presence'],
      popular: true,
      deliveryTime: '5-7 business days'
    },
    {
      id: 'voip',
      icon: Phone,
      title: 'VoIP Phone Systems',
      subtitle: 'Business Communication',
      desc: 'Modern business phone systems that reduce costs by up to 60%. Crystal-clear calls, voicemail-to-email, and mobile app integration.',
      price: 'R299',
      priceNote: 'Per user/month',
      category: 'connectivity',
      gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
      features: ['Crystal Clear Calls', 'Voicemail to Email', 'Mobile App', 'Call Recording', 'Auto Attendant', 'Conference Calling'],
      benefits: ['Save up to 60% on calls', 'Work from anywhere', 'Professional image', 'Scalable solution'],
      popular: false,
      deliveryTime: '2-3 business days'
    },
    {
      id: 'construction',
      icon: Building2,
      title: 'Construction Services',
      subtitle: 'CIDB Registered Builder',
      desc: 'Full construction and renovation services for residential and commercial projects. Licensed, insured, and committed to quality workmanship.',
      price: 'Quote',
      priceNote: 'Free on-site',
      category: 'construction',
      gradient: 'from-stone-400 via-neutral-500 to-zinc-600',
      features: ['New Builds', 'Renovations', 'Electrical', 'Plumbing', 'Painting', 'Project Management'],
      benefits: ['Quality guaranteed', 'On-time delivery', 'Licensed contractors', 'Full project management'],
      popular: false,
      deliveryTime: 'Based on project scope'
    }
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory)

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#D4AF37]/3 rounded-full blur-3xl" />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Cpu className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Premium Services</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 text-shadow-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Our <span className="text-gold">Professional</span> Services
          </h2>
          
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Comprehensive solutions tailored to your needs. From <span className="text-[#D4AF37]">security systems</span> to <span className="text-[#D4AF37]">construction projects</span> — we deliver excellence.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-tab flex items-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <cat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${activeCategory === cat.id ? 'text-black' : 'text-[#D4AF37]'}`} />
              <span className="hidden sm:inline">{cat.label}</span>
              <span className="sm:hidden">{cat.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <div 
              key={service.id}
              className={`service-card group bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 rounded-2xl overflow-hidden transition-all duration-500 ${
                hoveredService === service.id ? 'scale-[1.02] border-[#D4AF37]/50' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-4 right-4 z-20">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-[#D4AF37] to-amber-500 rounded-full text-xs font-bold text-black shadow-lg animate-bounce-subtle">
                    <Star className="w-3 h-3 fill-current" />
                    POPULAR
                  </div>
                </div>
              )}

              {/* Gradient Top Border */}
              <div className={`h-1 bg-gradient-to-r ${service.gradient}`} />
              
              {/* Card Content */}
              <div className="p-6">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <service.icon className="w-8 h-8 text-white drop-shadow-lg" />
                </div>

                {/* Title & Subtitle */}
                <div className="mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#D4AF37]/80 font-medium">{service.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Features Preview */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="px-2 py-1 bg-white/5 rounded-md text-xs text-white/70 border border-white/10">
                      {feature}
                    </span>
                  ))}
                  {service.features.length > 3 && (
                    <span className="px-2 py-1 bg-[#D4AF37]/10 rounded-md text-xs text-[#D4AF37]">
                      +{service.features.length - 3} more
                    </span>
                  )}
                </div>

                {/* Pricing */}
                <div className="flex items-end gap-2 mb-5">
                  <span className="text-3xl font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {service.price}
                  </span>
                  <span className="text-white/50 text-sm mb-1">{service.priceNote}</span>
                </div>

                {/* Expandable Details */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  expandedService === service.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="border-t border-[#D4AF37]/20 pt-4 mb-4">
                    <h4 className="text-sm font-semibold text-[#D4AF37] mb-3 uppercase tracking-wide">Key Benefits</h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Delivery Time */}
                <div className="flex items-center gap-2 text-xs text-white/50 mb-4">
                  <Clock3 className="w-4 h-4 text-[#D4AF37]" />
                  {service.deliveryTime}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a href="#contact" className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold py-3 rounded-xl btn-interactive shadow-lg shadow-[#D4AF37]/20 group/btn">
                      Get Quote
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                  <button
                    onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                    className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    {expandedService === service.id ? (
                      <X className="w-5 h-5 text-white/70" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
                hoveredService === service.id ? 'opacity-100' : 'opacity-0'
              }`} style={{
                boxShadow: '0 0 40px rgba(212, 175, 55, 0.15), 0 20px 60px rgba(0, 0, 0, 0.5)'
              }} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37] flex items-center justify-center">
                <PhoneCall className="w-6 h-6 text-black" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold">Need a Custom Solution?</div>
                <div className="text-white/60 text-sm">We tailor our services to your needs</div>
              </div>
            </div>
            <a href="#contact">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-8 py-6 rounded-xl shadow-lg shadow-[#D4AF37]/30">
                Request Custom Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Portfolio Section
function PortfolioSection() {
  const projects = [
    { image: '/images/company/IMG-20260313-WA0049.jpg', title: 'CCTV Security System', category: 'Security' },
    { image: '/images/company/IMG-20260313-WA0013.jpg', title: 'Network Installation', category: 'Connectivity' },
    { image: '/images/company/IMG-20260313-WA0017.jpg', title: 'Security Setup', category: 'CCTV' },
    { image: '/images/company/IMG-20260313-WA0042.jpg', title: 'IT Equipment Supply', category: 'Hardware' },
    { image: '/images/company/IMG-20260313-WA0043.jpg', title: 'Network Configuration', category: 'IT Services' },
    { image: '/images/company/IMG-20260313-WA0044.jpg', title: 'VoIP Installation', category: 'Telecom' }
  ]

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Eye className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Our Work</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Recent <span className="text-gold">Projects</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Real work. Real results. See what we&apos;ve delivered for businesses like yours.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <span className="text-[#D4AF37] text-xs font-medium uppercase tracking-wide">{project.category}</span>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{project.title}</h3>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#D4AF37]/50 rounded-2xl transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Team Section
function TeamSection() {
  const team = [
    {
      name: "Raymond Boikanyo",
      role: "CEO / Co-Founder",
      image: "/images/company/ceo-raymond.jpg",
      bio: "Co-founder and full shareholder. Background in Logistics, Construction, IT Services, and Supply Chain Manufacturing. Leads company vision and strategic direction, making high-level decisions and fostering corporate culture."
    },
    {
      name: "Kelebogile Doris Modise",
      role: "Director / Co-Founder",
      image: "/images/company/director-kelebogile.jpg",
      bio: "Co-founder and full shareholder. Background in Supply Chain and Logistics. Manages the financial department and ensures team performance aligns with organisational goals through strategic resource management."
    },
    {
      name: "Tumelo Mfolo",
      role: "CCTV Technician",
      image: "/images/company/technician-tumelo.jpg",
      bio: "Specialist in CCTV Technology. Focused on enhancing security and surveillance through expert installation, maintenance, and configuration of advanced monitoring systems."
    }
  ]

  return (
    <section id="team" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)'
      }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Users className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Our Leadership</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Meet the <span className="text-gold">Experts</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Our diverse team of industry veterans is dedicated to delivering excellence across every sector we serve.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="bg-[#111]/50 border-[#D4AF37]/20 rounded-2xl overflow-hidden group hover:border-[#D4AF37]/50 transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </div>
              <CardContent className="p-6 relative">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{member.name}</h3>
                  <div className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">{member.role}</div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      quote: "DB installed our complete CCTV system in just one day. Professional service and the quality exceeded our expectations. Highly recommended!",
      author: "Thabo M.",
      role: "Business Owner, Mabopane",
      rating: 5
    },
    {
      quote: "The fibre installation was seamless. Our internet speed increased by 10x and the team was professional from start to finish.",
      author: "Sarah K.",
      role: "Office Manager, Pretoria",
      rating: 5
    },
    {
      quote: "Best IT support we've ever had. They fixed our network issues that other companies couldn't solve. Worth every cent!",
      author: "Michael P.",
      role: "School Principal, Gauteng",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.3) 0%, transparent 50%)'
      }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            What Our <span className="text-gold">Clients Say</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from businesses we&apos;ve helped succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-[#111]/50 border-[#D4AF37]/20 rounded-2xl">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                    <span className="text-[#D4AF37] font-bold">{t.author[0]}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.author}</div>
                    <div className="text-white/50 text-xs">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#D4AF37] via-[#C5A028] to-[#D4AF37] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 50%, white 0%, transparent 50%)'
      }} />
      
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Ready to Get Started?
        </h2>
        <p className="text-lg text-black/70 mb-8 max-w-2xl mx-auto">
          Get a free consultation and quote today. Our team is ready to help transform your business with professional IT solutions.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contact">
            <Button className="bg-black hover:bg-black/80 text-[#D4AF37] font-bold px-10 py-6 text-lg shadow-xl rounded-xl">
              <PhoneCall className="w-5 h-5 mr-2" />
              Call: (066) 252 5105
            </Button>
          </a>
          <a href="mailto:info@direlabakgatla.co.za">
            <Button variant="outline" className="border-2 border-black text-black hover:bg-black/10 px-10 py-6 text-lg rounded-xl">
              <Mail className="w-5 h-5 mr-2" />
              Email Us Now
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

// How It Works Section - Persuasive Process
function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Free Consultation',
      description: 'Tell us about your needs. We\'ll assess your requirements and provide expert recommendations at no cost.',
      icon: MessageCircle,
      time: '15-30 min',
      color: 'from-[#D4AF37] to-amber-600'
    },
    {
      number: '02',
      title: 'Custom Quote',
      description: 'Receive a detailed, transparent quote with no hidden fees. We break down every cost so you know exactly what you\'re paying for.',
      icon: ClipboardCheck,
      time: 'Within 2 hours',
      color: 'from-amber-500 to-orange-500'
    },
    {
      number: '03',
      title: 'Schedule & Plan',
      description: 'Pick a time that works for you. We\'ll create a project timeline and keep you informed every step of the way.',
      icon: CalendarCheck,
      time: 'Flexible scheduling',
      color: 'from-orange-500 to-red-500'
    },
    {
      number: '04',
      title: 'Expert Execution',
      description: 'Our certified technicians handle everything. Professional installation, thorough testing, and clean workspace.',
      icon: Settings,
      time: 'Same-day to 5 days',
      color: 'from-red-500 to-rose-500'
    },
    {
      number: '05',
      title: 'Quality Check',
      description: 'We don\'t leave until you\'re satisfied. Full demonstration, documentation, and hands-on training included.',
      icon: CheckCircle2,
      time: '30 min walkthrough',
      color: 'from-rose-500 to-pink-500'
    },
    {
      number: '06',
      title: 'Ongoing Support',
      description: 'Enjoy peace of mind with our warranty and 24/7 support. We\'re just a call away whenever you need us.',
      icon: HeadphonesIcon,
      time: 'Always available',
      color: 'from-pink-500 to-violet-500'
    }
  ]

  return (
    <section id="process" className="py-24 sm:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Play className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Simple Process</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            How It <span className="text-gold">Works</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto">
            From your first call to project completion — we make it <span className="text-[#D4AF37]">simple, fast, and stress-free</span>.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <div 
                key={i}
                className="group relative"
              >
                {/* Card */}
                <div className="relative bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 rounded-2xl p-6 transition-all duration-500 hover:border-[#D4AF37]/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#D4AF37]/10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#C5A028] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-black font-black text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 ml-auto opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{step.description}</p>

                  {/* Time Badge */}
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                    <Clock3 className="w-3.5 h-3.5" />
                    <span>{step.time}</span>
                  </div>
                </div>

                {/* Arrow (except last in row) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-[#D4AF37]/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Promise */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-green-500/10 via-green-500/5 to-green-500/10 rounded-2xl border border-green-500/20">
            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-green-500" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg">Our Promise to You</div>
              <div className="text-white/60">No surprise charges. No hidden fees. Just honest, professional service.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Special Offer Banner - Urgency Section
function SpecialOfferBanner() {
  return (
    <section className="py-12 bg-gradient-to-r from-red-900/30 via-red-800/20 to-red-900/30 border-y border-red-500/30 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-red-500/10 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Offer Content */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center animate-pulse">
              <Flame className="w-8 h-8 text-red-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded uppercase animate-pulse">Limited Time</span>
                <span className="text-red-400 text-sm font-medium">This Month Only</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Save <span className="text-[#D4AF37]">20% OFF</span> CCTV Installation
              </h3>
              <p className="text-white/60 text-sm">Free remote monitoring setup included • Worth R1,500</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="text-center sm:text-right">
              <div className="text-white/50 text-xs uppercase tracking-wide">Offer Expires</div>
              <div className="text-white font-bold">End of This Month</div>
            </div>
            <a href="#contact">
              <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-bold px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-500/30 animate-pulse-glow">
                <Gift className="w-5 h-5 mr-2" />
                Claim Offer Now
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Comparison Section - Shows Value
function ComparisonSection() {
  const comparisons = [
    { feature: 'Response Time', others: '2-5 days', us: 'Same day', highlight: true },
    { feature: 'Pricing', others: 'Hidden fees', us: 'Transparent' },
    { feature: 'Warranty', others: '30 days', us: 'Up to 12 months', highlight: true },
    { feature: 'Support', others: 'Business hours', us: '24/7 Available', highlight: true },
    { feature: 'Installation', others: 'Basic setup', us: 'Full configuration' },
    { feature: 'Training', others: 'Extra charge', us: 'Free included', highlight: true },
    { feature: 'Equipment', others: 'Budget brands', us: 'Premium quality' },
    { feature: 'After Service', others: 'Hard to reach', us: 'Dedicated support' }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212, 175, 55, 0.5) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <BarChart3 className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">See The Difference</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Why We&apos;re the <span className="text-gold">Better Choice</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Don&apos;t settle for less. See how we compare to the competition.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/20">
          {/* Header */}
          <div className="grid grid-cols-3 bg-[#111]">
            <div className="p-4 text-white/60 font-medium text-sm">Feature</div>
            <div className="p-4 text-center text-white/60 font-medium text-sm border-l border-r border-white/10">Others</div>
            <div className="p-4 text-center bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-black font-bold text-sm">
              <div className="flex items-center justify-center gap-2">
                <Crown className="w-4 h-4" />
                Direla Bakgatla
              </div>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <div key={i} className={`grid grid-cols-3 ${row.highlight ? 'bg-[#D4AF37]/5' : 'bg-black/50'} hover:bg-white/5 transition-colors`}>
              <div className="p-4 text-white font-medium text-sm flex items-center gap-2">
                {row.highlight && <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />}
                {row.feature}
              </div>
              <div className="p-4 text-center text-white/50 text-sm border-l border-r border-white/5 flex items-center justify-center gap-1">
                <XCircle className="w-3.5 h-3.5 text-red-400" />
                {row.others}
              </div>
              <div className={`p-4 text-center text-sm flex items-center justify-center gap-1 ${row.highlight ? 'text-[#D4AF37] font-semibold' : 'text-white'}`}>
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                {row.us}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-8 text-center">
          <p className="text-white/50 text-sm">
            * Based on industry average comparisons. Your experience may vary with other providers.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-8 py-6 rounded-xl shadow-lg shadow-[#D4AF37]/30">
                Get the Better Deal
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Bundle Packages Section - Value Stacking
function BundlePackagesSection() {
  const packages = [
    {
      name: 'Starter',
      subtitle: 'Perfect for Small Homes',
      price: 'R4,999',
      originalPrice: 'R6,500',
      savings: 'Save R1,500',
      features: [
        '4-Channel CCTV System',
        '1TB Recording Storage',
        'Mobile App Access',
        'Basic Installation',
        '6-Month Warranty',
        'Email Support'
      ],
      popular: false,
      gradient: 'from-slate-600 to-slate-700'
    },
    {
      name: 'Business',
      subtitle: 'Most Popular Choice',
      price: 'R9,999',
      originalPrice: 'R14,000',
      savings: 'Save R4,001',
      features: [
        '8-Channel HD CCTV System',
        '2TB Recording Storage',
        'Remote Monitoring Setup',
        'Premium Installation',
        '12-Month Warranty',
        '24/7 Phone Support',
        'Free Maintenance (6 months)',
        'Night Vision Cameras'
      ],
      popular: true,
      gradient: 'from-[#D4AF37] to-[#C5A028]'
    },
    {
      name: 'Enterprise',
      subtitle: 'Complete Solution',
      price: 'R19,999',
      originalPrice: 'R28,000',
      savings: 'Save R8,001',
      features: [
        '16-Channel 4K CCTV System',
        '4TB Recording Storage',
        'Advanced Remote Monitoring',
        'Premium Installation & Config',
        '24-Month Warranty',
        '24/7 Priority Support',
        'Free Maintenance (12 months)',
        '4K Night Vision Cameras',
        'Motion Detection AI',
        'Cloud Backup (1 year)'
      ],
      popular: false,
      gradient: 'from-violet-600 to-purple-700'
    }
  ]

  return (
    <section id="packages" className="py-24 bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Package className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Bundle & Save</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            CCTV Security <span className="text-gold">Packages</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto">
            Everything you need in one package. <span className="text-[#D4AF37]">Bundle and save up to 30%</span> compared to buying separately.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <div 
              key={i}
              className={`relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                pkg.popular 
                  ? 'bg-gradient-to-b from-[#111] to-[#0a0a0a] border-2 border-[#D4AF37]' 
                  : 'bg-gradient-to-b from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0 left-0">
                  <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-black text-xs font-bold py-1.5 text-center uppercase tracking-wider">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Top Gradient Line */}
              <div className={`h-1 bg-gradient-to-r ${pkg.gradient}`} />

              <div className={`p-6 ${pkg.popular ? 'pt-10' : ''}`}>
                {/* Package Name */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {pkg.name}
                  </h3>
                  <p className="text-white/50 text-sm">{pkg.subtitle}</p>
                </div>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {pkg.price}
                    </span>
                    <span className="text-white/40 line-through text-lg mb-1">{pkg.originalPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs font-semibold rounded">
                      {pkg.savings}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-white/70">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a href="#contact">
                  <Button 
                    className={`w-full py-6 rounded-xl font-bold text-lg ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30' 
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    Choose {pkg.name}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Quote Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 rounded-xl border border-white/10">
            <HelpCircle className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-white/70 text-sm">Need a custom package? <a href="#contact" className="text-[#D4AF37] font-medium hover:underline">Contact us</a> for a tailored quote.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Camera Products Section - Featured Cameras
function CameraProductsSection() {
  const cameras = [
    {
      name: 'Dome Camera',
      subtitle: 'Discreet & Vandal-Resistant',
      price: 'R899',
      priceNote: 'Per unit installed',
      image: '/images/company/IMG-20260313-WA0017.jpg',
      description: 'Perfect for indoor and outdoor surveillance. Dome cameras offer a discreet design that makes it difficult for intruders to tell which direction the camera is facing. Vandal-resistant housing protects against tampering.',
      features: [
        '360° viewing angle options',
        'Vandal-resistant housing',
        'Night vision up to 30m',
        'Weatherproof (IP66 rated)',
        'Easy ceiling/wall mount',
        'HD 1080p resolution'
      ],
      bestFor: 'Offices, retail stores, homes, parking areas',
      gradient: 'from-blue-500 to-cyan-500',
      icon: Eye,
      badge: 'Most Discreet'
    },
    {
      name: 'Bullet Camera',
      subtitle: 'Long-Range & Visible Deterrent',
      price: 'R1,299',
      priceNote: 'Per unit installed',
      image: '/images/company/IMG-20260313-WA0049.jpg',
      description: 'The ultimate visible deterrent. Bullet cameras feature a distinctive cylindrical design that signals "you are being watched" to potential intruders. Excellent for long-range outdoor surveillance with powerful night vision.',
      features: [
        'Long-range night vision (50m+)',
        'Visible deterrent design',
        'Weatherproof (IP67 rated)',
        'IR cut filter for true colors',
        'Adjustable mounting bracket',
        '4K Ultra HD available'
      ],
      bestFor: 'Perimeters, driveways, warehouses, outdoor areas',
      gradient: 'from-[#D4AF37] to-amber-600',
      icon: Target,
      badge: 'Best Seller',
      featured: true
    },
    {
      name: 'PTZ Camera',
      subtitle: 'Pan-Tilt-Zoom Control',
      price: 'R3,499',
      priceNote: 'Per unit installed',
      image: '/images/company/IMG-20260313-WA0044.jpg',
      description: 'Professional-grade surveillance with full remote control. PTZ cameras can pan, tilt, and zoom to track movement and focus on specific areas. Ideal for large properties requiring comprehensive coverage from a single camera.',
      features: [
        '360° continuous rotation',
        'Up to 30x optical zoom',
        'Auto-tracking technology',
        'Preset patrol routes',
        'Remote control via app',
        '4K resolution with AI detection'
      ],
      bestFor: 'Large properties, shopping malls, industrial sites',
      gradient: 'from-violet-500 to-purple-600',
      icon: Cpu,
      badge: 'Professional Grade'
    }
  ]

  return (
    <section id="cameras" className="py-24 bg-gradient-to-b from-[#0a0a0a] via-black to-[#0a0a0a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Shield className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Premium Camera Range</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Professional <span className="text-gold">Security Cameras</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Choose from our range of <span className="text-[#D4AF37]">industry-leading CCTV cameras</span>. 
            Every camera includes professional installation, configuration, and training.
          </p>
        </div>

        {/* Camera Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {cameras.map((camera, i) => (
            <div 
              key={i}
              className={`group relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                camera.featured 
                  ? 'bg-gradient-to-b from-[#151510] to-[#0a0a0a] border-2 border-[#D4AF37] lg:scale-105' 
                  : 'bg-gradient-to-b from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
              }`}
            >
              {/* Badge */}
              <div className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                camera.featured 
                  ? 'bg-[#D4AF37] text-black' 
                  : 'bg-white/10 text-white/80 backdrop-blur-sm'
              }`}>
                {camera.badge}
              </div>

              {/* Camera Image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={camera.image} 
                  alt={camera.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Gradient Overlay */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${camera.gradient}`} />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-white group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {camera.name}
                    </h3>
                    <p className="text-[#D4AF37]/80 text-sm font-medium">{camera.subtitle}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${camera.gradient} flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`}>
                    <camera.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed mb-5">{camera.description}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {camera.features.slice(0, 4).map((feature, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-white/70">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Best For */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-5">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs text-white/50">Best for:</span>
                    <span className="text-xs text-white font-medium">{camera.bestFor}</span>
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-end justify-between mb-5">
                  <div>
                    <div className="text-3xl font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {camera.price}
                    </div>
                    <div className="text-white/50 text-xs">{camera.priceNote}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 text-xs font-medium">Free Installation</div>
                    <div className="text-white/40 text-xs">Warranty Included</div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3">
                  <a href="#contact" className="flex-1">
                    <Button className={`w-full py-4 rounded-xl font-bold ${
                      camera.featured 
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30' 
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}>
                      Get Quote
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                  <button className="px-4 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group/tooltip">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </button>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                boxShadow: camera.featured 
                  ? '0 0 60px rgba(212, 175, 55, 0.15), 0 30px 60px rgba(0, 0, 0, 0.5)'
                  : '0 0 40px rgba(212, 175, 55, 0.1), 0 20px 40px rgba(0, 0, 0, 0.5)'
              }} />
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: 'Free Delivery', desc: 'All camera orders include free delivery in Gauteng' },
            { icon: Settings, title: 'Pro Installation', desc: 'Expert installation by certified technicians' },
            { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Round-the-clock technical assistance' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <div className="text-white font-bold">{item.title}</div>
                <div className="text-white/50 text-sm">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* All Features Link */}
        <div className="mt-12 text-center">
          <p className="text-white/50 text-sm mb-4">
            All cameras include: HD Recording • Mobile App Access • Night Vision • Motion Detection • Weatherproof Housing
          </p>
          <a href="#contact">
            <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-8 py-5 rounded-xl shadow-lg shadow-[#D4AF37]/30">
              <Phone className="w-4 h-4 mr-2" />
              Request Custom Camera Quote
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

// FAQ Section - Objection Handling
function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: 'How quickly can you install a CCTV system?',
      answer: 'Most residential installations are completed same-day. Commercial projects typically take 1-3 days depending on complexity. We offer emergency same-day installation for urgent security needs at no extra charge.',
      icon: Clock
    },
    {
      question: 'What warranty do you offer?',
      answer: 'All our installations come with a minimum 6-month warranty, with options to extend up to 24 months. This covers both equipment and workmanship. If anything goes wrong due to our installation, we fix it free.',
      icon: Award
    },
    {
      question: 'Are there any hidden fees?',
      answer: 'Absolutely not. Our quotes are all-inclusive — equipment, installation, configuration, training, and support. The price we quote is the price you pay. No surprises, no hidden charges.',
      icon: Wallet
    },
    {
      question: 'Can I view my cameras remotely?',
      answer: 'Yes! All our systems include free mobile app setup. You can view live feeds, playback recordings, and receive motion alerts from anywhere in the world on your phone, tablet, or computer.',
      icon: Globe
    },
    {
      question: 'What areas do you service?',
      answer: 'We primarily serve Gauteng province including Pretoria, Johannesburg, Mabopane, Soshanguve, and surrounding areas. For larger commercial projects, we can travel further — contact us to discuss.',
      icon: MapPin
    },
    {
      question: 'Do you offer payment plans?',
      answer: 'Yes! We offer flexible payment options for qualifying customers. Pay 50% upfront and the balance over 3-6 months. We also accept card payments, EFT, and cash.',
      icon: DollarSign
    }
  ]

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/3 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Got Questions?</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Everything you need to know to make an informed decision.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className={`rounded-xl overflow-hidden transition-all duration-300 ${
                openFAQ === i 
                  ? 'bg-[#D4AF37]/10 border border-[#D4AF37]/30' 
                  : 'bg-white/5 border border-white/10 hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                className="w-full p-5 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    openFAQ === i ? 'bg-[#D4AF37] text-black' : 'bg-white/10 text-[#D4AF37]'
                  }`}>
                    <faq.icon className="w-5 h-5" />
                  </div>
                  <span className={`font-semibold transition-colors ${openFAQ === i ? 'text-[#D4AF37]' : 'text-white'}`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronUp className={`w-5 h-5 text-[#D4AF37] transition-transform ${openFAQ === i ? '' : 'rotate-180'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openFAQ === i ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-5 pb-5 ml-13">
                  <p className="text-white/70 leading-relaxed pl-13">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center">
          <div className="p-6 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/20">
            <h3 className="text-white font-bold text-lg mb-2">Still have questions?</h3>
            <p className="text-white/60 text-sm mb-4">Our team is ready to help you find the perfect solution.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="tel:0662525105">
                <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-6 py-5 rounded-xl">
                  <Phone className="w-4 h-4 mr-2" />
                  Call (066) 252 5105
                </Button>
              </a>
              <a href="https://wa.me/27662525105" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 px-6 py-5 rounded-xl">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Guarantee Section - Trust Building
function GuaranteeSection() {
  const guarantees = [
    {
      icon: Shield,
      title: 'Satisfaction Guarantee',
      description: 'Not happy? We\'ll make it right. Your satisfaction is our top priority, period.',
      highlight: '100% Satisfaction or We Fix It'
    },
    {
      icon: Award,
      title: 'Quality Warranty',
      description: 'All our work comes with a comprehensive warranty. If something breaks, we fix it free.',
      highlight: 'Up to 12 Months Coverage'
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'We respect your time. If we miss our deadline, we\'ll compensate you for the delay.',
      highlight: 'Punctual or Discounted'
    },
    {
      icon: Wallet,
      title: 'Price Match Promise',
      description: 'Found a lower quote? We\'ll match or beat any legitimate competitor\'s offer.',
      highlight: 'Best Price Guaranteed'
    }
  ]

  return (
    <section id="guarantee" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.5) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      {/* Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <Lock className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">Our Guarantees</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Your Investment is <span className="text-gold">Protected</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto">
            We stand behind every project with <span className="text-[#D4AF37]">iron-clad guarantees</span>. 
            Your peace of mind is part of the package.
          </p>
        </div>

        {/* Guarantee Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {guarantees.map((guarantee, i) => (
            <div 
              key={i}
              className="group relative bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 rounded-2xl p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#D4AF37]/10"
            >
              {/* Checkmark Badge */}
              <div className="absolute top-4 right-4">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/20 group-hover:scale-110 transition-all">
                  <guarantee.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {guarantee.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">{guarantee.description}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-green-400 text-xs font-semibold">{guarantee.highlight}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: Building2, label: 'CIDB Registered', value: 'Fully Certified' },
            { icon: Users, label: 'Since 2023', value: '50+ Happy Clients' },
            { icon: ThumbsUp, label: 'Satisfaction', value: '100% Guaranteed' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <div className="text-white font-bold">{item.value}</div>
                <div className="text-white/50 text-sm">{item.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contact">
            <Button className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold px-12 py-7 text-lg rounded-xl shadow-xl shadow-[#D4AF37]/30">
              <ShieldCheck className="w-5 h-5 mr-2" />
              Get Protected Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <p className="text-white/40 text-sm mt-4">No obligation consultation • Free quotes • Same-day response</p>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Construct WhatsApp message
    const message = `Hello Direla Bakgatla! I'm interested in your services.\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Message:* ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/27662525105?text=${encodedMessage}`

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank')

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 bg-black relative">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 30% 70%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30 mb-6">
            <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wide">Contact Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Get Your <span className="text-gold">Free Quote</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Fill in the form below to message us directly on WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-[#111]/50 border-[#D4AF37]/20 rounded-2xl">
            <div className="h-1 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] rounded-t-2xl" />
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="flex items-center gap-4 p-6 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-xl">
                  <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" />
                  <div>
                    <div className="text-white font-bold text-lg">Opening WhatsApp...</div>
                    <div className="text-white/70">If it doesn&apos;t open automatically, please check your pop-up blocker.</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">                    <div>
                      <label className="block text-white/70 text-sm font-medium mb-2">Full Name *</label>
                      <Input type="text" placeholder="Your name" value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })} required
                        className="bg-black/50 border-[#D4AF37]/30 text-white placeholder:text-white/40 focus:border-[#D4AF37] h-12 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm font-medium mb-2">Phone *</label>
                      <Input type="tel" placeholder="Your phone" value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required
                        className="bg-black/50 border-[#D4AF37]/30 text-white placeholder:text-white/40 focus:border-[#D4AF37] h-12 rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Email *</label>
                    <Input type="email" placeholder="your@email.com" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })} required
                      className="bg-black/50 border-[#D4AF37]/30 text-white placeholder:text-white/40 focus:border-[#D4AF37] h-12 rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">How Can We Help? *</label>
                    <Textarea placeholder="Tell us about your project..." value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows={4}
                      className="bg-black/50 border-[#D4AF37]/30 text-white placeholder:text-white/40 focus:border-[#D4AF37] rounded-xl resize-none" />
                  </div>
                  <Button type="submit" disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#F5D76E] hover:to-[#D4AF37] text-black font-bold py-6 text-lg rounded-xl shadow-lg shadow-[#D4AF37]/30">
                    {isSubmitting ? 'Sending...' : 'Get Free Quote'}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Google Map */}
            <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/20 h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.466123456789!2d28.0647!3d-25.5067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95d4a1c3f5b2d7%3A0x8f8e7d6c5b4a3f2e!2sBlock%20U%2C%20Mabopane!5e0!3m2!1sen!2sza!4v1234567890123!5m2!1sen!2sza"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Direla Bakgatla Location - Mabopane"
                className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
              {/* Map Overlay */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-[#D4AF37]/30">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-white text-sm font-medium">678 Block U, Mabopane</span>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Phone, label: 'Call Us', value: '(066) 252 5105', href: 'tel:0662525105' },
                { icon: Phone, label: 'Alt Line', value: '(067) 992 6113', href: 'tel:0679926113' },
                { icon: Mail, label: 'Email', value: 'info@direlabakgatla.co.za', href: 'mailto:info@direlabakgatla.co.za' },
                { icon: MapPin, label: 'Address', value: '678 Block U, Mabopane', href: 'https://maps.google.com/?q=Block+U+Mabopane+Pretoria' }
              ].map((item, i) => (
                <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  <Card className="bg-[#111]/50 border-[#D4AF37]/20 rounded-xl hover:border-[#D4AF37]/40 transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div>
                        <div className="text-white/50 text-xs">{item.label}</div>
                        <div className="text-white font-medium text-sm">{item.value}</div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="bg-[#D4AF37]/10 border-[#D4AF37]/30 rounded-xl">
              <CardContent className="p-4 flex items-center gap-3">
                <Clock className="w-6 h-6 text-[#D4AF37]" />
                <div>
                  <div className="text-white/50 text-xs">Business Hours</div>
                  <div className="text-white font-medium">Mon-Fri: 8AM-5PM | Sat: 9AM-1PM</div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Action Buttons */}
            <div className="flex gap-3">
              <a href="https://maps.google.com/?q=Block+U+Mabopane+Pretoria+South+Africa" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" className="w-full border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 py-5 rounded-xl">
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </a>
              <a href="https://wa.me/27662525105" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-xl">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-black border-t border-[#D4AF37]/20 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#C5A028] rounded-lg flex items-center justify-center">
                <span className="text-black font-bold">DB</span>
              </div>
              <div>
                <div className="font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Direla Bakgatla</div>
                <div className="text-[#D4AF37] text-xs tracking-widest uppercase">Trading Projects</div>
              </div>
            </div>
            <p className="text-white/50 text-sm">Professional IT solutions for businesses across South Africa. Security, connectivity, and support you can trust.</p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Why Us', 'Services', 'Portfolio', 'Team', 'Contact'].map(link => (
                <li key={link}><a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/50 hover:text-[#D4AF37] transition-colors">{link}</a></li>
              ))}
              <li><Link href="/privacy" className="text-white/50 hover:text-[#D4AF37] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Contact</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>(066) 252 5105</li>
              <li>info@direlabakgatla.co.za</li>
              <li>678 Block U, Mabopane</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#D4AF37]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-sm">© 2024 Direla Bakgatla Trading Projects (PTY) LTD</div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <div className="text-white/40 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" /> Designed by Raymond Boikanyo
            </div>
            <div className="text-white/40 text-sm flex items-center gap-2">
              <Code className="w-4 h-4 text-[#D4AF37]" /> Developed by <span className="text-[#D4AF37] font-semibold">Kabelo Kadiaka</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-black">
      <Navigation />
      <HeroSection />
      <LiveTicker />
      <WelcomeSection />
      <StatsSection />
      <WhyChooseUs />
      <SpecialOfferBanner />
      <ServicesSection />
      <ComparisonSection />
      <BundlePackagesSection />
      <CameraProductsSection />
      <ProcessSection />
      <PortfolioSection />
      <TeamSection />
      <TestimonialsSection />
      <FAQSection />
      <GuaranteeSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <FloatingContactIcons />
    </main>
  )
}
