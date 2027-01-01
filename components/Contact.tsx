'use client'

import { useState, type FormEvent } from 'react'
import { profile } from '@/data/profile'
import { track } from '@/lib/analytics'
import SocialLinks from './SocialLinks'
import { Container, SectionTitle, buttonClass } from './ui'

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
  'mt-2 block w-full rounded-md border border-ink-2 bg-bg px-3.5 py-3 text-base text-ink placeholder:text-ink-2 transition-colors hover:border-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-ink'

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

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="bg-bg-2 py-16 md:py-24">
      <Container>
        <SectionTitle
          index="04"
          id="kontak-title"
          title="Ada proyek atau lowongan?"
          lead="Saya terbuka untuk peran engineering penuh waktu maupun proyek. Biasanya saya membalas dalam 1–2 hari kerja."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href={`mailto:${profile.links.email}`}
              className="font-serif text-[clamp(1.15rem,5.2vw,1.6rem)] leading-snug whitespace-nowrap underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent lg:text-[1.45rem] xl:text-[1.6rem]"
              data-track="contact"
              data-track-label="Email (kontak)"
            >
              {profile.links.email}
            </a>
            <SocialLinks detailed className="mt-8" />
          </div>

          <form noValidate onSubmit={handleSubmit} aria-labelledby="kontak-title" className="relative lg:col-span-6 lg:col-start-7">
            <div className="grid gap-6 sm:grid-cols-2">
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
                <input
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  placeholder="email@perusahaan.com"
                  {...fieldProps('email')}
                />
                <FieldError field="email" message={errors.email} />
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="kontak-message" className="text-sm font-semibold">
                Pesan
              </label>
              <textarea rows={6} required placeholder="Ceritakan proyek atau posisinya" {...fieldProps('message')} />
              <FieldError field="message" message={errors.message} />
            </div>

            {/* Honeypot anti-spam: tidak terlihat dan tidak bisa difokus oleh manusia */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="kontak-gotcha">Jangan diisi</label>
              <input id="kontak-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === 'sending'} className={buttonClass('primary', 'disabled:cursor-wait disabled:opacity-70')}>
                {status === 'sending' ? 'Mengirim...' : 'Kirim pesan'}
              </button>
              <p role="status" aria-live="polite" className={`text-[15px] ${status === 'success' ? 'text-accent' : 'text-ink'}`}>
                {statusText}
              </p>
            </div>
          </form>
        </div>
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
