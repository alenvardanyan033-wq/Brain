import Link from 'next/link';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col min-h-screen font-[var(--font-geist-sans)] justify-center items-center bg-slate-50">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="text-slate-500">Этот раздел находится в разработке (для MVP пока доступен поиск вакансий).</p>
        <Link href="/" className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
