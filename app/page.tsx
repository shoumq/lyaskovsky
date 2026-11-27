import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@/components/arrow-up-right-icon';
import { ArrowLink } from '@/components/chrome';
import { ContactForm } from '@/components/contact-form';
import { HomeConversion } from '@/components/home-conversion';
import { founderBio, homepageServices, siteUrl } from '@/content';

const headline = 'Разрабатываем веб-сервисы и AI-решения для бизнеса';
const description = 'Создаём личные кабинеты для клиентов, связываем сайт с CRM и автоматизируем обработку заявок. Так менеджеры могут работать с заказами в одной системе.';

export const metadata: Metadata = {
  title: { absolute: 'LYASKOVSKY — веб-сервисы и AI-решения для бизнеса' },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: headline, description },
};

const stages = [
  ['Разбираем задачу', 'Вы рассказываете, кто будет пользоваться системой и что сегодня занимает лишнее время. Вместе формулируем сценарий, по которому можно проверить результат.'],
  ['Определяем первую версию', 'Фиксируем функции, интеграции и ограничения. Вы получаете предварительную оценку и видите, какие допущения влияют на сроки и стоимость.'],
  ['Разрабатываем и проверяем', 'Показываем рабочие сценарии по мере готовности. Сверяем результат с согласованными требованиями, проверяем права доступа и обработку ошибок.'],
  ['Готовим к запуску', 'Согласуем порядок перехода, передаём документацию и обсуждаем, кто будет отвечать за дальнейшую поддержку.'],
];

const questions = [
  ['Можно обратиться без технического задания?', 'Да. Для первого разговора достаточно одного примера: кто выполняет задачу, чем пользуется сейчас и что должно измениться.'],
  ['Когда станет понятна стоимость?', 'Предварительную оценку подготовим, когда уточним состав первой версии, доступ к данным и нужные интеграции. Если часть требований ещё открыта, укажем, как она влияет на расчёт.'],
  ['Можно доработать существующую систему?', 'Да. Начнём с её возможностей и ограничений. Иногда достаточно настроить обмен данными или изменить один этап процесса.'],
];

export default function Home() {
  return (
    <main id="main-content" className="home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Organization', name: 'LYASKOVSKY', url: siteUrl, description,
      }).replace(/</g, '\\u003c') }} />
      <HomeConversion />
      <section className="shell home-hero" aria-labelledby="home-title">
        <div className="home-hero-main">
          <h1 id="home-title">Разрабатываем <span>веб-сервисы</span> и <span>AI-решения</span> для бизнеса</h1>
          <p className="home-lead">{description}</p>
          <a className="button-dark" href="#estimate" data-estimate-position="hero">
            Получить оценку проекта <ArrowUpRightIcon />
          </a>
          <p className="home-hero-note">Для начала достаточно описать задачу. Уточним детали по почте, чтобы оценить сроки и стоимость.</p>
        </div>
        <p className="home-signature">
          <a href="#founder">Андрей Лясковский</a>
          <span>Основатель агентства</span>
          <span>Серверная разработка и инфраструктура</span>
        </p>
      </section>

      <section className="shell home-section" id="expertise" aria-labelledby="home-services">
        <h2 id="home-services">Что нужно разработать?</h2>
        <ul className="home-services">
          {homepageServices.map(({ title, href, description }) => (
            <li key={href}>
              <Link href={href} prefetch={false}>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRightIcon />
              </Link>
            </li>
          ))}
        </ul>
        <ArrowLink href="/services">Все услуги</ArrowLink>
      </section>

      <section className="shell home-section home-split home-founder" id="founder" aria-labelledby="founder-name">
        <h2 id="founder-name">Андрей Лясковский</h2>
        <div><p>{founderBio}</p><ArrowLink href="/about">Об агентстве</ArrowLink></div>
      </section>

      <section className="shell home-section" id="approach" tabIndex={-1} aria-labelledby="home-approach">
        <h2 id="home-approach">Как работаем</h2>
        <ol className="home-stages">
          {stages.map(([title, body]) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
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
          <h2 id="estimate" tabIndex={-1}>Получить оценку проекта</h2>
          <p>Расскажите, как устроена работа сейчас и что вы хотите изменить. Ответим по электронной почте и уточним, что потребуется для оценки.</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
