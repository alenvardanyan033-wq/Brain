'use client';
import { useState } from 'react';

export default function OpportunityCard({ item, onToggleFavorite }: { item: any, onToggleFavorite: (id: string) => void }) {
  const [isApplied, setIsApplied] = useState(false);

  return (
    <div className="border rounded-2xl bg-white dark:bg-slate-900 shadow-sm p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold leading-tight pr-4">{item.title}</h3>
          <button 
            onClick={() => onToggleFavorite(item.id)}
            className="text-xl hover:scale-110 transition-transform flex-shrink-0"
            title="Добавить в избранное"
          >
            {item.isFavorite ? '⭐' : '☆'}
          </button>
        </div>
        
        <p className="text-slate-500 dark:text-slate-400 mb-4 font-medium">{item.company} • {item.city} ({item.format})</p>
        <p className="font-bold text-lg text-emerald-600 dark:text-emerald-500 mb-4">{item.salary}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 h-11 overflow-hidden text-ellipsis leading-tight opacity-90">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {item.tags.map((tag: string) => (
             <span key={tag} className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full group-hover:bg-blue-100 transition-colors">
               {tag}
             </span>
          ))}
        </div>
      </div>

      <button 
        onClick={() => setIsApplied(true)}
        disabled={isApplied}
        className={`w-full py-3 rounded-lg font-semibold transition-all shadow-sm ${isApplied ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20 hover:shadow-md active:scale-95'}`}
      >
        {isApplied ? '✔ Вы откликнулись' : 'Откликнуться'}
      </button>
    </div>
  );
}
