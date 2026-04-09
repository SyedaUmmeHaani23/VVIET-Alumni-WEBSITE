"use client"

import { useState } from "react"
import {
  Users,
  UserCheck,
  Briefcase,
  CalendarDays,
  Trophy,
  Heart,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const navItems = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard, color: "#4f46e5", hoverBg: "rgba(79,70,229,0.08)" },
  { id: "directory", label: "Directory", icon: Users, color: "#10b981", hoverBg: "rgba(16,185,129,0.08)" },
  { id: "mentorship", label: "Mentorship", icon: UserCheck, color: "#22c55e", hoverBg: "rgba(34,197,94,0.08)" },
  { id: "jobs", label: "Jobs Portal", icon: Briefcase, color: "#0ea5e9", hoverBg: "rgba(14,165,233,0.08)" },
  { id: "events", label: "Events", icon: CalendarDays, color: "#f43f5e", hoverBg: "rgba(244,63,94,0.08)" },
  { id: "stories", label: "Success Stories", icon: Trophy, color: "#f59e0b", hoverBg: "rgba(245,158,11,0.08)" },
  { id: "donations", label: "Donations", icon: Heart, color: "#ef4444", hoverBg: "rgba(239,68,68,0.08)" },
  { id: "gallery", label: "Gallery", icon: ImageIcon, color: "#8b5cf6", hoverBg: "rgba(139,92,246,0.08)" },
]

interface DashboardSidebarProps {
  activePage: string
  onPageChange: (page: string) => void
  userName: string
  onLogout: () => void
}

export function DashboardSidebar({ activePage, onPageChange, userName, onLogout }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-[260px]"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-sidebar-border px-4 py-5">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/college%20logo-OGBaj8rInj6iAS4KtgmdpE1n4QsByG.png"
          alt="VVIET Logo"
          className="h-9 w-9 shrink-0"
          width={36}
          height={36}
        />
        {!collapsed && (
          <div className="animate-sidebar-slide overflow-hidden">
            <p className="text-sm font-bold text-sidebar-foreground leading-tight">VVIET Alumni</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">Network</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-1">
          {navItems.map((item, i) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 animate-stagger-in ${
                  isActive
                    ? "shadow-sm"
                    : "text-muted-foreground hover:text-sidebar-foreground"
                } ${collapsed ? "justify-center" : ""}`}
                style={{
                  animationDelay: `${i * 50}ms`,
                  backgroundColor: isActive ? item.hoverBg : undefined,
                  color: isActive ? item.color : undefined,
                }}
                title={collapsed ? item.label : undefined}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full transition-colors duration-300" style={{ backgroundColor: item.color }} />
                )}
                <item.icon
                  className={`h-[18px] w-[18px] shrink-0 transition-all duration-200 ${
                    isActive ? "" : "group-hover:scale-110"
                  }`}
                  style={{ color: isActive ? item.color : undefined }}
                />
                {!collapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                {isActive && !collapsed && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full animate-breathing-dot" style={{ backgroundColor: item.color }} />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* User & Collapse */}
      <div className="border-t border-sidebar-border p-3">
        {!collapsed && (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-sidebar-accent px-3 py-2.5 animate-sidebar-slide">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-semibold text-sidebar-foreground">{userName}</p>
              <p className="text-[10px] text-muted-foreground">Alumni Member</p>
            </div>
          </div>
        )}
        <div className={`flex ${collapsed ? "flex-col" : ""} gap-1`}>
          <button
            onClick={onLogout}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive ${
              collapsed ? "justify-center" : "flex-1"
            }`}
            title="Logout"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center rounded-xl px-3 py-2 text-muted-foreground transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </aside>
  )
}
