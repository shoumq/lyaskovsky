'use client';

import { useState } from 'react';

const modes = ['Заявки', 'Документы', 'Кабинет'];
const products = ['Бюро операций', 'Навигатор по регламентам', 'Кабинет заказчика'];
const scenarios = [
  'Закупки согласуют в переписке. В реестре видны ответственный и статус: выберите заявки на согласовании и передайте закупку в снабжение.',
  'Сотруднику нужен ответ из внутреннего регламента. Задайте вопрос о закупке или доступе и сверьте ответ с выдержкой из документа.',
  'Клиент оформляет заказ в кабинете и видит, принят ли он отделом продаж. Выберите способ получения и передайте заказ в CRM без повторного ввода.',
];
const sources = [
  ['закуп', 'Порядок закупок', 'Укажите оборудование и цель закупки. После согласования руководителем заявка поступит в отдел снабжения.', '§ 2. Заявка передаётся в снабжение после согласования руководителем подразделения.'],
  ['доступ', 'Регламент доступа', 'Выберите систему и укажите роль. После согласования администратор выдаст доступ.', '§ 3. Основанием для выдачи доступа служит согласованная заявка с указанием роли.'],
];

export function ConceptShowcase() {
  const [mode, select] = useState(0);
  const [approved, approve] = useState(false);
  const [filter, setFilter] = useState(false);
  const [text, setText] = useState('Как согласовать закупку?');
  const [source, setSource] = useState(0);
  const [sent, send] = useState(false);
  const [delivery, setDelivery] = useState('Самовывоз');
  const rows = [
    ['Монитор для рабочего места', approved ? 'Снабжение' : 'Руководитель', approved ? 'Согласована' : 'На согласовании'],
    ['Доступ к базе знаний', 'Администратор', 'В работе'],
    ['Лицензия редактора', 'ИТ-отдел', 'Черновик'],
  ];
  return <section id="solutions" className="concept-band"><div className="shell concept-layout">
    <div><h2>Примеры решений</h2><p className="concept-disclosure">Концептуальная демонстрация интерфейса</p><p>{scenarios[mode]}</p></div>
    <div className="demo-window">
      <div className="demo-toolbar"><strong>{products[mode]}</strong><span>Учебные данные</span></div>
      <div className="workspace-body"><div className="workspace-nav" role="tablist" aria-label="Сценарии" aria-orientation="vertical">{modes.map((name,i)=>
        <button type="button" role="tab" id={'module-'+i} key={name} tabIndex={mode===i?0:-1} aria-selected={mode===i} aria-controls="workspace-panel" onClick={()=>select(i)} onKeyDown={e=>{
          const next = ({ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,ArrowDown:(i+1)%3,ArrowUp:(i+2)%3,Home:0,End:2} as Record<string,number>)[e.key];
          if(next===undefined)return;
          e.preventDefault();select(next);document.getElementById('module-'+next)?.focus();
        }}>{name}</button>)}</div>
      <div className="workspace-panel" role="tabpanel" tabIndex={0} id="workspace-panel" aria-labelledby={'module-'+mode}>
        {mode===0 && <><h3>Внутренние заявки</h3><label><input type="checkbox" checked={filter} onChange={e=>setFilter(e.target.checked)}/> Только на согласовании</label>
          <table className="request-register"><thead><tr><th>Заявка</th><th>Ответственный</th><th>Статус</th></tr></thead><tbody>{rows.filter(r=>!filter||r[2]==='На согласовании').map(([name,owner,status])=><tr key={name}><th scope="row">{name}</th><td>{owner}</td><td><span>{status}</span></td></tr>)}</tbody></table>
          <p role="status">{approved?'Закупка согласована. Заявка передана в снабжение.':'Закупка → Согласование → Снабжение'}</p><button onClick={()=>approve(!approved)}>{approved?'Вернуть на согласование':'Согласовать заявку'}</button></>}
        {mode===1 && <><h3>Ответ по документам</h3><form onSubmit={e=>{e.preventDefault();setSource(sources.findIndex(([stem])=>text.toLowerCase().includes(stem)))}}><label htmlFor="document-query">Вопрос о закупке или доступе</label><input id="document-query" type="search" value={text} onChange={e=>setText(e.target.value)}/><button>Найти</button></form><div aria-live="polite">{source<0?<p>В учебных документах ответа нет.</p>:<><p>{sources[source][2]}</p><details key={source}><summary>Источник · {sources[source][1]}</summary><p>{sources[source][3]}</p></details></>}</div></>}
        {mode===2 && <><h3>Заказ на оборудование</h3>
          <div className="portal-order"><div><strong>Монитор для рабочего места</strong><span>1 шт.</span></div>
            <label htmlFor="delivery-mode">Способ получения</label>
            <select id="delivery-mode" value={delivery} disabled={sent} onChange={event => setDelivery(event.target.value)}>
              <option>Самовывоз</option><option>Доставка в офис</option>
            </select>
          </div><ol className="workflow-track" aria-live="polite">{['Сайт · Заказ принят','API · Данные проверены',sent?'Заказ сохранён в CRM':'CRM · Ожидает передачи'].map((t,i)=><li key={t}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={['M3 4h18v14H3z M8 21h8 M12 18v3','M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16','M3 5h18v14H3z M3 10h18 M8 14h7'][i]}/></svg>{t}</li>)}</ol><button onClick={()=>send(!sent)}>{sent?'Начать заново':'Передать заказ'}</button></>}
      </div></div>
    </div></div></section>;
}
