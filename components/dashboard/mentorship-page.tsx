"use client"

import { Star, Clock, MessageSquare, ChevronRight, Search, Users, Award, Sprout, X, Send, UserPlus, CalendarCheck, Briefcase, BookOpen, CheckCircle2 } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const mentors = [
  { name: "Dr. Meera Krishnan", role: "VP of Engineering", company: "Flipkart", expertise: ["System Design", "Leadership", "Cloud Architecture"], sessions: 45, rating: 4.9, avatar: "MK", gradient: "from-green-500 to-emerald-500", available: true, bio: "15+ years in tech leadership. Passionate about mentoring the next generation of engineers." },
  { name: "Vikram Joshi", role: "Principal Data Scientist", company: "Infosys", expertise: ["Machine Learning", "AI Strategy", "Python"], sessions: 32, rating: 4.8, avatar: "VJ", gradient: "from-emerald-500 to-teal-500", available: true, bio: "Data science leader with expertise in building ML systems at scale." },
  { name: "Lakshmi Iyer", role: "Tech Lead", company: "Adobe", expertise: ["Frontend", "React", "UI/UX"], sessions: 28, rating: 4.7, avatar: "LI", gradient: "from-teal-500 to-green-500", available: false, bio: "Frontend architect specializing in design systems and accessible interfaces." },
  { name: "Aditya Rao", role: "Startup Founder", company: "TechVenture Labs", expertise: ["Entrepreneurship", "Product Strategy", "Fundraising"], sessions: 51, rating: 4.9, avatar: "AR", gradient: "from-green-600 to-emerald-600", available: true, bio: "Serial entrepreneur. Built and sold 2 startups. Angel investor." },
  { name: "Swati Kulkarni", role: "Engineering Manager", company: "Uber", expertise: ["Backend", "Microservices", "Go"], sessions: 22, rating: 4.8, avatar: "SK", gradient: "from-emerald-400 to-green-500", available: true, bio: "Engineering manager passionate about building high-performing teams." },
  { name: "Ravi Shankar", role: "Senior Architect", company: "Oracle", expertise: ["Database", "Java", "Enterprise"], sessions: 38, rating: 4.6, avatar: "RS", gradient: "from-teal-600 to-emerald-600", available: false, bio: "Enterprise architect with deep expertise in database systems." },
]

const mentorshipStats = [
  { label: "Active Mentors", value: "1,847", target: 1847, icon: Users, gradient: "from-green-500 to-emerald-500", shadow: "shadow-green-500/20" },
  { label: "Sessions Completed", value: "12,340", target: 12340, icon: MessageSquare, gradient: "from-emerald-500 to-teal-500", shadow: "shadow-emerald-500/20" },
  { label: "Average Rating", value: "4.8", target: 4.8, icon: Star, gradient: "from-teal-500 to-green-500", shadow: "shadow-teal-500/20" },
  { label: "Success Rate", value: "96%", target: 96, icon: Award, gradient: "from-green-600 to-emerald-600", shadow: "shadow-green-600/20" },
]

const sessionTopics = ["Career Guidance", "Technical Interview Prep", "Resume Review", "System Design", "Leadership Skills", "Startup Advice", "Machine Learning", "Cloud Architecture", "Product Management", "Open Source"]

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true
    const duration = 1500
    const steps = 40
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current * 10) / 10)
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [target])

  const display = target >= 1000 ? count.toLocaleString("en-IN", { maximumFractionDigits: 0 }) : target % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toString()

  return <span ref={ref}>{prefix}{display}{suffix}</span>
}

export function MentorshipPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "available">("all")
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [selectedMentor, setSelectedMentor] = useState<typeof mentors[0] | null>(null)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [profileMentor, setProfileMentor] = useState<typeof mentors[0] | null>(null)
  const [registerSuccess, setRegisterSuccess] = useState(false)
  const [requestSuccess, setRequestSuccess] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Register form state
  const [regForm, setRegForm] = useState({ name: "", email: "", company: "", role: "", expertise: "", bio: "", availability: "weekends" })
  // Request form state
  const [reqForm, setReqForm] = useState({ name: "", email: "", topic: "", message: "", preferredDate: "", preferredTime: "" })

  const filtered = mentors.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.expertise.some(e => e.toLowerCase().includes(search.toLowerCase()))
    const matchFilter = filter === "all" || m.available
    return matchSearch && matchFilter
  })

  const handleRegisterSubmit = () => {
    setRegisterSuccess(true)
    setTimeout(() => { setRegisterSuccess(false); setShowRegisterModal(false); setRegForm({ name: "", email: "", company: "", role: "", expertise: "", bio: "", availability: "weekends" }) }, 2500)
  }

  const handleRequestSubmit = () => {
    setRequestSuccess(true)
    setTimeout(() => { setRequestSuccess(false); setShowRequestModal(false); setSelectedMentor(null); setReqForm({ name: "", email: "", topic: "", message: "", preferredDate: "", preferredTime: "" }) }, 2500)
  }

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(34, 197, 94, 0.35)" count={16} />
      <FloatingOrbs colors={["#22c55e", "#10b981", "#14b8a6"]} />

      {/* Header with CTA buttons */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-green-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(34,197,94,0.08) 0%, rgba(16,185,129,0.05) 50%, rgba(20,184,166,0.06) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(34,197,94,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/20 animate-float-gentle">
              <Sprout className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Mentorship Network</h2>
              <p className="text-sm text-muted-foreground">Learn from industry veterans who are invested in your growth.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowRegisterModal(true)}
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/40 hover:scale-[1.04] active:scale-[0.98]"
            >
              <UserPlus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              Register as Mentor
            </button>
            <button
              onClick={() => { setSelectedMentor(null); setShowRequestModal(true) }}
              className="group flex items-center gap-2 rounded-xl border-2 border-green-500/30 bg-green-500/5 px-5 py-2.5 text-sm font-semibold text-green-700 transition-all duration-300 hover:border-green-500/50 hover:bg-green-500/10 hover:scale-[1.04] active:scale-[0.98]"
            >
              <CalendarCheck className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              Request a Session
            </button>
          </div>
        </div>
      </div>

      {/* Animated Stats */}
      <div className="relative mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {mentorshipStats.map((stat, i) => (
          <div key={stat.label} className="group flex items-center gap-3 rounded-2xl border border-green-200/20 bg-card p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-2 hover:border-green-400/30 hover-tilt animate-stagger-in" style={{ animationDelay: `${i * 100}ms` }}>
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} ${stat.shadow} shadow-md transition-all duration-500 group-hover:scale-125 group-hover:rotate-3`}>
              <stat.icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-card-foreground">
                <AnimatedCounter target={stat.target} suffix={stat.label === "Success Rate" ? "%" : ""} />
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="relative mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 group">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-green-500 transition-transform duration-300 group-focus-within:scale-110" />
          <input
            type="text"
            placeholder="Search mentors or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-green-200/30 bg-card py-3 pl-10 pr-4 text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/10"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${filter === "all" ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md shadow-green-500/20 scale-[1.02]" : "border border-green-200/30 text-muted-foreground hover:text-foreground hover:border-green-400/30 hover:bg-green-500/5"}`}
          >
            All Mentors
          </button>
          <button
            onClick={() => setFilter("available")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${filter === "available" ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20 scale-[1.02]" : "border border-green-200/30 text-muted-foreground hover:text-foreground hover:border-green-400/30 hover:bg-green-500/5"}`}
          >
            <div className="h-2 w-2 rounded-full bg-current animate-breathing-dot" />
            Available Now
          </button>
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((mentor, i) => (
          <div
            key={mentor.name}
            className="group overflow-hidden rounded-2xl border border-green-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-3 hover:border-green-400/30 animate-stagger-in"
            style={{ animationDelay: `${(i + 4) * 80}ms` }}
            onMouseEnter={() => setHoveredCard(i)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated glow on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 transition-all duration-700 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(34,197,94,0.08) 0%, transparent 70%)" }} />
            {/* Top accent line that slides in */}
            <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-700 ease-out ${hoveredCard === i ? "right-0" : "right-full"}`} />

            <div className="relative mb-4 flex items-start gap-3">
              <div className="relative">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${mentor.gradient} text-sm font-bold text-white shadow-md transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:rotate-3`}>
                  {mentor.avatar}
                </div>
                {mentor.available && (
                  <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-green-500 animate-breathing-dot" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-card-foreground">{mentor.name}</h3>
                <p className="text-sm text-muted-foreground">{mentor.role} at {mentor.company}</p>
                <div className="mt-1.5 flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs font-medium text-amber-500"><Star className="h-3 w-3 fill-current" />{mentor.rating}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{mentor.sessions} sessions</span>
                </div>
              </div>
            </div>

            <p className="relative mb-3 text-xs leading-relaxed text-muted-foreground line-clamp-2 transition-all duration-300 group-hover:text-foreground/70">{mentor.bio}</p>

            <div className="relative mb-4 flex flex-wrap gap-1.5">
              {mentor.expertise.map((skill, si) => (
                <span
                  key={skill}
                  className="rounded-lg bg-green-500/8 px-2.5 py-1 text-xs font-medium text-green-700 transition-all duration-300 hover:bg-green-500/15 hover:scale-105"
                  style={{ animationDelay: `${si * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="relative flex gap-2">
              <button
                onClick={() => { setSelectedMentor(mentor); setShowRequestModal(true) }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 py-2.5 text-sm font-medium text-white shadow-md shadow-green-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4" />Request Session
              </button>
              <button
                onClick={() => { setProfileMentor(mentor); setShowProfileModal(true) }}
                className="flex items-center justify-center rounded-xl border border-green-200/30 px-3 py-2.5 text-muted-foreground transition-all duration-300 hover:border-green-500 hover:text-green-600 hover:bg-green-500/5 hover:scale-110"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Register as Mentor Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Register as mentor">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowRegisterModal(false)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-green-200/30 bg-background shadow-2xl shadow-green-500/10 animate-bounce-in">
            {registerSuccess ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 animate-rotate-in">
                  <CheckCircle2 className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Registration Submitted!</h3>
                <p className="text-sm text-muted-foreground">Thank you for registering as a mentor. Our team will review your profile and get back to you within 48 hours.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-green-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-md">
                      <UserPlus className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Register as Mentor</h3>
                      <p className="text-xs text-muted-foreground">Share your expertise with fellow alumni</p>
                    </div>
                  </div>
                  <button onClick={() => setShowRegisterModal(false)} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
                </div>
                <div className="flex flex-col gap-4 p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="group">
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Full Name</label>
                      <input value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Email</label>
                      <input value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="email@example.com" type="email" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Company</label>
                      <input value={regForm.company} onChange={(e) => setRegForm({ ...regForm, company: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="Current company" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Role / Designation</label>
                      <input value={regForm.role} onChange={(e) => setRegForm({ ...regForm, role: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="Your designation" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Areas of Expertise</label>
                    <input value={regForm.expertise} onChange={(e) => setRegForm({ ...regForm, expertise: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="e.g., System Design, Machine Learning, Leadership" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Short Bio</label>
                    <textarea value={regForm.bio} onChange={(e) => setRegForm({ ...regForm, bio: e.target.value })} rows={3} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 resize-none focus:shadow-lg focus:shadow-green-500/5" placeholder="Tell mentees about your experience..." />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Availability</label>
                    <div className="flex flex-wrap gap-2">
                      {["weekdays", "weekends", "evenings", "flexible"].map((opt) => (
                        <button key={opt} onClick={() => setRegForm({ ...regForm, availability: opt })} className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all duration-300 ${regForm.availability === opt ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md scale-105" : "border border-green-200/30 text-muted-foreground hover:border-green-500/30 hover:text-foreground"}`}>{opt}</button>
                      ))}
                    </div>
                  </div>
                  <button onClick={handleRegisterSubmit} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 py-3 text-sm font-bold text-white shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/40 hover:scale-[1.02] active:scale-[0.98]">
                    <Send className="h-4 w-4" />Submit Registration
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Request Session Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Request a mentorship session">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => { setShowRequestModal(false); setSelectedMentor(null) }} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-green-200/30 bg-background shadow-2xl shadow-green-500/10 animate-bounce-in">
            {requestSuccess ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 animate-rotate-in">
                  <CalendarCheck className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Session Requested!</h3>
                <p className="text-sm text-muted-foreground">{selectedMentor ? `Your session request has been sent to ${selectedMentor.name}.` : "Your session request has been submitted."} You will receive a confirmation email shortly.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-green-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Request a Session</h3>
                      <p className="text-xs text-muted-foreground">{selectedMentor ? `with ${selectedMentor.name}` : "Choose a mentor and topic"}</p>
                    </div>
                  </div>
                  <button onClick={() => { setShowRequestModal(false); setSelectedMentor(null) }} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
                </div>

                {/* Selected mentor card */}
                {selectedMentor && (
                  <div className="mx-6 mt-4 flex items-center gap-3 rounded-xl border border-green-200/20 bg-green-500/5 p-3 animate-slide-down">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${selectedMentor.gradient} text-xs font-bold text-white shadow-md`}>{selectedMentor.avatar}</div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{selectedMentor.name}</p>
                      <p className="text-xs text-muted-foreground">{selectedMentor.role} at {selectedMentor.company}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1 text-xs text-amber-500"><Star className="h-3 w-3 fill-current" />{selectedMentor.rating}</div>
                  </div>
                )}

                <div className="flex flex-col gap-4 p-6">
                  {!selectedMentor && (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Select a Mentor</label>
                      <select className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20">
                        <option value="">Choose a mentor...</option>
                        {mentors.filter(m => m.available).map(m => <option key={m.name} value={m.name}>{m.name} - {m.role} at {m.company}</option>)}
                      </select>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Your Name</label>
                      <input value={reqForm.name} onChange={(e) => setReqForm({ ...reqForm, name: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Email</label>
                      <input value={reqForm.email} onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:shadow-lg focus:shadow-green-500/5" placeholder="email@example.com" type="email" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Session Topic</label>
                    <div className="flex flex-wrap gap-2">
                      {sessionTopics.map((topic) => (
                        <button key={topic} onClick={() => setReqForm({ ...reqForm, topic })} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${reqForm.topic === topic ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md scale-105" : "border border-green-200/30 text-muted-foreground hover:border-green-500/30 hover:text-foreground hover:scale-105"}`}>{topic}</button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Preferred Date</label>
                      <input type="date" value={reqForm.preferredDate} onChange={(e) => setReqForm({ ...reqForm, preferredDate: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Preferred Time</label>
                      <input type="time" value={reqForm.preferredTime} onChange={(e) => setReqForm({ ...reqForm, preferredTime: e.target.value })} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Message to Mentor</label>
                    <textarea value={reqForm.message} onChange={(e) => setReqForm({ ...reqForm, message: e.target.value })} rows={3} className="w-full rounded-xl border border-green-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 resize-none" placeholder="Briefly describe what you would like guidance on..." />
                  </div>
                  <button onClick={handleRequestSubmit} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]">
                    <Send className="h-4 w-4" />Send Request
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mentor Profile Modal */}
      {showProfileModal && profileMentor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Mentor profile">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowProfileModal(false)} />
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-green-200/30 bg-background shadow-2xl shadow-green-500/10 animate-bounce-in">
            {/* Profile header */}
            <div className="relative h-24 bg-gradient-to-r from-green-500 to-emerald-500">
              <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
            </div>
            <div className="relative -mt-10 px-6 pb-6">
              <div className={`mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${profileMentor.gradient} text-xl font-bold text-white shadow-xl border-4 border-background animate-scale-in`}>
                {profileMentor.avatar}
              </div>
              <button onClick={() => setShowProfileModal(false)} className="absolute top-[-60px] right-4 rounded-full bg-white/20 p-2 text-white transition-all hover:bg-white/30 hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
              <h3 className="text-xl font-bold text-foreground">{profileMentor.name}</h3>
              <p className="text-sm text-muted-foreground">{profileMentor.role} at {profileMentor.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{profileMentor.bio}</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="flex items-center gap-1 text-sm font-medium text-amber-500"><Star className="h-4 w-4 fill-current" />{profileMentor.rating} rating</span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground"><Briefcase className="h-4 w-4" />{profileMentor.sessions} sessions</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profileMentor.expertise.map((skill) => (
                  <span key={skill} className="rounded-lg bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-700">{skill}</span>
                ))}
              </div>
              <button
                onClick={() => { setShowProfileModal(false); setSelectedMentor(profileMentor); setShowRequestModal(true) }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 py-3 text-sm font-bold text-white shadow-lg shadow-green-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4" />Request Session with {profileMentor.name.split(" ")[0]}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
