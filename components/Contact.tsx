'use client'

import { useState, type FormEvent } from 'react'
import { profile } from '@/data/profile'
import { track } from '@/lib/analytics'
import { Container, buttonClass } from './ui'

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

// Batas kolom memakai warna teks sekunder agar lolos kontras 3:1 untuk elemen non-teks
const inputClass =
  'mt-2 block w-full rounded-lg border border-field bg-raise px-3.5 py-3 text-base text-ink placeholder:text-ink-2 transition-colors hover:border-ink-2 aria-[invalid=true]:border-2 aria-[invalid=true]:border-accent-2'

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
      setStatusText('Pesan terkirim. Terima kasih, saya akan membalas dalam 1–2 hari kerja.')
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

  const details = [
    { label: 'Email', value: profile.links.email, href: `mailto:${profile.links.email}`, external: false },
    { label: 'WhatsApp', value: profile.links.whatsappLabel, href: profile.links.whatsapp, external: true },
    { label: 'Lokasi', value: `${profile.location}, Indonesia`, href: '', external: false },
  ]

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="py-14 md:py-20">
      <Container>
        {/* Strip ajakan seperti referensi: ikon surat, ajakan, detail kontak */}
        <div data-reveal className="grid gap-8 rounded-2xl border border-line bg-card p-6 md:p-8 lg:grid-cols-[1fr_1.7fr] lg:items-center">
          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-ink">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h2 id="kontak-title" className="text-xl font-bold">
                Mari bekerja sama
              </h2>
              <p className="mt-1 text-sm text-ink-2">
                Saya terbuka untuk peran engineering penuh waktu maupun proyek. Biasanya saya membalas dalam 1–2 hari kerja.
              </p>
            </div>
          </div>
          <dl className="grid gap-5 sm:grid-cols-[1.5fr_1fr_1fr]">
            {details.map((d) => (
              <div key={d.label} className="min-w-0">
                <dt className="text-xs font-semibold text-accent-2">{d.label}</dt>
                <dd className="mt-1 text-sm font-medium [overflow-wrap:anywhere]">
                  {d.href ? (
                    <a
                      href={d.href}
                      className="hover:text-accent-2 hover:underline hover:underline-offset-4"
                      data-track="contact"
                      data-track-label={`${d.label} (kontak)`}
                      {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {d.value}
                      {d.external && <span className="sr-only"> (buka di tab baru)</span>}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          data-reveal
          noValidate
          onSubmit={handleSubmit}
          aria-labelledby="form-title"
          className="relative mt-6 rounded-2xl border border-line bg-card p-6 md:p-8"
        >
          <h3 id="form-title" className="text-lg font-bold">
            Kirim pesan langsung
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="kontak-name" className="text-sm font-semibold">
                Nama
              </label>
              <input type="text" autoComplete="name" required placeholder="Nama Anda" {...fieldProps('name')} />
              <FieldError field="name" message={errors.name} />
            </div>
            <div>
              <label htmlFor="kontak-email" className="text-sm font-semibold">
                Email
              </label>
              <input type="email" autoComplete="email" inputMode="email" required placeholder="email@perusahaan.com" {...fieldProps('email')} />
              <FieldError field="email" message={errors.email} />
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="kontak-message" className="text-sm font-semibold">
              Pesan
            </label>
            <textarea rows={5} required placeholder="Ceritakan proyek atau posisinya" {...fieldProps('message')} />
            <FieldError field="message" message={errors.message} />
          </div>

          {/* Honeypot anti-spam: tidak terlihat dan tidak bisa difokus oleh manusia */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="kontak-gotcha">Jangan diisi</label>
            <input id="kontak-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'disabled:cursor-wait disabled:opacity-70')}>
              {status === 'sending' ? 'Mengirim...' : 'Kirim pesan'}
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M14 2 7 9M14 2l-4.5 12L7 9 2 6.5 14 2Z" strokeLinejoin="round" />
              </svg>
            </button>
            <p role="status" aria-live="polite" className={`text-[15px] ${status === 'success' ? 'text-accent-2' : 'text-ink'}`}>
              {statusText}
            </p>
          </div>
        </form>
      </Container>
    </section>
  )
}

function FieldError({ field, message }: { field: Field; message?: string }) {
  if (!message) return null
  return (
    <p id={`kontak-${field}-error`} className="mt-2 text-sm font-medium">
      {message}
    </p>
  )
}
