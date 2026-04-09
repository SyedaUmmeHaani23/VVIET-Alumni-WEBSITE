"use client"

import { Users, Briefcase, UserCheck, CalendarDays, TrendingUp, ArrowUpRight, Trophy, Heart, Crown } from "lucide-react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const stats = [
  { label: "Total Alumni", value: "15,200+", change: "+320 this month", icon: Users, gradient: "from-indigo-600 to-blue-600", shadow: "shadow-indigo-500/20" },
  { label: "Active Mentors", value: "1,847", change: "+52 new", icon: UserCheck, gradient: "from-blue-600 to-cyan-600", shadow: "shadow-blue-500/20" },
  { label: "Job Listings", value: "486", change: "+28 this week", icon: Briefcase, gradient: "from-slate-700 to-slate-900", shadow: "shadow-slate-500/20" },
  { label: "Upcoming Events", value: "12", change: "Next: April 15", icon: CalendarDays, gradient: "from-amber-500 to-amber-600", shadow: "shadow-amber-500/20" },
]

const recentActivity = [
  { text: "Priya Sharma posted a new job referral at Google", time: "5 min ago", color: "bg-indigo-500" },
  { text: "Dr. Meera Krishnan completed 50 mentorship sessions", time: "1 hour ago", color: "bg-blue-500" },
  { text: "Annual Alumni Reunion 2026 registration is now open", time: "2 hours ago", color: "bg-amber-500" },
  { text: "Rajesh Patel shared a success story", time: "4 hours ago", color: "bg-slate-500" },
  { text: "New scholarship fund raised 2.5L from 48 donors", time: "6 hours ago", color: "bg-indigo-400" },
  { text: "Workshop on Cloud Architecture announced for May 10", time: "8 hours ago", color: "bg-blue-400" },
]

const topMentors = [
  { name: "Dr. Meera Krishnan", role: "VP Engineering, Flipkart", sessions: 45, avatar: "MK", gradient: "from-indigo-500 to-blue-500" },
  { name: "Aditya Rao", role: "Founder, TechVenture Labs", sessions: 51, avatar: "AR", gradient: "from-amber-500 to-amber-600" },
  { name: "Vikram Joshi", role: "Principal DS, Infosys", sessions: 32, avatar: "VJ", gradient: "from-slate-600 to-slate-800" },
]

export function OverviewPage() {
  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(99, 102, 241, 0.35)" count={14} />
      <FloatingOrbs colors={["#4f46e5", "#3b82f6", "#d97706"]} />

      {/* Welcome Banner */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-indigo-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.08) 0%, rgba(59,130,246,0.05) 50%, rgba(217,119,6,0.06) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(79,70,229,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 shadow-lg shadow-indigo-500/20">
            <Crown className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Welcome to Your Dashboard</h2>
            <p className="text-sm text-muted-foreground">Your executive overview of the VVIET Alumni Network activity and insights.</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-indigo-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:border-indigo-400/30 animate-stagger-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(79,70,229,0.05) 0%, transparent 70%)" }} />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-card-foreground">{stat.value}</p>
                <div className="mt-2 flex items-center gap-1 text-xs font-medium text-indigo-600">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} ${stat.shadow} shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-indigo-200/20 bg-card shadow-sm animate-stagger-in" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center justify-between border-b border-indigo-100/20 px-6 py-4">
            <h3 className="text-base font-bold text-card-foreground">Recent Activity</h3>
            <button className="flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-800">
              View All <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-indigo-100/10">
            {recentActivity.map((activity, i) => (
              <div
                key={i}
                className="flex items-start gap-3 px-6 py-3.5 transition-colors hover:bg-indigo-500/[0.02] animate-stagger-in"
                style={{ animationDelay: `${(i + 5) * 60}ms` }}
              >
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${activity.color}`} />
                <div className="flex-1">
                  <p className="text-sm text-card-foreground leading-relaxed">{activity.text}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Mentors */}
        <div className="overflow-hidden rounded-2xl border border-amber-200/20 bg-card shadow-sm animate-stagger-in" style={{ animationDelay: "500ms" }}>
          <div className="flex items-center justify-between border-b border-amber-100/20 px-6 py-4">
            <h3 className="text-base font-bold text-card-foreground">Top Mentors</h3>
            <Trophy className="h-4 w-4 text-amber-500" />
          </div>
          <div className="divide-y divide-amber-100/10">
            {topMentors.map((mentor, i) => (
              <div key={mentor.name} className="flex items-center gap-3 px-6 py-4 transition-colors hover:bg-amber-500/[0.02] animate-stagger-in" style={{ animationDelay: `${(i + 6) * 80}ms` }}>
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${mentor.gradient} text-xs font-bold text-white shadow-md`}>
                  {mentor.avatar}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-semibold text-card-foreground">{mentor.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{mentor.role}</p>
                </div>
                <span className="text-xs font-bold text-amber-600">{mentor.sessions} sessions</span>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 border-t border-amber-100/20">
            <button className="w-full rounded-xl bg-amber-500/5 py-2.5 text-center text-xs font-semibold text-amber-600 transition-colors hover:bg-amber-500/10">
              View All Mentors
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="relative mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 animate-stagger-in" style={{ animationDelay: "600ms" }}>
        {[
          { icon: Users, label: "Find Alumni", desc: "Search the directory", gradient: "from-indigo-500 to-blue-500", shadow: "shadow-indigo-500/20" },
          { icon: UserCheck, label: "Book Mentor", desc: "Schedule a session", gradient: "from-blue-500 to-cyan-500", shadow: "shadow-blue-500/20" },
          { icon: Briefcase, label: "Post a Job", desc: "Share opportunities", gradient: "from-slate-600 to-slate-800", shadow: "shadow-slate-500/20" },
          { icon: Heart, label: "Donate", desc: "Support students", gradient: "from-amber-500 to-amber-600", shadow: "shadow-amber-500/20" },
        ].map((action) => (
          <button
            key={action.label}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-indigo-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:border-indigo-400/30"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${action.gradient} ${action.shadow} shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
              <action.icon className="h-5 w-5 text-white" />
            </div>
            <p className="text-sm font-bold text-card-foreground">{action.label}</p>
            <p className="text-xs text-muted-foreground">{action.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
