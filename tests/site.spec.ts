import { test, expect } from '@playwright/test';

test('главная объясняет предложение и ведёт к заявке',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Разрабатываем веб-сервисы и AI-решения для бизнеса');
  await page.locator('.home-hero').getByRole('link', { name: 'Получить оценку проекта' }).click();
  await expect(page).toHaveURL(/#estimate$/);
  await expect(page.getByRole('form', { name: 'Получить оценку проекта' })).toBeInViewport();
});
test('маршруты услуг и политика доступны',async({page})=>{for(const path of ['/services','/services/it-consulting','/services/software-development','/services/business-automation','/services/system-integration','/services/ai','/services/support','/about','/privacy']){await page.goto(path);await expect(page.getByRole('heading',{level:1})).toBeVisible();await expect(page.getByRole('main')).toHaveCount(1)}});
test('валидация короткой формы и фокус',async({page})=>{await page.goto('/contacts');await page.getByRole('button',{name:/Отправить запрос на оценку/}).click();await expect(page.getByText('Введите имя — минимум 2 символа.')).toBeVisible();await expect(page.getByText('Для отправки нужно согласие на обработку данных.')).toBeVisible();await expect(page.getByLabel('Имя *')).toBeFocused()});
test('короткая форма отправляется без компании и услуги',async({page})=>{
  let payload:Record<string,unknown>={};await page.route('**/api/v1/leads',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:201,contentType:'application/json',body:'{"id":"saved-lead"}'})});
  await page.goto('/contacts');await page.getByLabel('Имя *').fill('Иван');await page.getByLabel('Электронная почта *').fill('ivan@example.ru');await page.getByLabel('Задача *').fill('Нужен рабочий инструмент для согласования заявок.');await page.getByRole('checkbox').check();await page.getByRole('button',{name:/Отправить запрос на оценку/}).click();await expect(page.getByRole('heading',{name:'Запрос получен.'})).toBeVisible();expect(payload.company).toBe('');expect(payload.service).toBe('');
});
test('ошибка API сохраняет введённые данные',async({page})=>{await page.route('**/api/v1/leads',async route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Не удалось сохранить обращение."}'}));await page.goto('/contacts');await page.getByLabel('Имя *').fill('Иван');await page.getByLabel('Электронная почта *').fill('ivan@example.ru');await page.getByLabel('Задача *').fill('Нужен рабочий инструмент для согласования заявок.');await page.getByRole('checkbox').check();await page.getByRole('button',{name:/Отправить запрос на оценку/}).click();await expect(page.locator('.submit-error')).toContainText('Введённые данные сохранены в форме.');await expect(page.getByLabel('Имя *')).toHaveValue('Иван');await expect(page.getByRole('heading',{name:'Запрос получен.'})).toHaveCount(0)});
test('направление услуги передаётся в форму', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'AI и автоматизация' }).click();
  await expect(page).toHaveURL(/services\/ai$/);
  await page.locator('.service-outcome').getByRole('link', { name: 'Получить оценку проекта' }).click();
  await expect(page.getByLabel('Услуга')).toHaveValue('Искусственный интеллект');
});
test('направления разработки ведут к соответствующим разделам', async ({ page }) => {
  for (const [title, anchor] of [['Веб-приложения', 'web'], ['Корпоративные системы', 'systems'], ['API и серверная разработка', 'backend']]) {
    await page.goto('/');
    await page.getByRole('link', { name: title }).click();
    await expect(page).toHaveURL(new RegExp(`software-development#${anchor}$`));
    await expect(page.locator(`#${anchor}`).getByRole('heading')).toHaveText(title);
  }
});
test('неизвестное направление в URL не попадает в форму',async({page})=>{await page.goto('/contacts?service=unknown');await page.getByText('Добавить сведения о проекте',{exact:false}).click();await expect(page.getByLabel('Услуга')).toHaveValue('')});
test('сценарии архитектуры и узлы доступны с клавиатуры',async({page})=>{await page.goto('/services/software-development');await page.getByRole('button',{name:'AI-процесс',exact:true}).click();await expect(page.locator('#architecture-detail')).toContainText('AI с проверяемым результатом');const node=page.getByRole('button',{name:'База данных Хранение и целостность',exact:true});await node.focus();await page.keyboard.press('Enter');await expect(node).toHaveAttribute('aria-pressed','true');await expect(page.locator('#architecture-detail')).toContainText('Транзакции')});
test('этап разработки показывает результат',async({page})=>{await page.goto('/about');await page.getByRole('button',{name:'04 Внедрение',exact:true}).click();await expect(page.locator('#journey-panel')).toContainText('Проверенная версия системы');await expect(page.locator('#journey-panel')).toContainText('Обработка ошибок')});
test('мобильная навигация и переход к контенту',async({page,isMobile})=>{await page.goto('/');if(!isMobile){await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'К содержимому'})).toBeFocused()}if(isMobile){await page.locator('.mobile-menu summary').click();await expect(page.getByRole('navigation',{name:'Мобильная навигация'})).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('navigation',{name:'Мобильная навигация'})).not.toBeVisible()}});
test('нет ошибок страницы и горизонтальной прокрутки',async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));for(const path of ['/','/services','/services/software-development','/about','/contacts','/privacy']){await page.goto(path);expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),path).toBe(false)}expect(errors).toEqual([])});
test('prefers-reduced-motion отключает плавную прокрутку', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('навигация отмечает текущую страницу и остаётся доступной при прокрутке', async ({page, isMobile}) => {
  await page.goto('/services/software-development');
  if (isMobile) {
    await page.locator('.mobile-menu summary').click();
    await expect(page.getByRole('navigation', {name:'Мобильная навигация'}).getByRole('link', {name:'Услуги'})).toHaveAttribute('aria-current','page');
    await page.locator('main').click({position:{x:10,y:200}});
    await expect(page.getByRole('navigation', {name:'Мобильная навигация'})).not.toBeVisible();
  } else {
    await expect(page.getByRole('navigation', {name:'Основная навигация'}).getByRole('link', {name:'Услуги'})).toHaveAttribute('aria-current','page');
  }
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect(page.locator('.site-header')).toBeInViewport();
});

test('выход из мобильного меню клавишей Tab закрывает его', async ({ page, isMobile, browserName }) => {
  test.skip(!isMobile, 'Проверка мобильного меню');
  await page.goto('/');
  const toggle = page.locator('.mobile-menu summary');
  const nav = page.getByRole('navigation', { name: 'Мобильная навигация' });
  await toggle.click();
  await nav.getByRole('link', { name: 'Получить оценку проекта' }).focus();
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(nav).toBeHidden();
  await expect(page.locator('.home-hero .button-dark')).toBeFocused();

  await toggle.tap();
  await nav.getByRole('link', { name: 'Получить оценку проекта' }).tap();
  await expect(page).toHaveURL(/#estimate$/);
  await expect(nav).toBeHidden();
});
