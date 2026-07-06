import { useState } from 'react'
import PageTransition from '../components/PageTransition.jsx'
import ContactHeroSection from '../components/Contact/ContactHeroSection.jsx'
import ReservationForm from '../components/Contact/ReservationForm.jsx'
import ContactInfo from '../components/Contact/ContactInfo.jsx'
import ReservationThanks from '../components/Contact/ReservationThanks.jsx'
import './Contact.css'

const EMPTY_FORM = {
  name: '', email: '', phone: '', date: '', time: '', guests: '2',
  occasion: 'A casual catch-up', notes: '',
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const onChange = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'We\'d love to know your name.'
    if (!form.email.trim()) e.email = 'So we can confirm.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email looks off.'
    if (!form.phone.trim()) e.phone = 'A phone for last-minute changes.'
    if (!form.date) e.date = 'Pick a date.'
    if (!form.time) e.time = 'And a time.'
    return e
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSubmitted(true)
  }

  const onReset = () => {
    setSubmitted(false)
    setForm(EMPTY_FORM)
    setErrors({})
  }

  if (submitted) {
    return (
      <PageTransition>
        <ReservationThanks form={form} onReset={onReset} />
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <ContactHeroSection />
      <section className="contact-main">
        <div className="container contact-grid">
          <ReservationForm form={form} errors={errors} onChange={onChange} onSubmit={onSubmit} />
          <ContactInfo />
        </div>
      </section>
    </PageTransition>
  )
}
