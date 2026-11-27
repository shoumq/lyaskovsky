'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { services } from '@/content';
import { ArrowUpRightIcon } from './arrow-up-right-icon';
import { dispatchConversion } from './home-conversion';

const emptyFields = { name: '', company: '', email: '', phone: '', service: '', message: '', consent: false, website: '' };
type Fields = typeof emptyFields;
type Errors = Partial<Record<keyof Fields, string>>;

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if ([...fields.name.trim()].length < 2) errors.name = 'Введите имя — минимум 2 символа.';
  if ([...fields.name].length > 120) errors.name = 'Сократите имя до 120 символов.';
  if ([...fields.company].length > 180) errors.company = 'Сократите название компании до 180 символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || new TextEncoder().encode(fields.email).length > 254) {
    errors.email = 'Проверьте адрес электронной почты.';
  }
  if (fields.phone && !/^[+\d\s()\-]{7,25}$/.test(fields.phone)) errors.phone = 'Проверьте номер телефона.';
  if ([...fields.message.trim()].length < 20) errors.message = 'Опишите задачу чуть подробнее — минимум 20 символов.';
  if ([...fields.message].length > 5000) errors.message = 'Сократите описание до 5000 символов.';
  if (!fields.consent) errors.consent = 'Для отправки нужно согласие на обработку данных.';
  return errors;
}

export function ContactForm({ initialService = '' }: { initialService?: string }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const [fields, setFields] = useState<Fields>({ ...emptyFields, service: initialService });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [additional, setAdditional] = useState(Boolean(initialService));
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  const started = useRef(false);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  function change<K extends keyof Fields>(key: K, value: Fields[K]) {
    if (!started.current && key !== 'website') {
      started.current = true;
      dispatchConversion('inquiry_started');
    }
    setFields(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      if (nextErrors.company || nextErrors.phone) setAdditional(true);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    sending.current = true;
    setStatus('sending');
    dispatchConversion('inquiry_submitted');
    try {
      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await response.json();
      if (response.status !== 201 || typeof data?.id !== 'string' || !data.id.trim()) {
        setStatus('error');
        return;
      }
      setStatus('success');
      setFields({ ...emptyFields, service: initialService });
      dispatchConversion('inquiry_saved');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  if (status === 'success') {
    return (
      <div className="estimate-form form-success">
        <h3 ref={successRef} tabIndex={-1}>Запрос получен.</h3>
        <p role="status">Мы ответим на указанную почту и уточним детали проекта.</p>
        <button type="button" onClick={() => {
          started.current = false;
          setAdditional(Boolean(initialService));
          setStatus('idle');
          requestAnimationFrame(() => formRef.current?.querySelector('input')?.focus());
        }}>Отправить ещё один запрос <ArrowUpRightIcon /></button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="contact-form estimate-form" aria-labelledby="estimate" onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      <p className="form-hint estimate-required">Поля со звёздочкой обязательны.</p>
      <fieldset disabled={!hydrated}>
        <div className="form-grid">
          <Field id="name" label="Имя *" value={fields.name} onChange={v => change('name', v)} error={errors.name} autoComplete="name" required />
          <Field id="email" label="Электронная почта *" value={fields.email} onChange={v => change('email', v)} error={errors.email} autoComplete="email" type="email" maxLength={254} required />
        </div>
        <div className="form-field">
          <label htmlFor="message">Задача *</label>
          <textarea id="message" rows={5} value={fields.message} onChange={event => change('message', event.target.value)}
            placeholder="Например: заказы приходят с сайта, а менеджер вручную переносит их в CRM. Хотим связать эти системы."
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error message-hint' : 'message-hint'} required />
          {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          <span id="message-hint" className="form-hint">От 20 до 5000 символов. Без конфиденциальных данных.</span>
        </div>
        <details className="form-additional" open={additional} onToggle={event => setAdditional(event.currentTarget.open)}>
          <summary>Добавить сведения о проекте <span>Необязательно</span></summary>
          <div className="form-grid">
            <Field id="company" label="Компания" value={fields.company} onChange={v => change('company', v)} error={errors.company} autoComplete="organization" />
            <Field id="phone" label="Телефон" value={fields.phone} onChange={v => change('phone', v)} error={errors.phone} autoComplete="tel" type="tel" maxLength={25} />
          </div>
          <div className="form-field">
            <label htmlFor="service">Услуга</label>
            <select id="service" value={fields.service} onChange={event => change('service', event.target.value)}>
              <option value="">Пока не знаю</option>
              {services.map(service => <option key={service.slug}>{service.title}</option>)}
            </select>
          </div>
        </details>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Сайт</label>
          <input id="website" value={fields.website} onChange={event => change('website', event.target.value)} tabIndex={-1} autoComplete="off" />
        </div>
        <div className="consent-wrap">
          <label className="consent">
            <input type="checkbox" checked={fields.consent} onChange={event => change('consent', event.target.checked)}
              aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} required />
            <span>Я соглашаюсь на обработку персональных данных в соответствии с <Link href="/privacy" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</Link>.</span>
          </label>
          {errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}
        </div>
        {status === 'error' && <p role="alert" className="submit-error">Не удалось отправить запрос. Введённые данные сохранены в форме. Попробуйте ещё раз.</p>}
        <button className="button-dark submit-button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Отправляем…' : status === 'error' ? 'Повторить отправку' : 'Отправить запрос на оценку'}
          <ArrowUpRightIcon />
        </button>
      </fieldset>
    </form>
  );
}

function Field({ id, label, value, onChange, error, type = 'text', autoComplete, maxLength, required }: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete: string;
  maxLength?: number;
  required?: boolean;
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} onChange={event => onChange(event.target.value)}
        autoComplete={autoComplete} maxLength={maxLength} required={required}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}
