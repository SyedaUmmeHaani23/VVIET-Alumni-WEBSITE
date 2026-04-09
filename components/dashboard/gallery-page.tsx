"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { X, ChevronLeft, ChevronRight, ImageIcon, Upload, Heart, Camera, Eye, Download, Grid3X3, LayoutGrid, ZoomIn, Sparkles, CheckCircle2, Plus, Calendar, Tag } from "lucide-react"
import { FloatingParticles, FloatingOrbs } from "./floating-particles"

const galleryImages = [
  { id: "1", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20vviet-rkHDXCIyPRt8qDDAs9odyzZYFGpwKa.png", alt: "VVIET Convocation Ceremony 2025", category: "Events", year: "2025", likes: 234, views: 1023, photographer: "Media Club" },
  { id: "2", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%20vviet-6CWzztSXxxL6DKVyKlhYNPzNppVlKn.png", alt: "VVIET Award Ceremony - Distinguished Alumni", category: "Events", year: "2025", likes: 189, views: 890, photographer: "Event Team" },
  { id: "3", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20vviet-m0nqdHyKeIVn5EFnogrKAQEvQAKC7g.jpg", alt: "Faculty Development Workshop", category: "Campus", year: "2025", likes: 134, views: 567, photographer: "Alumni Office" },
  { id: "4", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%20vvviet-KnDbgoeM4BzeEkyESntCm9uAjeTLlE.jpg", alt: "Drone Acharya - Technical Event", category: "Events", year: "2025", likes: 156, views: 423, photographer: "Tech Club" },
  { id: "5", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5%20vviet-UO8I5eNpsBu8wZ5IOgpK30lRNsJGUD.png", alt: "Alumni Meet 2025 - Group Photo", category: "Reunion", year: "2025", likes: 201, views: 678, photographer: "Alumni Office" },
  { id: "6", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6%20vviet-83Rcb2sBlQsViBbdf2X8wmfyO8JxQ1.jpeg", alt: "VVIET Campus - Courtyard & Buildings", category: "Campus", year: "2025", likes: 167, views: 512, photographer: "Media Club" },
  { id: "7", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20vviet-rkHDXCIyPRt8qDDAs9odyzZYFGpwKa.png", alt: "Graduation Day Batch 2024", category: "Cultural", year: "2024", likes: 89, views: 342, photographer: "Event Team" },
  { id: "8", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5%20vviet-UO8I5eNpsBu8wZ5IOgpK30lRNsJGUD.png", alt: "Annual Alumni Reunion Group Photo", category: "Reunion", year: "2024", likes: 178, views: 456, photographer: "Alumni Office" },
  { id: "9", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%20vviet-6CWzztSXxxL6DKVyKlhYNPzNppVlKn.png", alt: "Top Achievers Felicitation", category: "Cultural", year: "2024", likes: 145, views: 389, photographer: "Media Club" },
  { id: "10", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%20vvviet-KnDbgoeM4BzeEkyESntCm9uAjeTLlE.jpg", alt: "Technical Seminar Series", category: "Events", year: "2024", likes: 98, views: 267, photographer: "Tech Club" },
  { id: "11", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20vviet-m0nqdHyKeIVn5EFnogrKAQEvQAKC7g.jpg", alt: "Workshop on Emerging Technologies", category: "Campus", year: "2024", likes: 112, views: 345, photographer: "IT Department" },
  { id: "12", src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6%20vviet-83Rcb2sBlQsViBbdf2X8wmfyO8JxQ1.jpeg", alt: "VVIET Campus Panoramic View", category: "Campus", year: "2024", likes: 67, views: 198, photographer: "Media Club" },
]

const categories = ["All", "Campus", "Reunion", "Events", "Sports", "Cultural"]
const years = ["All Years", "2025", "2024"]

const categoryGradients: Record<string, string> = {
  All: "from-violet-500 to-indigo-500",
  Campus: "from-indigo-500 to-blue-500",
  Reunion: "from-violet-500 to-purple-500",
  Events: "from-purple-500 to-indigo-500",
  Sports: "from-blue-500 to-violet-500",
  Cultural: "from-indigo-500 to-violet-500",
}

const categoryIcons: Record<string, string> = {
  Campus: "Campus",
  Reunion: "Reunion",
  Events: "Events",
  Sports: "Sports",
  Cultural: "Cultural",
}

// Floating hearts animation on like
function FloatingHearts({ show }: { show: boolean }) {
  if (!show) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-float-heart"
          style={{
            left: `${20 + Math.random() * 60}%`,
            bottom: "30%",
            animationDelay: `${i * 100}ms`,
            animationDuration: `${800 + Math.random() * 400}ms`,
          }}
        >
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
        </div>
      ))}
    </div>
  )
}

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeYear, setActiveYear] = useState("All Years")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [likedImages, setLikedImages] = useState<Set<string>>(new Set())
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid")
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [heartBurst, setHeartBurst] = useState<string | null>(null)
  const [zoomedIn, setZoomedIn] = useState(false)
  const lightboxRef = useRef<HTMLDivElement>(null)

  // Upload form state
  const [uploadForm, setUploadForm] = useState({ title: "", category: "Campus", year: "2025", photographer: "" })

  const filtered = galleryImages.filter((img) => {
    const matchCat = activeCategory === "All" || img.category === activeCategory
    const matchYear = activeYear === "All Years" || img.year === activeYear
    return matchCat && matchYear
  })

  const handlePrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setZoomedIn(false)
      setLightboxIndex(lightboxIndex === 0 ? filtered.length - 1 : lightboxIndex - 1)
    }
  }, [lightboxIndex, filtered.length])

  const handleNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setZoomedIn(false)
      setLightboxIndex(lightboxIndex === filtered.length - 1 ? 0 : lightboxIndex + 1)
    }
  }, [lightboxIndex, filtered.length])

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === "ArrowLeft") handlePrev()
      else if (e.key === "ArrowRight") handleNext()
      else if (e.key === "Escape") { setLightboxIndex(null); setZoomedIn(false) }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lightboxIndex, handlePrev, handleNext])

  const toggleLike = (id: string) => {
    setLikedImages((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
        setHeartBurst(id)
        setTimeout(() => setHeartBurst(null), 1000)
      }
      return next
    })
  }

  const handleUploadSubmit = () => {
    setUploadSuccess(true)
    setTimeout(() => {
      setUploadSuccess(false)
      setShowUploadModal(false)
      setUploadForm({ title: "", category: "Campus", year: "2025", photographer: "" })
    }, 2500)
  }

  const totalLikes = filtered.reduce((sum, img) => sum + img.likes + (likedImages.has(img.id) ? 1 : 0), 0)
  const totalViews = filtered.reduce((sum, img) => sum + img.views, 0)

  // Masonry heights for visual interest
  const getMasonryHeight = (index: number) => {
    const heights = ["aspect-square", "aspect-[4/5]", "aspect-video", "aspect-[3/4]", "aspect-square", "aspect-[4/5]"]
    return heights[index % heights.length]
  }

  return (
    <div className="relative animate-page-enter">
      <FloatingParticles color="rgba(139, 92, 246, 0.3)" count={16} />
      <FloatingOrbs colors={["#8b5cf6", "#6366f1", "#a855f7"]} />

      {/* Header */}
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-violet-200/30 p-6" style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(99,102,241,0.05) 50%, rgba(168,85,247,0.06) 100%)" }}>
        <div className="absolute inset-0 animate-shimmer" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.06) 50%, transparent 100%)", backgroundSize: "200% 100%" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-lg shadow-violet-500/20 animate-float-gentle">
              <Camera className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Photo Gallery</h2>
              <p className="text-sm text-muted-foreground">Campus memories and cherished moments through the years.</p>
            </div>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-[1.04] active:scale-[0.98]"
          >
            <Upload className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            Upload Photos
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="relative mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total Photos", value: filtered.length.toString(), icon: ImageIcon, gradient: "from-violet-500 to-indigo-500", shadow: "shadow-violet-500/20" },
          { label: "Total Likes", value: totalLikes.toLocaleString(), icon: Heart, gradient: "from-pink-500 to-rose-500", shadow: "shadow-pink-500/20" },
          { label: "Total Views", value: totalViews.toLocaleString(), icon: Eye, gradient: "from-indigo-500 to-blue-500", shadow: "shadow-indigo-500/20" },
          { label: "Categories", value: (categories.length - 1).toString(), icon: Tag, gradient: "from-purple-500 to-violet-500", shadow: "shadow-purple-500/20" },
        ].map((stat, i) => (
          <div key={stat.label} className="group flex items-center gap-3 rounded-2xl border border-violet-200/20 bg-card p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:-translate-y-2 hover:border-violet-400/30 hover-tilt animate-stagger-in" style={{ animationDelay: `${i * 100}ms` }}>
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

      {/* Filter Bar */}
      <div className="relative mb-6 flex flex-col gap-4">
        {/* Category Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-300 hover:scale-[1.05] ${
                  activeCategory === cat
                    ? `bg-gradient-to-r ${categoryGradients[cat]} text-white shadow-md shadow-violet-500/20`
                    : "border border-violet-200/20 bg-card text-muted-foreground hover:border-violet-400/30 hover:text-foreground"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-xs opacity-70">
                    {galleryImages.filter(img => img.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {/* Year Filter */}
            <div className="flex gap-1.5">
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => setActiveYear(year)}
                  className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                    activeYear === year
                      ? "bg-violet-500/10 text-violet-600"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Calendar className="h-3 w-3" />{year}
                </button>
              ))}
            </div>
            {/* View Mode Toggle */}
            <div className="flex rounded-lg border border-violet-200/20 bg-card p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md p-1.5 transition-all duration-300 ${viewMode === "grid" ? "bg-violet-500/10 text-violet-600" : "text-muted-foreground hover:text-foreground"}`}
                aria-label="Grid view"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("masonry")}
                className={`rounded-md p-1.5 transition-all duration-300 ${viewMode === "masonry" ? "bg-violet-500/10 text-violet-600" : "text-muted-foreground hover:text-foreground"}`}
                aria-label="Masonry view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className={`relative ${
        viewMode === "masonry"
          ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid"
          : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      }`}>
        {filtered.map((image, i) => (
          <div
            key={image.id}
            className={`group relative overflow-hidden rounded-2xl border border-violet-200/20 bg-card shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-2 hover:border-violet-400/30 animate-stagger-in ${
              viewMode === "masonry" ? getMasonryHeight(i) : "aspect-video"
            }`}
            style={{ animationDelay: `${i * 60}ms` }}
            onMouseEnter={() => setHoveredCard(image.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated top accent line */}
            <div className={`absolute top-0 left-0 z-10 h-[2px] bg-gradient-to-r ${categoryGradients[image.category] || "from-violet-500 to-indigo-500"} transition-all duration-700 ease-out ${hoveredCard === image.id ? "right-0" : "right-full"}`} />

            {/* Image with parallax zoom */}
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              crossOrigin="anonymous"
              loading="lazy"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />

            {/* Floating hearts burst */}
            <FloatingHearts show={heartBurst === image.id} />

            {/* Zoom icon top-right */}
            <div className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i) }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/30 hover:scale-110"
                aria-label={`View ${image.alt} full size`}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            {/* Category badge top-left */}
            <div className="absolute top-3 left-3 z-10 opacity-0 transition-all duration-500 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
              <span className={`inline-block rounded-lg bg-gradient-to-r ${categoryGradients[image.category] || "from-violet-500 to-indigo-500"} px-2.5 py-1 text-xs font-semibold text-white shadow-md`}>
                {image.category}
              </span>
            </div>

            {/* Bottom info section - slides up on hover */}
            <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full p-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-bold text-white">{image.alt}</p>
                  <p className="mt-0.5 text-xs text-white/60">{image.photographer} -- {image.year}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLike(image.id) }}
                    className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-all duration-300 hover:scale-110 ${
                      likedImages.has(image.id) ? "bg-rose-500/20 text-rose-400" : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                    aria-label={likedImages.has(image.id) ? "Unlike" : "Like"}
                  >
                    <Heart className={`h-3.5 w-3.5 transition-all duration-300 ${likedImages.has(image.id) ? "fill-current scale-125" : ""}`} />
                    {image.likes + (likedImages.has(image.id) ? 1 : 0)}
                  </button>
                  <span className="flex items-center gap-1 text-xs text-white/60">
                    <Eye className="h-3 w-3" />{image.views}
                  </span>
                </div>
              </div>
            </div>

            {/* Clickable overlay for lightbox */}
            <button
              onClick={() => setLightboxIndex(i)}
              className="absolute inset-0 z-[5] cursor-pointer"
              aria-label={`Open ${image.alt} in lightbox`}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-violet-200/20 bg-card py-16 text-center animate-scale-in">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10">
            <ImageIcon className="h-8 w-8 text-violet-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">No photos found</h3>
            <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters or upload new photos.</p>
          </div>
          <button
            onClick={() => { setActiveCategory("All"); setActiveYear("All Years") }}
            className="rounded-xl bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-600 transition-all hover:bg-violet-500/20"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-foreground/95 backdrop-blur-xl animate-fade-in"
          onClick={() => { setLightboxIndex(null); setZoomedIn(false) }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close button */}
          <button
            onClick={() => { setLightboxIndex(null); setZoomedIn(false) }}
            className="absolute top-4 right-4 z-20 rounded-full bg-white/10 p-2.5 text-white transition-all duration-300 hover:bg-white/20 hover:rotate-90"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Nav: Previous */}
          <button
            onClick={(e) => { e.stopPropagation(); handlePrev() }}
            className="absolute left-4 z-20 rounded-full bg-white/10 p-3 text-white transition-all duration-300 hover:bg-white/20 hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Nav: Next */}
          <button
            onClick={(e) => { e.stopPropagation(); handleNext() }}
            className="absolute right-4 z-20 rounded-full bg-white/10 p-3 text-white transition-all duration-300 hover:bg-white/20 hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-h-[85vh] max-w-[90vw] animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className={`max-h-[75vh] rounded-2xl object-contain shadow-2xl shadow-violet-500/20 transition-transform duration-500 cursor-zoom-in ${zoomedIn ? "scale-150 cursor-zoom-out" : ""}`}
              crossOrigin="anonymous"
              onClick={() => setZoomedIn(!zoomedIn)}
            />

            {/* Info bar below image */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-white/5 px-5 py-3 backdrop-blur-sm">
              <div>
                <p className="text-sm font-bold text-white">{filtered[lightboxIndex].alt}</p>
                <p className="text-xs text-white/50">{filtered[lightboxIndex].photographer} -- {filtered[lightboxIndex].category} -- {filtered[lightboxIndex].year}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleLike(filtered[lightboxIndex].id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    likedImages.has(filtered[lightboxIndex].id) ? "bg-rose-500/20 text-rose-400" : "bg-white/10 text-white/70 hover:text-white"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${likedImages.has(filtered[lightboxIndex].id) ? "fill-current" : ""}`} />
                  {filtered[lightboxIndex].likes + (likedImages.has(filtered[lightboxIndex].id) ? 1 : 0)}
                </button>
                <span className="flex items-center gap-1 text-xs text-white/40">
                  <Eye className="h-3.5 w-3.5" />{filtered[lightboxIndex].views}
                </span>
                <button className="rounded-lg bg-white/10 p-1.5 text-white/70 transition-all hover:bg-white/20 hover:text-white" aria-label="Download image">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image counter */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {filtered.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => { setLightboxIndex(idx); setZoomedIn(false) }}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === lightboxIndex ? "w-6 bg-gradient-to-r from-violet-500 to-indigo-500" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Upload photos">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in" onClick={() => setShowUploadModal(false)} />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-violet-200/30 bg-background shadow-2xl shadow-violet-500/10 animate-bounce-in">
            {uploadSuccess ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center animate-scale-in">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 animate-rotate-in">
                  <CheckCircle2 className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Upload Successful!</h3>
                <p className="text-sm text-muted-foreground">Your photos have been submitted for review. They will appear in the gallery once approved.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-violet-200/20 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-md">
                      <Upload className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Upload Photos</h3>
                      <p className="text-xs text-muted-foreground">Share your VVIET memories</p>
                    </div>
                  </div>
                  <button onClick={() => setShowUploadModal(false)} className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:rotate-90 duration-300">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex flex-col gap-5 p-6">
                  {/* Drop zone */}
                  <div className="group flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-violet-300/30 bg-violet-500/[0.02] py-10 transition-all duration-300 hover:border-violet-500/50 hover:bg-violet-500/5 cursor-pointer">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-violet-500/20">
                      <Plus className="h-6 w-6 text-violet-500" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground">Drop photos here or click to browse</p>
                      <p className="mt-1 text-xs text-muted-foreground">JPG, PNG up to 10MB each</p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Photo Title</label>
                    <input
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                      className="w-full rounded-xl border border-violet-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:shadow-lg focus:shadow-violet-500/5"
                      placeholder="e.g., Campus Sunset View"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Category</label>
                      <select
                        value={uploadForm.category}
                        onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                        className="w-full rounded-xl border border-violet-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        {categories.filter(c => c !== "All").map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-foreground">Year</label>
                      <select
                        value={uploadForm.year}
                        onChange={(e) => setUploadForm({ ...uploadForm, year: e.target.value })}
                        className="w-full rounded-xl border border-violet-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">Photographer / Credit</label>
                    <input
                      value={uploadForm.photographer}
                      onChange={(e) => setUploadForm({ ...uploadForm, photographer: e.target.value })}
                      className="w-full rounded-xl border border-violet-200/30 bg-muted/30 px-4 py-2.5 text-sm text-foreground outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:shadow-lg focus:shadow-violet-500/5"
                      placeholder="Your name or club name"
                    />
                  </div>

                  <button
                    onClick={handleUploadSubmit}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Sparkles className="h-4 w-4" />Upload Photos
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
