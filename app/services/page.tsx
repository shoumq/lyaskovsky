import { ArrowUpRightIcon } from '@/components/arrow-up-right-icon';
import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/content';
import { SolutionFinder } from '@/components/solution-finder';
import { ContactBand, Label } from '@/components/chrome';

export const metadata: Metadata = {
  title: 'Услуги',
  description: 'IT-консалтинг, заказная разработка ПО, автоматизация бизнес-процессов и системная интеграция.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return (
    <main id="main-content">
      <section className="page-hero shell">
        <Label>НАПРАВЛЕНИЯ РАБОТЫ</Label>
        <h1>Технологические решения начинаются с понимания задачи.</h1>
        <p>От независимой оценки текущих систем до разработки, внедрения и сопровождения программного обеспечения.</p>
      </section>
      <section className="shell services-selector"><h2 className="section-title">Начните с вашей задачи</h2><SolutionFinder/></section>
      <section className="shell page-list" aria-label="Услуги LYASKOVSKY">
        {services.map(service => (
          <article className="detail-row service-catalog-row" key={service.slug}>
            <div>
              <h2>{service.title}</h2>
              <p>{service.short}</p>
              <p className="detail-more">{service.detail}</p>
            </div>
            <Link href={`/services/${service.slug}`} aria-label={`Подробнее: ${service.title}`}>Подробнее <ArrowUpRightIcon /></Link>
          </article>
        ))}
      </section>
      <ContactBand />
    </main>
  );
}
