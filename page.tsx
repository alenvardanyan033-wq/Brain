'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function CuratorDashboard() {
  const [activeTab, setActiveTab] = useState('verification');
  
  // Заглушки для верификации компаний
  const [companies, setCompanies] = useState([
    { id: 1, name: 'Студия дизайна "Creative+"', inn: '7723123456', email: 'hr@creativeplus.ru', status: 'PENDING' },
    { id: 2, name: 'ИП Смирнов А.А.', inn: '5032123984', email: 'alex@smirnov.dev', status: 'PENDING' },
  ]);

  // Заглушки для жалоб пользователей
  const [reports, setReports] = useState([
    { id: 1, vacancy: 'Менеджер по продажам (IT)', company: 'Рога и Копыта', reason: 'Указана стажировка, но требуют 5 лет опыта', status: 'OPEN' },
    { id: 2, vacancy: 'Junior React Dev', company: 'ScamTech', reason: 'Платное обучение перед трудоустройством', status: 'OPEN' },
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-[var(--font-geist-sans)]">
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold italic text-blue-400">Трамплин</Link>
            <span className="text-sm font-medium bg-red-500/20 text-red-200 border border-red-500/30 px-3 py-1 rounded-full uppercase tracking-widest text-[10px]">🛡 Панель Куратора</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
               <p className="text-sm font-bold">Администратор</p>
               <p className="text-xs text-slate-400">Модератор МГТУ</p>
            </div>
            <div className="h-10 w-10 bg-slate-800 rounded-full flex items-center justify-center font-bold text-lg border-2 border-slate-700">
              🛡
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-start">
        <aside className="w-full md:w-64 flex flex-col gap-2 shrink-0">
          <button onClick={() => setActiveTab('verification')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'verification' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            🏢 Верификация <span className="float-right bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">{companies.filter(c => c.status === 'PENDING').length}</span>
          </button>
          <button onClick={() => setActiveTab('reports')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'reports' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            🚩 Жалобы на контент <span className="float-right bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full font-bold">{reports.filter(r => r.status === 'OPEN').length}</span>
          </button>
          <button onClick={() => setActiveTab('users')} className={`text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'users' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}>
            👥 Управление аккаунтами
          </button>
        </aside>

        <main className="flex-1 w-full space-y-6">
          
          {activeTab === 'verification' && (
             <section className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
               <div>
                  <h2 className="text-2xl font-bold">Верификация Работодателей</h2>
                  <p className="text-sm text-slate-500 mt-1">Здесь отображаются новые компании. Вы должны проверить их ИНН и совпадение домена почты с официальным сайтом.</p>
               </div>

               <div className="space-y-4">
                 {companies.map(c => (
                   <div key={c.id} className="border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row justify-between md:items-center gap-4 bg-slate-50">
                     <div className="space-y-1">
                       <h3 className="font-bold text-lg">{c.name}</h3>
                       <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-slate-600 mt-2">
                         <span className="flex items-center gap-2">📄 ИНН: <strong className="font-mono">{c.inn}</strong></span>
                         <span className="flex items-center gap-2">📧 Почта: <strong>{c.email}</strong></span>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <button onClick={() => setCompanies(prev => prev.filter(item => item.id !== c.id))} className="px-5 py-2.5 bg-emerald-100 text-emerald-800 font-bold rounded-lg hover:bg-emerald-200 transition shadow-sm border border-emerald-200">
                         ✔ Одобрить
                       </button>
                       <button onClick={() => setCompanies(prev => prev.filter(item => item.id !== c.id))} className="px-5 py-2.5 bg-white border border-red-200 text-red-600 font-bold rounded-lg hover:bg-red-50 transition shadow-sm">
                         ✖ Отклонить
                       </button>
                     </div>
                   </div>
                 ))}
                 {companies.length === 0 && (
                   <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl border border-dashed">
                     Новых заявок на верификацию нет.
                   </div>
                 )}
               </div>
             </section>
          )}

          {activeTab === 'reports' && (
             <section className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
               <div className="flex justify-between items-center border-b pb-4">
                  <h2 className="text-2xl font-bold text-red-600">Система жалоб</h2>
                  <span className="text-xs font-bold text-slate-500 border rounded py-1 px-2 uppercase bg-slate-50">Пост-модерация</span>
               </div>
               
               <div className="space-y-4">
                 {reports.map(r => (
                   <div key={r.id} className="border border-red-100 bg-red-50/30 rounded-xl p-5 shadow-sm relative">
                     <div className="absolute top-4 right-4 bg-red-100 text-red-800 text-[10px] font-black uppercase px-2 py-0.5 rounded">NEW</div>
                     
                     <h3 className="font-bold text-lg text-slate-800">{r.vacancy}</h3>
                     <p className="text-sm text-slate-500 mb-3">Компания: <b>{r.company}</b></p>
                     
                     <div className="bg-white border rounded-lg p-3 text-sm text-slate-700 italic border-slate-200 shadow-sm mb-4">
                       " {r.reason} "
                     </div>
                     
                     <div className="flex gap-2">
                       <button className="px-4 py-2 bg-slate-800 text-white font-semibold text-sm rounded-lg hover:bg-slate-700 transition">
                         Скрыть карточку
                       </button>
                       <button className="px-4 py-2 bg-red-100 text-red-800 font-semibold text-sm rounded-lg hover:bg-red-200 transition border border-red-200">
                         Заблокировать компанию
                       </button>
                       <button onClick={() => setReports(prev => prev.filter(item => item.id !== r.id))} className="px-4 py-2 bg-white border font-semibold text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition ml-auto">
                         Жалоба ложная
                       </button>
                     </div>
                   </div>
                 ))}
                 {reports.length === 0 && (
                   <div className="text-center py-12 text-emerald-600 font-medium bg-emerald-50 rounded-xl border border-dashed border-emerald-200">
                     ✨ На платформе нет активных жалоб.
                   </div>
                 )}
               </div>
             </section>
          )}

           {activeTab === 'users' && (
             <section className="bg-slate-100 border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                 <p className="text-slate-500 font-medium mb-4">Система блокировки и изменения логинов пользователей.</p>
                 <div className="flex max-w-md mx-auto relative shadow-sm">
                   <input type="text" placeholder="Поиск по Email или ID..." className="w-full px-4 py-3 rounded-lg border outline-none pr-24" />
                   <button className="absolute right-1 top-1 bottom-1 bg-slate-800 text-white px-4 rounded-md text-sm font-semibold hover:bg-slate-700 transition">Найти</button>
                 </div>
             </section>
          )}

        </main>
      </div>
    </div>
  );
}
