"use client"

import { Award, Quote, ExternalLink, Heart, Sparkles, X, Star, TrendingUp, Globe, BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const stories = [
  { name: "Deepika Kulkarni", batch: "2015", dept: "Computer Science", achievement: "Founded a $50M AI startup that is revolutionizing healthcare diagnostics across South Asia.", role: "CEO & Founder", company: "MedAI Labs", avatar: "DK", gradient: "from-amber-500 to-orange-500", quote: "VVIET gave me the foundation and the network to dream big. The mentors here shaped my entrepreneurial spirit.", likes: 245, impact: "50M+ lives impacted", location: "Bangalore, India", category: "Entrepreneurship" },
  { name: "Suresh Babu", batch: "2012", dept: "Mechanical", achievement: "Led the engineering team that designed critical components for India's Mars Orbiter Mission.", role: "Senior Scientist", company: "ISRO", avatar: "SB", gradient: "from-orange-500 to-red-500", quote: "The practical approach at VVIET prepared me for real-world engineering challenges at the highest level.", likes: 312, impact: "National pride", location: "Bangalore, India", category: "Research" },
  { name: "Fatima Sheikh", batch: "2018", dept: "Electronics & Communication", achievement: "Holds 12 patents in semiconductor design and leads chip architecture at a leading global firm.", role: "Principal Architect", company: "Intel", avatar: "FS", gradient: "from-amber-400 to-amber-600", quote: "The rigorous curriculum and supportive faculty at VVIET were instrumental in my career trajectory.", likes: 189, impact: "12 patents", location: "San Jose, USA", category: "Innovation" },
  { name: "Rajesh Patel", batch: "2016", dept: "Information Science", achievement: "Built open-source tools used by 2M+ developers worldwide and recognized as a Google Developer Expert.", role: "Staff Engineer", company: "GitHub", avatar: "RP", gradient: "from-yellow-500 to-amber-500", quote: "VVIET instilled in me a passion for open source and community-driven development.", likes: 278, impact: "2M+ developers", location: "San Francisco, USA", category: "Open Source" },
  { name: "Anita Kumari", batch: "2014", dept: "Civil", achievement: "Designed award-winning sustainable buildings across 5 countries, including LEED Platinum certified structures.", role: "Principal Architect", company: "Foster + Partners", avatar: "AK", gradient: "from-orange-400 to-amber-500", quote: "VVIET taught me that engineering is not just about structures, it's about creating sustainable futures.", likes: 156, impact: "5 countries", location: "London, UK", category: "Design" },
  { name: "Vivek Sharma", batch: "2017", dept: "MCA", achievement: "Co-founded a fintech unicorn that processes $2B+ in annual transactions and serves 10M users.", role: "CTO & Co-Founder", company: "PaySmart", avatar: "VS", gradient: "from-amber-500 to-yellow-500", quote: "The diverse community at VVIET helped me think beyond boundaries and build products at scale.", likes: 301, impact: "10M+ users", location: "Mumbai, India", category: "Entrepreneurship" },
]

const categories = ["All", "Entrepreneurship", "Research", "Innovation", "Open Source", "Design"]

export function StoriesPage() {
  const [likedStories, setLikedStories] = useState<Set<string>>(new Set())
  const [selectedStory, setSelectedStory] = useState<typeof stories[0] | null>(null)
  const [activeCategory, setActiveCategory] = useState("All")
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)

  const filtered = activeCategory === "All" ? stories : stories.filter(s => s.category === activeCategory)

  // Auto-rotate featured story
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setFeaturedIndex(prev => (prev + 1) % stories.length)
      }, 5000)
    }
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current) }
  }, [isAutoPlaying])

  const toggleLike = (name: string) => {
    setLikedStories((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name); else next.add(name)
      return next
    })
  }

  const featuredStory = stories[featuredIndex]

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(245, 158, 11, 0.4)" count={18} />
      <FloatingOrbs colors={["#f59e0b", "#f97316", "#eab308"]} />

      {/* Header Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-amber-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(249,115,22,0.05) 50%, rgba(234,179,8,0.08) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(245,158,11,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-500/20 animate-float-gentle">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Alumni Making a Global Impact</h2>
            <p className="text-sm text-muted-foreground">Celebrating the remarkable achievements of our alumni who are shaping industries worldwide.</p>
          </div>
        </div>
      </div>

      {/* Rotating Featured Story Spotlight */}
      <div
        className="relative mb-6 overflow-hidden rounded-2xl border border-amber-200/20 bg-card shadow-sm"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${featuredStory.gradient}`}>
          <div className="h-full bg-background/50 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Left: avatar & info */}
          <div className="flex flex-col items-center justify-center gap-4 border-r border-amber-200/10 p-6 lg:col-span-2 lg:p-8">
            <div className={`flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${featuredStory.gradient} text-2xl font-bold text-white shadow-xl transition-all duration-700 animate-scale-in`} key={featuredIndex}>
              {featuredStory.avatar}
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-card-foreground">{featuredStory.name}</h3>
              <p className="text-sm font-medium text-amber-600">{featuredStory.role}</p>
              <p className="text-xs text-muted-foreground">{featuredStory.company}</p>
              <div className="mt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Globe className="h-3 w-3" /> {featuredStory.location}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600">{featuredStory.dept}</span>
              <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-600">Batch {featuredStory.batch}</span>
            </div>
          </div>
          {/* Right: content */}
          <div className="flex flex-col justify-center p-6 lg:col-span-3 lg:p-8" key={`content-${featuredIndex}`}>
            <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 animate-slide-in-left">
              <Star className="h-3 w-3 fill-current" /> Spotlight Story
            </div>
            <div className="mb-4 flex items-start gap-2 rounded-xl bg-amber-500/5 p-4 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <p className="text-sm font-medium leading-relaxed text-card-foreground">{featuredStory.achievement}</p>
            </div>
            <div className="relative mb-4 pl-4 border-l-2 border-amber-400/30 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <Quote className="absolute -left-2 -top-1 h-5 w-5 text-amber-400/40" />
              <p className="text-sm italic leading-relaxed text-muted-foreground">{featuredStory.quote}</p>
            </div>
            <div className="flex items-center gap-4 animate-slide-up" style={{ animationDelay: "300ms" }}>
              <span className="flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600"><TrendingUp className="h-3 w-3" />{featuredStory.impact}</span>
              <button
                onClick={() => toggleLike(featuredStory.name)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 ${likedStories.has(featuredStory.name) ? "bg-orange-500/10 text-orange-600" : "text-muted-foreground hover:text-orange-600"}`}
              >
                <Heart className={`h-3.5 w-3.5 transition-all duration-300 ${likedStories.has(featuredStory.name) ? "fill-current scale-125" : ""}`} />
                {featuredStory.likes + (likedStories.has(featuredStory.name) ? 1 : 0)}
              </button>
              <button onClick={() => setSelectedStory(featuredStory)} className="flex items-center gap-1 text-xs font-medium text-amber-600 transition-all hover:text-amber-700 hover:scale-105">
                Read Full Story <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
        {/* Navigation dots & arrows */}
        <div className="flex items-center justify-center gap-3 border-t border-amber-200/10 px-6 py-3">
          <button onClick={() => setFeaturedIndex(prev => prev === 0 ? stories.length - 1 : prev - 1)} className="rounded-full p-1 text-muted-foreground transition-all hover:text-foreground hover:bg-amber-500/10"><ChevronLeft className="h-4 w-4" /></button>
          <div className="flex gap-1.5">
            {stories.map((_, i) => (
              <button key={i} onClick={() => setFeaturedIndex(i)} className={`h-2 rounded-full transition-all duration-500 ${i === featuredIndex ? "w-6 bg-gradient-to-r from-amber-500 to-orange-500" : "w-2 bg-amber-300/30 hover:bg-amber-400/50"}`} aria-label={`Go to story ${i + 1}`} />
            ))}
          </div>
          <button onClick={() => setFeaturedIndex(prev => (prev + 1) % stories.length)} className="rounded-full p-1 text-muted-foreground transition-all hover:text-foreground hover:bg-amber-500/10"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>

      {/* Category filter */}
      <div className="relative mb-4 flex items-center gap-3 overflow-x-auto pb-2">
        <h3 className="shrink-0 text-base font-bold text-foreground">All Stories</h3>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${activeCategory === cat ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md" : "border border-amber-200/20 text-muted-foreground hover:border-amber-400/30 hover:text-foreground"}`}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((story, i) => (
          <div
            key={story.name}
            className="group relative overflow-hidden rounded-2xl border border-amber-200/20 bg-card p-6 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-3 hover:border-amber-400/30 animate-stagger-in"
            style={{ animationDelay: `${(i + 1) * 100}ms` }}
          >
            {/* Top accent line that expands on hover */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${story.gradient} opacity-60 transition-all duration-500 group-hover:opacity-100 group-hover:h-1.5`} />

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(245,158,11,0.05) 0%, transparent 70%)" }} />

            <Quote className="absolute top-6 right-5 h-8 w-8 text-amber-500/10 transition-all duration-500 group-hover:text-amber-500/20 group-hover:scale-110" />

            <div className="relative mb-4 flex items-center gap-3">
              <div className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${story.gradient} text-sm font-bold text-white shadow-md transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:rotate-3`}>
                {story.avatar}
              </div>
              <div>
                <h3 className="font-bold text-card-foreground">{story.name}</h3>
                <p className="text-sm text-amber-600">{story.role}, {story.company}</p>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-muted-foreground">{story.dept} -- Batch of {story.batch}</p>
                  <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-600">{story.category}</span>
                </div>
              </div>
            </div>

            <div className="relative mb-3 flex items-start gap-2 rounded-xl p-3 transition-all duration-300 group-hover:scale-[1.01]" style={{ background: "rgba(245,158,11,0.06)" }}>
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className="text-sm font-medium leading-relaxed text-card-foreground">{story.achievement}</p>
            </div>

            <p className="relative mb-3 text-sm italic leading-relaxed text-muted-foreground line-clamp-2">&ldquo;{story.quote}&rdquo;</p>

            <div className="relative mb-3 flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-lg bg-green-500/10 px-2.5 py-1 text-xs font-semibold text-green-600"><TrendingUp className="h-3 w-3" />{story.impact}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Globe className="h-3 w-3" />{story.location}</span>
            </div>

            <div className="relative flex items-center justify-between">
              <button
                onClick={() => toggleLike(story.name)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 ${
                  likedStories.has(story.name) ? "bg-orange-500/10 text-orange-600" : "text-muted-foreground hover:text-orange-600"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 transition-all duration-500 ${likedStories.has(story.name) ? "fill-current scale-125" : ""}`} />
                {story.likes + (likedStories.has(story.name) ? 1 : 0)}
              </button>
              <button onClick={() => setSelectedStory(story)} className="flex items-center gap-1 text-xs font-medium text-amber-600 transition-all duration-300 hover:text-amber-700 hover:scale-105 hover:gap-2">
                Read Full Story <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Story Detail Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Full success story">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedStory(null)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-200/30 bg-background shadow-2xl shadow-amber-500/10 animate-bounce-in">
            <div className={`relative h-28 bg-gradient-to-r ${selectedStory.gradient}`}>
              <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
              <button onClick={() => setSelectedStory(null)} className="absolute top-3 right-3 rounded-full bg-white/20 p-2 text-white transition-all hover:bg-white/30 hover:rotate-90 duration-300"><X className="h-5 w-5" /></button>
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background to-transparent" />
            </div>
            <div className="relative -mt-10 px-6 pb-6">
              <div className={`mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedStory.gradient} text-xl font-bold text-white shadow-xl border-4 border-background animate-scale-in`}>
                {selectedStory.avatar}
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{selectedStory.name}</h3>
                  <p className="text-sm font-medium text-amber-600">{selectedStory.role} at {selectedStory.company}</p>
                  <p className="text-xs text-muted-foreground">{selectedStory.dept} -- Batch of {selectedStory.batch}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600">{selectedStory.category}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><Globe className="h-3 w-3" />{selectedStory.location}</span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-500/5 p-4">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-sm font-medium leading-relaxed text-card-foreground">{selectedStory.achievement}</p>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600"><TrendingUp className="h-3 w-3" />{selectedStory.impact}</span>
              </div>

              <div className="mt-4 border-l-2 border-amber-400/30 pl-4">
                <Quote className="mb-1 h-5 w-5 text-amber-400/40" />
                <p className="text-sm italic leading-relaxed text-muted-foreground">&ldquo;{selectedStory.quote}&rdquo;</p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => toggleLike(selectedStory.name)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    likedStories.has(selectedStory.name) ? "bg-orange-500/10 text-orange-600" : "border border-amber-200/20 text-muted-foreground hover:text-orange-600"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${likedStories.has(selectedStory.name) ? "fill-current" : ""}`} />
                  {selectedStory.likes + (likedStories.has(selectedStory.name) ? 1 : 0)} likes
                </button>
                <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-amber-500/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <BookOpen className="h-4 w-4" /> Inspire Others
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
