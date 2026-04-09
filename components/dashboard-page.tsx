"use client"

import { useState, useCallback } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardNavbar } from "@/components/dashboard-navbar"
import { OverviewPage } from "@/components/dashboard/overview-page"
import { DirectoryPage } from "@/components/dashboard/directory-page"
import { MentorshipPage } from "@/components/dashboard/mentorship-page"
import { JobsPage } from "@/components/dashboard/jobs-page"
import { EventsPage } from "@/components/dashboard/events-page"
import { StoriesPage } from "@/components/dashboard/stories-page"
import { DonationsPage } from "@/components/dashboard/donations-page"
import { GalleryPage } from "@/components/dashboard/gallery-page"
import { X } from "lucide-react"

const pageConfig: Record<string, { title: string; description: string }> = {
  overview: { title: "Dashboard", description: "Welcome back to your alumni network" },
  directory: { title: "Alumni Directory", description: "Find and connect with fellow alumni" },
  mentorship: { title: "Mentorship Network", description: "Learn from the best in industry" },
  jobs: { title: "Jobs & Internships", description: "Exclusive career opportunities from alumni" },
  events: { title: "Events & Reunions", description: "Stay engaged with upcoming events" },
  stories: { title: "Success Stories", description: "Celebrating alumni achievements" },
  donations: { title: "Donations & Giving", description: "Support your alma mater" },
  gallery: { title: "Photo Gallery", description: "Campus memories through the years" },
}

interface DashboardProps {
  userName: string
  onLogout: () => void
}

export function Dashboard({ userName, onLogout }: DashboardProps) {
  const [activePage, setActivePage] = useState("overview")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const config = pageConfig[activePage] || pageConfig.overview

  const handlePageChange = useCallback((page: string) => {
    setActivePage(page)
    setMobileMenuOpen(false)
  }, [])

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar
          activePage={activePage}
          onPageChange={handlePageChange}
          userName={userName}
          onLogout={onLogout}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative animate-sidebar-slide">
            <DashboardSidebar
              activePage={activePage}
              onPageChange={handlePageChange}
              userName={userName}
              onLogout={onLogout}
            />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-[-48px] rounded-full bg-background p-2 text-foreground shadow-lg"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:ml-[260px]">
        <DashboardNavbar
          pageTitle={config.title}
          pageDescription={config.description}
          userName={userName}
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
        />

        <main className="relative flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div key={activePage} className="animate-page-enter">
            {activePage === "overview" && <OverviewPage />}
            {activePage === "directory" && <DirectoryPage />}
            {activePage === "mentorship" && <MentorshipPage />}
            {activePage === "jobs" && <JobsPage />}
            {activePage === "events" && <EventsPage />}
            {activePage === "stories" && <StoriesPage />}
            {activePage === "donations" && <DonationsPage />}
            {activePage === "gallery" && <GalleryPage />}
          </div>
        </main>
      </div>
    </div>
  )
}
