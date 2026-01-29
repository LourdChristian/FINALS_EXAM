import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import CategoryButton from './components/CategoryButton'
import Pagination from './components/Pagination'

function App() {
  const API_URL = 'https://api.unsplash.com/search/photos'
  const IMAGES_PER_PAGE = 24

  const [query, setQuery] = useState('')
  const [images, setImages] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(1)

  const inputRef = useRef(null)
  const collectionsRef = useRef(null)

  const totalPages = Math.max(1, Math.ceil(totalResults / IMAGES_PER_PAGE))

  const collections = [
    {
      title: 'Calm Study',
      description: 'Focus-friendly desks, books, and soft light.',
      tags: ['STUDY DESK MINIMAL'],
    },
    {
      title: 'Smart Work',
      description: 'Modern tech, product shots, and sleek setups.',
      tags: ['TECHNOLOGY WORKSPACE'],
    },
    {
      title: 'Urban Lines',
      description: 'Clean architecture with sharp geometry.',
      tags: ['MODERN ARCHITECTURE FACADE'],
    },
    {
      title: 'Green Escape',
      description: 'Nature scenes to reset the mood.',
      tags: ['FOREST LANDSCAPE'],
    },
  ]

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSearch = async (forcedQuery, page = 1) => {
    const searchQuery = forcedQuery ?? query
    if (!searchQuery) return

    try {
      const { data } = await axios.get(
        `${API_URL}?query=${searchQuery}&page=${page}&per_page=${IMAGES_PER_PAGE}`,
        {
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_API_KEY}`,
          },
        }
      )
      setImages(data.results)
      setTotalResults(data.total)
      setCurrentPage(page)
    } catch (error) {
      console.error(error)
    }
  }

  const handlePageChange = async (page) => {
    if (page < 1 || page > totalPages) return
    await handleSearch(query, page)
    collectionsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCollectionClick = async (title) => {
    setQuery(title)
    await handleSearch(title, 1)
    collectionsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050b18] via-[#07172a] to-[#03101f] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-10">

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-400 text-black flex items-center justify-center font-semibold">
              UG
            </div>
            <div>
              <p className="text-xs tracking-widest text-white/60">UNSPLASH GALLERY</p>
              <p className="text-lg font-medium">Lourd Bauto</p>
            </div>
          </div>

          <button
            onClick={() =>
              collectionsRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-4 py-2 rounded-full border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black transition"
          >
            Collections
          </button>
        </div>

        <div className="flex gap-8">
          <div className="flex-1 rounded-[32px] bg-gradient-to-br from-[#0e2236] to-[#070f1e] px-12 py-10 border border-white/10">
            <p className="text-[11px] tracking-[0.35em] text-emerald-400 mb-4">
              CURATED SEARCH
            </p>
            <h1 className="text-4xl font-semibold leading-tight max-w-3xl">
              Find the mood. Build the board.
            </h1>
            <p className="text-slate-400 mt-4 max-w-3xl">
              Explore premium imagery with a clean, fintech-inspired experience.
              Search by theme, vibe, or subject and curate the visuals you need.
            </p>
          </div>

          <div className="w-[300px] rounded-[32px] bg-gradient-to-br from-[#0e2236] to-[#070f1e] px-8 py-8 border border-white/10">
            <p className="text-xs tracking-widest text-slate-400 mb-5">
              INSIGHT
            </p>
            <p className="text-4xl font-semibold">{IMAGES_PER_PAGE}</p>
            <p className="text-slate-400 text-sm mt-1">
              Images per search
            </p>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-sm font-medium">Unsplash</p>
              <p className="text-xs text-slate-400">Trusted provider</p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] bg-gradient-to-br from-[#0e2236] to-[#070f1e] px-10 py-8 border border-white/10">
          <p className="text-xs tracking-widest text-white/40 mb-4">SEARCH</p>

          <div className="flex gap-4 mb-6">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Student & School"
              className="flex-1 bg-[#050b18] rounded-full px-6 py-4 text-white placeholder-white/40 focus:outline-none"
            />
            <button
              onClick={() => handleSearch()}
              className="px-8 py-4 rounded-full bg-emerald-400 text-black font-medium"
            >
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mb-4">
            {['Student & School','Technology','Architecture','Nature','Food','Travel','Minimal','Fitness'].map(tag => (
              <CategoryButton
                key={tag}
                label={tag}
                onClick={() => {
                  setQuery(tag)
                  handleSearch(tag, 1)
                }}
              />
            ))}
          </div>

          <div className="flex justify-between text-sm text-white/40">
            <span>{totalResults} results</span>
            <span>Page {currentPage}</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 bg-[#001122] p-6 rounded-xl">
          {images.map(img => (
            <div key={img.id} className="rounded-3xl overflow-hidden aspect-square">
              <img
                src={img.urls.small}
                alt={img.alt_description || ''}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>

        <section
          ref={collectionsRef}
          className="bg-[#0f1a2b] rounded-2xl p-8 border border-white/10"
        >
          <div className="flex justify-between mb-8 items-center">
            <div>
              <p className="text-xs tracking-widest text-white/50 uppercase mb-1">
                Collections
              </p>
              <h2 className="text-xl font-semibold">Curated starting points</h2>
            </div>
            <p className="text-xs text-white/50">Click a card to search instantly.</p>
          </div>

          <div className="flex gap-6 mb-8">
            {collections.map((c, i) => (
              <div
                key={i}
                onClick={() => handleCollectionClick(c.title)}
                className="flex-1 max-w-xs bg-[#152438] rounded-xl p-6 cursor-pointer border border-white/10 hover:border-emerald-400 hover:scale-[1.03] transition duration-300 ease-out"
              >
                <h3 className="font-semibold mb-1">{c.title}</h3>
                <p className="text-sm text-white/60 mb-3">{c.description}</p>
                <p className="text-emerald-400 text-sm font-mono tracking-wide uppercase">
                  {c.tags.join(' ')}
                </p>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>

      </div>
    </div>
  )
}

export default App
