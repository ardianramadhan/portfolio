'use client'

import { useState, type FormEvent } from 'react'
import { profile } from '@/data/profile'
import { track } from '@/lib/analytics'
import { SPRITES } from '@/data/sprites'
import PixelButton from './PixelButton'
import PixelCard from './PixelCard'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import SocialLinks from './SocialLinks'

const FORMSPREE_ID = profile.formspreeId

type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  if (name.length < 2) errors.name = 'Nama wajib diisi (minimal 2 huruf).'
  if (!email) errors.email = 'Email wajib diisi.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Format email belum benar, mis. nama@domain.com.'
  if (message.length < 10) errors.message = 'Pesan minimal 10 karakter.'
  return errors
}

const inputClass =
  'mt-2 block w-full border-4 border-ink bg-paper px-3 py-2 font-body text-body-lg text-ink aria-[invalid=true]:border-dashed'

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [statusText, setStatusText] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const found = validate(data)
    setErrors(found)
    const firstInvalid = (['name', 'email', 'message'] as Field[]).find((f) => found[f])
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      setStatus('error')
      setStatusText('Ada isian yang perlu diperbaiki.')
      return
    }

    // Honeypot terisi = kemungkinan bot. Pura-pura berhasil tanpa mengirim.
    if (String(data.get('_gotcha') ?? '')) {
      form.reset()
      setStatus('success')
      setStatusText('Pesan terkirim. Terima kasih!')
      return
    }

    if (!FORMSPREE_ID) {
      setStatus('error')
      setStatusText(`Form belum aktif. Silakan kirim email langsung ke ${profile.links.email}.`)
      return
    }

    setStatus('sending')
    setStatusText('Mengirim pesan...')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      track('generate_lead', { method: 'contact_form' })
      setStatus('success')
      setStatusText('Pesan terkirim. Terima kasih! Saya akan membalas dalam 1–2 hari kerja.')
    } catch {
      setStatus('error')
      setStatusText(`Pesan gagal terkirim. Coba lagi, atau kirim email ke ${profile.links.email}.`)
    }
  }

  function clearError(field: Field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const fieldProps = (field: Field) => ({
    id: `kontak-${field}`,
    name: field,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `kontak-${field}-error` : undefined,
    onChange: () => clearError(field),
    className: inputClass,
  })

  return (
    <Reveal id="kontak" aria-labelledby="kontak-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="kontak-title" stage="STAGE 05" title="KIRIM PESAN?" sprite={SPRITES.mail} />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="max-w-[40ch] text-body-lg">
              Ada proyek atau lowongan? Saya biasanya membalas dalam 1–2 hari kerja.
            </p>
            <SocialLinks detailed className="mt-8" />
          </div>

          <PixelCard className="p-5 md:p-8">
            <form noValidate onSubmit={handleSubmit} aria-labelledby="kontak-title">
              <div>
                <label htmlFor="kontak-name" className="font-pixel text-label">
                  NAMA
                </label>
                <input type="text" autoComplete="name" required {...fieldProps('name')} />
                <FieldError field="name" message={errors.name} />
              </div>

              <div className="mt-6">
                <label htmlFor="kontak-email" className="font-pixel text-label">
                  EMAIL
                </label>
                <input type="email" autoComplete="email" inputMode="email" required {...fieldProps('email')} />
                <FieldError field="email" message={errors.email} />
              </div>

              <div className="mt-6">
                <label htmlFor="kontak-message" className="font-pixel text-label">
                  PESAN
                </label>
                <textarea rows={5} required {...fieldProps('message')} />
                <FieldError field="message" message={errors.message} />
              </div>

              {/* Honeypot anti-spam: tidak terlihat dan tidak bisa difokus oleh manusia */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="kontak-gotcha">Jangan diisi</label>
                <input id="kontak-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="mt-8 p-1">
                <PixelButton type="submit" disabled={status === 'sending'} className="disabled:cursor-wait">
                  <span aria-hidden>▶</span> {status === 'sending' ? 'MENGIRIM...' : 'KIRIM'}
                </PixelButton>
              </div>

              <p role="status" aria-live="polite" className="mt-6 min-h-[1.25em] text-body-lg">
                {statusText && (
                  <>
                    <span aria-hidden>{status === 'success' ? '[OK] ' : status === 'error' ? '[!] ' : '... '}</span>
                    {statusText}
                  </>
                )}
              </p>
            </form>
          </PixelCard>
        </div>
      </div>
    </Reveal>
  )
}

function FieldError({ field, message }: { field: Field; message?: string }) {
  if (!message) return null
  return (
    <p id={`kontak-${field}-error`} className="mt-2 text-body">
      <span aria-hidden>[!] </span>
      {message}
    </p>
  )
}
