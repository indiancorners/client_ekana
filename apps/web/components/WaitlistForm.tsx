'use client'

import { useState } from 'react'
import { submitWaitlist } from '@/lib/actions'

type Role = 'devotee' | 'temple_admin'
type Status = 'idle' | 'loading' | 'success' | 'error'

interface WaitlistFormProps {
  mode?: 'toggle' | 'devotee' | 'temple_admin'
  darkBg?: boolean
}

export function WaitlistForm({ mode = 'toggle', darkBg = false }: WaitlistFormProps) {
  const [role, setRole] = useState<Role>(
    mode === 'temple_admin' ? 'temple_admin' : 'devotee'
  )
  const [status, setStatus] = useState<Status>('idle')

  const inputClass = `w-full px-4 py-2.5 rounded-md border border-rule bg-paper-raised text-[15px] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:border-transparent transition`

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    const formData = new FormData(e.currentTarget)
    formData.set('role', role)
    const result = await submitWaitlist(formData)
    setStatus(result.success ? 'success' : 'error')
  }

  if (status === 'success') {
    return (
      <div className="text-center py-4">
        <p className={`text-[17px] font-display ${darkBg ? 'text-ink-on-dark' : 'text-ink'}`}>
          You're on the list.
        </p>
        <p className={`text-[14px] mt-1 ${darkBg ? 'text-ink-on-dark opacity-70' : 'text-ink-muted'}`}>
          We'll be in touch when the pilot opens to your region.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Role toggle */}
      {mode === 'toggle' && (
        <div className="flex rounded-pill border border-rule bg-paper-raised overflow-hidden self-start">
          {(['devotee', 'temple_admin'] as Role[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-5 py-2 text-[14px] font-medium transition-colors ${
                role === r
                  ? 'bg-saffron-500 text-paper'
                  : 'text-ink-muted hover:text-ink bg-transparent'
              }`}
            >
              {r === 'devotee' ? "I'm a devotee" : 'I run a temple'}
            </button>
          ))}
        </div>
      )}

      <input type="hidden" name="role" value={role} />

      <input
        name="name"
        type="text"
        placeholder="Your name"
        required
        className={inputClass}
      />

      <input
        name="phone"
        type="tel"
        placeholder="Phone number"
        required
        className={inputClass}
      />

      {(role === 'devotee' || mode === 'devotee') && (
        <>
          <input
            name="email"
            type="email"
            placeholder="Email address (optional)"
            className={inputClass}
          />
          {mode !== 'devotee' ? null : (
            <input name="city" type="text" placeholder="Your city" required className={inputClass} />
          )}
        </>
      )}

      {(role === 'temple_admin' || mode === 'temple_admin') && (
        <>
          <input name="temple" type="text" placeholder="Temple name" required className={inputClass} />
          <input name="city" type="text" placeholder="City / State" required className={inputClass} />
        </>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-3 rounded-pill bg-saffron-500 hover:bg-saffron-600 text-paper text-[15px] font-medium transition-colors disabled:opacity-50"
      >
        {status === 'loading'
          ? 'Sending…'
          : role === 'temple_admin' || mode === 'temple_admin'
          ? 'Request access for my temple'
          : 'Request access'}
      </button>

      {status === 'error' && (
        <p className="text-[13px] text-danger text-center">
          Something went wrong. Please try again.
        </p>
      )}

      <p className={`text-[12px] text-center ${darkBg ? 'text-ink-on-dark opacity-50' : 'text-ink-faint'}`}>
        No spam. No selling your number. Just EKANA updates when the pilot opens to your region.
      </p>
    </form>
  )
}
