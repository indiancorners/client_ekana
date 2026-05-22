'use server'

import { createClient } from '@/lib/supabase'

export async function submitWaitlist(formData: FormData) {
  const supabase = createClient()

  const { error } = await supabase.from('waitlist').insert({
    name: formData.get('name') as string,
    phone: formData.get('phone') as string,
    email: (formData.get('email') as string) || null,
    role: formData.get('role') as string,
    temple_name: (formData.get('temple') as string) || null,
    city: (formData.get('city') as string) || null,
  })

  if (error) return { success: false, error: error.message }
  return { success: true }
}

export async function submitPilotSubscriber(formData: FormData) {
  const supabase = createClient()

  const { error } = await supabase.from('pilot_subscribers').insert({
    email: formData.get('email') as string,
  })

  if (error) {
    if (error.code === '23505') return { success: true } // already subscribed
    return { success: false, error: error.message }
  }
  return { success: true }
}
