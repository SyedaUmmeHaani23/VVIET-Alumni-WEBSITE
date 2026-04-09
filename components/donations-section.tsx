"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, ArrowRight, GraduationCap, Laptop, Building2, Users, IndianRupee } from "lucide-react"

const campaigns = [
  { title: "Scholarship Fund 2026", description: "Help deserving students access quality education at VVIET.", raised: 850000, goal: 1500000, donors: 148, icon: GraduationCap, color: "#3730a3" },
  { title: "Smart Lab Upgrade", description: "Modernize computer labs with latest hardware and software.", raised: 1200000, goal: 2000000, donors: 92, icon: Laptop, color: "#4f46e5" },
  { title: "Campus Infrastructure", description: "Fund the new Innovation Hub for student startups.", raised: 2100000, goal: 5000000, donors: 215, icon: Building2, color: "#e11d73" },
]

function formatCurrency(amount: number) {
  if (amount >= 100000) return `${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K`
  return amount.toString()
}

export function DonationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="donations" className="relative z-10 bg-muted py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className={`mb-16 text-center transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">Give Back</p>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">Support Your Alma Mater</h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">Your contributions help build a brighter future for current and incoming students at VVIET.</p>
        </div>

        {/* Campaign Cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {campaigns.map((campaign, i) => {
            const progress = (campaign.raised / campaign.goal) * 100
            return (
              <div key={campaign.title} className={`group overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-1 ${isVisible ? "animate-slide-up" : "opacity-0"}`} style={{ animationDelay: `${i * 100}ms` }}>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: `${campaign.color}12` }}>
                    <campaign.icon className="h-6 w-6" style={{ color: campaign.color }} />
                  </div>
                  <h3 className="font-bold text-foreground">{campaign.title}</h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{campaign.description}</p>
                <div className="mb-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%`, backgroundColor: campaign.color }} />
                </div>
                <div className="mb-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground"><IndianRupee className="mr-0.5 inline h-3 w-3" />{formatCurrency(campaign.raised)} raised</span>
                  <span className="text-muted-foreground">of {formatCurrency(campaign.goal)}</span>
                </div>
                <div className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" /> {campaign.donors} donors
                </div>
                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md">
                  <Heart className="h-4 w-4" />Donate Now
                </button>
              </div>
            )
          })}
        </div>

        <div className={`flex flex-col items-center gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center transition-all duration-700 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <h3 className="text-xl font-bold text-foreground">Want to make a larger contribution?</h3>
          <p className="max-w-lg text-sm text-muted-foreground">Contact us for corporate sponsorships, endowed scholarships, or naming opportunities for campus facilities.</p>
          <button className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md">
            Contact Alumni Office <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
