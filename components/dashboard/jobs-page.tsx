"use client"

import { useState } from "react"
import { MapPin, Clock, ExternalLink, Tag, Search, Briefcase, Building2, TrendingUp, Rocket, X, Send, CheckCircle2, Plus, Ban, Users, Eye } from "lucide-react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  posted: string
  salary: string
  tags: string[]
  referral: boolean
  internship: boolean
  companyInitial: string
  gradient: string
  completed: boolean
  applicants: number
  description: string
  postedBy: string
}

const initialJobs: Job[] = [
  { id: "1", title: "Senior Frontend Developer", company: "Google", location: "Bangalore, India", type: "Full-time", posted: "2 days ago", salary: "25-40 LPA", tags: ["React", "TypeScript", "Next.js"], referral: true, internship: false, companyInitial: "G", gradient: "from-sky-500 to-blue-600", completed: false, applicants: 45, description: "Looking for experienced frontend developers to join our team.", postedBy: "Priya Sharma" },
  { id: "2", title: "Data Engineering Intern", company: "Amazon", location: "Hyderabad, India", type: "Internship", posted: "1 day ago", salary: "50K/month", tags: ["Python", "AWS", "Spark"], referral: false, internship: true, companyInitial: "A", gradient: "from-blue-500 to-indigo-600", completed: false, applicants: 78, description: "6-month internship in data engineering team.", postedBy: "Rahul Mehta" },
  { id: "3", title: "Product Manager", company: "Microsoft", location: "Pune, India", type: "Full-time", posted: "3 days ago", salary: "30-45 LPA", tags: ["Agile", "Strategy", "Analytics"], referral: true, internship: false, companyInitial: "M", gradient: "from-slate-500 to-slate-700", completed: false, applicants: 32, description: "Lead product strategy for enterprise tools.", postedBy: "Ananya Reddy" },
  { id: "4", title: "ML Research Engineer", company: "Meta", location: "Remote", type: "Full-time", posted: "5 days ago", salary: "35-55 LPA", tags: ["PyTorch", "NLP", "Computer Vision"], referral: false, internship: false, companyInitial: "M", gradient: "from-blue-600 to-sky-500", completed: true, applicants: 120, description: "Work on cutting-edge ML research projects.", postedBy: "Vikram Joshi" },
  { id: "5", title: "DevOps Engineer", company: "Flipkart", location: "Bangalore, India", type: "Full-time", posted: "1 week ago", salary: "20-30 LPA", tags: ["Kubernetes", "Docker", "CI/CD"], referral: true, internship: false, companyInitial: "F", gradient: "from-indigo-500 to-blue-500", completed: false, applicants: 56, description: "Build and maintain CI/CD pipelines at scale.", postedBy: "Karthik Nair" },
  { id: "6", title: "UI/UX Design Intern", company: "Adobe", location: "Noida, India", type: "Internship", posted: "4 days ago", salary: "40K/month", tags: ["Figma", "Prototyping", "Research"], referral: false, internship: true, companyInitial: "A", gradient: "from-sky-600 to-blue-700", completed: false, applicants: 89, description: "Design beautiful user experiences.", postedBy: "Lakshmi Iyer" },
]

const jobStats = [
  { label: "Active Jobs", value: "486", icon: Briefcase, gradient: "from-sky-500 to-blue-600", shadow: "shadow-sky-500/20" },
  { label: "Companies", value: "124", icon: Building2, gradient: "from-blue-600 to-indigo-600", shadow: "shadow-blue-500/20" },
  { label: "Referrals Given", value: "2,890", icon: Tag, gradient: "from-slate-600 to-slate-800", shadow: "shadow-slate-500/20" },
  { label: "Placement Rate", value: "94%", icon: TrendingUp, gradient: "from-sky-400 to-blue-500", shadow: "shadow-sky-500/20" },
]

const jobTypes = ["Full-time", "Part-time", "Internship", "Contract", "Remote"]

export function JobsPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "referral" | "internship" | "completed">("all")
  const [jobs, setJobs] = useState<Job[]>(initialJobs)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [createSuccess, setCreateSuccess] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  const [newJob, setNewJob] = useState({
    title: "", company: "", location: "", type: "Full-time", salary: "", tags: "", description: "", referral: false
  })

  const filtered = jobs.filter((j) => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()) || j.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    const matchFilter = filter === "all" || (filter === "referral" && j.referral) || (filter === "internship" && j.internship) || (filter === "completed" && j.completed)
    return matchSearch && matchFilter
  })

  const handleCreateJob = () => {
    const job: Job = {
      id: Date.now().toString(),
      title: newJob.title,
      company: newJob.company,
      location: newJob.location,
      type: newJob.type,
      posted: "Just now",
      salary: newJob.salary,
      tags: newJob.tags.split(",").map(t => t.trim()).filter(Boolean),
      referral: newJob.referral,
      internship: newJob.type === "Internship",
      companyInitial: newJob.company.charAt(0).toUpperCase(),
      gradient: "from-sky-500 to-blue-600",
      completed: false,
      applicants: 0,
      description: newJob.description,
      postedBy: "You"
    }
    setCreateSuccess(true)
    setTimeout(() => {
      setJobs(prev => [job, ...prev])
      setCreateSuccess(false)
      setShowCreateModal(false)
      setNewJob({ title: "", company: "", location: "", type: "Full-time", salary: "", tags: "", description: "", referral: false })
    }, 2000)
  }

  const toggleJobComplete = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, completed: !j.completed } : j))
  }

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(14, 165, 233, 0.35)" count={16} />
      <FloatingOrbs colors={["#0ea5e9", "#3b82f6", "#475569"]} />

      {/* Header */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-sky-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(59,130,246,0.05) 50%, rgba(71,85,105,0.06) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(14,165,233,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/20 animate-float-gentle">
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Career Opportunities</h2>
              <p className="text-sm text-muted-foreground">Exclusive job listings and referrals from the alumni network.</p>
            </div>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-[1.04] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
            Post a Job
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="relative mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {jobStats.map((stat, i) => (
          <div key={stat.label} className="group flex items-center gap-3 rounded-2xl border border-sky-200/20 bg-card p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-2 hover:border-sky-400/30 hover-tilt animate-stagger-in" style={{ animationDelay: `${i * 100}ms` }}>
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

      {/* Search & Filters */}
      <div className="relative mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 group">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500 transition-transform duration-300 group-focus-within:scale-110" />
          <input type="text" placeholder="Search jobs, companies, or skills..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-sky-200/30 bg-card py-3 pl-10 pr-4 text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/10" />
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            { key: "all" as const, label: "All Jobs" },
            { key: "referral" as const, label: "Referral" },
            { key: "internship" as const, label: "Internship" },
            { key: "completed" as const, label: "Filled" },
          ]).map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${filter === f.key ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20 scale-[1.02]" : "border border-sky-200/30 text-muted-foreground hover:text-foreground hover:border-sky-400/30 hover:bg-sky-500/5"}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((job, i) => (
          <div
            key={job.id}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-3 animate-stagger-in ${
              job.completed
                ? "border-slate-200/20 opacity-75 hover:opacity-100 hover:shadow-slate-500/10"
                : "border-sky-200/20 hover:shadow-sky-500/10 hover:border-sky-400/30"
            }`}
            style={{ animationDelay: `${(i + 4) * 80}ms` }}
            onMouseEnter={() => setHoveredCard(job.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated top accent */}
            <div className={`absolute top-0 left-0 h-[2px] transition-all duration-700 ease-out ${job.completed ? "bg-gradient-to-r from-slate-400 to-slate-500" : "bg-gradient-to-r from-sky-500 to-blue-600"} ${hoveredCard === job.id ? "right-0" : "right-full"}`} />

            {/* Completed overlay badge */}
            {job.completed && (
              <div className="absolute top-3 right-3 z-10 flex items-center gap-1 rounded-lg bg-slate-500/10 px-2 py-1 text-xs font-semibold text-slate-500 animate-scale-in">
                <Ban className="h-3 w-3" /> Filled
              </div>
            )}

            <div className="relative mb-3 flex items-start gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${job.gradient} text-xs font-bold text-white shadow-md transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:rotate-3 ${job.completed ? "grayscale-[50%]" : ""}`}>
                {job.companyInitial}
              </div>
              <div className="flex-1 overflow-hidden">
                <h3 className={`truncate text-sm font-bold ${job.completed ? "text-muted-foreground line-through" : "text-card-foreground"}`}>{job.title}</h3>
                <p className="text-xs text-muted-foreground">{job.company}</p>
              </div>
            </div>

            <div className="relative mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-sky-500" />{job.location}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-blue-500" />{job.posted}</span>
            </div>

            <div className="relative mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">{job.salary}</p>
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Users className="h-3 w-3" />{job.applicants} applicants</span>
            </div>

            <div className="relative mb-3 flex flex-wrap gap-1.5">
              {job.tags.map((tag) => <span key={tag} className="rounded-lg bg-sky-500/8 px-2 py-0.5 text-xs font-medium text-sky-700">{tag}</span>)}
            </div>

            <div className="relative mb-3 flex gap-2">
              {job.referral && <span className="flex items-center gap-1 rounded-lg bg-sky-500/10 px-2 py-0.5 text-xs font-semibold text-sky-600"><Tag className="h-3 w-3" />Referral</span>}
              {job.internship && <span className="rounded-lg bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600">Internship</span>}
              <span className="rounded-lg bg-slate-500/8 px-2 py-0.5 text-xs font-medium text-slate-600">{job.type}</span>
            </div>

            <div className="relative mt-auto flex gap-2">
              {!job.completed ? (
                <>
                  <button
                    onClick={() => { setSelectedJob(job); setShowDetailModal(true) }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-300/20 bg-sky-500/5 py-2.5 text-sm font-medium text-sky-600 transition-all duration-300 hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600 hover:text-white hover:border-transparent hover:shadow-md hover:shadow-sky-500/20 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />Apply Now
                  </button>
                  <button
                    onClick={() => toggleJobComplete(job.id)}
                    className="flex items-center justify-center rounded-xl border border-green-300/20 bg-green-500/5 px-3 py-2.5 text-green-600 transition-all duration-300 hover:bg-green-500 hover:text-white hover:border-transparent hover:shadow-md hover:scale-110"
                    title="Mark as filled"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => toggleJobComplete(job.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300/20 bg-slate-500/5 py-2.5 text-sm font-medium text-slate-500 transition-all duration-300 hover:bg-slate-500/10 hover:text-foreground hover:scale-[1.02]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />Reopen Position
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create Job Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Post a new job">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowCreateModal(false)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-sky-200/30 bg-background shadow-2xl shadow-sky-500/10 animate-bounce-in">
            {createSuccess ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/10 animate-rotate-in">
                  <CheckCircle2 className="h-10 w-10 text-sky-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Job Posted Successfully!</h3>
                <p className="text-sm text-muted-foreground">Your job listing is now live and visible to all alumni.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-sky-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-md">
                      <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Post a Job</h3>
                      <p className="text-xs text-muted-foreground">Share opportunities with the alumni network</p>
                    </div>
                  </div>
                  <button onClick={() => setShowCreateModal(false)} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
                </div>
                <div className="flex flex-col gap-4 p-6">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Job Title</label>
                    <input value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/5" placeholder="e.g., Senior Frontend Developer" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Company</label>
                      <input value={newJob.company} onChange={(e) => setNewJob({ ...newJob, company: e.target.value })} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/5" placeholder="Company name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Location</label>
                      <input value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/5" placeholder="e.g., Bangalore, India" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Job Type</label>
                      <div className="flex flex-wrap gap-2">
                        {jobTypes.map((type) => (
                          <button key={type} onClick={() => setNewJob({ ...newJob, type })} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${newJob.type === type ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md scale-105" : "border border-sky-200/30 text-muted-foreground hover:border-sky-500/30 hover:text-foreground"}`}>{type}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Salary / Stipend</label>
                      <input value={newJob.salary} onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/5" placeholder="e.g., 20-30 LPA" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Skills / Tags (comma separated)</label>
                    <input value={newJob.tags} onChange={(e) => setNewJob({ ...newJob, tags: e.target.value })} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:shadow-lg focus:shadow-sky-500/5" placeholder="e.g., React, TypeScript, Node.js" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Job Description</label>
                    <textarea value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} rows={3} className="w-full rounded-xl border border-sky-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 resize-none focus:shadow-lg focus:shadow-sky-500/5" placeholder="Describe the role and requirements..." />
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={newJob.referral} onChange={(e) => setNewJob({ ...newJob, referral: e.target.checked })} className="h-4 w-4 rounded border-sky-300 text-sky-500 focus:ring-sky-500/20 accent-sky-500" />
                    <span className="text-sm text-foreground">I can provide a referral for this position</span>
                  </label>
                  <button onClick={handleCreateJob} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-[1.02] active:scale-[0.98]">
                    <Send className="h-4 w-4" />Publish Job Listing
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Job Detail Modal */}
      {showDetailModal && selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Job details">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowDetailModal(false)} />
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-sky-200/30 bg-background shadow-2xl shadow-sky-500/10 animate-bounce-in">
            <div className="relative h-20 bg-gradient-to-r from-sky-500 to-blue-600">
              <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
              <button onClick={() => setShowDetailModal(false)} className="absolute top-3 right-3 rounded-full bg-white/20 p-2 text-white transition-all hover:bg-white/30 hover:rotate-90 duration-300"><X className="h-4 w-4" /></button>
            </div>
            <div className="relative -mt-6 px-6 pb-6">
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${selectedJob.gradient} text-sm font-bold text-white shadow-xl border-4 border-background animate-scale-in`}>
                {selectedJob.companyInitial}
              </div>
              <h3 className="text-lg font-bold text-foreground">{selectedJob.title}</h3>
              <p className="text-sm text-muted-foreground">{selectedJob.company} - {selectedJob.location}</p>
              <p className="mt-1 text-lg font-bold text-sky-600">{selectedJob.salary}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{selectedJob.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedJob.tags.map((tag) => <span key={tag} className="rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-700">{tag}</span>)}
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{selectedJob.posted}</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" />{selectedJob.applicants} applicants</span>
                <span className="flex items-center gap-1"><Eye className="h-4 w-4" />Posted by {selectedJob.postedBy}</span>
              </div>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-[1.02] active:scale-[0.98]">
                <ExternalLink className="h-4 w-4" />Apply for this Position
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
