'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLink } from '@/components/chrome';
import { ArrowUpRightIcon } from '@/components/arrow-up-right-icon';
import { homepageServices } from '@/content';

const examples = [
  'Клиент видит статус заказа в личном кабинете.',
  'Руководитель согласует закупку и передаёт её в снабжение.',
  'Сотрудник находит нужный пункт внутреннего регламента.',
  'Партнёр получает актуальные остатки через API.',
  'Отдел продаж получает заказ с сайта прямо в CRM.',
];

export function ServiceShowcase() {
  const [active, setActive] = useState(0);
  return (
<section className="shell home-section" id="expertise" aria-labelledby="home-services">
        <div className="service-intro"><h2 id="home-services">Что нужно разработать?</h2>
          <Image src="/assets/lyaskovsky/dashboard-panel.webp" width={696} height={507} sizes="(max-width: 699px) 65vw, 33vw" alt="Панель управления с графиком и сводкой показателей" />
          <p className="service-example">{examples[active]}</p>
          <ArrowLink href="/services">Все услуги</ArrowLink></div>
        <ul className="home-services">
          {homepageServices.map(({ title, href, description }, index) => (
            <li key={href} data-active={active === index}>
              <Link href={href} prefetch={false} onFocus={() => setActive(index)} onPointerEnter={() => setActive(index)}>
                <Image src={'/icons/' + ['panels-top-left','building','scan-search','server-cog','network'][index] + '.svg'} width={24} height={24} alt="" />
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRightIcon />
              </Link>
            </li>
          ))}
        </ul>
      </section>
  );
}
