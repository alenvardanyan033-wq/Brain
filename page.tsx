'use client';
import { useState } from 'react';
import Link from 'next/link';
import OpportunityCard from '@/components/OpportunityCard';

export default function ApplicantDashboard() {
  const [activeTab, setActiveTab] = useState('resume');
  const [privacy, setPrivacy] = useState('OPEN');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-[var(--font-geist-sans)]">
      {/* Навигация дашборда */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold italic text-blue-600">Трамплин</Link>
            <span className="text-sm font-medium bg-slate-100 px-3 py-1 rounded-full text-slate-600">🎓 Кабинет соискателя</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
               <p className="text-sm font-bold text-slate-800">Иван Иванов</p>
               <p className="text-xs text-slate-500">МГТУ им. Баумана (IV курс)</p>
            </div>
            <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg border-2 border-blue-200">
              ИИ
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-start">
        {/* Боковое меню */}
        <aside className="w-full md:w-64 flex flex-col gap-2 shrink-0">
          <button onClick={() => setActiveTab('resume')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'resume' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            📄 Моё резюме
          </button>
          <button onClick={() => setActiveTab('applications')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'applications' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            📨 Отклики <span className="float-right bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">2</span>
          </button>
          <button onClick={() => setActiveTab('favorites')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'favorites' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            ⭐ Избранное
          </button>
          <button onClick={() => setActiveTab('network')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'network' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            🤝 Нетворкинг (Коллеги)
          </button>
          
          <div className="mt-8 pt-6 border-t">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-4">Настройки приватности</h4>
            <select 
               value={privacy}
               onChange={(e) => setPrivacy(e.target.value)}
               className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 ring-blue-500"
            >
              <option value="OPEN">👁 Открыт всем (Нетворкинг)</option>
              <option value="EMPLOYERS">🏢 Только работодателям</option>
              <option value="CLOSED">🔒 Скрыт</option>
            </select>
            <p className="text-[10px] text-slate-500 mt-2 px-1">
              {privacy === 'OPEN' && 'Ваш профиль увидят другие студенты. Вы можете приглашать друг друга в стартапы и рекомендовать на вакансии.'}
              {privacy === 'EMPLOYERS' && 'Ваше резюме могут найти только верифицированные HR.'}
              {privacy === 'CLOSED' && 'Вас не видно в поиске. Вы откликаетесь сами.'}
            </p>
          </div>
        </aside>

        {/* Основной контент */}
        <main className="flex-1 w-full space-y-6">
          
          {activeTab === 'resume' && (
             <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
               <div className="flex justify-between items-start">
                 <h2 className="text-2xl font-bold">Профиль Соискателя</h2>
                 <button className="text-blue-600 text-sm font-semibold hover:underline">Редактировать</button>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                   <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">ФИО</span>
                   <p className="font-medium text-slate-800">Иван Иванов</p>
                 </div>
                 <div>
                   <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">ВУЗ / Курс</span>
                   <p className="font-medium text-slate-800">МГТУ им. Баумана, IV курс</p>
                 </div>
                 <div className="sm:col-span-2">
                   <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Ключевые навыки (теги)</span>
                   <div className="flex gap-2 flex-wrap mt-1">
                     <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">JavaScript</span>
                     <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">React.js</span>
                     <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">Node.js</span>
                     <button className="border border-dashed border-slate-400 text-slate-500 px-3 py-1 rounded-full text-sm hover:bg-slate-50">+ Добавить</button>
                   </div>
                 </div>
                 <div className="sm:col-span-2">
                   <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Опыт проектов / Портфолио</span>
                   <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg border">
                     Разрабатывал Telegram-бота для заказа пиццы (Node.js + Telegraf). <br/>
                     Участвовал в хакатоне "Цифровой прорыв 2025" (2 место).<br/>
                     <a href="#" className="text-blue-500 hover:underline">github.com/ivan-dev</a>
                   </p>
                 </div>
               </div>
             </section>
          )}

          {activeTab === 'applications' && (
             <section className="space-y-4">
               <h2 className="text-2xl font-bold mb-6">История откликов</h2>
               
               <div className="bg-white rounded-xl p-5 border shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                 <div>
                   <h3 className="font-bold text-lg">Frontend Developer (Intern)</h3>
                   <p className="text-sm text-slate-500">VK • Москва</p>
                 </div>
                 <span className="bg-yellow-100 text-yellow-800 border border-yellow-200 px-4 py-1.5 rounded-full text-sm font-bold">
                   ⌛ На рассмотрении
                 </span>
               </div>

               <div className="bg-white rounded-xl p-5 border shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                 <div>
                   <h3 className="font-bold text-lg">React Стажировка</h3>
                   <p className="text-sm text-slate-500">Альфа-Банк • Гибрид</p>
                 </div>
                 <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-full text-sm font-bold">
                   🎉 Принят
                 </span>
               </div>
             </section>
          )}

          {activeTab === 'favorites' && (
             <section>
               <h2 className="text-2xl font-bold mb-6">Сохраненное (Избранное)</h2>
               <div className="bg-slate-100 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                 <p className="text-slate-500">Вы пока не добавили вакансии в избранное.</p>
                 <Link href="/" className="inline-block mt-4 text-blue-600 font-semibold hover:underline">Перейти к поиску</Link>
               </div>
             </section>
          )}

          {activeTab === 'network' && (
             <section>
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold">Профессиональные контакты</h2>
                 <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-200">🔍 Найти коллег</button>
               </div>
               
               <div className="bg-white rounded-xl p-6 border shadow-sm space-y-4">
                 <div className="flex items-center justify-between border-b pb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-lg">АС</div>
                      <div>
                        <h4 className="font-bold">Анна Смирнова</h4>
                        <p className="text-xs text-slate-500">Интересы: UI/UX, Frontend</p>
                      </div>
                    </div>
                    <button className="text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded hover:bg-blue-100 transition">Порекомендовать вакансию</button>
                 </div>
                 <p className="text-sm text-slate-500 text-center pt-2">Ваша сеть контактов позволяет вам обсуждать карьерные шаги и обмениваться 'горящими' стажировками.</p>
               </div>
             </section>
          )}

        </main>
      </div>
    </div>
  );
}
