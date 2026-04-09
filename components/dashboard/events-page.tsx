"use client"

import { Calendar, MapPin, Users, ArrowRight, Clock, Video, Globe, Zap, X, Send, CheckCircle2, Plus, Ticket, Share2 } from "lucide-react"
import { useState } from "react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

interface EventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  attendees: number
  type: string
  image?: string
  featured: boolean
  mode: string
  registered: boolean
  description: string
}

const initialEvents: EventItem[] = [
  { id: "1", title: "Annual Alumni Reunion 2026", date: "April 15, 2026", time: "10:00 AM", location: "VVIET Main Campus, Mysuru", attendees: 500, type: "Reunion", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/campus%20pic-UgwoAr2O9DGuRQ8EEC0bu6lfmuIIW2.png", featured: true, mode: "In-Person", registered: false, description: "Join us for the biggest alumni gathering of the year! Reconnect with old friends, meet new ones, and relive your campus memories." },
  { id: "2", title: "Tech Talk: AI in Healthcare", date: "March 22, 2026", time: "2:00 PM", location: "Virtual (Zoom)", attendees: 200, type: "Webinar", featured: false, mode: "Virtual", registered: false, description: "Explore how AI is transforming healthcare with our distinguished alumni speakers from leading health-tech companies." },
  { id: "3", title: "Startup Networking Mixer", date: "April 5, 2026", time: "6:00 PM", location: "Bangalore Chapter", attendees: 80, type: "Networking", featured: false, mode: "In-Person", registered: false, description: "Connect with fellow entrepreneur alumni. Share ideas, find co-founders, and get inspired." },
  { id: "4", title: "Workshop: Cloud Architecture", date: "May 10, 2026", time: "11:00 AM", location: "Virtual (Google Meet)", attendees: 150, type: "Workshop", featured: false, mode: "Virtual", registered: false, description: "Hands-on workshop covering cloud architecture patterns, led by AWS-certified alumni engineers." },
  { id: "5", title: "Hackathon: Code for Change", date: "June 1, 2026", time: "9:00 AM", location: "VVIET Campus", attendees: 300, type: "Competition", featured: false, mode: "In-Person", registered: false, description: "48-hour hackathon building solutions for social impact. Prizes worth 5 lakhs!" },
  { id: "6", title: "Panel: Women in Tech", date: "May 28, 2026", time: "3:00 PM", location: "Virtual", attendees: 120, type: "Webinar", featured: false, mode: "Virtual", registered: false, description: "Inspiring panel discussion with women leaders in tech from VVIET alumni community." },
]

const typeColors: Record<string, { bg: string; text: string; gradient: string }> = {
  Reunion: { bg: "bg-rose-500/10", text: "text-rose-600", gradient: "from-rose-500 to-pink-500" },
  Webinar: { bg: "bg-fuchsia-500/10", text: "text-fuchsia-600", gradient: "from-fuchsia-500 to-purple-500" },
  Networking: { bg: "bg-pink-500/10", text: "text-pink-600", gradient: "from-pink-500 to-rose-500" },
  Workshop: { bg: "bg-rose-400/10", text: "text-rose-500", gradient: "from-rose-400 to-pink-400" },
  Competition: { bg: "bg-fuchsia-400/10", text: "text-fuchsia-500", gradient: "from-fuchsia-400 to-purple-400" },
}

const eventTypes = ["Reunion", "Webinar", "Networking", "Workshop", "Competition", "Meetup"]

export function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>(initialEvents)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [createSuccess, setCreateSuccess] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [filter, setFilter] = useState("all")

  const [newEvent, setNewEvent] = useState({
    title: "", date: "", time: "", location: "", type: "Meetup", mode: "In-Person", description: ""
  })

  const featured = events.filter((e) => e.featured)
  const others = filter === "all" ? events.filter((e) => !e.featured) : events.filter((e) => !e.featured && e.type === filter)

  const handleCreateEvent = () => {
    const ev: EventItem = {
      id: Date.now().toString(),
      title: newEvent.title,
      date: newEvent.date,
      time: newEvent.time,
      location: newEvent.location,
      attendees: 0,
      type: newEvent.type,
      featured: false,
      mode: newEvent.mode,
      registered: false,
      description: newEvent.description
    }
    setCreateSuccess(true)
    setTimeout(() => {
      setEvents(prev => [...prev, ev])
      setCreateSuccess(false)
      setShowCreateModal(false)
      setNewEvent({ title: "", date: "", time: "", location: "", type: "Meetup", mode: "In-Person", description: "" })
    }, 2000)
  }

  const toggleRegister = (id: string) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, registered: !e.registered, attendees: e.registered ? e.attendees - 1 : e.attendees + 1 } : e))
  }

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(244, 63, 94, 0.35)" count={16} />
      <FloatingOrbs colors={["#f43f5e", "#ec4899", "#d946ef"]} />

      {/* Header Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-rose-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(244,63,94,0.08) 0%, rgba(236,72,153,0.05) 50%, rgba(217,70,239,0.08) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(244,63,94,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 shadow-lg shadow-rose-500/20 animate-float-gentle">
              <Zap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Events & Reunions</h2>
              <p className="text-sm text-muted-foreground">Stay engaged with upcoming events, workshops, and networking opportunities.</p>
            </div>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/40 hover:scale-[1.04] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
            Create Event
          </button>
        </div>
      </div>

      {/* Featured Event */}
      {featured.map((event) => (
        <div key={event.id} className="relative mb-6 overflow-hidden rounded-2xl border border-rose-200/20 bg-card shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/10 animate-stagger-in">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-56 overflow-hidden lg:h-full">
              {event.image && <img src={event.image} alt={event.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" crossOrigin="anonymous" loading="lazy" />}
              <div className="absolute inset-0 bg-gradient-to-r from-card/90 via-card/40 to-transparent lg:bg-gradient-to-r" />
              <span className={`absolute top-4 left-4 rounded-lg px-3 py-1 text-xs font-semibold ${typeColors[event.type]?.bg} ${typeColors[event.type]?.text}`}>{event.type}</span>
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-8">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-600">
                <div className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-breathing-dot" />
                Featured Event
              </div>
              <h3 className="mb-3 text-2xl font-bold text-card-foreground">{event.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
              <div className="mb-6 flex flex-col gap-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-rose-500" />{event.date}</span>
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-pink-500" />{event.time}</span>
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-fuchsia-500" />{event.location}</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-rose-400" />{event.attendees}+ expected attendees</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => toggleRegister(event.id)}
                  className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] ${
                    event.registered
                      ? "bg-green-500 text-white shadow-green-500/25"
                      : "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-500/25"
                  }`}
                >
                  {event.registered ? <><CheckCircle2 className="h-4 w-4" /> Registered</> : <><Ticket className="h-4 w-4" /> Register Now</>}
                </button>
                <button className="flex items-center gap-2 rounded-xl border-2 border-rose-500/20 px-4 py-3 text-sm font-medium text-rose-600 transition-all duration-300 hover:border-rose-500/40 hover:bg-rose-500/5 hover:scale-[1.03]">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Filter buttons */}
      <div className="relative mb-4 flex items-center gap-3 overflow-x-auto pb-2">
        <h3 className="shrink-0 text-base font-bold text-foreground">Upcoming Events</h3>
        <div className="flex gap-2">
          {["all", ...eventTypes].map((type) => (
            <button key={type} onClick={() => setFilter(type)} className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all duration-300 ${filter === type ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md" : "border border-rose-200/20 text-muted-foreground hover:border-rose-400/30 hover:text-foreground"}`}>{type}</button>
          ))}
        </div>
      </div>

      {/* Other Events */}
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {others.map((event, i) => (
          <div
            key={event.id}
            className="group overflow-hidden rounded-2xl border border-rose-200/20 bg-card p-5 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-3 hover:border-rose-400/30 animate-stagger-in"
            style={{ animationDelay: `${(i + 1) * 80}ms` }}
            onMouseEnter={() => setHoveredCard(event.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r ${typeColors[event.type]?.gradient || "from-rose-500 to-pink-500"} transition-all duration-700 ease-out ${hoveredCard === event.id ? "right-0" : "right-full"}`} />
            <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(244,63,94,0.05) 0%, transparent 70%)" }} />

            <div className="relative mb-3 flex items-center gap-2">
              <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${typeColors[event.type]?.bg} ${typeColors[event.type]?.text}`}>{event.type}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                {event.mode === "Virtual" ? <Video className="h-3 w-3 text-fuchsia-500" /> : <Globe className="h-3 w-3 text-rose-500" />}
                {event.mode}
              </span>
              {event.registered && (
                <span className="ml-auto flex items-center gap-1 text-xs font-semibold text-green-600 animate-scale-in">
                  <CheckCircle2 className="h-3 w-3" /> Registered
                </span>
              )}
            </div>
            <h3 className="relative mb-2 text-sm font-bold text-card-foreground">{event.title}</h3>
            <p className="relative mb-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">{event.description}</p>
            <div className="relative mb-4 flex flex-col gap-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3 text-rose-500" />{event.date} at {event.time}</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-pink-500" />{event.location}</span>
              <span className="flex items-center gap-1.5"><Users className="h-3 w-3 text-fuchsia-500" />{event.attendees}+ attending</span>
            </div>
            <div className="relative flex gap-2">
              <button
                onClick={() => toggleRegister(event.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  event.registered
                    ? "bg-green-500 text-white shadow-md shadow-green-500/20"
                    : "border border-rose-300/20 bg-rose-500/5 text-rose-600 hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-500 hover:text-white hover:border-transparent hover:shadow-md hover:shadow-rose-500/20"
                }`}
              >
                {event.registered ? <><CheckCircle2 className="h-3.5 w-3.5" /> Registered</> : <><Ticket className="h-3.5 w-3.5" /> Register</>}
              </button>
              <button
                onClick={() => { setSelectedEvent(event); setShowDetailModal(true) }}
                className="flex items-center justify-center rounded-xl border border-rose-200/30 px-3 py-2.5 text-muted-foreground transition-all duration-300 hover:border-rose-500 hover:text-rose-600 hover:bg-rose-500/5 hover:scale-110"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Create an event">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowCreateModal(false)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-rose-200/30 bg-background shadow-2xl shadow-rose-500/10 animate-bounce-in">
            {createSuccess ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/10 animate-rotate-in">
                  <CheckCircle2 className="h-10 w-10 text-rose-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Event Created!</h3>
                <p className="text-sm text-muted-foreground">Your event has been published and is now visible to all alumni members.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-rose-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 shadow-md">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Create Event</h3>
                      <p className="text-xs text-muted-foreground">Organize events for the alumni community</p>
                    </div>
                  </div>
                  <button onClick={() => setShowCreateModal(false)} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
                </div>
                <div className="flex flex-col gap-4 p-6">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Event Title</label>
                    <input value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className="w-full rounded-xl border border-rose-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 focus:shadow-lg focus:shadow-rose-500/5" placeholder="e.g., Alumni Tech Talk" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Date</label>
                      <input type="date" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} className="w-full rounded-xl border border-rose-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Time</label>
                      <input type="time" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} className="w-full rounded-xl border border-rose-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Location</label>
                    <input value={newEvent.location} onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} className="w-full rounded-xl border border-rose-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 focus:shadow-lg focus:shadow-rose-500/5" placeholder="e.g., VVIET Campus or Virtual (Zoom)" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Event Type</label>
                      <div className="flex flex-wrap gap-2">
                        {eventTypes.map((type) => (
                          <button key={type} onClick={() => setNewEvent({ ...newEvent, type })} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${newEvent.type === type ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md scale-105" : "border border-rose-200/30 text-muted-foreground hover:border-rose-500/30 hover:text-foreground"}`}>{type}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Mode</label>
                      <div className="flex gap-2">
                        {["In-Person", "Virtual", "Hybrid"].map((mode) => (
                          <button key={mode} onClick={() => setNewEvent({ ...newEvent, mode })} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${newEvent.mode === mode ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md scale-105" : "border border-rose-200/30 text-muted-foreground hover:border-rose-500/30 hover:text-foreground"}`}>{mode}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Description</label>
                    <textarea value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} rows={3} className="w-full rounded-xl border border-rose-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 resize-none focus:shadow-lg focus:shadow-rose-500/5" placeholder="Tell attendees what to expect..." />
                  </div>
                  <button onClick={handleCreateEvent} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/40 hover:scale-[1.02] active:scale-[0.98]">
                    <Send className="h-4 w-4" />Publish Event
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      {showDetailModal && selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Event details">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowDetailModal(false)} />
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-rose-200/30 bg-background shadow-2xl shadow-rose-500/10 animate-bounce-in">
            <div className="relative h-24 bg-gradient-to-r from-rose-500 to-pink-500">
              <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
              <button onClick={() => setShowDetailModal(false)} className="absolute top-3 right-3 rounded-full bg-white/20 p-2 text-white transition-all hover:bg-white/30 hover:rotate-90 duration-300"><X className="h-4 w-4" /></button>
              <div className="absolute top-4 left-4">
                <span className="rounded-lg bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{selectedEvent.type}</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground">{selectedEvent.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{selectedEvent.description}</p>
              <div className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-rose-500" />{selectedEvent.date}</span>
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-pink-500" />{selectedEvent.time}</span>
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-fuchsia-500" />{selectedEvent.location}</span>
                <span className="flex items-center gap-2">
                  {selectedEvent.mode === "Virtual" ? <Video className="h-4 w-4 text-purple-500" /> : <Globe className="h-4 w-4 text-rose-400" />}
                  {selectedEvent.mode}
                </span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-rose-400" />{selectedEvent.attendees}+ attending</span>
              </div>
              <button
                onClick={() => { toggleRegister(selectedEvent.id); setShowDetailModal(false) }}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] ${
                  selectedEvent.registered
                    ? "bg-green-500 text-white shadow-green-500/25"
                    : "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-500/25"
                }`}
              >
                {selectedEvent.registered ? <><CheckCircle2 className="h-4 w-4" /> Cancel Registration</> : <><Ticket className="h-4 w-4" /> Register for this Event</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
