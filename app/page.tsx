'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSupabase } from '@/lib/useSupabase'
import BookCard from './components/BookCard'
import type { Favorite } from '@/lib/favorites'

export default function Home() {
  const supabase = useSupabase()
  const [books, setBooks] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('favorites')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setBooks(data ?? [])
        setLoading(false)
      })
  }, [supabase])

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      {/* Hero */}
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Class collection
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Our Bookshelf
          </h1>
        </div>
        <Link
          href="/search"
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          + Add a book
        </Link>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="h-52 w-full animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          ))}
        </div>
      ) : books.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <p className="text-2xl">📚</p>
          <p className="text-sm text-zinc-500">No books yet. Be the first to add one!</p>
          <Link
            href="/search"
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Search books
          </Link>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-zinc-400">
            {books.length} book{books.length !== 1 ? 's' : ''} saved
          </p>
          <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {books.map((book) => (
              <BookCard
                key={`${book.ol_key}-${book.user_id}`}
                title={book.title}
                author={book.author}
                coverUrl={book.cover_url}
              />
            ))}
          </div>
        </>
      )}
    </main>
  )
}
