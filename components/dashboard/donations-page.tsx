"use client"

import { Heart, ArrowRight, IndianRupee, Users, Target, TrendingUp, GraduationCap, Building2, Laptop, HandHeart, X, CheckCircle2, CreditCard, Smartphone, Shield, Lock } from "lucide-react"
import { useState } from "react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const campaigns = [
  { id: "1", title: "Scholarship Fund 2026", description: "Help deserving students access quality education at VVIET. Every contribution sponsors a student's semester.", raised: 850000, goal: 1500000, donors: 148, icon: GraduationCap, gradient: "from-red-500 to-rose-500", daysLeft: 45 },
  { id: "2", title: "Smart Lab Upgrade", description: "Modernize computer labs with the latest hardware, software licenses, and high-speed networking.", raised: 1200000, goal: 2000000, donors: 92, icon: Laptop, gradient: "from-rose-500 to-pink-500", daysLeft: 30 },
  { id: "3", title: "Campus Infrastructure", description: "Fund the new Innovation Hub - a co-working space for students to build startups and collaborate.", raised: 2100000, goal: 5000000, donors: 215, icon: Building2, gradient: "from-pink-500 to-red-500", daysLeft: 60 },
]

const recentDonors = [
  { name: "Priya Sharma", amount: 25000, time: "2 hours ago", avatar: "PS", gradient: "from-red-500 to-rose-500" },
  { name: "Rahul Mehta", amount: 50000, time: "5 hours ago", avatar: "RM", gradient: "from-rose-500 to-pink-500" },
  { name: "Ananya Reddy", amount: 10000, time: "1 day ago", avatar: "AR", gradient: "from-pink-500 to-red-500" },
  { name: "Karthik Nair", amount: 15000, time: "1 day ago", avatar: "KN", gradient: "from-red-400 to-rose-500" },
  { name: "Anonymous", amount: 100000, time: "2 days ago", avatar: "A", gradient: "from-rose-400 to-pink-500" },
]

const donationStats = [
  { label: "Total Raised", value: "41.5L", icon: IndianRupee, gradient: "from-red-500 to-rose-500", shadow: "shadow-red-500/20" },
  { label: "Total Donors", value: "455", icon: Users, gradient: "from-rose-500 to-pink-500", shadow: "shadow-rose-500/20" },
  { label: "Active Campaigns", value: "3", icon: Target, gradient: "from-pink-500 to-red-500", shadow: "shadow-pink-500/20" },
  { label: "Growth", value: "+32%", icon: TrendingUp, gradient: "from-red-400 to-rose-500", shadow: "shadow-red-400/20" },
]

const presetAmounts = [500, 1000, 2500, 5000, 10000, 25000]

const paymentMethods = [
  { id: "card", name: "Credit / Debit Card", icon: CreditCard, description: "Visa, Mastercard, RuPay", color: "text-blue-600", bg: "bg-blue-500/10", border: "border-blue-500/30" },
  { id: "gpay", name: "Google Pay", icon: Smartphone, description: "UPI Payment", color: "text-green-600", bg: "bg-green-500/10", border: "border-green-500/30", logo: "GPay" },
  { id: "paytm", name: "Paytm", icon: Smartphone, description: "Wallet & UPI", color: "text-sky-600", bg: "bg-sky-500/10", border: "border-sky-500/30", logo: "Paytm" },
  { id: "phonepe", name: "PhonePe", icon: Smartphone, description: "UPI Payment", color: "text-indigo-600", bg: "bg-indigo-500/10", border: "border-indigo-500/30", logo: "PhonePe" },
  { id: "upi", name: "Other UPI", icon: Smartphone, description: "BHIM, Amazon Pay, etc.", color: "text-orange-600", bg: "bg-orange-500/10", border: "border-orange-500/30", logo: "UPI" },
]

function formatCurrency(amount: number) {
  if (amount >= 100000) return `${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K`
  return amount.toString()
}

export function DonationsPage() {
  const [showDonateModal, setShowDonateModal] = useState(false)
  const [selectedCampaign, setSelectedCampaign] = useState<typeof campaigns[0] | null>(null)
  const [donationAmount, setDonationAmount] = useState("")
  const [customAmount, setCustomAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [donateStep, setDonateStep] = useState(1) // 1=amount, 2=payment, 3=card details, 4=success
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  // Card form
  const [cardForm, setCardForm] = useState({ number: "", name: "", expiry: "", cvv: "" })
  // UPI form
  const [upiId, setUpiId] = useState("")

  const openDonate = (campaign: typeof campaigns[0]) => {
    setSelectedCampaign(campaign)
    setShowDonateModal(true)
    setDonateStep(1)
    setDonationAmount("")
    setCustomAmount("")
    setPaymentMethod("")
    setCardForm({ number: "", name: "", expiry: "", cvv: "" })
    setUpiId("")
  }

  const finalAmount = customAmount || donationAmount

  const handlePayment = () => {
    setDonateStep(4) // success
  }

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(239, 68, 68, 0.3)" count={14} />
      <FloatingOrbs colors={["#ef4444", "#f43f5e", "#ec4899"]} />

      {/* Header */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-red-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(239,68,68,0.08) 0%, rgba(244,63,94,0.05) 50%, rgba(236,72,153,0.06) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(239,68,68,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-500 shadow-lg shadow-red-500/20 animate-float-gentle">
            <HandHeart className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Donations & Giving</h2>
            <p className="text-sm text-muted-foreground">Support your alma mater and help shape the future of education.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {donationStats.map((stat, i) => (
          <div key={stat.label} className="group flex items-center gap-3 rounded-2xl border border-red-200/20 bg-card p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-2 hover:border-red-400/30 hover-tilt animate-stagger-in" style={{ animationDelay: `${i * 100}ms` }}>
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} ${stat.shadow} shadow-md transition-all duration-500 group-hover:scale-125 group-hover:rotate-3`}>
              <stat.icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-card-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Campaigns */}
      <h3 className="relative mb-4 text-base font-bold text-foreground">Active Campaigns</h3>
      <div className="relative mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {campaigns.map((campaign, i) => {
          const progress = (campaign.raised / campaign.goal) * 100
          return (
            <div
              key={campaign.id}
              className="group overflow-hidden rounded-2xl border border-red-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-red-500/10 hover:-translate-y-3 hover:border-red-400/30 animate-stagger-in"
              style={{ animationDelay: `${(i + 4) * 100}ms` }}
              onMouseEnter={() => setHoveredCard(campaign.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Animated accent line */}
              <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r ${campaign.gradient} transition-all duration-700 ease-out ${hoveredCard === campaign.id ? "right-0" : "right-full"}`} />
              <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(239,68,68,0.05) 0%, transparent 70%)" }} />

              <div className="relative mb-4 flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${campaign.gradient} shadow-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <campaign.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-card-foreground">{campaign.title}</h3>
                  <p className="text-xs text-muted-foreground">{campaign.daysLeft} days left</p>
                </div>
              </div>
              <p className="relative mb-4 text-sm leading-relaxed text-muted-foreground">{campaign.description}</p>

              {/* Animated progress bar */}
              <div className="relative mb-2 h-2.5 overflow-hidden rounded-full bg-red-100/50">
                <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-500 transition-all duration-1000 ease-out animate-progress-fill" style={{ width: `${progress}%` }}>
                  <div className="h-full animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
                </div>
              </div>
              <div className="relative mb-4 flex items-center justify-between text-xs">
                <span className="font-bold text-red-600">{formatCurrency(campaign.raised)} raised</span>
                <span className="text-muted-foreground">of {formatCurrency(campaign.goal)}</span>
              </div>
              <div className="relative mb-4 flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" /> {campaign.donors} donors
              </div>
              <button
                onClick={() => openDonate(campaign)}
                className="relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-2.5 text-sm font-medium text-white shadow-md shadow-red-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Heart className="h-4 w-4" />Donate Now
              </button>
            </div>
          )
        })}
      </div>

      {/* Recent Donors */}
      <div className="relative overflow-hidden rounded-2xl border border-red-200/20 bg-card shadow-sm animate-stagger-in" style={{ animationDelay: "700ms" }}>
        <div className="flex items-center justify-between border-b border-red-100/20 px-6 py-4">
          <h3 className="text-base font-bold text-card-foreground">Recent Contributors</h3>
          <Heart className="h-4 w-4 text-red-500 animate-breathing-dot" />
        </div>
        <div className="divide-y divide-red-100/10">
          {recentDonors.map((donor, i) => (
            <div key={donor.name} className="flex items-center gap-3 px-6 py-3.5 transition-all duration-300 hover:bg-red-500/[0.02] hover:translate-x-1 animate-stagger-in" style={{ animationDelay: `${(i + 8) * 60}ms` }}>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${donor.gradient} text-xs font-bold text-white shadow-md transition-all duration-300 hover:scale-110`}>
                {donor.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-card-foreground">{donor.name}</p>
                <p className="text-xs text-muted-foreground">{donor.time}</p>
              </div>
              <span className="text-sm font-bold text-red-500">+{formatCurrency(donor.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="relative mt-6 flex flex-col items-center gap-3 rounded-2xl border border-red-200/20 p-6 text-center animate-stagger-in" style={{ animationDelay: "900ms", background: "linear-gradient(135deg, rgba(239,68,68,0.05) 0%, rgba(244,63,94,0.03) 100%)" }}>
        <h3 className="text-base font-bold text-foreground">Want to make a larger contribution?</h3>
        <p className="max-w-md text-sm text-muted-foreground">Contact us for corporate sponsorships, endowed scholarships, or naming opportunities.</p>
        <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 hover:scale-[1.03] active:scale-[0.98]">
          Contact Alumni Office <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Donate Modal - Multi-step */}
      {showDonateModal && selectedCampaign && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Make a donation">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowDonateModal(false)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-red-200/30 bg-background shadow-2xl shadow-red-500/10 animate-bounce-in">

            {/* Step 4: Success */}
            {donateStep === 4 ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 animate-rotate-in">
                  <CheckCircle2 className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Thank You!</h3>
                <p className="text-3xl font-bold text-red-500">
                  <IndianRupee className="inline h-6 w-6" />{Number(finalAmount).toLocaleString("en-IN")}
                </p>
                <p className="text-sm text-muted-foreground">Your donation to <span className="font-semibold text-foreground">{selectedCampaign.title}</span> has been processed successfully. You will receive a receipt via email.</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-3.5 w-3.5 text-green-500" />
                  Secure payment processed
                </div>
                <button onClick={() => setShowDonateModal(false)} className="mt-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 px-8 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.03]">
                  Done
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-red-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${selectedCampaign.gradient} shadow-md`}>
                      <selectedCampaign.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Donate to {selectedCampaign.title}</h3>
                      <p className="text-xs text-muted-foreground">Step {donateStep} of 3</p>
                    </div>
                  </div>
                  <button onClick={() => setShowDonateModal(false)} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
                </div>

                {/* Progress indicator */}
                <div className="flex gap-1 px-6 pt-4">
                  {[1, 2, 3].map(step => (
                    <div key={step} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step <= donateStep ? "bg-gradient-to-r from-red-500 to-rose-500" : "bg-red-100/30"}`} />
                  ))}
                </div>

                <div className="p-6">
                  {/* Step 1: Select Amount */}
                  {donateStep === 1 && (
                    <div className="flex flex-col gap-5 animate-slide-up">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-foreground">Select Amount</label>
                        <div className="grid grid-cols-3 gap-2">
                          {presetAmounts.map(amount => (
                            <button
                              key={amount}
                              onClick={() => { setDonationAmount(amount.toString()); setCustomAmount("") }}
                              className={`flex items-center justify-center gap-1 rounded-xl py-3 text-sm font-bold transition-all duration-300 hover:scale-[1.05] ${
                                donationAmount === amount.toString() && !customAmount
                                  ? "bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/25"
                                  : "border border-red-200/30 text-foreground hover:border-red-500/40 hover:bg-red-500/5"
                              }`}
                            >
                              <IndianRupee className="h-3.5 w-3.5" />{amount.toLocaleString("en-IN")}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-foreground">Or enter custom amount</label>
                        <div className="relative">
                          <IndianRupee className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-red-500" />
                          <input
                            type="number"
                            value={customAmount}
                            onChange={(e) => { setCustomAmount(e.target.value); setDonationAmount("") }}
                            className="w-full rounded-xl border border-red-200/30 bg-muted/30 py-3 pl-10 pr-4 text-lg font-bold text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:shadow-lg focus:shadow-red-500/5"
                            placeholder="Enter amount"
                            min="100"
                          />
                        </div>
                      </div>
                      <button
                        onClick={() => finalAmount && setDonateStep(2)}
                        disabled={!finalAmount}
                        className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Step 2: Payment Method */}
                  {donateStep === 2 && (
                    <div className="flex flex-col gap-4 animate-slide-up">
                      <div className="rounded-xl bg-red-500/5 p-3 text-center">
                        <p className="text-xs text-muted-foreground">Donating</p>
                        <p className="text-2xl font-bold text-red-500"><IndianRupee className="inline h-5 w-5" />{Number(finalAmount).toLocaleString("en-IN")}</p>
                      </div>
                      <label className="block text-sm font-semibold text-foreground">Choose Payment Method</label>
                      <div className="flex flex-col gap-2">
                        {paymentMethods.map((method, mi) => (
                          <button
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-300 hover:scale-[1.01] animate-stagger-in ${
                              paymentMethod === method.id
                                ? `${method.border} ${method.bg} shadow-md`
                                : "border-red-200/20 hover:border-red-400/30 hover:bg-red-500/[0.02]"
                            }`}
                            style={{ animationDelay: `${mi * 60}ms` }}
                          >
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${method.bg}`}>
                              {method.logo ? (
                                <span className={`text-xs font-bold ${method.color}`}>{method.logo}</span>
                              ) : (
                                <method.icon className={`h-5 w-5 ${method.color}`} />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-foreground">{method.name}</p>
                              <p className="text-xs text-muted-foreground">{method.description}</p>
                            </div>
                            <div className={`h-5 w-5 rounded-full border-2 transition-all duration-300 ${paymentMethod === method.id ? "border-red-500 bg-red-500" : "border-red-200/40"}`}>
                              {paymentMethod === method.id && <div className="flex h-full items-center justify-center"><div className="h-2 w-2 rounded-full bg-white" /></div>}
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-3 mt-2">
                        <button onClick={() => setDonateStep(1)} className="flex-1 rounded-xl border border-red-200/30 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:border-red-400/30">Back</button>
                        <button
                          onClick={() => paymentMethod && setDonateStep(3)}
                          disabled={!paymentMethod}
                          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Continue <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Payment Details */}
                  {donateStep === 3 && (
                    <div className="flex flex-col gap-4 animate-slide-up">
                      <div className="rounded-xl bg-red-500/5 p-3 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Amount</p>
                          <p className="text-lg font-bold text-red-500"><IndianRupee className="inline h-4 w-4" />{Number(finalAmount).toLocaleString("en-IN")}</p>
                        </div>
                        <span className="rounded-lg bg-card px-3 py-1 text-xs font-semibold text-foreground capitalize">
                          {paymentMethods.find(m => m.id === paymentMethod)?.name}
                        </span>
                      </div>

                      {paymentMethod === "card" ? (
                        <div className="flex flex-col gap-3">
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-foreground">Card Number</label>
                            <div className="relative">
                              <CreditCard className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <input value={cardForm.number} onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })} className="w-full rounded-xl border border-red-200/30 bg-muted/30 py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 tracking-wider" placeholder="1234 5678 9012 3456" maxLength={19} />
                            </div>
                          </div>
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-foreground">Cardholder Name</label>
                            <input value={cardForm.name} onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })} className="w-full rounded-xl border border-red-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" placeholder="Name on card" />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-foreground">Expiry</label>
                              <input value={cardForm.expiry} onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })} className="w-full rounded-xl border border-red-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" placeholder="MM/YY" maxLength={5} />
                            </div>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-foreground">CVV</label>
                              <input value={cardForm.cvv} onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })} type="password" className="w-full rounded-xl border border-red-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" placeholder="***" maxLength={4} />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-3">
                          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-red-200/30 p-6 text-center">
                            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${paymentMethods.find(m => m.id === paymentMethod)?.bg}`}>
                              <span className={`text-lg font-bold ${paymentMethods.find(m => m.id === paymentMethod)?.color}`}>
                                {paymentMethods.find(m => m.id === paymentMethod)?.logo || "UPI"}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-foreground">Pay via {paymentMethods.find(m => m.id === paymentMethod)?.name}</p>
                            <p className="text-xs text-muted-foreground">Enter your UPI ID to proceed</p>
                          </div>
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-foreground">UPI ID</label>
                            <input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full rounded-xl border border-red-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" placeholder="yourname@upi" />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 rounded-lg bg-green-500/5 px-3 py-2 text-xs text-green-700">
                        <Lock className="h-3.5 w-3.5" />
                        Your payment is secured with 256-bit encryption
                      </div>

                      <div className="flex gap-3 mt-1">
                        <button onClick={() => setDonateStep(2)} className="flex-1 rounded-xl border border-red-200/30 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:border-red-400/30">Back</button>
                        <button
                          onClick={handlePayment}
                          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <Lock className="h-3.5 w-3.5" />Pay <IndianRupee className="h-3.5 w-3.5" />{Number(finalAmount).toLocaleString("en-IN")}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
