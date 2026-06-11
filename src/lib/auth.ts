import supabase from './supabaseClient'
import supabaseAdmin from './supabaseServer'
import type { User } from './database.types'

export async function getUserById(id: string): Promise<User | null> {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('id', id)
    .limit(1)
    .single()

  if (error) return null
  return data as User
}

export async function isAdmin(userId: string): Promise<boolean> {
  const user = await getUserById(userId)
  return !!user && (user.role === 'admin' || user.role === 'administrator')
}

export async function findOrCreateUserByEmail(email: string, attrs: Partial<User> = {}): Promise<User> {
  const { data } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('email', email)
    .limit(1)
    .single()

  if (data) return data as User

  const { data: created } = await supabaseAdmin
    .from('users')
    .insert([{ email, ...attrs }])
    .select()
    .limit(1)
    .single()

  return created as User
}

export default {
  getUserById,
  isAdmin,
  findOrCreateUserByEmail,
}
