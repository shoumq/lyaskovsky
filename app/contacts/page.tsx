import type { Metadata } from 'next';
import { contactEmail, contactPhone, services } from '@/content';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Контакты',
  description: 'Опишите задачу и запросите предварительную оценку проекта.',
  alternates: { canonical: '/contacts' },
};

export default async function Contacts({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const selected = services.find(item => item.title === service)?.title || '';

  return (
    <main id="main-content" className="shell contact-layout">
      <div className="contact-aside">
        <h1 className="section-title" id="estimate" tabIndex={-1}>Получить оценку проекта</h1>
        <p>Расскажите, что хотите изменить и как работаете сейчас. Уточним детали по почте. Готовить техническое задание для первого обращения не нужно.</p>
        {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        {contactPhone && <a href={`tel:${contactPhone.replace(/[^+\d]/g, '')}`}>{contactPhone}</a>}
      </div>
      <ContactForm key={selected} initialService={selected} />
    </main>
  );
}
