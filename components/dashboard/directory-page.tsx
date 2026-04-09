"use client"

import { useState } from "react"
import { Search, MapPin, Building2, GraduationCap, CheckCircle2, Filter, X, Linkedin, Users } from "lucide-react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const departments = ["All Departments", "Computer Science", "Information Science", "Electronics & Communication", "Electrical & Electronics", "Mechanical", "Civil", "MCA", "MBA"]
const years = ["All Years", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"]

const alumni = [
  { name: "Priya Sharma", role: "Senior Software Engineer", company: "Google", year: "2019", dept: "Computer Science", location: "Bangalore", avatar: "PS", verified: true, linkedin: "https://linkedin.com/in/priyasharma" },
  { name: "Rahul Mehta", role: "Product Manager", company: "Microsoft", year: "2020", dept: "Information Science", location: "Hyderabad", avatar: "RM", verified: true, linkedin: "https://linkedin.com/in/rahulmehta" },
  { name: "Ananya Reddy", role: "Data Scientist", company: "Amazon", year: "2021", dept: "Electronics & Communication", location: "Chennai", avatar: "AR", verified: true, linkedin: "https://linkedin.com/in/ananyareddy" },
  { name: "Karthik Nair", role: "Civil Engineer", company: "L&T Construction", year: "2022", dept: "Civil", location: "Mumbai", avatar: "KN", verified: false, linkedin: "https://linkedin.com/in/karthiknair" },
  { name: "Sneha Patil", role: "ML Engineer", company: "Meta", year: "2020", dept: "Computer Science", location: "San Francisco", avatar: "SP", verified: true, linkedin: "https://linkedin.com/in/snehapatil" },
  { name: "Arjun Desai", role: "Mechanical Designer", company: "Tesla", year: "2019", dept: "Mechanical", location: "Austin", avatar: "AD", verified: true, linkedin: "https://linkedin.com/in/arjundesai" },
  { name: "Divya Raghavan", role: "Cloud Architect", company: "AWS", year: "2018", dept: "Computer Science", location: "Seattle", avatar: "DR", verified: true, linkedin: "https://linkedin.com/in/divyaraghavan" },
  { name: "Mohammed Azeem", role: "Full Stack Developer", company: "Flipkart", year: "2021", dept: "Information Science", location: "Bangalore", avatar: "MA", verified: true, linkedin: "https://linkedin.com/in/mohammedazeem" },
  { name: "Lakshmi Narayan", role: "Embedded Systems Lead", company: "Bosch", year: "2017", dept: "Electronics & Communication", location: "Bangalore", avatar: "LN", verified: true, linkedin: "https://linkedin.com/in/lakshminarayan" },
]

const avatarGradients = [
  "from-emerald-500 to-teal-500",
  "from-teal-500 to-cyan-500",
  "from-cyan-500 to-emerald-500",
  "from-emerald-600 to-green-500",
  "from-teal-600 to-emerald-500",
  "from-green-500 to-teal-500",
  "from-emerald-400 to-teal-600",
  "from-teal-400 to-cyan-600",
  "from-cyan-400 to-emerald-600",
]

export function DirectoryPage() {
  const [search, setSearch] = useState("")
  const [dept, setDept] = useState("All Departments")
  const [year, setYear] = useState("All Years")
  const [showFilters, setShowFilters] = useState(false)

  const filtered = alumni.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.company.toLowerCase().includes(search.toLowerCase()) || a.role.toLowerCase().includes(search.toLowerCase())
    const matchDept = dept === "All Departments" || a.dept === dept
    const matchYear = year === "All Years" || a.year === year
    return matchSearch && matchDept && matchYear
  })

  const clearFilters = () => { setSearch(""); setDept("All Departments"); setYear("All Years") }
  const hasFilters = search || dept !== "All Departments" || year !== "All Years"

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(16, 185, 129, 0.4)" count={15} />
      <FloatingOrbs colors={["#10b981", "#14b8a6", "#06b6d4"]} />

      {/* Header Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-emerald-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(20,184,166,0.05) 50%, rgba(6,182,212,0.08) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/20">
            <Users className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Alumni Network</h2>
            <p className="text-sm text-muted-foreground">Connect with {alumni.length}+ verified alumni across the globe via LinkedIn</p>
          </div>
        </div>
      </div>

      {/* Search & Filters Bar */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-emerald-200/20 bg-card shadow-sm backdrop-blur-sm">
        <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
            <input
              type="text"
              placeholder="Search by name, role, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-emerald-200/30 bg-background py-3 pl-10 pr-4 text-sm text-foreground placeholder-muted-foreground outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
              showFilters ? "border-emerald-500 bg-emerald-500/5 text-emerald-600" : "border-emerald-200/30 text-muted-foreground hover:border-emerald-500/30 hover:text-foreground"
            }`}
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1.5 rounded-xl bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500 transition-colors hover:bg-red-500/20">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>
        {showFilters && (
          <div className="flex flex-col gap-3 border-t border-emerald-200/20 px-5 py-4 md:flex-row animate-scale-in">
            <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Filter by department" className="flex-1 rounded-xl border border-emerald-200/30 bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20">
              {departments.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Filter by year" className="flex-1 rounded-xl border border-emerald-200/30 bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20">
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="relative mb-4 text-sm text-muted-foreground">
        Showing <span className="font-semibold text-emerald-600">{filtered.length}</span> alumni
      </p>

      {/* Alumni Grid */}
      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((person, i) => (
          <div
            key={person.name}
            className="group overflow-hidden rounded-2xl border border-emerald-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 hover:border-emerald-400/30 animate-stagger-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(16,185,129,0.06) 0%, transparent 70%)" }} />

            <div className="relative mb-3 flex items-center gap-3">
              <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradients[i % avatarGradients.length]} text-sm font-bold text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-emerald-500/20`}>
                {person.avatar}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-bold text-card-foreground">{person.name}</h3>
                  {person.verified && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                </div>
                <p className="truncate text-xs text-muted-foreground">{person.role}</p>
              </div>
            </div>
            <div className="relative mb-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Building2 className="h-3 w-3 text-emerald-500" /><span className="truncate">{person.company}</span></div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="h-3 w-3 text-teal-500" /><span className="truncate">{person.location}</span></div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><GraduationCap className="h-3 w-3 text-cyan-500" />{person.dept} &middot; {person.year}</div>
            </div>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A66C2] py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#004182] hover:shadow-lg hover:shadow-[#0A66C2]/20 hover:scale-[1.02]"
            >
              <Linkedin className="h-4 w-4" />
              Connect on LinkedIn
            </a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="relative flex flex-col items-center py-16 animate-scale-in">
          <Users className="mb-3 h-12 w-12 text-emerald-300/50" />
          <p className="text-sm font-medium text-muted-foreground">No alumni found matching your criteria.</p>
          <button onClick={clearFilters} className="mt-3 text-sm font-semibold text-emerald-600 hover:underline">Clear filters</button>
        </div>
      )}
    </div>
  )
}
