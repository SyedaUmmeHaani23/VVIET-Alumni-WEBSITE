"use client"

import { Bell, Search, Menu } from "lucide-react"
import { useState } from "react"

interface DashboardNavbarProps {
  pageTitle: string
  pageDescription: string
  userName: string
  onMobileMenuToggle: () => void
}

export function DashboardNavbar({ pageTitle, pageDescription, userName, onMobileMenuToggle }: DashboardNavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false)

  const notifications = [
    { id: 1, text: "New mentorship request from Rahul Mehta", time: "2 min ago", unread: true },
    { id: 2, text: "Alumni Reunion 2026 registration is open", time: "1 hour ago", unread: true },
    { id: 3, text: "Your job referral was accepted by Google", time: "3 hours ago", unread: false },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onMobileMenuToggle}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="animate-page-enter">
            <h1 className="text-xl font-bold text-foreground md:text-2xl">{pageTitle}</h1>
            <p className="text-sm text-muted-foreground">{pageDescription}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden items-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2 md:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-40 bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none lg:w-56"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative rounded-xl border border-border p-2.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[9px] font-bold text-secondary-foreground">
                2
              </span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-background shadow-xl animate-scale-in">
                <div className="border-b border-border px-4 py-3">
                  <p className="text-sm font-bold text-foreground">Notifications</p>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 border-b border-border px-4 py-3 transition-colors hover:bg-muted/50 animate-slide-in-right ${
                        n.unread ? "bg-primary/[0.03]" : ""
                      }`}
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      {n.unread && <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary animate-breathing-dot" />}
                      <div className={n.unread ? "" : "ml-5"}>
                        <p className="text-sm text-foreground leading-relaxed">{n.text}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5">
                  <button className="w-full rounded-lg py-2 text-center text-xs font-semibold text-primary transition-colors hover:bg-primary/5">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User avatar */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {/* Divider gradient line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-primary/40 via-accent/30 to-secondary/40" />
    </header>
  )
}
