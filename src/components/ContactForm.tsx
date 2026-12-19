import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ChevronDown, Layers, Mail, UserRound } from 'lucide-react'

import { profile } from '@/profile'

function checkText(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
  const field = event.currentTarget
  field.setCustomValidity(
    field.value && !field.value.trim() ? `Please enter your ${field.name}.` : '',
  )
}

export function ContactForm() {
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const name = value('name')
    const subject = value('subject') || `Portfolio inquiry from ${name}`
    const body = [value('message'), '', name, value('email')].join('\r\n')

    setDraft(`${subject}\n\n${body}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyStatus('Draft copied')
    } catch {
      setCopyStatus('Select the message to copy it manually.')
    }
  }

  return (
    <form
      className="contact-form"
      aria-label="Contact form"
      onSubmit={openDraft}
      onInput={() => {
        setDraft('')
        setCopyStatus('')
      }}
    >
      <div className="form-identity">
        <label>
          Full name <span aria-hidden="true">*</span>
          <span className="contact-field">
            <UserRound />
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              maxLength={100}
              onChange={checkText}
              required
            />
          </span>
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <span className="contact-field">
            <Mail />
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={254}
              required
            />
          </span>
        </label>
      </div>
      <label>
        Subject <span className="optional">(optional)</span>
        <span className="contact-field">
          <Layers />
          <input
            name="subject"
            list="contact-subjects"
            placeholder="Job opportunity or project title"
            maxLength={150}
          />
          <ChevronDown />
        </span>
      </label>
      <datalist id="contact-subjects">
        <option value="Job opportunity" />
        <option value="Project inquiry" />
        <option value="Collaboration" />
      </datalist>
      <label>
        Message <span aria-hidden="true">*</span>
        <textarea
          name="message"
          placeholder="Tell me about the role or project..."
          rows={3}
          onChange={checkText}
          required
        />
      </label>
      <div className="form-actions">
        <button
          className="button"
          type="submit"
          aria-describedby="draft-hint"
          title="Review and send in your email app"
        >
          Submit Message
        </button>
        <span id="draft-hint" className="visually-hidden">
          Review and send in your email app.
        </span>
        <p role="status">
          {copyStatus ||
            (draft && (
              <>
                Send in your email app or{' '}
                <button type="button" onClick={copyDraft}>
                  copy draft
                </button>
              </>
            ))}
        </p>
      </div>
    </form>
  )
}
