import type { Metadata } from 'next';
import Image from 'next/image';
import { ConceptShowcase } from '@/components/concept-showcase';
import { ServiceShowcase } from '@/components/service-showcase';
import { ArrowUpRightIcon } from '@/components/arrow-up-right-icon';
import { ArrowLink } from '@/components/chrome';
import { ContactForm } from '@/components/contact-form';
import { HomeConversion } from '@/components/home-conversion';
import { siteUrl } from '@/content';

const headline = 'Разрабатываем веб-сервисы и AI-решения для бизнеса';
const description = 'Помогаем бизнесу уйти от ручной работы: связываем заказы с CRM, переносим согласования из переписки в одну систему и упрощаем поиск по документам.';

export const metadata: Metadata = {
  title: { absolute: 'LYASKOVSKY — веб-сервисы и AI-решения для бизнеса' },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: headline, description },
};

const stages = [
  ['Разбираем задачу', 'Вы показываете, как работаете сейчас. Вместе выбираем задачу и определяем, по чему судить о результате.', 'Сценарий использования'],
  ['Проектируем решение', 'Вы уточняете приоритеты. Мы предлагаем состав первой версии и объясняем, от чего зависят сроки и стоимость.', 'Состав работ и оценка'],
  ['Разрабатываем и проверяем', 'Вы пробуете рабочую версию на своём сценарии. Мы сверяем результат с требованиями и устраняем расхождения.', 'Проверенная версия'],
  ['Запускаем и поддерживаем', 'Вместе выбираем момент перехода и ответственных. Передаём документацию и согласуем, как обращаться за поддержкой.', 'План запуска и передачи'],
];

const questions = [
  ['Можно обратиться без технического задания?', 'Да. Для первого разговора достаточно одного примера: кто выполняет задачу, чем пользуется сейчас и что должно измениться.'],
  ['Когда станет понятна стоимость?', 'Предварительную оценку подготовим, когда уточним состав первой версии, доступ к данным и нужные интеграции. Если часть требований ещё открыта, укажем, как она влияет на расчёт.'],
  ['Можно начать с небольшой версии?', 'Да. Выберем один полезный сценарий для первой версии (MVP) и проверим его в работе. Следующие этапы можно спланировать с учётом обратной связи.'],
  ['Можно доработать существующую систему?', 'Да. Начнём с её возможностей и ограничений. Иногда достаточно настроить обмен данными или изменить один этап процесса.'],
  ['Что происходит после запуска?', 'Передаём документацию и обсуждаем с вашей командой, кто принимает обращения и какие доработки войдут в следующий этап.'],
];

export default function Home() {
  return (
    <main id="main-content" className="home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Organization', name: 'LYASKOVSKY', url: siteUrl, description,
      }).replace(/</g, '\\u003c') }} />
      <HomeConversion />
      <div className="hero-scene"><section className="shell home-hero" aria-labelledby="home-title">
        <div className="home-hero-main">
          <h1 id="home-title"><span>Разрабатываем</span> <span>веб-сервисы и AI-решения</span> <span>для бизнеса</span></h1>
          <p className="home-lead">{description}</p>
          <div className="hero-actions-final"><a className="button-dark" href="#estimate" data-estimate-position="hero">
            Обсудить проект <ArrowUpRightIcon />
          </a><a href="#solutions">Посмотреть решения <span aria-hidden="true">↓</span></a></div>
          <p className="home-hero-note">Можно обратиться без готового технического задания.</p>
        </div>
        <Image className="hero-device" src="/assets/lyaskovsky/hero-laptop.webp" width={1536} height={1024} sizes="(max-width: 699px) 96vw, 64vw" preload alt="Ноутбук с интерфейсом корпоративной системы" />
      </section></div>

      <ServiceShowcase />
      <ConceptShowcase />
      <section className="shell home-section engineering-layout">
        <figure className="layer-figure"><Image src="/assets/lyaskovsky/engineering-stack.webp" width={596} height={549} sizes="(max-width: 699px) 75vw, 45vw" alt="" /><figcaption>{['Приложения', 'Сервисы и бизнес-логика', 'Данные', 'Инфраструктура'].map(label => <span key={label}>{label}</span>)}</figcaption></figure>
        <div><h2>Как устроена система</h2><dl className="engineering-notes">
          <dt>Кто видит ваши данные</dt><dd>Сервер хранит данные и проверяет, кто может их просматривать и менять.</dd>
          <dt>Как система справляется с нагрузкой</dt><dd>Долгие задачи выполняются отдельно, чтобы люди могли продолжать работу.</dd>
          <dt>Как связаны ваши программы</dt><dd>Сайт, CRM и учётная система обмениваются заказами и статусами через API.</dd>
          <dt>Что происходит при сбое</dt><dd>Заказ можно сохранить и повторить передачу после восстановления связи. Отдельные модули проще менять по мере развития бизнеса.</dd>
        </dl></div>
      </section>
      <section className="shell home-section home-split home-founder" id="founder" aria-labelledby="founder-name">
        <div><h2 id="founder-name">Андрей Лясковский</h2><p className="founder-role">Основатель LYASKOVSKY</p><p className="founder-skills">Go · API · Микросервисы<br/>Распределённые системы</p></div>
        <div>
          <p>Андрей специализируется на серверной разработке и инфраструктуре. Работал в Сбере, разрабатывал корпоративные системы в экосистеме РЖД.</p>
          <p className="founder-method">На примере передачи заказа в CRM можно увидеть инженерный подход Андрея: что сохранить при сбое, когда повторить отправку и как проверить, что заказ не продублировался.</p>
          <details className="engineering-example">
            <summary>Разобрать пример с CRM</summary>
            <h3>Что делать с заказом, если CRM недоступна?</h3>
            <p>Один из вариантов — сначала сохранить заказ на сайте, а передачу в CRM поставить в очередь. Если связь оборвётся, отправку можно повторить. Идентификатор заказа позволит проверить, не появилась ли запись в CRM при первой попытке.</p>
            <p><strong>Как проверить.</strong> Отключить CRM во время передачи заказа, восстановить связь и убедиться, что в CRM появилась ровно одна запись.</p>
          </details>
          <ArrowLink href="/about">О студии</ArrowLink>
        </div>
      </section>

      <section className="shell home-section" id="approach" tabIndex={-1} aria-labelledby="home-approach">
        <h2 id="home-approach">Как работаем</h2>
        <ol className="home-stages">
          {stages.map(([title, body, result], index) => (
            <li key={title}><div className="stage-marker"><Image width={24} height={24} alt="" src={'/icons/' + ['scan-search', 'list-checks', 'blocks', 'cloud-cog'][index] + '.svg'} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{body}</p><strong className="stage-result">{result}</strong></li>
          ))}
        </ol>
      </section>

      <section className="shell home-section home-split" aria-labelledby="home-faq">
        <h2 id="home-faq">До начала проекта</h2>
        <div className="home-faq">
          {questions.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell home-section home-split home-estimate" aria-labelledby="estimate">
        <div>
          <Image className="contact-wave" src="/assets/lyaskovsky/contact-wave.webp" width={1730} height={250} sizes="100vw" alt="" />
          <h2 id="estimate" tabIndex={-1}>Обсудим вашу задачу</h2>
          <p>Расскажите своими словами, что сегодня приходится делать вручную или где возникают задержки. Бюджет можно обсудить позже. Ответим по почте, уточним задачу и предложим, с чего начать.</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
