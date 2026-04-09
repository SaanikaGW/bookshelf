'use client'

import { useSession } from '@clerk/nextjs'
import { useMemo } from 'react'
import { createClerkSupabaseClient } from './supabase'

export function useSupabase() {
  const { session } = useSession()

  return useMemo(
    () =>
      createClerkSupabaseClient(() =>
        session?.getToken({ template: 'supabase' }) ?? Promise.resolve(null)
      ),
    [session]
  )
}
