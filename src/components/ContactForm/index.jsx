import React, { useId } from 'react'
import { useForm } from 'react-hook-form'
import styles from './ContactForm.module.css'

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name', rules: { required: 'Enter your name', validate: (value) => value.trim().length >= 2 || 'Enter at least 2 characters' } },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', rules: { required: 'Enter your phone number', validate: (value) => /^\+?[\d\s()-]+$/.test(value.trim()) && /^\d{7,15}$/.test(value.replace(/\D/g, '')) || 'Enter a valid phone number' } },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', rules: { required: 'Enter your email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' } } },
]

export default function ContactForm({ onSubmit, button, pending, theme, busy = false }) {
  const prefix = useId()
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm()

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()])))
      reset()
    } catch {
      setError('root', { message: 'The request could not be sent. Please try again.' })
    }
  })

  return (
    <form className={`${styles.form} ${theme === 'promo' ? styles.promo : ''}`} onSubmit={submit} noValidate>
      {fields.map(({ name, label, type = 'text', autoComplete, rules }) => (
        <div key={name} className={styles.field}>
          <label htmlFor={`${prefix}-${name}`}>{label}</label>
          <input id={`${prefix}-${name}`} type={type} autoComplete={autoComplete} maxLength={120}
            placeholder={label} aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${prefix}-${name}-error` : undefined} {...register(name, rules)} />
          {errors[name] && <span id={`${prefix}-${name}-error`} role="alert">{errors[name].message}</span>}
        </div>
      ))}
      {errors.root && <p className={styles.error} role="alert">{errors.root.message}</p>}
      <button type="submit" className={`button ${styles.submit}`} disabled={isSubmitting || busy}>
        {isSubmitting || busy ? pending : button}
      </button>
    </form>
  )
}
