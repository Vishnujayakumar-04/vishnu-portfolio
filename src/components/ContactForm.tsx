import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CircleAlert, CircleCheck, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { profile } from '../data/profile';

const CONTACT_EMAIL = profile.email;

type Field = 'name' | 'email' | 'message';
const emptyFields: Record<Field, string> = { name: '', email: '', message: '' };

const ContactForm = () => {
  const [formData, setFormData] = useState(emptyFields);
  const [errors, setErrors] = useState(emptyFields);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

  const validateForm = () => {
    const newErrors = { ...emptyFields };
    if (!formData.name.trim()) newErrors.name = 'Enter your name.';
    if (!formData.email.trim()) newErrors.email = 'Enter your email address.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter an email address like name@example.com.';
    if (!formData.message.trim()) newErrors.message = 'Enter a message.';
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateForm()) return;
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setSubmitError(`The contact form isn't set up yet. Email me at ${CONTACT_EMAIL}.`);
      return;
    }
    setIsSubmitting(true);
    try {
      emailjs.init(PUBLIC_KEY);
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: CONTACT_EMAIL,
      });
      setIsSubmitted(true);
      setFormData(emptyFields);
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch {
      setSubmitError(`Your message couldn't be sent. Email me directly at ${CONTACT_EMAIL}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name as Field]) setErrors({ ...errors, [name]: '' });
  };

  const inputClasses = (field: Field) =>
    `mt-2 block w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-white transition-colors placeholder:text-white/35 focus:bg-white/[0.07] focus:outline-none focus:ring-2 ${
      errors[field] ? 'border-red-400 focus:ring-red-400/25' : 'border-white/20 focus:border-accent-bright focus:ring-accent-bright/20'
    }`;

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    value: formData[field],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
    className: inputClasses(field),
  });

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-red-300">
        {errors[field]}
      </p>
    ) : null;

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex flex-col items-start py-10"
      >
        <CircleCheck className="size-10 text-signal-bright" aria-hidden="true" />
        <p className="type-heading mt-4 text-white">Message sent</p>
        <p className="mt-2 text-white/70">Thanks for writing. I&apos;ll reply by email.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-white/85">
            Name
          </label>
          <input type="text" autoComplete="name" {...fieldProps('name')} />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-white/85">
            Email
          </label>
          <input type="email" autoComplete="email" {...fieldProps('email')} />
          {fieldError('email')}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-white/85">
          Message
        </label>
        <textarea rows={5} {...fieldProps('message')} />
        {fieldError('message')}
      </div>

      {submitError && (
        <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
          <CircleAlert size={18} className="mt-px shrink-0" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-ink transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-white/90 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-white/50"
      >
        {isSubmitting ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send size={17} aria-hidden="true" />
            Send message
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
