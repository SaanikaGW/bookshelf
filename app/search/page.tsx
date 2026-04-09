'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { useSupabase } from '@/lib/useSupabase'
import BookCard from '../components/BookCard'

type Book = {
  key: string
  title: string
  author_name?: string[]
  cover_i?: number
}

export default function SearchPage() {
  const { user } = useUser()
  const supabase = useSupabase()
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState<Record<string, boolean>>({})

  async function search() {
    if (!query.trim()) return
    setLoading(true)
    setBooks([])
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
    )
    const data = await res.json()
    setBooks(data.docs ?? [])
    setLoading(false)
  }

  async function saveFavorite(book: Book) {
    if (!user || saved[book.key]) return
    const coverUrl = book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null

    const { error } = await supabase.from('favorites').insert({
      user_id: user.id,
      title: book.title,
      author: book.author_name?.[0] ?? 'Unknown',
      cover_url: coverUrl,
      ol_key: book.key,
    })

    if (!error) setSaved((s) => ({ ...s, [book.key]: true }))
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
          Open Library
        </p>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Find a Book
        </h1>

        <div className="flex max-w-xl gap-2">
          <input
            className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm placeholder-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:placeholder-zinc-600"
            placeholder="Search by title, author, or ISBN..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()}
          />
          <button
            onClick={search}
            disabled={loading}
            className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="h-52 w-full animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          ))}
        </div>
      )}

      {!loading && books.length > 0 && (
        <>
          <p className="mb-6 text-sm text-zinc-400">{books.length} results — click a book to save it</p>
          <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {books.map((book) => (
              <BookCard
                key={book.key}
                title={book.title}
                author={book.author_name?.[0] ?? 'Unknown'}
                coverUrl={
                  book.cover_i
                    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                    : null
                }
                onClick={() => saveFavorite(book)}
                badge={saved[book.key] ? 'Saved' : undefined}
              />
            ))}
          </div>
        </>
      )}
    </main>
  )
}
