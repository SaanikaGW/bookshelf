import { supabase } from './supabase'

export type Favorite = {
  user_id: string
  title: string
  author: string
  cover_url: string | null
  ol_key: string
  created_at: string
}

export async function getFavorites(userId: string): Promise<Favorite[]> {
  const { data, error } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function addFavorite(
  favorite: Omit<Favorite, 'created_at'>
): Promise<void> {
  const { error } = await supabase.from('favorites').insert(favorite)
  if (error) throw error
}

export async function removeFavorite(userId: string, olKey: string): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('ol_key', olKey)

  if (error) throw error
}

export async function isFavorited(userId: string, olKey: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('favorites')
    .select('ol_key')
    .eq('user_id', userId)
    .eq('ol_key', olKey)
    .maybeSingle()

  if (error) throw error
  return data !== null
}
