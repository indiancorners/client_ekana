'use client'

import { useState } from 'react'
import { submitPilotSubscriber } from '@/lib/actions'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function PilotSubscriberForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    const formData = new FormData(e.currentTarget)
    const result = await submitPilotSubscriber(formData)
    setStatus(result.success ? 'success' : 'error')
  }

  if (status === 'success') {
    return (
      <p className="text-[17px] font-display text-ink text-center py-3">
        You'll receive the pilot report when it's published.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
      <input
        name="email"
        type="email"
        placeholder="Your email address"
        required
        className="flex-1 px-4 py-2.5 rounded-md border border-rule bg-paper-raised text-[15px] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-saffron-500 transition"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-6 py-2.5 rounded-pill bg-saffron-500 hover:bg-saffron-600 text-paper text-[15px] font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
      >
        {status === 'loading' ? 'Sending…' : 'Send me the report'}
      </button>
      {status === 'error' && (
        <p className="text-[13px] text-danger mt-1">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}
