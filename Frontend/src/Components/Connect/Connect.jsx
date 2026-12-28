import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const Connect = () => {
  const { data } = usePortfolio()
  const profile = data?.profile

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatusMessage({ text: '', type: '' })
    setSubmitting(true)
    try {
      await api.post('/public/contact', form)
      setStatusMessage({ text: 'Message sent! Thank you for reaching out.', type: 'success' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatusMessage({
        text: err.response?.data?.message || 'Failed to send message. Please try again.',
        type: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link to="/" className="inline-flex items-center text-sm text-[#78716C] hover:text-[#1C1917]">
              <i className="bi bi-arrow-left-short mr-1 text-lg" />
              Back to Home
            </Link>
            <h1 className="font-editorial mt-3 text-4xl font-normal tracking-tight text-[#1C1917]">Let&apos;s Connect</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#57534E]">
              Share your project, opportunity, or question. I&apos;ll reply as soon as I can.
            </p>
          </div>

          <div className="border border-[#E7E0D6] bg-[#EFECE6] px-4 py-2 text-sm text-[#292524]">
            <i className="bi bi-chat-dots-fill mr-2" />
            Open for collaboration
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal delay={100} className="border border-[#E7E0D6] bg-white p-6">
            <h2 className="font-editorial text-2xl font-normal text-[#1C1917]">Contact Details</h2>
            <div className="mt-6 space-y-4">
              <a href={`mailto:${profile?.contactMailtoEmail || 'sriharidev07@gmail.com'}`} className="flex items-center gap-3 bg-[#FAF6F0] p-4 text-sm text-[#292524] hover:bg-[#EFECE6]">
                <span className="grid h-10 w-10 place-items-center bg-[#EFECE6] text-[#1C1917]">
                  <i className="bi bi-envelope-fill" />
                </span>
                {profile?.contactEmail || 'sriharidev07@gmail.com'}
              </a>
              <a href={`tel:${profile?.contactTelPhone || '+919908180521'}`} className="flex items-center gap-3 bg-[#FAF6F0] p-4 text-sm text-[#292524] hover:bg-[#EFECE6]">
                <span className="grid h-10 w-10 place-items-center bg-[#EFECE6] text-[#1C1917]">
                  <i className="bi bi-telephone-fill" />
                </span>
                {profile?.contactPhone || '+91 99081 80521'}
              </a>
              <div className="flex items-center gap-3 bg-[#FAF6F0] p-4 text-sm text-[#292524]">
                <span className="grid h-10 w-10 place-items-center bg-[#EFECE6] text-[#1C1917]">
                  <i className="bi bi-geo-alt-fill" />
                </span>
              {profile?.contactLocation || 'Peddapalli , Telangana, India'}
              </div>
            </div>
          </Reveal>

          <Reveal delay={180} className="border border-[#E7E0D6] bg-white p-6">
            <form onSubmit={handleSubmit} className="grid gap-4">
              {statusMessage.text && (
                <div
                  className={`rounded-md px-4 py-3 text-sm font-semibold ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-[#292524]">
                  Name
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="h-12 border border-[#D6CFC4] bg-[#FAF6F0] px-4 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-[#292524]">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="h-12 border border-[#D6CFC4] bg-[#FAF6F0] px-4 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium text-[#292524]">
                Subject
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project, internship, collaboration..."
                  className="h-12 border border-[#D6CFC4] bg-[#FAF6F0] px-4 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[#292524]">
                Message
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me what you want to build..."
                  rows="6"
                  className="resize-none border border-[#D6CFC4] bg-[#FAF6F0] p-4 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-12 items-center justify-center bg-[#1C1917] px-6 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#292524] disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'} <i className="bi bi-send-fill ml-2 text-xs" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Connect
